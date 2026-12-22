import React, { useState, useEffect, useRef } from 'react';
import {
  Type,
  Shapes,
  Sparkles,
  Upload as UploadIcon,
  PenTool,
  Layers,
  Search,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Trash2,
  ChevronUp,
  ChevronDown,
  Circle as CircleIcon,
  Triangle as TriangleIcon,
  Star as StarIcon,
  Heart as HeartIcon,
  Square,
  Check,
  X,
  ArrowLeft,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { GOOGLE_FONTS, loadGoogleFont, type FontItem } from '../utils/fonts';
import {
  BUILTIN_STICKERS,
  searchIconifyBatch,
  svgToDataUrl,
  type StickerItem,
} from '../utils/stickers';
import { DEFAULT_TEXT_STYLES, STICKER_STYLE_PRESETS } from '../utils/textPresets';

export type TabType = 'text' | 'shapes' | 'graphics' | 'uploads' | 'draw' | 'layers';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isFontDrawerOpen: boolean;
  onCloseFontDrawer: () => void;
  onOpenFontDrawer: () => void;
  isMobile?: boolean;
  isMobileSheetOpen?: boolean;
  onCloseMobileSheet?: () => void;
  canvas: fabric.Canvas | null;
  activeObject: fabric.Object | null;
  activeProperties: any;
  canvasObjects: fabric.Object[];
  addText: (text: string, options?: any) => void;
  addShape: (type: string, options?: any) => void;
  addGraphicFromSVGString: (svgString: string, options?: any) => void;
  addImageFromURL: (url: string) => void;
  updateSelectedProperty: (property: string, value: any) => Promise<void>;
  onNotify?: (msg: string) => void;
}

