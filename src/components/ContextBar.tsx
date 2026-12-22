import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Copy,
  Trash2,
  ChevronDown,
  Minus,
  Plus,
  Sparkles,
  SlidersHorizontal,
  FlipHorizontal2,
  FlipVertical2,
  ArrowUpToLine,
  ArrowDownToLine,
  ChevronUp,
  ChevronDown as ChevronDownIcon,
  Group,
  Ungroup,
  Grid3X3,
  Magnet,
  Maximize2,
  Layers,
} from 'lucide-react';
import { CANVAS_PRESETS } from '../hooks/useCanvas';

interface ContextBarProps {
  activeObject: fabric.Object | null;
  activeProperties: any;
  isFontDrawerOpen: boolean;
  onToggleFontDrawer: () => void;
  preset: string;
  setPreset: (preset: string) => void;
  customSize: { width: number; height: number } | null;
  applyCustomSize: (widthPx: number, heightPx: number) => void;
  canvasBgColor: string;
  updateCanvasBgColor: (color: string) => void;
  showGrid: boolean;
  setShowGrid: (show: boolean) => void;
  snapToGrid: boolean;
  setSnapToGrid: (snap: boolean) => void;
  updateSelectedProperty: (key: string, value: any) => Promise<void>;
  duplicateSelected: () => void;
  deleteSelected: () => void;
  alignSelected: (alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => void;
  bringForward: () => void;
  sendBackward: () => void;
  bringToFront: () => void;
  sendToBack: () => void;
  flipObject: (direction: 'horizontal' | 'vertical') => void;
  groupSelected: () => void;
  ungroupSelected: () => void;
}

type OpenPopover =
  | null
  | 'color'
  | 'outline'
  | 'effects'
  | 'position'
  | 'bg'
  | 'size';

const COLOR_PALETTE = [
  '#1e293b', '#000000', '#475569', '#94a3b8', '#e2e8f0', '#ffffff',
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#10b981', '#06b6d4',
  '#3b82f6', '#5b5bf0', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e',
];

const OUTLINE_COLORS = ['#ffffff', '#000000', '#f43f5e', '#f59e0b', '#10b981', '#5b5bf0'];

const BG_PRESETS = ['#ffffff', '#fffbeb', '#f1f5f9', '#fef2f2', '#eef2ff', '#1e293b'];

export const ContextBar: React.FC<ContextBarProps> = ({
  activeObject,
  activeProperties,
  isFontDrawerOpen,
  onToggleFontDrawer,
  preset,
  setPreset,
  customSize,
  applyCustomSize,
  canvasBgColor,
  updateCanvasBgColor,
  showGrid,
  setShowGrid,
  snapToGrid,
  setSnapToGrid,
  updateSelectedProperty,
  duplicateSelected,
  deleteSelected,
  alignSelected,
  bringForward,
  sendBackward,
  bringToFront,
  sendToBack,
  flipObject,
  groupSelected,
  ungroupSelected,
}) => {
  const [openPopover, setOpenPopover] = useState<OpenPopover>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const curWidth = customSize ? customSize.width : CANVAS_PRESETS[preset]?.width || 648;
  const curHeight = customSize ? customSize.height : CANVAS_PRESETS[preset]?.height || 888;

  const [customWidthIn, setCustomWidthIn] = useState((curWidth / 96).toFixed(2));
  const [customHeightIn, setCustomHeightIn] = useState((curHeight / 96).toFixed(2));

  useEffect(() => {
    setCustomWidthIn((curWidth / 96).toFixed(2));
    setCustomHeightIn((curHeight / 96).toFixed(2));
  }, [curWidth, curHeight]);

  // Close popover when selection changes
  useEffect(() => {
    setOpenPopover(null);
  }, [activeObject]);

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!openPopover) return;
    const handleClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [openPopover]);

  const toggle = (name: OpenPopover) => {
    setOpenPopover((prev) => (prev === name ? null : name));
  };

  const isText =
    activeProperties.type === 'textbox' ||
    activeProperties.type === 'i-text' ||
    activeProperties.type === 'text';

  const isImage = activeProperties.type === 'image';
  const isMulti = activeProperties.type === 'activeSelection';
  const outlineWidth = activeProperties.strokeWidth || 0;
  const isBgTransparent =
    canvasBgColor === 'transparent' || canvasBgColor === 'rgba(0,0,0,0)' || canvasBgColor === '';

  const handleOutlineChange = async (width: number) => {
    await updateSelectedProperty('strokeWidth', width);
    await updateSelectedProperty('strokeUniform', true);
    await updateSelectedProperty('paintFirst', 'stroke');
    await updateSelectedProperty('strokeLineJoin', 'round');
    await updateSelectedProperty('strokeLineCap', 'round');
    if (
      width > 0 &&
      (!activeProperties.stroke ||
        activeProperties.stroke === 'transparent' ||
        activeProperties.stroke === 'rgba(0,0,0,0)')
    ) {
      await updateSelectedProperty('stroke', '#ffffff');
    }
  };

  const cycleTextAlign = () => {
    const order: Array<'left' | 'center' | 'right' | 'justify'> = [
      'left',
      'center',
      'right',
      'justify',
    ];
    const current = activeProperties.textAlign || 'left';
    const next = order[(order.indexOf(current) + 1) % order.length];
    updateSelectedProperty('textAlign', next);
  };

  const renderAlignIcon = () => {
    switch (activeProperties.textAlign) {
      case 'center':
        return <AlignCenter size={16} />;
      case 'right':
        return <AlignRight size={16} />;
      case 'justify':
        return <AlignJustify size={16} />;
      default:
        return <AlignLeft size={16} />;
    }
  };

  const applyInches = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(customWidthIn);
    const h = parseFloat(customHeightIn);
    if (!Number.isNaN(w) && !Number.isNaN(h) && w > 0 && h > 0) {
      applyCustomSize(w * 96, h * 96);
      setOpenPopover(null);
    }
  };

  const currentFontLabel = (activeProperties.fontFamily || 'Poppins').replace(/['"]/g, '');

  const sizeLabel = customSize
    ? `Custom (${(curWidth / 96).toFixed(1)}" × ${(curHeight / 96).toFixed(1)}")`
    : `${(curWidth / 96).toFixed(2)}" × ${(curHeight / 96).toFixed(2)}"`;

  return (
    <div className="context-bar" ref={barRef}>
      {!activeObject ? (
        /* === PAGE CONTROLS (NOTHING SELECTED) === */
        <div className="context-bar-inner">
          <div className="context-group">
            <div className="popover-anchor">
              <button
                type="button"
                className={`ctx-btn ${openPopover === 'bg' ? 'active' : ''}`}
                onClick={() => toggle('bg')}
                title="Page background color"
              >
                <span
                  className={`color-swatch-sm ${isBgTransparent ? 'swatch-transparent' : ''}`}
                  style={isBgTransparent ? undefined : { backgroundColor: canvasBgColor }}
                />
                <span>Page color</span>
              </button>
              {openPopover === 'bg' && (
                <div className="ctx-popover">
                  <div className="popover-title">Page background</div>
                  <p className="popover-note">
                    SVG &amp; PNG exports stay transparent automatically for Cricut.
                  </p>
                  <div className="color-grid">
                    <button
                      type="button"
                      className={`swatch-btn swatch-transparent ${isBgTransparent ? 'selected' : ''}`}
                      onClick={() => updateCanvasBgColor('transparent')}
                      title="Transparent"
                      aria-label="Transparent background"
                    />
                    {BG_PRESETS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={`swatch-btn ${canvasBgColor === c ? 'selected' : ''}`}
                        style={{ backgroundColor: c }}
                        onClick={() => updateCanvasBgColor(c)}
                        aria-label={`Color ${c}`}
                      />
                    ))}
                  </div>
                  <div className="popover-row">
                    <label className="native-color-label">
                      <input
                        type="color"
                        value={isBgTransparent ? '#ffffff' : canvasBgColor}
                        onChange={(e) => updateCanvasBgColor(e.target.value)}
                      />
                      <span>Custom</span>
                    </label>
                    <input
                      type="text"
                      className="ctx-input"
                      value={canvasBgColor}
                      onChange={(e) => updateCanvasBgColor(e.target.value)}
                      aria-label="Hex background color"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="popover-anchor">
              <button
                type="button"
                className={`ctx-btn ${openPopover === 'size' ? 'active' : ''}`}
                onClick={() => toggle('size')}
                title="Change page size"
              >
                <Maximize2 size={14} />
                <span>{sizeLabel}</span>
                <ChevronDown size={13} />
              </button>
              {openPopover === 'size' && (
                <div className="ctx-popover wide">
                  <div className="popover-title">Page size</div>
                  <div className="preset-list">
                    {Object.values(CANVAS_PRESETS).map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        className={`preset-option ${!customSize && preset === p.name ? 'active' : ''}`}
                        onClick={() => {
                          setPreset(p.name);
                          setOpenPopover(null);
                        }}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <div className="dropdown-separator" />
                  <form onSubmit={applyInches} className="custom-size-form">
                    <div className="popover-title" style={{ marginBottom: 4 }}>
                      Custom size (inches)
                    </div>
                    <div className="popover-row">
                      <label className="mini-field">
                        <span>W (in)</span>
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="36"
                          className="ctx-input"
                          value={customWidthIn}
                          onChange={(e) => setCustomWidthIn(e.target.value)}
                        />
                      </label>
                      <label className="mini-field">
                        <span>H (in)</span>
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="36"
                          className="ctx-input"
                          value={customHeightIn}
                          onChange={(e) => setCustomHeightIn(e.target.value)}
                        />
                      </label>
                      <button type="submit" className="btn-apply-sm">
                        Apply
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>

          <div className="context-bar-right">
            <button
              type="button"
              className={`ctx-btn ${showGrid ? 'active' : ''}`}
              onClick={() => setShowGrid(!showGrid)}
              title="Toggle visual grid"
            >
              <Grid3X3 size={14} />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`ctx-btn ${snapToGrid ? 'active' : ''}`}
              onClick={() => setSnapToGrid(!snapToGrid)}
              title="Snap items to grid while dragging"
            >
              <Magnet size={14} />
              <span>Snap</span>
            </button>
          </div>
        </div>
      ) : (
        /* === SELECTED ELEMENT CONTROLS === */
        <div className="context-bar-inner">
          <div className="context-group">
            {isText && (
              <>
                <button
                  type="button"
                  className={`ctx-font-trigger ${isFontDrawerOpen ? 'active' : ''}`}
                  onClick={onToggleFontDrawer}
                  title="Browse & preview fonts on the left"
                >
                  <span
                    className="ctx-font-name"
                    style={{ fontFamily: `"${currentFontLabel}", sans-serif` }}
                  >
                    {currentFontLabel}
                  </span>
                  <ChevronDown size={14} />
                </button>

                <span className="ctx-divider" />

                <div className="font-size-stepper" aria-label="Font size">
                  <button
                    type="button"
                    className="stepper-btn"
                    onClick={() =>
                      updateSelectedProperty(
                        'fontSize',
                        Math.max(8, (activeProperties.fontSize || 32) - 2)
                      )
                    }
                    aria-label="Decrease font size"
                  >
                    <Minus size={13} />
                  </button>
                  <input
                    type="number"
                    className="stepper-input"
                    value={Math.round(activeProperties.fontSize || 32)}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val >= 6 && val <= 400) {
                        updateSelectedProperty('fontSize', val);
                      }
                    }}
                    aria-label="Font size"
                  />
                  <button
                    type="button"
                    className="stepper-btn"
                    onClick={() =>
                      updateSelectedProperty(
                        'fontSize',
                        Math.min(400, (activeProperties.fontSize || 32) + 2)
                      )
                    }
                    aria-label="Increase font size"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <span className="ctx-divider" />
              </>
            )}

            {/* Color fill button (Text, Shapes, Vector Graphics) */}
            {!isImage && !isMulti && (
              <div className="popover-anchor">
                <button
                  type="button"
                  className={`ctx-btn ${openPopover === 'color' ? 'active' : ''}`}
                  onClick={() => toggle('color')}
                  title={isText ? 'Text color' : 'Fill color'}
                >
                  {isText ? (
                    <span className="text-color-icon">
                      <span className="letter-a">A</span>
                      <span
                        className="color-bar"
                        style={{ backgroundColor: activeProperties.fill || '#1e293b' }}
                      />
                    </span>
                  ) : (
                    <>
                      <span
                        className="color-swatch-sm"
                        style={{ backgroundColor: activeProperties.fill || '#6366f1' }}
                      />
                      <span>Color</span>
                    </>
                  )}
                </button>
                {openPopover === 'color' && (
                  <div className="ctx-popover">
                    <div className="popover-title">{isText ? 'Text color' : 'Fill color'}</div>
                    <div className="color-grid">
                      {COLOR_PALETTE.map((c) => (
                        <button
                          key={c}
                          type="button"
                          className={`swatch-btn ${activeProperties.fill === c ? 'selected' : ''}`}
                          style={{ backgroundColor: c }}
                          onClick={() => updateSelectedProperty('fill', c)}
                          aria-label={`Set color ${c}`}
                        />
                      ))}
                    </div>
                    <div className="popover-row">
                      <label className="native-color-label">
                        <input
                          type="color"
                          value={
                            typeof activeProperties.fill === 'string' &&
                            activeProperties.fill.startsWith('#')
                              ? activeProperties.fill
                              : '#1e293b'
                          }
                          onChange={(e) => updateSelectedProperty('fill', e.target.value)}
                        />
                        <span>Picker</span>
                      </label>
                      <input
                        type="text"
                        className="ctx-input"
                        value={
                          typeof activeProperties.fill === 'string'
                            ? activeProperties.fill
                            : '#1e293b'
                        }
                        onChange={(e) => updateSelectedProperty('fill', e.target.value)}
                        aria-label="Hex fill color"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Bold / Italic / Underline / Align for Text */}
            {isText && (
              <>
                <button
                  type="button"
                  className={`ctx-icon-btn ${activeProperties.fontWeight === 'bold' ? 'active' : ''}`}
                  onClick={() =>
                    updateSelectedProperty(
                      'fontWeight',
                      activeProperties.fontWeight === 'bold' ? 'normal' : 'bold'
                    )
                  }
                  title="Bold"
                  aria-label="Bold"
                >
                  <Bold size={16} />
                </button>
                <button
                  type="button"
                  className={`ctx-icon-btn ${activeProperties.fontStyle === 'italic' ? 'active' : ''}`}
                  onClick={() =>
                    updateSelectedProperty(
                      'fontStyle',
                      activeProperties.fontStyle === 'italic' ? 'normal' : 'italic'
                    )
                  }
                  title="Italic"
                  aria-label="Italic"
                >
                  <Italic size={16} />
                </button>
                <button
                  type="button"
                  className={`ctx-icon-btn ${activeProperties.underline ? 'active' : ''}`}
                  onClick={() =>
                    updateSelectedProperty('underline', !activeProperties.underline)
                  }
                  title="Underline"
                  aria-label="Underline"
                >
                  <Underline size={16} />
                </button>
                <button
                  type="button"
                  className="ctx-icon-btn"
                  onClick={cycleTextAlign}
                  title={`Alignment: ${activeProperties.textAlign || 'left'} (click to cycle)`}
                  aria-label="Cycle text alignment"
                >
                  {renderAlignIcon()}
                </button>
              </>
            )}

            <span className="ctx-divider" />

            {/* Sticker Outline (Cricut Offset) */}
            {!isImage && !isMulti && (
              <div className="popover-anchor">
                <button
                  type="button"
                  className={`ctx-btn ${openPopover === 'outline' || outlineWidth > 0 ? 'active' : ''}`}
                  onClick={() => toggle('outline')}
                  title="Add a sticker border / outline for Cricut"
                >
                  <Sparkles size={14} />
                  <span>{outlineWidth > 0 ? `Outline ${outlineWidth}px` : 'Outline'}</span>
                </button>
                {openPopover === 'outline' && (
                  <div className="ctx-popover">
                    <div className="popover-title">Sticker outline (Cricut border)</div>
                    <p className="popover-note">
                      Starts at 0px. Drag up to add an outer border around your text or shape.
                    </p>
                    <div className="slider-row">
                      <input
                        type="range"
                        min={0}
                        max={40}
                        value={outlineWidth}
                        onChange={(e) => handleOutlineChange(Number(e.target.value))}
                      />
                      <span className="slider-readout">{outlineWidth}px</span>
                    </div>
                    {outlineWidth > 0 && (
                      <>
                        <div className="popover-subtitle">Outline color</div>
                        <div className="color-grid six">
                          {OUTLINE_COLORS.map((c) => (
                            <button
                              key={c}
                              type="button"
                              className={`swatch-btn ${activeProperties.stroke === c ? 'selected' : ''}`}
                              style={{ backgroundColor: c }}
                              onClick={() => updateSelectedProperty('stroke', c)}
                              aria-label={`Outline color ${c}`}
                            />
                          ))}
                        </div>
                        <div className="popover-row">
                          <label className="native-color-label">
                            <input
                              type="color"
                              value={activeProperties.stroke || '#ffffff'}
                              onChange={(e) => updateSelectedProperty('stroke', e.target.value)}
                            />
                            <span>Custom</span>
                          </label>
                          <button
                            type="button"
                            className="btn-link-muted"
                            onClick={() => handleOutlineChange(0)}
                          >
                            Remove outline
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Effects & Spacing */}
            <div className="popover-anchor">
              <button
                type="button"
                className={`ctx-btn ${openPopover === 'effects' ? 'active' : ''}`}
                onClick={() => toggle('effects')}
                title="Spacing, opacity, and shadow"
              >
                <SlidersHorizontal size={14} />
                <span>Effects</span>
              </button>
              {openPopover === 'effects' && (
                <div className="ctx-popover wide">
                  <div className="popover-title">Style &amp; effects</div>

                  {isText && (
                    <>
                      <div className="field-slider">
                        <div className="field-label-row">
                          <span>Letter spacing</span>
                          <span>{activeProperties.charSpacing || 0}</span>
                        </div>
                        <input
                          type="range"
                          min={-100}
                          max={400}
                          step={5}
                          value={activeProperties.charSpacing || 0}
                          onChange={(e) =>
                            updateSelectedProperty('charSpacing', Number(e.target.value))
                          }
                        />
                      </div>

                      <div className="field-slider">
                        <div className="field-label-row">
                          <span>Line height</span>
                          <span>{(activeProperties.lineHeight || 1.16).toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min={0.7}
                          max={2.4}
                          step={0.05}
                          value={activeProperties.lineHeight || 1.16}
                          onChange={(e) =>
                            updateSelectedProperty('lineHeight', Number(e.target.value))
                          }
                        />
                      </div>
                    </>
                  )}

                  <div className="field-slider">
                    <div className="field-label-row">
                      <span>Opacity</span>
                      <span>{Math.round((activeProperties.opacity ?? 1) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.05}
                      max={1}
                      step={0.05}
                      value={activeProperties.opacity ?? 1}
                      onChange={(e) => updateSelectedProperty('opacity', Number(e.target.value))}
                    />
                  </div>

                  <div className="dropdown-separator" />

                  <label className="switch-row">
                    <span>Drop shadow</span>
                    <input
                      type="checkbox"
                      checked={Boolean(activeProperties.hasShadow)}
                      onChange={(e) => updateSelectedProperty('shadowEnabled', e.target.checked)}
                    />
                  </label>

                  {activeProperties.hasShadow && (
                    <div className="shadow-controls">
                      <div className="field-slider">
                        <div className="field-label-row">
                          <span>Blur</span>
                          <span>{activeProperties.shadowBlur || 0}px</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={30}
                          value={activeProperties.shadowBlur || 0}
                          onChange={(e) =>
                            updateSelectedProperty('shadowBlur', Number(e.target.value))
                          }
                        />
                      </div>
                      <div className="popover-row">
                        <label className="mini-field">
                          <span>X</span>
                          <input
                            type="number"
                            className="ctx-input"
                            value={activeProperties.shadowOffsetX || 0}
                            onChange={(e) =>
                              updateSelectedProperty('shadowOffsetX', Number(e.target.value))
                            }
                          />
                        </label>
                        <label className="mini-field">
                          <span>Y</span>
                          <input
                            type="number"
                            className="ctx-input"
                            value={activeProperties.shadowOffsetY || 0}
                            onChange={(e) =>
                              updateSelectedProperty('shadowOffsetY', Number(e.target.value))
                            }
                          />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Position / Arrange */}
            <div className="popover-anchor">
              <button
                type="button"
                className={`ctx-btn ${openPopover === 'position' ? 'active' : ''}`}
                onClick={() => toggle('position')}
                title="Align, arrange layers, flip, rotate"
              >
                <Layers size={14} />
                <span>Position</span>
              </button>
              {openPopover === 'position' && (
                <div className="ctx-popover wide">
                  <div className="popover-title">Align to page</div>
                  <div className="btn-grid-3">
                    <button type="button" className="mini-btn" onClick={() => alignSelected('left')}>
                      Left
                    </button>
                    <button type="button" className="mini-btn" onClick={() => alignSelected('center')}>
                      Center
                    </button>
                    <button type="button" className="mini-btn" onClick={() => alignSelected('right')}>
                      Right
                    </button>
                    <button type="button" className="mini-btn" onClick={() => alignSelected('top')}>
                      Top
                    </button>
                    <button type="button" className="mini-btn" onClick={() => alignSelected('middle')}>
                      Middle
                    </button>
                    <button type="button" className="mini-btn" onClick={() => alignSelected('bottom')}>
                      Bottom
                    </button>
                  </div>

                  <div className="popover-subtitle">Layer order</div>
                  <div className="btn-grid-4">
                    <button type="button" className="mini-btn" onClick={bringToFront} title="Bring to front">
                      <ArrowUpToLine size={14} />
                    </button>
                    <button type="button" className="mini-btn" onClick={bringForward} title="Bring forward">
                      <ChevronUp size={14} />
                    </button>
                    <button type="button" className="mini-btn" onClick={sendBackward} title="Send backward">
                      <ChevronDownIcon size={14} />
                    </button>
                    <button type="button" className="mini-btn" onClick={sendToBack} title="Send to back">
                      <ArrowDownToLine size={14} />
                    </button>
                  </div>

                  <div className="popover-subtitle">Transform</div>
                  <div className="popover-row">
                    <button
                      type="button"
                      className="mini-btn flex-1"
                      onClick={() => flipObject('horizontal')}
                    >
                      <FlipHorizontal2 size={14} />
                      <span>Flip H</span>
                    </button>
                    <button
                      type="button"
                      className="mini-btn flex-1"
                      onClick={() => flipObject('vertical')}
                    >
                      <FlipVertical2 size={14} />
                      <span>Flip V</span>
                    </button>
                    <label className="mini-field" style={{ width: 68 }}>
                      <span>Rotate°</span>
                      <input
                        type="number"
                        className="ctx-input"
                        value={activeProperties.angle || 0}
                        onChange={(e) => updateSelectedProperty('angle', Number(e.target.value))}
                      />
                    </label>
                  </div>

                  {(activeProperties.type === 'group' || isMulti) && (
                    <>
                      <div className="dropdown-separator" />
                      {activeProperties.type === 'group' ? (
                        <button type="button" className="mini-btn full" onClick={ungroupSelected}>
                          <Ungroup size={14} />
                          <span>Ungroup items</span>
                        </button>
                      ) : (
                        <button type="button" className="mini-btn full" onClick={groupSelected}>
                          <Group size={14} />
                          <span>Group selected items</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="context-bar-right">
            <button
              type="button"
              className="ctx-icon-btn"
              onClick={duplicateSelected}
              title="Duplicate (Ctrl+D)"
              aria-label="Duplicate"
            >
              <Copy size={16} />
            </button>
            <button
              type="button"
              className="ctx-icon-btn danger"
              onClick={deleteSelected}
              title="Delete (Backspace)"
              aria-label="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
