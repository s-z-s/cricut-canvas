import React, { useEffect, useRef, useState } from 'react';
import {
  Undo2,
  Redo2,
  Download,
  FolderOpen,
  Scissors,
  FileCode2,
  Image as ImageIcon,
  FileImage,
  FileText,
  Save,
  ChevronDown,
} from 'lucide-react';

interface ToolbarProps {
  projectName: string;
  setProjectName: (name: string) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  hasObjects: boolean;
  handleExport: (type: 'svg' | 'png' | 'jpg' | 'pdf' | 'json', name: string) => void;
  handleImportJSON: (json: string) => void;
  onNotify: (msg: string) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  projectName,
  setProjectName,
  undo,
  redo,
  canUndo,
  canRedo,
  hasObjects,
  handleExport,
  handleImportJSON,
  onNotify,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleFileImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        handleImportJSON(result);
        onNotify(`Opened "${file.name}"`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const runExport = (type: 'svg' | 'png' | 'jpg' | 'pdf' | 'json', label: string) => {
    const safeName = projectName.trim() || 'sticker-design';
    handleExport(type, safeName);
    setMenuOpen(false);
    onNotify(`Downloaded ${safeName}.${type} (${label})`);
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <div className="brand-mark" aria-hidden="true">
          <Scissors size={16} />
        </div>
        <input
          type="text"
          className="project-name-input"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="Untitled sticker"
          aria-label="Project name"
          title="Click to rename"
        />
        <span className="header-divider" />
        <div className="header-icon-group">
          <button
            type="button"
            className="icon-btn"
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            <Undo2 size={18} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
          >
            <Redo2 size={18} />
          </button>
        </div>
      </div>

      <div className="header-right">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => fileInputRef.current?.click()}
          title="Open a saved project (.json)"
        >
          <FolderOpen size={16} />
          <span>Open</span>
        </button>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          accept=".json"
          onChange={handleFileImportChange}
        />

        <div className="popover-anchor" ref={menuRef}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
          >
            <Download size={16} />
            <span>Download</span>
            <ChevronDown size={14} className={menuOpen ? 'rotate-180' : ''} />
          </button>

          {menuOpen && (
            <div className="dropdown-menu download-menu" role="menu">
              <div className="dropdown-section-label">Best for Cricut</div>

              <button
                type="button"
                className="download-option"
                onClick={() => runExport('svg', 'Cricut SVG')}
                disabled={!hasObjects}
                role="menuitem"
              >
                <span className="download-option-icon svg">
                  <FileCode2 size={16} />
                </span>
                <span className="download-option-text">
                  <strong>
                    SVG <span className="tag-pill">Cut</span>
                  </strong>
                  <span>No background, cropped tight to art</span>
                </span>
              </button>

              <button
                type="button"
                className="download-option"
                onClick={() => runExport('png', '300 DPI PNG')}
                disabled={!hasObjects}
                role="menuitem"
              >
                <span className="download-option-icon png">
                  <ImageIcon size={16} />
                </span>
                <span className="download-option-text">
                  <strong>
                    PNG <span className="tag-pill teal">Print Then Cut</span>
                  </strong>
                  <span>Transparent, crisp 300 DPI</span>
                </span>
              </button>

              <div className="dropdown-separator" />
              <div className="dropdown-section-label">Other formats</div>

              <button
                type="button"
                className="download-option"
                onClick={() => runExport('jpg', 'JPG')}
                role="menuitem"
              >
                <span className="download-option-icon">
                  <FileImage size={16} />
                </span>
                <span className="download-option-text">
                  <strong>JPG</strong>
                  <span>Flat image with white background</span>
                </span>
              </button>

              <button
                type="button"
                className="download-option"
                onClick={() => runExport('pdf', 'Printable PDF')}
                role="menuitem"
              >
                <span className="download-option-icon">
                  <FileText size={16} />
                </span>
                <span className="download-option-text">
                  <strong>PDF</strong>
                  <span>Full sheet for home printing</span>
                </span>
              </button>

              <div className="dropdown-separator" />

              <button
                type="button"
                className="download-option"
                onClick={() => runExport('json', 'Editable Project')}
                role="menuitem"
              >
                <span className="download-option-icon">
                  <Save size={16} />
                </span>
                <span className="download-option-text">
                  <strong>Save project (.json)</strong>
                  <span>Reopen later to keep editing</span>
                </span>
              </button>

              {!hasObjects && (
                <p className="dropdown-hint">
                  Add text or a graphic to enable SVG/PNG export.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