const PREVIEW_CHIPS = ['नमस्ते', 'शुभ विवाह', 'शुभकामना', 'राधे राधे', 'Happy Birthday'];
const QUICK_KEYWORDS = ['sticker', 'flower', 'heart', 'star', 'crown', 'cute', 'leaf', 'animal'];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isFontDrawerOpen,
  onCloseFontDrawer,
  onOpenFontDrawer,
  isMobile = false,
  isMobileSheetOpen = false,
  onCloseMobileSheet,
  canvas,
  activeObject,
  activeProperties,
  canvasObjects,
  addText,
  addShape,
  addGraphicFromSVGString,
  addImageFromURL,
  updateSelectedProperty,
  onNotify,
}) => {
  // Font Drawer State
  const [fontQuery, setFontQuery] = useState('');
  const [fontCategory, setFontCategory] = useState<string>('all');
  const [previewText, setPreviewText] = useState<string>('');
  const [previewSize, setPreviewSize] = useState<'sm' | 'md' | 'lg'>('md');

  // Text Tab filter states
  const [defaultTextLang, setDefaultTextLang] = useState<'all' | 'en' | 'ne'>('all');
  const [stickerLang, setStickerLang] = useState<'all' | 'ne' | 'en'>('all');

  // Mobile draggable sheet state (half <-> full <-> close)
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [dragHeightPx, setDragHeightPx] = useState<number | null>(null);
  const [showMobilePreviewBox, setShowMobilePreviewBox] = useState(false);
  const dragStartRef = useRef<{ y: number; startH: number; moved: boolean } | null>(null);
  const sheetRef = useRef<HTMLElement>(null);

  // Reset expand state cleanly whenever sheet closes
  useEffect(() => {
    if (isMobile && !isMobileSheetOpen && !isFontDrawerOpen) {
      setSheetExpanded(false);
      setDragHeightPx(null);
      setShowMobilePreviewBox(false);
    }
  }, [isMobile, isMobileSheetOpen, isFontDrawerOpen]);

  const handleCloseSheet = () => {
    setSheetExpanded(false);
    setDragHeightPx(null);
    if (isFontDrawerOpen) {
      onCloseFontDrawer();
    } else {
      onCloseMobileSheet?.();
    }
  };

  const onSheetPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMobile || !sheetRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      y: e.clientY,
      startH: sheetRef.current.getBoundingClientRect().height,
      moved: false,
    };
  };

  const onSheetPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag) return;
    const deltaY = drag.y - e.clientY;
    if (Math.abs(deltaY) > 6) {
      drag.moved = true;
    }
    const maxH = Math.max(300, window.innerHeight - 116);
    const nextH = Math.max(120, Math.min(maxH, drag.startH + deltaY));
    setDragHeightPx(nextH);
  };

  const onSheetPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    dragStartRef.current = null;
    if (!drag) return;

    const deltaY = drag.y - e.clientY;
    const endH = dragHeightPx ?? drag.startH;
    const vh = window.innerHeight;
    setDragHeightPx(null);

    if (!drag.moved) {
      // Quick tap toggles half <-> full screen
      setSheetExpanded((prev) => !prev);
      return;
    }

    if (deltaY > 45 || endH > vh * 0.68) {
      setSheetExpanded(true);
    } else if (!sheetExpanded && deltaY < -85) {
      handleCloseSheet();
    } else if (sheetExpanded && deltaY < -60) {
      setSheetExpanded(false);
    } else if (endH < vh * 0.28) {
      handleCloseSheet();
    }
  };

  // Graphics / Stickers Tab State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeKeyword, setActiveKeyword] = useState('');
  const [remoteStickers, setRemoteStickers] = useState<StickerItem[]>([]);
  const [isLoadingGraphics, setIsLoadingGraphics] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const loadedStarterRef = useRef(false);

  // Drawing Mode State
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushWidth, setBrushWidth] = useState(8);
  const [brushColor, setBrushColor] = useState('#1e293b');

  const previewSizePx = previewSize === 'sm' ? 18 : previewSize === 'md' ? 24 : 30;
  const isTextSelected =
    activeProperties.type === 'textbox' ||
    activeProperties.type === 'i-text' ||
    activeProperties.type === 'text';

  const handleGraphicSearch = async (query: string) => {
    const trimmed = query.trim();
    setSearchQuery(query);
    setActiveKeyword(trimmed.toLowerCase());
    if (!trimmed) {
      setRemoteStickers([]);
      setIsRateLimited(false);
      return;
    }
    setIsLoadingGraphics(true);
    setIsRateLimited(false);
    const { items, rateLimited } = await searchIconifyBatch(trimmed, 36);
    setRemoteStickers(items);
    setIsRateLimited(rateLimited);
    setIsLoadingGraphics(false);
  };

  // Auto-load online vector icons cleanly via batch JSON on first open
  useEffect(() => {
    if (activeTab === 'graphics' && !loadedStarterRef.current) {
      loadedStarterRef.current = true;
      handleGraphicSearch('sticker');
    }
  }, [activeTab]);

  // Add built-in or Iconify sticker instantaneously from cached SVG string (ZERO network call on click!)
  const addStickerToCanvas = (sticker: StickerItem) => {
    addGraphicFromSVGString(sticker.svg, {
      name: sticker.name,
    });
    onNotify?.(`Added "${sticker.name}"`);
    if (isMobile) onCloseMobileSheet?.();
  };

  const filteredBuiltins = activeKeyword
    ? BUILTIN_STICKERS.filter(
        (s) =>
          s.name.toLowerCase().includes(activeKeyword) ||
          s.keywords.some((k) => k.includes(activeKeyword))
      )
    : BUILTIN_STICKERS;

  const handleAddTextAndClose = (text: string, options?: any) => {
    addText(text, options);
    if (isMobile) onCloseMobileSheet?.();
  };

  const handleAddShapeAndClose = (type: string, options?: any) => {
    addShape(type, options);
    if (isMobile) onCloseMobileSheet?.();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      if (file.type.includes('svg')) {
        reader.onload = (event) => {
          const content = event.target?.result;
          if (typeof content === 'string') {
            addGraphicFromSVGString(content, { name: file.name });
          }
        };
        reader.readAsText(file);
      } else if (file.type.includes('image')) {
        reader.onload = (event) => {
          const content = event.target?.result;
          if (typeof content === 'string') {
            addImageFromURL(content);
          }
        };
        reader.readAsDataURL(file);
      }
    });
    e.target.value = '';
    if (isMobile) onCloseMobileSheet?.();
  };

  useEffect(() => {
    if (!canvas) return;
    canvas.isDrawingMode = isDrawing;
    if (isDrawing && canvas.freeDrawingBrush) {
      canvas.freeDrawingBrush.width = brushWidth;
      canvas.freeDrawingBrush.color = brushColor;
    }
    canvas.renderAll();
  }, [isDrawing, canvas]);

  useEffect(() => {
    if (!canvas || !canvas.freeDrawingBrush) return;
    canvas.freeDrawingBrush.width = brushWidth;
    canvas.freeDrawingBrush.color = brushColor;
  }, [brushWidth, brushColor, canvas]);

  useEffect(() => {
    if (activeTab !== 'draw') {
      setIsDrawing(false);
    }
  }, [activeTab]);

  // Apply font strictly to selected text (Font Drawer is only for editing fonts!)
  const applyFont = async (font: FontItem | string) => {
    const family = typeof font === 'string' ? font : font.family;
    await loadGoogleFont(family);
    if (isTextSelected) {
      await updateSelectedProperty('fontFamily', family);
    } else {
      const starterText =
        typeof font !== 'string' && font.category === 'devanagari' ? 'नमस्ते' : 'Your Text';
      addText(previewText || starterText, {
        fontFamily: family,
        fontSize: 48,
        name: typeof font === 'string' ? font : font.name,
      });
    }
  };

  const filteredFonts = GOOGLE_FONTS.filter((font) => {
    const matchesSearch = font.name.toLowerCase().includes(fontQuery.toLowerCase());
    const matchesCategory = fontCategory === 'all' || font.category === fontCategory;
    return matchesSearch && matchesCategory;
  });

  const devanagariCount = GOOGLE_FONTS.filter((f) => f.category === 'devanagari').length;
  const currentFontClean = (activeProperties.fontFamily || '').replace(/['"]/g, '');
  const activeFontMeta = GOOGLE_FONTS.find(
    (f) => f.family.replace(/['"]/g, '') === currentFontClean
  );
  const activeFontCss = currentFontClean
    ? `"${currentFontClean}", ${activeFontMeta?.fallback || 'sans-serif'}`
    : undefined;
  const selectedTextHasDevanagari =
    isTextSelected && /[\u0900-\u097F]/.test(activeProperties.text || '');

  // Layer Helpers
  const selectLayerObject = (obj: fabric.Object) => {
    if (!canvas) return;
    canvas.setActiveObject(obj);
    canvas.renderAll();
  };

  const toggleLayerVisibility = (obj: fabric.Object, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canvas) return;
    obj.visible = !obj.visible;
    if (!obj.visible && canvas.getActiveObject() === obj) {
      canvas.discardActiveObject();
    }
    canvas.renderAll();
    canvas.fire('object:modified', { target: obj });
  };

  const toggleLayerLock = (obj: fabric.Object, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canvas) return;
    const unlock = !obj.selectable;
    obj.set({
      selectable: unlock,
      evented: unlock,
      hasControls: unlock,
      hasBorders: unlock,
      lockMovementX: !unlock,
      lockMovementY: !unlock,
      lockScalingX: !unlock,
      lockScalingY: !unlock,
      lockRotation: !unlock,
    });
    canvas.renderAll();
    canvas.fire('object:modified', { target: obj });
  };

  const deleteLayerObject = (obj: fabric.Object, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canvas) return;
    canvas.remove(obj);
    if (canvas.getActiveObject() === obj) {
      canvas.discardActiveObject();
    }
    canvas.renderAll();
  };

  const moveLayerUp = (obj: fabric.Object, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canvas) return;
    canvas.bringForward(obj);
    canvas.getObjects().forEach((o) => {
      if ((o as any).isHelper) o.sendToBack();
    });
    canvas.renderAll();
    canvas.fire('object:modified', { target: obj });
  };

  const moveLayerDown = (obj: fabric.Object, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canvas) return;
    canvas.sendBackwards(obj);
    canvas.getObjects().forEach((o) => {
      if ((o as any).isHelper) o.sendToBack();
    });
    canvas.renderAll();
    canvas.fire('object:modified', { target: obj });
  };

  const getLayerLabel = (obj: fabric.Object) => {
    if (obj.type === 'textbox' || obj.type === 'i-text' || obj.type === 'text') {
      const txt = ((obj as fabric.IText).text || '').trim().replace(/\n/g, ' ');
      return txt ? (txt.length > 22 ? `${txt.slice(0, 22)}…` : txt) : 'Empty text';
    }
    return (obj as any).name || obj.type || 'Layer';
  };

  const getLayerIcon = (type: string) => {
    switch (type) {
      case 'i-text':
      case 'textbox':
      case 'text':
        return <Type size={14} />;
      case 'rect':
      case 'circle':
      case 'triangle':
      case 'path':
        return <Square size={14} />;
      case 'image':
        return <ImageIcon size={14} />;
      case 'group':
        return <Layers size={14} />;
      default:
        return <Sparkles size={14} />;
    }
  };

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode }> = [
    { id: 'text', label: 'Text', icon: <Type size={19} /> },
    { id: 'shapes', label: 'Shapes', icon: <Shapes size={19} /> },
    { id: 'graphics', label: 'Stickers', icon: <Sparkles size={19} /> },
    { id: 'uploads', label: 'Uploads', icon: <UploadIcon size={19} /> },
    { id: 'draw', label: 'Draw', icon: <PenTool size={19} /> },
    {
      id: 'layers',
      label: canvasObjects.length > 0 ? `Layers (${canvasObjects.length})` : 'Layers',
      icon: <Layers size={19} />,
    },
  ];

  // On mobile, hide Sidebar completely unless a sheet or font drawer is open
  if (isMobile && !isMobileSheetOpen && !isFontDrawerOpen) {
    return null;
  }

  const mobileSheetClasses = isMobile
    ? `as-mobile-sheet ${sheetExpanded ? 'expanded' : 'half'} ${isFontDrawerOpen ? 'font-mode' : ''} ${
        dragHeightPx !== null ? 'dragging' : ''
      }`
    : '';

  return (
    <aside
      ref={sheetRef}
      className={`sidebar-shell ${mobileSheetClasses}`}
      style={isMobile && dragHeightPx !== null ? { height: `${dragHeightPx}px`, maxHeight: 'none' } : undefined}
    >
      {/* Slim Left Icon Rail (Desktop only — replaced by MobileDock on phones) */}
      {!isMobile && (
        <nav className="icon-rail" aria-label="Editor tools">
          {tabs.map((tab) => {
            const isCurrent = !isFontDrawerOpen && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`rail-btn ${isCurrent ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Single Focused Panel */}
      <div className="sidebar-drawer">
        {isMobile && (
          <div
            className="sheet-handle-bar draggable"
            onPointerDown={onSheetPointerDown}
            onPointerMove={onSheetPointerMove}
            onPointerUp={onSheetPointerUp}
            onPointerCancel={onSheetPointerUp}
            role="button"
            tabIndex={0}
            aria-label={sheetExpanded ? 'Collapse sheet' : 'Expand sheet to full screen'}
            title="Drag up for full screen"
          >
            <span className="sheet-handle" />
          </div>
        )}
        {/* === FONT DRAWER (Canva-style — dedicated to editing selected text font!) === */}
        {isFontDrawerOpen ? (
          <div className="drawer-flex-column">
            <div className="drawer-header">
              <button
                type="button"
                className="back-icon-btn"
                onClick={handleCloseSheet}
                title="Back to tool panel"
                aria-label="Back"
              >
                <ArrowLeft size={16} />
              </button>
              <div className="drawer-header-text">
                <h3>Font ({filteredFonts.length})</h3>
                {!isMobile && (
                  <p>
                    {isTextSelected
                      ? 'Click any font to change your selected text'
                      : 'Click any font to add new text'}
                  </p>
                )}
              </div>
              {isMobile && (
                <button
                  type="button"
                  className="back-icon-btn"
                  onClick={() => setSheetExpanded((prev) => !prev)}
                  title={sheetExpanded ? 'Half screen' : 'Full screen'}
                  aria-label={sheetExpanded ? 'Minimize font panel' : 'Expand font panel'}
                >
                  {sheetExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>
              )}
              <button
                type="button"
                className="back-icon-btn"
                onClick={handleCloseSheet}
                aria-label="Close font panel"
              >
                <X size={16} />
              </button>
            </div>

            {/* Live active font preview strip when full-screen on mobile */}
            {isMobile && sheetExpanded && (isTextSelected || previewText) && (
              <div className="mobile-live-font-banner">
                <span className="banner-meta">
                  {isTextSelected ? `Selected: ${currentFontClean || 'Poppins'}` : 'Preview'}
                </span>
                <span
                  className="banner-sample"
                  style={{ fontFamily: activeFontCss }}
                >
                  {previewText || activeProperties.text || 'Preview'}
                </span>
              </div>
            )}

            <div className="search-field">
              <Search size={15} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search any Google font..."
                value={fontQuery}
                onChange={(e) => setFontQuery(e.target.value)}
                autoFocus={!isMobile}
              />
              {fontQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setFontQuery('')}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Category filter pills */}
            <div className={`pill-row ${isMobile ? 'mobile-scroll-row' : ''}`}>
              {[
                { id: 'all', label: 'All' },
                { id: 'devanagari', label: `देवनागरी (${devanagariCount})` },
                { id: 'handwriting', label: 'Handwriting' },
                { id: 'display', label: 'Display' },
                { id: 'serif', label: 'Serif' },
                { id: 'sans-serif', label: 'Sans' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${fontCategory === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    setFontCategory(cat.id);
                    setPreviewText('');
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Live Preview Bar (collapsible on mobile so 4-6+ font cards are immediately visible!) */}
            <div className={`preview-box ${isMobile && !showMobilePreviewBox ? 'compact' : ''}`}>
              <div className="preview-box-top">
                {isMobile ? (
                  <button
                    type="button"
                    className="preview-toggle-btn"
                    onClick={() => setShowMobilePreviewBox((prev) => !prev)}
                  >
                    <span>
                      {previewText
                        ? `Preview: "${previewText.slice(0, 14)}"`
                        : 'Custom preview text'}
                    </span>
                    {showMobilePreviewBox ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                ) : (
                  <span className="preview-label">Preview text</span>
                )}
                <div className="size-seg">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      className={previewSize === sz ? 'active' : ''}
                      onClick={() => setPreviewSize(sz)}
                    >
                      {sz.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              {(!isMobile || showMobilePreviewBox) && (
                <>
                  <input
                    type="text"
                    className="preview-input"
                    style={
                      isTextSelected && activeFontCss
                        ? { fontFamily: activeFontCss, fontSize: '1rem' }
                        : undefined
                    }
                    placeholder={
                      isTextSelected && activeProperties.text
                        ? `Using: "${activeProperties.text.slice(0, 24)}"`
                        : 'Type to preview (e.g. नमस्ते)...'
                    }
                    value={previewText}
                    onChange={(e) => setPreviewText(e.target.value)}
                  />
                  <div className="chip-row">
                    {PREVIEW_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        className={`sample-chip ${previewText === chip ? 'active' : ''}`}
                        onClick={() => setPreviewText(previewText === chip ? '' : chip)}
                      >
                        {chip}
                      </button>
                    ))}
                    {previewText && (
                      <button
                        type="button"
                        className="sample-chip clear"
                        onClick={() => setPreviewText('')}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Scrollable Font List */}
            <div className="font-list-scroll">
              {fontQuery.trim() && (
                <button
                  type="button"
                  className="font-card custom-google"
                  onClick={() => {
                    applyFont(fontQuery.trim());
                    setFontQuery('');
                  }}
                >
                  <div className="font-card-meta">
                    <span className="font-card-title">Load Google Font: “{fontQuery.trim()}”</span>
                    <span className="mini-tag">API</span>
                  </div>
                  <div
                    className="font-card-sample"
                    style={{ fontFamily: `"${fontQuery.trim()}", sans-serif`, fontSize: `${previewSizePx}px` }}
                  >
                    {previewText || activeProperties.text || fontQuery.trim()}
                  </div>
                </button>
              )}

              {filteredFonts.map((font) => {
                const cleanFamily = font.family.replace(/['"]/g, '');
                const isActive = isTextSelected && currentFontClean === cleanFamily;
                const cleanDevSample = (font.sampleDevanagari || 'नमस्ते सुंदर').split(' • ')[0];
                const sample =
                  previewText ||
                  (font.category === 'devanagari'
                    ? selectedTextHasDevanagari
                      ? activeProperties.text
                      : cleanDevSample
                    : isTextSelected && activeProperties.text && !selectedTextHasDevanagari
                      ? activeProperties.text
                      : font.sampleLatin || font.name);

                return (
                  <button
                    key={font.family}
                    type="button"
                    className={`font-card ${isActive ? 'active' : ''}`}
                    onClick={() => applyFont(font)}
                  >
                    <div className="font-card-meta">
                      <span className="font-card-title">{font.name}</span>
                      <span className="font-card-badges">
                        {font.category === 'devanagari' && (
                          <span className="mini-tag dev">देवनागरी</span>
                        )}
                        {isActive && <Check size={14} className="active-check" />}
                      </span>
                    </div>
                    <div
                      className="font-card-sample"
                      style={{
                        fontFamily: `"${cleanFamily}", ${font.fallback}`,
                        fontSize: `${previewSizePx}px`,
                      }}
                    >
                      {sample}
                    </div>
                  </button>
                );
              })}

              {filteredFonts.length === 0 && !fontQuery.trim() && (
                <div className="empty-box">No fonts match this filter.</div>
              )}
            </div>
          </div>
        ) : (
          /* === STANDARD ADD / TOOL TABS === */
          <div className="drawer-scroll">
            {/* TEXT TAB — Strictly for adding text! */}
            {activeTab === 'text' && (
              <>
                {isMobile && (
                  <div className="sheet-header inline">
                    <h3>Add text</h3>
                    <button
                      type="button"
                      className="back-icon-btn"
                      onClick={onCloseMobileSheet}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className="btn-add-primary"
                  onClick={() =>
                    handleAddTextAndClose('Your text here', {
                      fontSize: 42,
                      name: 'Text box',
                    })
                  }
                >
                  <Type size={16} />
                  <span>Add a text box</span>
                </button>

                <div className="section-block">
                  <div className="section-heading-row">
                    <span className="section-heading">Default text styles</span>
                    <div className="inline-seg" role="tablist" aria-label="Default text language">
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'ne', label: 'नेपाली' },
                          { id: 'en', label: 'EN' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={defaultTextLang === opt.id ? 'active' : ''}
                          onClick={() => setDefaultTextLang(opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="stack-list">
                    {DEFAULT_TEXT_STYLES.filter(
                      (item) => defaultTextLang === 'all' || item.lang === defaultTextLang
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="text-style-btn row"
                        onClick={() => handleAddTextAndClose(item.text, item.style)}
                      >
                        <span style={item.previewStyle}>{item.label}</span>
                        {item.badge && <span className="mini-tag dev">{item.badge}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="section-block">
                  <div className="section-heading-row">
                    <span className="section-heading">
                      Sticker styles (
                      {
                        STICKER_STYLE_PRESETS.filter(
                          (p) => stickerLang === 'all' || p.lang === stickerLang
                        ).length
                      }
                      )
                    </span>
                    <div className="inline-seg" role="tablist" aria-label="Sticker style language">
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'ne', label: 'नेपाली' },
                          { id: 'en', label: 'EN' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={stickerLang === opt.id ? 'active' : ''}
                          onClick={() => setStickerLang(opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="word-art-grid">
                    {STICKER_STYLE_PRESETS.filter(
                      (p) => stickerLang === 'all' || p.lang === stickerLang
                    ).map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className="word-art-card"
                        style={{ background: preset.previewBg }}
                        onClick={() => {
                          handleAddTextAndClose(preset.sample, {
                            ...preset.style,
                            name: preset.name,
                          });
                          onNotify?.(`Added "${preset.name}" sticker style`);
                        }}
                        title={`Add "${preset.name}" style`}
                      >
                        <span className="word-art-sample" style={preset.previewStyle}>
                          {preset.sample}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="section-block">
                  <button
                    type="button"
                    className="btn-outline-full"
                    onClick={onOpenFontDrawer}
                  >
                    <Sparkles size={15} />
                    <span>
                      {isTextSelected
                        ? 'Change font of selected text'
                        : `Preview all ${GOOGLE_FONTS.length} fonts (${devanagariCount} देवनागरी)`}
                    </span>
                  </button>
                  <p className="helper-copy">
                    Tip: Select any text on the page, then click the font button in the top bar to
                    preview and swap fonts live.
                  </p>
                </div>
              </>
            )}

            {/* SHAPES TAB */}
            {activeTab === 'shapes' && (
              <>
                <div className="panel-title-block row-between">
                  <div>
                    <h3>Shapes</h3>
                    <p>Tap a shape to place it on your sticker page.</p>
                  </div>
                  {isMobile && (
                    <button
                      type="button"
                      className="back-icon-btn"
                      onClick={onCloseMobileSheet}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
                <div className="shapes-grid">
                  <button
                    type="button"
                    className="shape-card"
                    onClick={() => handleAddShapeAndClose('rect', { name: 'Square' })}
                  >
                    <Square size={30} />
                    <span>Square</span>
                  </button>
                  <button
                    type="button"
                    className="shape-card"
                    onClick={() => handleAddShapeAndClose('rect_rounded', { name: 'Rounded box' })}
                  >
                    <Square size={30} style={{ borderRadius: 6 }} />
                    <span>Rounded</span>
                  </button>
                  <button
                    type="button"
                    className="shape-card"
                    onClick={() => handleAddShapeAndClose('circle', { name: 'Circle' })}
                  >
                    <CircleIcon size={30} />
                    <span>Circle</span>
                  </button>
                  <button
                    type="button"
                    className="shape-card"
                    onClick={() => handleAddShapeAndClose('triangle', { name: 'Triangle' })}
                  >
                    <TriangleIcon size={30} />
                    <span>Triangle</span>
                  </button>
                  <button
                    type="button"
                    className="shape-card"
                    onClick={() => handleAddShapeAndClose('star', { name: 'Star' })}
                  >
                    <StarIcon size={30} />
                    <span>Star</span>
                  </button>
                  <button
                    type="button"
                    className="shape-card"
                    onClick={() => handleAddShapeAndClose('heart', { name: 'Heart' })}
                  >
                    <HeartIcon size={30} />
                    <span>Heart</span>
                  </button>
                </div>
              </>
            )}

            {/* STICKERS & GRAPHICS TAB */}
            {activeTab === 'graphics' && (
              <>
                <div className="panel-title-block row-between">
                  <div>
                    <h3>Stickers &amp; Graphics</h3>
                    <p>Tap any sticker to add it straight to your page.</p>
                  </div>
                  {isMobile && (
                    <button
                      type="button"
                      className="back-icon-btn"
                      onClick={onCloseMobileSheet}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleGraphicSearch(searchQuery);
                  }}
                  className="search-field"
                >
                  <Search size={15} className="search-icon" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search stickers (lotus, heart, star...)"
                    value={searchQuery}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSearchQuery(val);
                      if (!val.trim()) {
                        setActiveKeyword('');
                        setRemoteStickers([]);
                        setIsRateLimited(false);
                      }
                    }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="search-clear"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveKeyword('');
                        setRemoteStickers([]);
                        setIsRateLimited(false);
                      }}
                      aria-label="Clear search"
                    >
                      <X size={13} />
                    </button>
                  )}
                </form>

                <div className="chip-row">
                  {QUICK_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      className={`sample-chip ${activeKeyword === kw ? 'active' : ''}`}
                      onClick={() => handleGraphicSearch(kw)}
                    >
                      {kw}
                    </button>
                  ))}
                </div>

                {/* Built-in Instant Cricut Stickers (0ms, zero network, never rate-limited!) */}
                {filteredBuiltins.length > 0 && (
                  <div className="section-block">
                    <div className="section-heading">
                      Ready-to-cut stickers ({filteredBuiltins.length})
                    </div>
                    <div className="graphics-grid">
                      {filteredBuiltins.map((sticker) => (
                        <button
                          key={sticker.id}
                          type="button"
                          className="graphic-card"
                          onClick={() => addStickerToCanvas(sticker)}
                          title={`Add ${sticker.name}`}
                        >
                          <img src={svgToDataUrl(sticker.svg)} alt={sticker.name} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* More Vector Icons via Batch Iconify API */}
                <div className="section-block">
                  <div className="section-heading">
                    {activeKeyword ? `More "${activeKeyword}" icons` : 'More online vector icons'}
                  </div>
                  {isLoadingGraphics ? (
                    <div className="graphics-grid">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <div key={idx} className="graphic-skeleton" />
                      ))}
                    </div>
                  ) : remoteStickers.length > 0 ? (
                    <div className="graphics-grid">
                      {remoteStickers.map((sticker) => (
                        <button
                          key={sticker.id}
                          type="button"
                          className="graphic-card"
                          onClick={() => addStickerToCanvas(sticker)}
                          title={`Add ${sticker.name}`}
                        >
                          <img src={svgToDataUrl(sticker.svg)} alt={sticker.name} />
                        </button>
                      ))}
                    </div>
                  ) : isRateLimited ? (
                    <div className="empty-box">
                      Online icon search is temporarily busy — built-in stickers above still work
                      instantly. Try again in a minute.
                    </div>
                  ) : (
                    <div className="empty-box">
                      Type a word (e.g. “flower”, “heart”, “crown”) and press Enter to search
                      150,000+ vector icons.
                    </div>
                  )}
                </div>
              </>
            )}

            {/* UPLOADS TAB */}
            {activeTab === 'uploads' && (
              <>
                <div className="panel-title-block row-between">
                  <div>
                    <h3>Uploads</h3>
                    <p>Bring in your own PNG, JPG, or SVG artwork.</p>
                  </div>
                  {isMobile && (
                    <button
                      type="button"
                      className="back-icon-btn"
                      onClick={onCloseMobileSheet}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>

                <label className="upload-box">
                  <UploadIcon size={28} />
                  <strong>Click to upload files</strong>
                  <span>Supports PNG, JPG, and SVG</span>
                  <input
                    type="file"
                    style={{ display: 'none' }}
                    accept="image/png, image/jpeg, image/svg+xml"
                    multiple
                    onChange={handleFileUpload}
                  />
                </label>
              </>
            )}

            {/* DRAW TAB */}
            {activeTab === 'draw' && (
              <>
                <div className="panel-title-block row-between">
                  <div>
                    <h3>Draw</h3>
                    <p>Sketch freehand paths directly on the page.</p>
                  </div>
                  {isMobile && (
                    <button
                      type="button"
                      className="back-icon-btn"
                      onClick={onCloseMobileSheet}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  className={isDrawing ? 'btn-add-primary active-draw' : 'btn-outline-full'}
                  onClick={() => setIsDrawing((prev) => !prev)}
                >
                  <PenTool size={16} />
                  <span>{isDrawing ? 'Drawing mode ON (click to stop)' : 'Start drawing'}</span>
                </button>

                <div className="section-block">
                  <div className="field-slider">
                    <div className="field-label-row">
                      <span>Brush size</span>
                      <span>{brushWidth}px</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={40}
                      value={brushWidth}
                      onChange={(e) => setBrushWidth(Number(e.target.value))}
                    />
                  </div>

                  <div className="field-label-row" style={{ marginTop: 12 }}>
                    <span>Brush color</span>
                  </div>
                  <div className="color-grid six" style={{ marginTop: 6 }}>
                    {['#1e293b', '#ef4444', '#f59e0b', '#10b981', '#5b5bf0', '#ec4899'].map(
                      (c) => (
                        <button
                          key={c}
                          type="button"
                          className={`swatch-btn ${brushColor === c ? 'selected' : ''}`}
                          style={{ backgroundColor: c }}
                          onClick={() => setBrushColor(c)}
                          aria-label={`Brush color ${c}`}
                        />
                      )
                    )}
                  </div>
                </div>
              </>
            )}

            {/* LAYERS TAB */}
            {activeTab === 'layers' && (
              <>
                <div className="panel-title-block row-between">
                  <div>
                    <h3>Layers</h3>
                    <p>Tap a layer to select it, or reorder front to back.</p>
                  </div>
                  {isMobile && (
                    <button
                      type="button"
                      className="back-icon-btn"
                      onClick={onCloseMobileSheet}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>

                <div className="layers-stack">
                  {canvasObjects
                    .slice()
                    .reverse()
                    .map((obj, reverseIdx) => {
                      const trueIdx = canvasObjects.length - 1 - reverseIdx;
                      const isSelected = activeObject === obj;
                      const key = (obj as any).id || `layer-fallback-${trueIdx}`;

                      return (
                        <div
                          key={key}
                          className={`layer-row ${isSelected ? 'active' : ''}`}
                          onClick={() => selectLayerObject(obj)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') selectLayerObject(obj);
                          }}
                        >
                          <span className="layer-row-icon">{getLayerIcon(obj.type || '')}</span>
                          <span className="layer-row-name">{getLayerLabel(obj)}</span>
                          <div className="layer-row-actions">
                            <button
                              type="button"
                              className="mini-icon-btn"
                              onClick={(e) => moveLayerUp(obj, e)}
                              disabled={trueIdx === canvasObjects.length - 1}
                              title="Bring forward"
                              aria-label="Bring forward"
                            >
                              <ChevronUp size={13} />
                            </button>
                            <button
                              type="button"
                              className="mini-icon-btn"
                              onClick={(e) => moveLayerDown(obj, e)}
                              disabled={trueIdx === 0}
                              title="Send backward"
                              aria-label="Send backward"
                            >
                              <ChevronDown size={13} />
                            </button>
                            <button
                              type="button"
                              className="mini-icon-btn"
                              onClick={(e) => toggleLayerVisibility(obj, e)}
                              title={obj.visible ? 'Hide' : 'Show'}
                              aria-label={obj.visible ? 'Hide layer' : 'Show layer'}
                            >
                              {obj.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                            </button>
                            <button
                              type="button"
                              className={`mini-icon-btn ${!obj.selectable ? 'active' : ''}`}
                              onClick={(e) => toggleLayerLock(obj, e)}
                              title={!obj.selectable ? 'Unlock' : 'Lock'}
                              aria-label={!obj.selectable ? 'Unlock layer' : 'Lock layer'}
                            >
                              {!obj.selectable ? <Lock size={13} /> : <Unlock size={13} />}
                            </button>
                            <button
                              type="button"
                              className="mini-icon-btn danger"
                              onClick={(e) => deleteLayerObject(obj, e)}
                              title="Delete"
                              aria-label="Delete layer"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                  {canvasObjects.length === 0 && (
                    <div className="empty-box">
                      Nothing on the page yet. Start from the Text, Shapes, or Graphics tab.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
