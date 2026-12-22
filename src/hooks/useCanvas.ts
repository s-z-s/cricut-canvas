import { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';
import { loadGoogleFont } from '../utils/fonts';
import {
  exportToSVG,
  exportToPNG,
  exportToJPG,
  exportToPDF,
  exportToJSON,
  loadFromJSON,
  CUSTOM_PROPERTIES
} from '../utils/exporters';

export interface CanvasPreset {
  name: string;
  width: number; // in pixels (at 96 DPI)
  height: number;
  label: string;
  hasCricutMargin: boolean;
}

export const CANVAS_PRESETS: Record<string, CanvasPreset> = {
  cricut_letter: {
    name: 'cricut_letter',
    width: 648, // 6.75 in * 96
    height: 888, // 9.25 in * 96
    label: 'Cricut Letter Cut Limit (6.75" × 9.25")',
    hasCricutMargin: false
  },
  cricut_a4: {
    name: 'cricut_a4',
    width: 624, // 16.5 cm / 2.54 * 96 = ~624
    height: 952, // 25.2 cm / 2.54 * 96 = ~952
    label: 'Cricut A4 Cut Limit (16.5cm × 25.2cm)',
    hasCricutMargin: false
  },
  letter_page: {
    name: 'letter_page',
    width: 816, // 8.5 in * 96
    height: 1056, // 11 in * 96
    label: 'Letter Sheet with Cricut Margins (8.5" × 11")',
    hasCricutMargin: true
  },
  a4_page: {
    name: 'a4_page',
    width: 794, // 8.27 in * 96
    height: 1122, // 11.69 in * 96
    label: 'A4 Sheet with Cricut Margins (8.27" × 11.69")',
    hasCricutMargin: true
  },
  mat_12: {
    name: 'mat_12',
    width: 1152, // 12 in * 96
    height: 1152, // 12 in * 96
    label: 'Cricut Square Mat (12" × 12")',
    hasCricutMargin: false
  },
  square_social: {
    name: 'square_social',
    width: 800,
    height: 800,
    label: 'Square Workspace (800 × 800 px)',
    hasCricutMargin: false
  }
};

export function useCanvas() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [activeObject, setActiveObject] = useState<fabric.Object | null>(null);
  const [activeProperties, setActiveProperties] = useState<any>({});
  const [preset, setPreset] = useState<string>('cricut_letter');
  const [customSize, setCustomSize] = useState<{ width: number; height: number } | null>(null);
  const [canvasObjects, setCanvasObjects] = useState<fabric.Object[]>([]);
  const [canvasBgColor, setCanvasBgColor] = useState<string>('#ffffff');
  
  // Grid and snapping
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [snapToGrid, setSnapToGrid] = useState<boolean>(true);
  const snapToGridRef = useRef<boolean>(true);
  const idCounterRef = useRef<number>(1);
  const addOffsetRef = useRef<number>(0);

  useEffect(() => {
    snapToGridRef.current = snapToGrid;
  }, [snapToGrid]);

  const nextObjectId = () => `layer-${Date.now()}-${idCounterRef.current++}`;
  
  // History Undo/Redo stacks
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef<number>(-1);
  const isStateChangingRef = useRef<boolean>(false);
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [canRedo, setCanRedo] = useState<boolean>(false);

  // Zoom
  const [zoom, setZoom] = useState<number>(1);

  // Initialize Fabric Canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    // Create Fabric instance
    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: CANVAS_PRESETS[preset].width,
      height: CANVAS_PRESETS[preset].height,
      backgroundColor: canvasBgColor,
      preserveObjectStacking: true,
    });

    setCanvas(fabricCanvas);

    // Initial state push
    const json = JSON.stringify(fabricCanvas.toJSON(CUSTOM_PROPERTIES));
    historyRef.current = [json];
    historyIndexRef.current = 0;

    // Listeners for selection
    const handleSelection = () => {
      const activeObj = fabricCanvas.getActiveObject();
      setActiveObject(activeObj || null);
      if (activeObj) {
        // Collect relevant properties
        setActiveProperties(getObjectProperties(activeObj));
      } else {
        setActiveProperties({});
      }
    };

    const updateObjectsList = () => {
      setCanvasObjects([...fabricCanvas.getObjects().filter(o => !(o as any).isHelper)]);
    };

    fabricCanvas.on('selection:created', handleSelection);
    fabricCanvas.on('selection:updated', handleSelection);
    fabricCanvas.on('selection:cleared', () => {
      handleSelection();
    });
    
    // Object modifications for history & properties update
    const handleObjectModified = (e: any) => {
      if (e.target) {
        setActiveProperties(getObjectProperties(e.target));
      }
      updateObjectsList();
      saveHistoryState(fabricCanvas);
    };

    const handleObjectAdded = (e: any) => {
      if (e.target && (e.target as any).isHelper) return;
      updateObjectsList();
      saveHistoryState(fabricCanvas);
    };

    const handleObjectRemoved = (e: any) => {
      if (e.target && (e.target as any).isHelper) return;
      updateObjectsList();
      saveHistoryState(fabricCanvas);
    };

    fabricCanvas.on('object:modified', handleObjectModified);
    fabricCanvas.on('object:added', handleObjectAdded);
    fabricCanvas.on('object:removed', handleObjectRemoved);
    fabricCanvas.on('text:changed', (e: any) => {
      if (e.target) {
        setActiveProperties(getObjectProperties(e.target));
        updateObjectsList();
      }
    });

    // Snapping logic during movement (reads ref so toggle works live)
    fabricCanvas.on('object:moving', (e) => {
      if (snapToGridRef.current && e.target) {
        const gridStep = 12;
        e.target.set({
          left: Math.round((e.target.left || 0) / gridStep) * gridStep,
          top: Math.round((e.target.top || 0) / gridStep) * gridStep
        });
      }
    });

    // Cleanup
    return () => {
      fabricCanvas.dispose();
    };
  }, []);

  // Update canvas bounds when preset or custom size changes
  useEffect(() => {
    if (!canvas) return;
    const currentPreset = CANVAS_PRESETS[preset];
    const width = customSize ? customSize.width : currentPreset.width;
    const height = customSize ? customSize.height : currentPreset.height;

    canvas.setDimensions({ width, height });
    drawCanvasHelpers(canvas, { ...currentPreset, width, height, hasCricutMargin: customSize ? false : currentPreset.hasCricutMargin });
    canvas.renderAll();
    saveHistoryState(canvas);
  }, [preset, customSize, canvas]);

  // Fit canvas nicely inside the available workspace area
  const fitToScreen = (w?: number, h?: number) => {
    const targetW = w ?? (customSize ? customSize.width : CANVAS_PRESETS[preset]?.width || 648);
    const targetH = h ?? (customSize ? customSize.height : CANVAS_PRESETS[preset]?.height || 888);
    const canvasArea = canvasContainerRef.current?.closest('.canvas-area') as HTMLElement | null;
    if (!canvasArea) return;
    const isNarrow = window.innerWidth <= 768;
    const padX = isNarrow ? 28 : 96;
    const padY = isNarrow ? 44 : 120;
    const availW = Math.max(180, canvasArea.clientWidth - padX);
    const availH = Math.max(180, canvasArea.clientHeight - padY);
    const nextZoom = Math.min(availW / targetW, availH / targetH, 1);
    setZoom(Math.max(0.22, Math.round(nextZoom * 100) / 100));
  };

  useEffect(() => {
    if (!canvas) return;
    fitToScreen();
    const raf = requestAnimationFrame(() => fitToScreen());
    return () => cancelAnimationFrame(raf);
  }, [canvas, preset, customSize]);

  useEffect(() => {
    const handleResize = () => fitToScreen();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [preset, customSize]);

  const applyCustomSize = (widthPx: number, heightPx: number) => {
    const w = Math.max(100, Math.min(3600, Math.round(widthPx)));
    const h = Math.max(100, Math.min(3600, Math.round(heightPx)));
    setCustomSize({ width: w, height: h });
  };

  const selectPreset = (presetKey: string) => {
    setCustomSize(null);
    setPreset(presetKey);
  };

  // Synchronize state changes for canvas background color
  useEffect(() => {
    if (!canvas) return;
    canvas.setBackgroundColor(canvasBgColor, () => {
      canvas.renderAll();
    });
  }, [canvasBgColor, canvas]);

  const updateCanvasBgColor = (color: string) => {
    setCanvasBgColor(color);
    if (canvas) {
      canvas.setBackgroundColor(color, () => {
        canvas.renderAll();
        // Save to history so it can be undone
        const json = JSON.stringify(canvas.toJSON(CUSTOM_PROPERTIES));
        if (historyIndexRef.current < historyRef.current.length - 1) {
          historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
        }
        historyRef.current.push(json);
        historyIndexRef.current = historyRef.current.length - 1;
        setCanUndo(historyIndexRef.current > 0);
        setCanRedo(false);
      });
    }
  };

  // Redraw guidelines
  const drawCanvasHelpers = (canvasInstance: fabric.Canvas, currentPreset: CanvasPreset) => {
    // Remove existing helper guidelines
    canvasInstance.getObjects().forEach(obj => {
      if ((obj as any).isHelper) {
        canvasInstance.remove(obj);
      }
    });

    if (currentPreset.hasCricutMargin) {
      // Dotted rect centered showing the Cricut letter/A4 print-then-cut boundary
      const letterCutWidth = CANVAS_PRESETS.cricut_letter.width;
      const letterCutHeight = CANVAS_PRESETS.cricut_letter.height;
      const pageWidth = currentPreset.width;
      const pageHeight = currentPreset.height;

      const left = (pageWidth - letterCutWidth) / 2;
      const top = (pageHeight - letterCutHeight) / 2;

      // Draw dotted border representing Cricut printable boundary
      const boundaryRect = new fabric.Rect({
        left: left,
        top: top,
        width: letterCutWidth,
        height: letterCutHeight,
        fill: 'transparent',
        stroke: '#ff4d4d',
        strokeWidth: 2,
        strokeDashArray: [6, 4],
        selectable: false,
        evented: false,
        hoverCursor: 'default',
        name: 'Cricut Printable Boundary'
      });
      (boundaryRect as any).isHelper = true;

      // Add a text tag inside the bleed area
      const helperText = new fabric.Text('CRICUT CUT LIMIT', {
        left: left + 10,
        top: top + 10,
        fontSize: 10,
        fontFamily: 'sans-serif',
        fontWeight: 'bold',
        fill: '#ff4d4d',
        selectable: false,
        evented: false,
        hoverCursor: 'default',
        opacity: 0.8
      });
      (helperText as any).isHelper = true;

      canvasInstance.add(boundaryRect);
      canvasInstance.add(helperText);
      canvasInstance.sendToBack(boundaryRect);
      canvasInstance.sendToBack(helperText);
    }
  };

  // Helper: Retrieve properties of an active object for the properties editor panel
  const getObjectProperties = (obj: fabric.Object) => {
    if (!obj) return {};
    const props: any = {
      type: obj.type,
      left: Math.round(obj.left || 0),
      top: Math.round(obj.top || 0),
      width: Math.round(obj.width || 0),
      height: Math.round(obj.height || 0),
      scaleX: obj.scaleX || 1,
      scaleY: obj.scaleY || 1,
      angle: Math.round(obj.angle || 0),
      opacity: obj.opacity || 1,
      fill: obj.fill,
      stroke: obj.stroke,
      strokeWidth: obj.strokeWidth || 0,
      strokeUniform: obj.strokeUniform || false,
      paintFirst: obj.paintFirst || 'fill',
    };

    if (obj.type === 'i-text' || obj.type === 'textbox' || obj.type === 'text') {
      const textObj = obj as fabric.IText;
      props.text = textObj.text;
      props.fontFamily = textObj.fontFamily;
      props.fontSize = textObj.fontSize;
      props.fontWeight = textObj.fontWeight;
      props.fontStyle = textObj.fontStyle;
      props.underline = textObj.underline;
      props.textAlign = textObj.textAlign;
      props.charSpacing = textObj.charSpacing || 0;
      props.lineHeight = textObj.lineHeight || 1;
    }

    if (obj.type === 'group') {
      const group = obj as fabric.Group;
      const children = group.getObjects();
      const firstColored = children.find(
        (c) => c.fill && c.fill !== 'none' && c.fill !== 'transparent'
      );
      if (firstColored && typeof firstColored.fill === 'string') {
        props.fill = firstColored.fill;
      }
      const firstStroked = children.find((c) => (c.strokeWidth || 0) > 0 && c.stroke);
      if (firstStroked) {
        props.stroke = firstStroked.stroke;
        props.strokeWidth = firstStroked.strokeWidth || 0;
      }
    }

    if (obj.shadow) {
      const shadow = obj.shadow as fabric.Shadow;
      props.hasShadow = true;
      props.shadowColor = shadow.color;
      props.shadowBlur = shadow.blur;
      props.shadowOffsetX = shadow.offsetX;
      props.shadowOffsetY = shadow.offsetY;
    } else {
      props.hasShadow = false;
    }

    return props;
  };

  // Save history state
  const saveHistoryState = (canvasInstance: fabric.Canvas) => {
    if (isStateChangingRef.current) return;

    const json = JSON.stringify(canvasInstance.toJSON(CUSTOM_PROPERTIES));
    
    // If the index was not at the end (due to undo), clear subsequent redos
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
    }

    // Limit history stack size to 50
    if (historyRef.current.length >= 50) {
      historyRef.current.shift();
      historyIndexRef.current--;
    }

    historyRef.current.push(json);
    historyIndexRef.current = historyRef.current.length - 1;

    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(false);
  };

  const undo = () => {
    if (!canvas || historyIndexRef.current <= 0) return;

    isStateChangingRef.current = true;
    historyIndexRef.current--;
    
    const stateStr = historyRef.current[historyIndexRef.current];
    canvas.loadFromJSON(JSON.parse(stateStr), () => {
      canvas.renderAll();
      isStateChangingRef.current = false;
      
      const active = canvas.getActiveObject();
      setActiveObject(active || null);
      setActiveProperties(active ? getObjectProperties(active) : {});
      setCanvasObjects([...canvas.getObjects().filter(o => !(o as any).isHelper)]);
      
      // Sync background color
      const loadedBg = canvas.backgroundColor;
      if (typeof loadedBg === 'string') {
        setCanvasBgColor(loadedBg);
      }
      
      setCanUndo(historyIndexRef.current > 0);
      setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
    });
  };

  const redo = () => {
    if (!canvas || historyIndexRef.current >= historyRef.current.length - 1) return;

    isStateChangingRef.current = true;
    historyIndexRef.current++;

    const stateStr = historyRef.current[historyIndexRef.current];
    canvas.loadFromJSON(JSON.parse(stateStr), () => {
      canvas.renderAll();
      isStateChangingRef.current = false;
      
      const active = canvas.getActiveObject();
      setActiveObject(active || null);
      setActiveProperties(active ? getObjectProperties(active) : {});
      setCanvasObjects([...canvas.getObjects().filter(o => !(o as any).isHelper)]);

      // Sync background color
      const loadedBg = canvas.backgroundColor;
      if (typeof loadedBg === 'string') {
        setCanvasBgColor(loadedBg);
      }

      setCanUndo(historyIndexRef.current > 0);
      setCanRedo(historyIndexRef.current < historyRef.current.length - 1);
    });
  };

  // Helper: place newly added items near center with gentle stagger
  const getStaggeredCenter = (objWidth = 220, objHeight = 80) => {
    const cw = canvas?.width || 648;
    const ch = canvas?.height || 888;
    const step = (addOffsetRef.current % 5) * 22 - 44;
    addOffsetRef.current++;
    return {
      left: Math.max(24, Math.round((cw - objWidth) / 2 + step)),
      top: Math.max(24, Math.round((ch - objHeight) / 2 + step)),
    };
  };

  const isTouchViewport = () => typeof window !== 'undefined' && window.innerWidth <= 768;

  const canvaControlStyle = {
    cornerColor: '#ffffff',
    cornerStrokeColor: '#5b5bf0',
    cornerStyle: 'circle' as const,
    cornerSize: isTouchViewport() ? 16 : 11,
    touchCornerSize: 32,
    transparentCorners: false,
    borderColor: '#5b5bf0',
    borderScaleFactor: isTouchViewport() ? 2 : 1.5,
  };

  // Add items
  const addText = async (text: string, options: any = {}) => {
    if (!canvas) return;

    const fontToLoad = (options.fontFamily || 'Poppins').replace(/['"]/g, '');
    await loadGoogleFont(fontToLoad);

    const width = options.width || 300;
    const pos = getStaggeredCenter(width, options.fontSize || 42);

    const rawOptions = { ...options };
    if (rawOptions.shadow && !(rawOptions.shadow instanceof fabric.Shadow)) {
      rawOptions.shadow = new fabric.Shadow(rawOptions.shadow);
    }

    const textbox = new fabric.Textbox(text, {
      ...pos,
      width,
      fontSize: 42,
      fontFamily: fontToLoad,
      textAlign: 'center',
      fill: '#1e293b',
      stroke: '#ffffff',
      strokeWidth: 0,
      paintFirst: 'stroke',
      strokeUniform: true,
      strokeLineJoin: 'round',
      strokeLineCap: 'round',
      ...canvaControlStyle,
      ...rawOptions,
      id: nextObjectId(),
    });

    canvas.add(textbox);
    canvas.setActiveObject(textbox);
    setActiveObject(textbox);
    setActiveProperties(getObjectProperties(textbox));
    canvas.renderAll();
  };

  const addShape = (shapeType: string, options: any = {}) => {
    if (!canvas) return;

    let shapeObj: fabric.Object;
    const pos = getStaggeredCenter(140, 140);

    const commonOpts = {
      ...pos,
      width: 140,
      height: 140,
      fill: '#6366f1',
      stroke: '#ffffff',
      strokeWidth: 0,
      paintFirst: 'stroke' as const,
      strokeUniform: true,
      strokeLineJoin: 'round' as const,
      strokeLineCap: 'round' as const,
      ...canvaControlStyle,
      ...options,
      id: nextObjectId(),
    };

    switch (shapeType) {
      case 'circle':
        shapeObj = new fabric.Circle({
          ...commonOpts,
          radius: 60,
        });
        break;
      case 'triangle':
        shapeObj = new fabric.Triangle(commonOpts);
        break;
      case 'star':
        // A simple path representing a 5-pointed star
        shapeObj = new fabric.Path('M 120 45 L 147 98 L 206 107 L 163 148 L 174 207 L 120 180 L 66 207 L 77 148 L 34 107 L 93 98 Z', {
          ...commonOpts,
          width: 150,
          height: 150,
        });
        // Center the path coordinates
        shapeObj.center();
        break;
      case 'heart':
        // SVG path for a cute heart shape
        shapeObj = new fabric.Path('M 12 21.35 l -1.45 -1.32 C 5.4 15.36 2 12.28 2 8.5 C 2 5.42 4.42 3 7.5 3 c 1.74 0 3.41 0.81 4.5 2.09 C 13.09 3.81 14.76 3 16.5 3 C 19.58 3 22 5.42 22 8.5 c 0 3.78 -3.4 6.86 -8.55 11.54 L 12 21.35 z', {
          ...commonOpts,
          width: 100,
          height: 100,
        });
        shapeObj.center();
        break;
      case 'rect_rounded':
        shapeObj = new fabric.Rect({
          ...commonOpts,
          rx: 15,
          ry: 15,
        });
        break;
      case 'rect':
      default:
        shapeObj = new fabric.Rect(commonOpts);
        break;
    }

    canvas.add(shapeObj);
    canvas.setActiveObject(shapeObj);
    canvas.renderAll();
  };

  // Add dynamic SVG/Graphic from built-in pack, Iconify batch JSON, or uploaded SVG
  const addGraphicFromSVGString = (svgString: string, options: any = {}) => {
    if (!canvas || !svgString.trim()) return;

    const cleanSvg = svgString.replace(/currentColor/g, '#1e293b');
    const { fill: requestedFill, ...restOptions } = options;

    fabric.loadSVGFromString(cleanSvg, (objects, opts) => {
      const validObjects = (objects || []).filter(Boolean);
      if (validObjects.length === 0) return;

      const loadedObject = fabric.util.groupSVGElements(validObjects, opts);
      const rawW = loadedObject.width || 1;
      const rawH = loadedObject.height || 1;

      // Scale BOTH tiny (24px) icons UP and huge SVGs DOWN to a clean sticker size (~160px)
      const targetDim = 160;
      const scale = targetDim / Math.max(rawW, rawH);
      loadedObject.scale(scale);

      const displayW = rawW * scale;
      const displayH = rawH * scale;
      const pos = getStaggeredCenter(displayW, displayH);

      loadedObject.set({
        ...pos,
        ...canvaControlStyle,
        ...restOptions,
        id: nextObjectId(),
      });

      // Only override fill if explicitly requested (e.g. monochrome icon)
      if (requestedFill) {
        changeGroupColor(loadedObject, requestedFill);
      }

      canvas.add(loadedObject);
      canvas.setActiveObject(loadedObject);
      setActiveObject(loadedObject);
      setActiveProperties(getObjectProperties(loadedObject));
      canvas.renderAll();
    });
  };

  // Add Raster Image (PNG, JPG)
  const addImageFromURL = (url: string) => {
    if (!canvas) return;

    fabric.Image.fromURL(url, (img) => {
      img.set({
        ...getStaggeredCenter(260, 220),
        ...canvaControlStyle,
        id: nextObjectId(),
      } as any);

      // Scale down image if it's huge
      const maxDim = 300;
      if ((img.width || 0) > maxDim || (img.height || 0) > maxDim) {
        const scale = maxDim / Math.max(img.width || 1, img.height || 1);
        img.scale(scale);
      }

      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
    }, { crossOrigin: 'anonymous' });
  };

  // Recursive color utility for SVG groups (preserves transparent/none paths)
  const changeGroupColor = (object: fabric.Object, fill: string | null, stroke?: string | null) => {
    if (!object) return;

    if (object.type === 'group' || (object as any)._objects) {
      const group = object as fabric.Group;
      group.getObjects().forEach(child => changeGroupColor(child, fill, stroke));
    } else {
      if (fill !== null) {
        const curFill = object.fill;
        if (curFill && curFill !== 'none' && curFill !== 'transparent') {
          object.set('fill', fill as any);
        } else if (!curFill && !object.stroke) {
          object.set('fill', fill as any);
        }
      }
      if (stroke !== undefined) {
        object.set('stroke', stroke as any);
      }
    }
  };

  // Recursive stroke property helper for SVG groups
  const setGroupProp = (object: fabric.Object, key: string, value: any) => {
    if (object.type === 'group' || (object as any)._objects) {
      const group = object as fabric.Group;
      group.getObjects().forEach(child => setGroupProp(child, key, value));
    } else {
      object.set(key as any, value);
    }
  };

  // Update properties of the active object
  const updateSelectedProperty = async (key: string, value: any) => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (!activeObj) return;

    // Handle Font loading first if updating fontFamily
    if (key === 'fontFamily') {
      await loadGoogleFont(value);
    }

    // Special cases
    if (key === 'fill') {
      if (activeObj.type === 'group') {
        changeGroupColor(activeObj, value);
      } else {
        activeObj.set('fill', value);
      }
    } else if (key === 'stroke') {
      if (activeObj.type === 'group') {
        changeGroupColor(activeObj, null, value);
      } else {
        activeObj.set('stroke', value);
      }
    } else if (
      activeObj.type === 'group' &&
      (key === 'strokeWidth' ||
        key === 'strokeUniform' ||
        key === 'paintFirst' ||
        key === 'strokeLineJoin' ||
        key === 'strokeLineCap')
    ) {
      setGroupProp(activeObj, key, value);
    } else if (key === 'shadowEnabled') {
      if (value) {
        activeObj.set('shadow', new fabric.Shadow({
          color: 'rgba(15, 23, 42, 0.35)',
          blur: 12,
          offsetX: 4,
          offsetY: 4,
        }));
      } else {
        activeObj.set('shadow', undefined);
      }
    } else if (key.startsWith('shadow')) {
      // Update shadows: shadowColor, shadowBlur, shadowOffsetX, shadowOffsetY
      const prev = activeObj.shadow as fabric.Shadow | null;
      const curShadow = new fabric.Shadow({
        color: prev?.color || 'rgba(15, 23, 42, 0.35)',
        blur: prev?.blur ?? 10,
        offsetX: prev?.offsetX ?? 4,
        offsetY: prev?.offsetY ?? 4,
      });

      const propMap: Record<string, string> = {
        shadowColor: 'color',
        shadowBlur: 'blur',
        shadowOffsetX: 'offsetX',
        shadowOffsetY: 'offsetY'
      };

      (curShadow as any)[propMap[key]] = value;
      activeObj.set('shadow', curShadow);
    } else {
      // General direct update
      activeObj.set(key as any, value);
    }

    // Force recalculations for text elements to prevent bounding box clipping
    if (activeObj.type === 'i-text' || activeObj.type === 'textbox' || activeObj.type === 'text') {
      activeObj.setCoords();
    }

    canvas.renderAll();
    setActiveProperties(getObjectProperties(activeObj));
    saveHistoryState(canvas);
  };

  // Duplicate active selection
  const duplicateSelected = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (!activeObj) return;
    activeObj.clone((clonedObj: fabric.Object) => {
      canvas.discardActiveObject();
      clonedObj.set({
        left: (clonedObj.left || 0) + 20,
        top: (clonedObj.top || 0) + 20,
        evented: true,
        ...canvaControlStyle,
        id: nextObjectId(),
      } as any);
      if (clonedObj.type === 'activeSelection') {
        const activeSel = clonedObj as fabric.ActiveSelection;
        activeSel.canvas = canvas;
        activeSel.forEachObject((obj) => {
          (obj as any).id = nextObjectId();
          canvas.add(obj);
        });
        clonedObj.setCoords();
      } else {
        canvas.add(clonedObj);
      }
      canvas.setActiveObject(clonedObj);
      setActiveObject(clonedObj);
      setActiveProperties(getObjectProperties(clonedObj));
      canvas.requestRenderAll();
    });
  };

  // Deselect active object cleanly
  const deselectAll = () => {
    if (!canvas) return;
    canvas.discardActiveObject();
    setActiveObject(null);
    setActiveProperties({});
    canvas.renderAll();
  };

  // Delete active selection
  const deleteSelected = () => {
    if (!canvas) return;
    const activeObjects = canvas.getActiveObjects();
    if (activeObjects && activeObjects.length > 0) {
      activeObjects.forEach(obj => {
        if (!(obj as any).isHelper) {
          canvas.remove(obj);
        }
      });
      canvas.discardActiveObject();
      setActiveObject(null);
      setActiveProperties({});
      canvas.renderAll();
    }
  };

  const syncLayerOrder = () => {
    if (!canvas) return;
    canvas.getObjects().forEach(obj => {
      if ((obj as any).isHelper) {
        obj.sendToBack();
      }
    });
    canvas.renderAll();
    setCanvasObjects([...canvas.getObjects().filter(o => !(o as any).isHelper)]);
    saveHistoryState(canvas);
  };

  // Layer Ordering
  const bringToFront = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj) {
      activeObj.bringToFront();
      syncLayerOrder();
    }
  };

  const sendToBack = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj) {
      activeObj.sendToBack();
      syncLayerOrder();
    }
  };

  const bringForward = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj) {
      canvas.bringForward(activeObj);
      syncLayerOrder();
    }
  };

  const sendBackward = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj) {
      canvas.sendBackwards(activeObj);
      syncLayerOrder();
    }
  };

  // Alignment Tools (align selected object relative to the canvas workspace)
  const alignSelected = (alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (!activeObj) return;

    const width = canvas.width || 0;
    const height = canvas.height || 0;
    const objWidth = activeObj.getBoundingRect().width;
    const objHeight = activeObj.getBoundingRect().height;

    switch (alignment) {
      case 'left':
        activeObj.set({ left: (activeObj.left || 0) - activeObj.getBoundingRect().left });
        break;
      case 'center':
        activeObj.centerH();
        break;
      case 'right':
        activeObj.set({ left: width - objWidth + ((activeObj.left || 0) - activeObj.getBoundingRect().left) });
        break;
      case 'top':
        activeObj.set({ top: (activeObj.top || 0) - activeObj.getBoundingRect().top });
        break;
      case 'middle':
        activeObj.centerV();
        break;
      case 'bottom':
        activeObj.set({ top: height - objHeight + ((activeObj.top || 0) - activeObj.getBoundingRect().top) });
        break;
    }

    activeObj.setCoords();
    canvas.renderAll();
    saveHistoryState(canvas);
    setActiveProperties(getObjectProperties(activeObj));
  };

  // Group / Ungroup
  const groupSelected = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj && activeObj.type === 'activeSelection') {
      const activeSelection = activeObj as fabric.ActiveSelection;
      activeSelection.toGroup();
      canvas.requestRenderAll();
      saveHistoryState(canvas);
      setActiveObject(canvas.getActiveObject());
    }
  };

  const ungroupSelected = () => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj && activeObj.type === 'group') {
      const group = activeObj as fabric.Group;
      group.toActiveSelection();
      canvas.requestRenderAll();
      saveHistoryState(canvas);
      setActiveObject(canvas.getActiveObject());
    }
  };

  // Flip elements
  const flipObject = (direction: 'horizontal' | 'vertical') => {
    if (!canvas) return;
    const activeObj = canvas.getActiveObject();
    if (activeObj) {
      if (direction === 'horizontal') {
        activeObj.set('flipX', !activeObj.flipX);
      } else {
        activeObj.set('flipY', !activeObj.flipY);
      }
      canvas.renderAll();
      saveHistoryState(canvas);
      setActiveProperties(getObjectProperties(activeObj));
    }
  };

  // Zoom Operations
  const zoomIn = () => {
    setZoom(prev => Math.min(Math.round((prev + 0.1) * 100) / 100, 3));
  };

  const zoomOut = () => {
    setZoom(prev => Math.max(Math.round((prev - 0.1) * 100) / 100, 0.25));
  };

  const resetZoom = () => {
    fitToScreen();
  };

  // Exports
  const handleExport = (type: 'svg' | 'png' | 'jpg' | 'pdf' | 'json', projectName: string = 'sticker-design') => {
    if (!canvas) return;
    switch (type) {
      case 'svg':
        exportToSVG(canvas, projectName);
        break;
      case 'png':
        exportToPNG(canvas, projectName);
        break;
      case 'jpg':
        exportToJPG(canvas, projectName);
        break;
      case 'pdf':
        exportToPDF(canvas, projectName);
        break;
      case 'json':
        exportToJSON(canvas, projectName);
        break;
    }
  };

  // Load imported JSON file
  const handleImportJSON = (jsonString: string) => {
    if (!canvas) return;
    isStateChangingRef.current = true;
    loadFromJSON(canvas, jsonString)
      .then(() => {
        isStateChangingRef.current = false;
        // Sync background color state from imported file
        const loadedBg = canvas.backgroundColor;
        if (typeof loadedBg === 'string') {
          setCanvasBgColor(loadedBg);
        } else {
          setCanvasBgColor('#ffffff'); // fallback to white
        }
        // Redraw margins based on preset stored in file if any
        drawCanvasHelpers(canvas, CANVAS_PRESETS[preset]);
        setCanvasObjects([...canvas.getObjects().filter(o => !(o as any).isHelper)]);
        saveHistoryState(canvas);
        setActiveObject(null);
        setActiveProperties({});
      })
      .catch(() => {
        isStateChangingRef.current = false;
        alert('Failed to load project file. Ensure it is a valid Cricut Canvas project JSON.');
      });
  };

  return {
    canvasContainerRef,
    canvasRef,
    canvas,
    activeObject,
    activeProperties,
    preset,
    setPreset: selectPreset,
    customSize,
    applyCustomSize,
    showGrid,
    setShowGrid,
    snapToGrid,
    setSnapToGrid,
    canUndo,
    canRedo,
    zoom,
    zoomIn,
    zoomOut,
    resetZoom,
    fitToScreen,
    undo,
    redo,
    addText,
    addShape,
    addGraphicFromSVGString,
    addImageFromURL,
    updateSelectedProperty,
    duplicateSelected,
    deleteSelected,
    deselectAll,
    bringToFront,
    sendToBack,
    bringForward,
    sendBackward,
    alignSelected,
    groupSelected,
    ungroupSelected,
    flipObject,
    handleExport,
    handleImportJSON,
    canvasObjects,
    canvasBgColor,
    updateCanvasBgColor
  };
}
