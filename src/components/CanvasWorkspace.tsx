import React from 'react';
import { Minus, Plus, Maximize2, Type, Sparkles } from 'lucide-react';

interface CanvasWorkspaceProps {
  canvasContainerRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  showGrid: boolean;
  zoom: number;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  isEmpty: boolean;
  isBgTransparent: boolean;
  onQuickAddEnglish: () => void;
  onQuickAddDevanagari: () => void;
  onOpenGraphics: () => void;
}

export const CanvasWorkspace: React.FC<CanvasWorkspaceProps> = ({
  canvasContainerRef,
  canvasRef,
  showGrid,
  zoom,
  zoomIn,
  zoomOut,
  resetZoom,
  isEmpty,
  isBgTransparent,
  onQuickAddEnglish,
  onQuickAddDevanagari,
  onOpenGraphics,
}) => {
  return (
    <div className="canvas-area">
      <div className="canvas-stage">
        <div
          ref={canvasContainerRef}
          className={`canvas-page-frame ${isBgTransparent ? 'canvas-transparent-grid' : ''} ${
            showGrid ? 'canvas-visual-grid' : ''
          }`}
          style={{
            transform: `scale(${zoom})`,
          }}
        >
          <canvas ref={canvasRef} />
        </div>

        {/* Helpful non-blocking starter actions when canvas is blank */}
        {isEmpty && (
          <div className="empty-canvas-overlay">
            <div className="empty-canvas-card">
              <p className="empty-canvas-title">Start your sticker design</p>
              <p className="empty-canvas-sub">
                Double-click any text to edit it, or use the top bar to change fonts and colors.
              </p>
              <div className="empty-canvas-actions">
                <button type="button" className="btn-quick-start primary" onClick={onQuickAddEnglish}>
                  <Type size={15} />
                  <span>Add text</span>
                </button>
                <button type="button" className="btn-quick-start" onClick={onQuickAddDevanagari}>
                  <span className="dev-glyph">अ</span>
                  <span>नमस्ते (Hindi/Nepali)</span>
                </button>
                <button type="button" className="btn-quick-start" onClick={onOpenGraphics}>
                  <Sparkles size={15} />
                  <span>Stickers</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Canva-style floating zoom control in bottom-right */}
      <div className="zoom-floating-bar" aria-label="Zoom controls">
        <button type="button" className="zoom-btn" onClick={zoomOut} title="Zoom out" aria-label="Zoom out">
          <Minus size={14} />
        </button>
        <button
          type="button"
          className="zoom-readout"
          onClick={resetZoom}
          title="Fit page to screen"
        >
          {Math.round(zoom * 100)}%
        </button>
        <button type="button" className="zoom-btn" onClick={zoomIn} title="Zoom in" aria-label="Zoom in">
          <Plus size={14} />
        </button>
        <span className="zoom-sep" />
        <button type="button" className="zoom-btn fit" onClick={resetZoom} title="Fit to screen">
          <Maximize2 size={13} />
          <span>Fit</span>
        </button>
      </div>
    </div>
  );
};
