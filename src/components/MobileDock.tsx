import React, { useEffect, useState } from 'react';
import {
  Type,
  Shapes,
  Sparkles,
  Upload as UploadIcon,
  PenTool,
  Layers,
  Maximize2,
  X,
  Check,
  Edit3,
  Palette,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  SlidersHorizontal,
  Copy,
  Trash2,
  Minus,
  Plus,
  FlipHorizontal2,
  FlipVertical2,
  ArrowUpToLine,
  ArrowDownToLine,
  ChevronUp,
  ChevronDown,
  Group,
  Ungroup,
  Grid3X3,
  Magnet,
} from 'lucide-react';
import { CANVAS_PRESETS } from '../hooks/useCanvas';
import type { TabType } from './Sidebar';

export type MobileEditSheet =
  | null
  | 'editText'
  | 'size'
  | 'color'
  | 'format'
  | 'outline'
  | 'effects'
  | 'position'
  | 'page';

interface MobileDockProps {
  activeObject: fabric.Object | null;
  activeProperties: any;
  activeTab: TabType;
  isAddSheetOpen: boolean;
  isFontDrawerOpen: boolean;
  editSheet: MobileEditSheet;
  setEditSheet: (sheet: MobileEditSheet) => void;
  onSelectAddTab: (tab: TabType) => void;
  onOpenFontDrawer: () => void;
  onDeselect: () => void;
  canvasObjectsCount: number;
  preset: string;
  setPreset: (preset: string) => void;
  customSize: { width: number; height: number } | null;
  applyCustomSize: (w: number, h: number) => void;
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

const COLOR_PALETTE = [
  '#1e293b', '#000000', '#475569', '#94a3b8', '#e2e8f0', '#ffffff',
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#10b981', '#06b6d4',
  '#3b82f6', '#5b5bf0', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e',
];

const OUTLINE_COLORS = ['#ffffff', '#000000', '#f43f5e', '#f59e0b', '#10b981', '#5b5bf0'];
const BG_PRESETS = ['#ffffff', '#fffbeb', '#f1f5f9', '#fef2f2', '#eef2ff', '#1e293b'];

export const MobileDock: React.FC<MobileDockProps> = ({
  activeObject,
  activeProperties,
  activeTab,
  isAddSheetOpen,
  isFontDrawerOpen,
  editSheet,
  setEditSheet,
  onSelectAddTab,
  onOpenFontDrawer,
  onDeselect,
  canvasObjectsCount,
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
  const curWidth = customSize ? customSize.width : CANVAS_PRESETS[preset]?.width || 648;
  const curHeight = customSize ? customSize.height : CANVAS_PRESETS[preset]?.height || 888;
  const [customWidthIn, setCustomWidthIn] = useState((curWidth / 96).toFixed(2));
  const [customHeightIn, setCustomHeightIn] = useState((curHeight / 96).toFixed(2));

  useEffect(() => {
    setCustomWidthIn((curWidth / 96).toFixed(2));
    setCustomHeightIn((curHeight / 96).toFixed(2));
  }, [curWidth, curHeight]);

  const isText =
    activeProperties.type === 'textbox' ||
    activeProperties.type === 'i-text' ||
    activeProperties.type === 'text';
  const isImage = activeProperties.type === 'image';
  const isMulti = activeProperties.type === 'activeSelection';
  const outlineWidth = activeProperties.strokeWidth || 0;
  const isBgTransparent =
    canvasBgColor === 'transparent' || canvasBgColor === 'rgba(0,0,0,0)' || canvasBgColor === '';

  const toggleSheet = (sheet: MobileEditSheet) => {
    setEditSheet(editSheet === sheet ? null : sheet);
  };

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

  const applyInches = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(customWidthIn);
    const h = parseFloat(customHeightIn);
    if (!Number.isNaN(w) && !Number.isNaN(h) && w > 0 && h > 0) {
      applyCustomSize(w * 96, h * 96);
      setEditSheet(null);
    }
  };

  const sheetTitle: Record<Exclude<MobileEditSheet, null>, string> = {
    editText: 'Edit text',
    size: 'Font size',
    color: isText ? 'Text color' : 'Fill color',
    format: 'Format & align',
    outline: 'Sticker outline',
    effects: 'Effects & spacing',
    position: 'Position & layers',
    page: 'Page settings',
  };

  return (
    <>
      {/* Slide-up Edit Bottom Sheet (leaves top half of canvas visible!) */}
      {editSheet && (
        <div className="mobile-sheet" role="dialog" aria-label={sheetTitle[editSheet]}>
          <div className="sheet-handle-bar">
            <span className="sheet-handle" />
          </div>
          <div className="sheet-header">
            <h3>{sheetTitle[editSheet]}</h3>
            <button
              type="button"
              className="back-icon-btn"
              onClick={() => setEditSheet(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <div className="sheet-body">
            {editSheet === 'editText' && isText && (
              <div className="mobile-sheet-stack">
                <textarea
                  className="mobile-textarea"
                  rows={3}
                  style={
                    activeProperties.fontFamily
                      ? { fontFamily: `"${String(activeProperties.fontFamily).replace(/['"]/g, '')}", sans-serif` }
                      : undefined
                  }
                  value={activeProperties.text || ''}
                  onChange={(e) => updateSelectedProperty('text', e.target.value)}
                  placeholder="Type your text (English or नेपाली)..."
                  autoFocus
                />
                <div className="chip-row">
                  {['नमस्ते', 'शुभ विवाह', 'शुभकामना', 'धन्यवाद', 'Happy Birthday'].map((phrase) => (
                    <button
                      key={phrase}
                      type="button"
                      className="sample-chip"
                      onClick={() => updateSelectedProperty('text', phrase)}
                    >
                      {phrase}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {editSheet === 'size' && isText && (
              <div className="mobile-sheet-stack">
                <div className="mobile-stepper-row">
                  <button
                    type="button"
                    className="mobile-step-btn"
                    onClick={() =>
                      updateSelectedProperty(
                        'fontSize',
                        Math.max(8, (activeProperties.fontSize || 32) - 4)
                      )
                    }
                    aria-label="Decrease font size"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="mobile-step-val">
                    {Math.round(activeProperties.fontSize || 32)}px
                  </span>
                  <button
                    type="button"
                    className="mobile-step-btn"
                    onClick={() =>
                      updateSelectedProperty(
                        'fontSize',
                        Math.min(300, (activeProperties.fontSize || 32) + 4)
                      )
                    }
                    aria-label="Increase font size"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <input
                  type="range"
                  className="mobile-range"
                  min={10}
                  max={180}
                  value={Math.round(activeProperties.fontSize || 32)}
                  onChange={(e) => updateSelectedProperty('fontSize', Number(e.target.value))}
                />
              </div>
            )}

            {editSheet === 'color' && !isImage && !isMulti && (
              <div className="mobile-sheet-stack">
                <div className="color-grid mobile-color-grid">
                  {COLOR_PALETTE.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`swatch-btn mobile-swatch ${activeProperties.fill === c ? 'selected' : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => updateSelectedProperty('fill', c)}
                      aria-label={`Color ${c}`}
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
                    <span>Custom picker</span>
                  </label>
                  <input
                    type="text"
                    className="ctx-input mobile-input"
                    value={
                      typeof activeProperties.fill === 'string' ? activeProperties.fill : '#1e293b'
                    }
                    onChange={(e) => updateSelectedProperty('fill', e.target.value)}
                    aria-label="Hex color"
                  />
                </div>
              </div>
            )}

            {editSheet === 'format' && isText && (
              <div className="mobile-sheet-stack">
                <div className="mobile-btn-row">
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${activeProperties.fontWeight === 'bold' ? 'active' : ''}`}
                    onClick={() =>
                      updateSelectedProperty(
                        'fontWeight',
                        activeProperties.fontWeight === 'bold' ? 'normal' : 'bold'
                      )
                    }
                  >
                    <Bold size={18} />
                    <span>Bold</span>
                  </button>
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${activeProperties.fontStyle === 'italic' ? 'active' : ''}`}
                    onClick={() =>
                      updateSelectedProperty(
                        'fontStyle',
                        activeProperties.fontStyle === 'italic' ? 'normal' : 'italic'
                      )
                    }
                  >
                    <Italic size={18} />
                    <span>Italic</span>
                  </button>
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${activeProperties.underline ? 'active' : ''}`}
                    onClick={() =>
                      updateSelectedProperty('underline', !activeProperties.underline)
                    }
                  >
                    <Underline size={18} />
                    <span>Line</span>
                  </button>
                </div>
                <div className="mobile-btn-row">
                  {(
                    [
                      { id: 'left', icon: <AlignLeft size={18} />, label: 'Left' },
                      { id: 'center', icon: <AlignCenter size={18} />, label: 'Center' },
                      { id: 'right', icon: <AlignRight size={18} />, label: 'Right' },
                      { id: 'justify', icon: <AlignJustify size={18} />, label: 'Justify' },
                    ] as const
                  ).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      className={`mobile-toggle-btn ${activeProperties.textAlign === a.id ? 'active' : ''}`}
                      onClick={() => updateSelectedProperty('textAlign', a.id)}
                      aria-label={`Align ${a.label}`}
                    >
                      {a.icon}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {editSheet === 'outline' && !isImage && !isMulti && (
              <div className="mobile-sheet-stack">
                <div className="field-label-row">
                  <span>Cricut border thickness</span>
                  <strong>{outlineWidth}px</strong>
                </div>
                <input
                  type="range"
                  className="mobile-range"
                  min={0}
                  max={40}
                  value={outlineWidth}
                  onChange={(e) => handleOutlineChange(Number(e.target.value))}
                />
                {outlineWidth > 0 && (
                  <>
                    <div className="popover-subtitle">Outline color</div>
                    <div className="color-grid six">
                      {OUTLINE_COLORS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          className={`swatch-btn mobile-swatch ${activeProperties.stroke === c ? 'selected' : ''}`}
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

            {editSheet === 'effects' && (
              <div className="mobile-sheet-stack">
                {isText && (
                  <>
                    <div className="field-slider">
                      <div className="field-label-row">
                        <span>Letter spacing</span>
                        <strong>{activeProperties.charSpacing || 0}</strong>
                      </div>
                      <input
                        type="range"
                        className="mobile-range"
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
                        <strong>{(activeProperties.lineHeight || 1.16).toFixed(2)}</strong>
                      </div>
                      <input
                        type="range"
                        className="mobile-range"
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
                    <strong>{Math.round((activeProperties.opacity ?? 1) * 100)}%</strong>
                  </div>
                  <input
                    type="range"
                    className="mobile-range"
                    min={0.05}
                    max={1}
                    step={0.05}
                    value={activeProperties.opacity ?? 1}
                    onChange={(e) => updateSelectedProperty('opacity', Number(e.target.value))}
                  />
                </div>
                <label className="switch-row" style={{ padding: '6px 0' }}>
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
                        className="mobile-range"
                        min={0}
                        max={30}
                        value={activeProperties.shadowBlur || 0}
                        onChange={(e) =>
                          updateSelectedProperty('shadowBlur', Number(e.target.value))
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {editSheet === 'position' && (
              <div className="mobile-sheet-stack">
                <div className="popover-subtitle">Align to page</div>
                <div className="btn-grid-3">
                  {(['left', 'center', 'right', 'top', 'middle', 'bottom'] as const).map((dir) => (
                    <button
                      key={dir}
                      type="button"
                      className="mini-btn mobile-mini-btn"
                      onClick={() => alignSelected(dir)}
                    >
                      {dir.charAt(0).toUpperCase() + dir.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="popover-subtitle">Layer order</div>
                <div className="btn-grid-4">
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn"
                    onClick={bringToFront}
                    aria-label="Bring to front"
                  >
                    <ArrowUpToLine size={16} />
                  </button>
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn"
                    onClick={bringForward}
                    aria-label="Bring forward"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn"
                    onClick={sendBackward}
                    aria-label="Send backward"
                  >
                    <ChevronDown size={16} />
                  </button>
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn"
                    onClick={sendToBack}
                    aria-label="Send to back"
                  >
                    <ArrowDownToLine size={16} />
                  </button>
                </div>
                <div className="popover-subtitle">Flip &amp; rotate</div>
                <div className="popover-row">
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn flex-1"
                    onClick={() => flipObject('horizontal')}
                  >
                    <FlipHorizontal2 size={15} />
                    <span>Flip H</span>
                  </button>
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn flex-1"
                    onClick={() => flipObject('vertical')}
                  >
                    <FlipVertical2 size={15} />
                    <span>Flip V</span>
                  </button>
                  <label className="mini-field" style={{ width: 72 }}>
                    <span>Rotate°</span>
                    <input
                      type="number"
                      className="ctx-input mobile-input"
                      value={activeProperties.angle || 0}
                      onChange={(e) => updateSelectedProperty('angle', Number(e.target.value))}
                    />
                  </label>
                </div>
                {(activeProperties.type === 'group' || isMulti) && (
                  <button
                    type="button"
                    className="mini-btn mobile-mini-btn full"
                    onClick={activeProperties.type === 'group' ? ungroupSelected : groupSelected}
                  >
                    {activeProperties.type === 'group' ? (
                      <>
                        <Ungroup size={15} />
                        <span>Ungroup items</span>
                      </>
                    ) : (
                      <>
                        <Group size={15} />
                        <span>Group selected</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {editSheet === 'page' && (
              <div className="mobile-sheet-stack">
                <div className="popover-subtitle">Page background</div>
                <div className="color-grid" style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}>
                  <button
                    type="button"
                    className={`swatch-btn mobile-swatch swatch-transparent ${isBgTransparent ? 'selected' : ''}`}
                    onClick={() => updateCanvasBgColor('transparent')}
                    aria-label="Transparent background"
                  />
                  {BG_PRESETS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`swatch-btn mobile-swatch ${canvasBgColor === c ? 'selected' : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => updateCanvasBgColor(c)}
                      aria-label={`Page color ${c}`}
                    />
                  ))}
                </div>
                <div className="mobile-btn-row">
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${showGrid ? 'active' : ''}`}
                    onClick={() => setShowGrid(!showGrid)}
                  >
                    <Grid3X3 size={16} />
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    className={`mobile-toggle-btn ${snapToGrid ? 'active' : ''}`}
                    onClick={() => setSnapToGrid(!snapToGrid)}
                  >
                    <Magnet size={16} />
                    <span>Snap</span>
                  </button>
                </div>
                <div className="popover-subtitle">Page size</div>
                <div className="preset-list">
                  {Object.values(CANVAS_PRESETS).map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      className={`preset-option ${!customSize && preset === p.name ? 'active' : ''}`}
                      onClick={() => setPreset(p.name)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <form onSubmit={applyInches} className="popover-row">
                  <label className="mini-field">
                    <span>W (in)</span>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="36"
                      className="ctx-input mobile-input"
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
                      className="ctx-input mobile-input"
                      value={customHeightIn}
                      onChange={(e) => setCustomHeightIn(e.target.value)}
                    />
                  </label>
                  <button type="submit" className="btn-apply-sm" style={{ height: 36 }}>
                    Apply
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fixed Bottom Navigation / Edit Dock */}
      <nav
        className={`mobile-dock ${activeObject ? 'edit-mode' : ''}`}
        aria-label={activeObject ? 'Edit selected item' : 'Add items'}
      >
        {!activeObject ? (
          <>
            {(
              [
                { id: 'text', label: 'Text', icon: <Type size={20} /> },
                { id: 'shapes', label: 'Shapes', icon: <Shapes size={20} /> },
                { id: 'graphics', label: 'Stickers', icon: <Sparkles size={20} /> },
                { id: 'uploads', label: 'Uploads', icon: <UploadIcon size={20} /> },
                { id: 'draw', label: 'Draw', icon: <PenTool size={20} /> },
                {
                  id: 'layers',
                  label: canvasObjectsCount > 0 ? `Layers (${canvasObjectsCount})` : 'Layers',
                  icon: <Layers size={20} />,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`dock-btn ${isAddSheetOpen && !isFontDrawerOpen && activeTab === tab.id ? 'active' : ''}`}
                onClick={() => onSelectAddTab(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
            <button
              type="button"
              className={`dock-btn ${editSheet === 'page' ? 'active' : ''}`}
              onClick={() => toggleSheet('page')}
            >
              <Maximize2 size={20} />
              <span>Page</span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="dock-btn done-pill"
              onClick={onDeselect}
              aria-label="Done editing"
            >
              <Check size={18} />
              <span>Done</span>
            </button>

            {isText && (
              <>
                <button
                  type="button"
                  className={`dock-btn ${editSheet === 'editText' ? 'active' : ''}`}
                  onClick={() => toggleSheet('editText')}
                >
                  <Edit3 size={20} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className={`dock-btn ${isFontDrawerOpen ? 'active' : ''}`}
                  onClick={onOpenFontDrawer}
                >
                  <Type size={20} />
                  <span>Font</span>
                </button>
                <button
                  type="button"
                  className={`dock-btn ${editSheet === 'size' ? 'active' : ''}`}
                  onClick={() => toggleSheet('size')}
                >
                  <span className="dock-num-badge">{Math.round(activeProperties.fontSize || 32)}</span>
                  <span>Size</span>
                </button>
              </>
            )}

            {!isImage && !isMulti && (
              <button
                type="button"
                className={`dock-btn ${editSheet === 'color' ? 'active' : ''}`}
                onClick={() => toggleSheet('color')}
              >
                <Palette size={20} />
                <span>Color</span>
              </button>
            )}

            {isText && (
              <button
                type="button"
                className={`dock-btn ${editSheet === 'format' ? 'active' : ''}`}
                onClick={() => toggleSheet('format')}
              >
                <Bold size={20} />
                <span>Format</span>
              </button>
            )}

            {!isImage && !isMulti && (
              <button
                type="button"
                className={`dock-btn ${editSheet === 'outline' || outlineWidth > 0 ? 'active' : ''}`}
                onClick={() => toggleSheet('outline')}
              >
                <Sparkles size={20} />
                <span>{outlineWidth > 0 ? `${outlineWidth}px` : 'Outline'}</span>
              </button>
            )}

            <button
              type="button"
              className={`dock-btn ${editSheet === 'effects' ? 'active' : ''}`}
              onClick={() => toggleSheet('effects')}
            >
              <SlidersHorizontal size={20} />
              <span>Effects</span>
            </button>

            <button
              type="button"
              className={`dock-btn ${editSheet === 'position' ? 'active' : ''}`}
              onClick={() => toggleSheet('position')}
            >
              <Layers size={20} />
              <span>Position</span>
            </button>

            <button type="button" className="dock-btn" onClick={duplicateSelected}>
              <Copy size={20} />
              <span>Copy</span>
            </button>

            <button type="button" className="dock-btn danger" onClick={deleteSelected}>
              <Trash2 size={20} />
              <span>Delete</span>
            </button>
          </>
        )}
      </nav>
    </>
  );
};
