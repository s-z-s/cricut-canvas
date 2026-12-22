import { useState, useEffect, useCallback } from 'react';
import { useCanvas } from './hooks/useCanvas';
import { useIsMobile } from './hooks/useIsMobile';
import { Toolbar } from './components/Toolbar';
import { ContextBar } from './components/ContextBar';
import { Sidebar, type TabType } from './components/Sidebar';
import { CanvasWorkspace } from './components/CanvasWorkspace';
import { MobileDock, type MobileEditSheet } from './components/MobileDock';

function App() {
  const [projectName, setProjectName] = useState('My Cricut Sticker');
  const [activeTab, setActiveTab] = useState<TabType>('text');
  const [isFontDrawerOpen, setIsFontDrawerOpen] = useState(false);
  const [isMobileAddOpen, setIsMobileAddOpen] = useState(false);
  const [mobileEditSheet, setMobileEditSheet] = useState<MobileEditSheet>(null);
  const [toast, setToast] = useState<string | null>(null);

  const isMobile = useIsMobile();
  const canvasProps = useCanvas();

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const isTextSelected =
    canvasProps.activeProperties.type === 'textbox' ||
    canvasProps.activeProperties.type === 'i-text' ||
    canvasProps.activeProperties.type === 'text';

  // Close font drawer when switching from text to a non-text object
  useEffect(() => {
    if (canvasProps.activeObject && !isTextSelected && isFontDrawerOpen) {
      setIsFontDrawerOpen(false);
    }
  }, [canvasProps.activeObject, isTextSelected, isFontDrawerOpen]);

  // Close edit sheets cleanly when selection changes or clears on mobile
  useEffect(() => {
    if (!canvasProps.activeObject && mobileEditSheet && mobileEditSheet !== 'page') {
      setMobileEditSheet(null);
    }
    if (canvasProps.activeObject && mobileEditSheet === 'page') {
      setMobileEditSheet(null);
    }
    if (canvasProps.activeObject && isMobileAddOpen) {
      setIsMobileAddOpen(false);
    }
  }, [canvasProps.activeObject]);

  // Bind keyboard shortcuts (Undo, Redo, Delete, Duplicate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          (activeEl as any).contentEditable === 'true')
      ) {
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        const activeObj = canvasProps.canvas?.getActiveObject();
        if (activeObj && (activeObj as any).isEditing) return;
        canvasProps.deleteSelected();
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && e.shiftKey) {
        e.preventDefault();
        canvasProps.redo();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        canvasProps.undo();
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        canvasProps.redo();
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        canvasProps.duplicateSelected();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canvasProps]);

  const isBgTransparent =
    canvasProps.canvasBgColor === 'transparent' ||
    canvasProps.canvasBgColor === 'rgba(0,0,0,0)' ||
    canvasProps.canvasBgColor === '';

  const handleMobileSelectAddTab = (tab: TabType) => {
    setMobileEditSheet(null);
    setIsFontDrawerOpen(false);
    if (isMobileAddOpen && activeTab === tab) {
      setIsMobileAddOpen(false);
    } else {
      setActiveTab(tab);
      setIsMobileAddOpen(true);
    }
  };

  const handleMobileOpenFontDrawer = () => {
    setMobileEditSheet(null);
    setIsMobileAddOpen(false);
    setIsFontDrawerOpen((prev) => !prev);
  };

  const isAnyMobileSheetOpen = isMobile && (isMobileAddOpen || isFontDrawerOpen || Boolean(mobileEditSheet));

  return (
    <div className={`app-shell ${isAnyMobileSheetOpen ? 'mobile-sheet-open' : ''}`}>
      <Toolbar
        projectName={projectName}
        setProjectName={setProjectName}
        undo={canvasProps.undo}
        redo={canvasProps.redo}
        canUndo={canvasProps.canUndo}
        canRedo={canvasProps.canRedo}
        hasObjects={canvasProps.canvasObjects.length > 0}
        handleExport={canvasProps.handleExport}
        handleImportJSON={canvasProps.handleImportJSON}
        onNotify={notify}
      />

      <div className="workspace-body">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsFontDrawerOpen(false);
          }}
          isFontDrawerOpen={isFontDrawerOpen}
          onCloseFontDrawer={() => setIsFontDrawerOpen(false)}
          onOpenFontDrawer={() => {
            setMobileEditSheet(null);
            setIsMobileAddOpen(false);
            setIsFontDrawerOpen(true);
          }}
          isMobile={isMobile}
          isMobileSheetOpen={isMobileAddOpen}
          onCloseMobileSheet={() => setIsMobileAddOpen(false)}
          canvas={canvasProps.canvas}
          activeObject={canvasProps.activeObject}
          activeProperties={canvasProps.activeProperties}
          canvasObjects={canvasProps.canvasObjects}
          addText={canvasProps.addText}
          addShape={canvasProps.addShape}
          addGraphicFromSVGString={canvasProps.addGraphicFromSVGString}
          addImageFromURL={canvasProps.addImageFromURL}
          updateSelectedProperty={canvasProps.updateSelectedProperty}
          onNotify={notify}
        />

        <div className="editor-column">
          {!isMobile && (
            <ContextBar
              activeObject={canvasProps.activeObject}
              activeProperties={canvasProps.activeProperties}
              isFontDrawerOpen={isFontDrawerOpen}
              onToggleFontDrawer={() => setIsFontDrawerOpen((prev) => !prev)}
              preset={canvasProps.preset}
              setPreset={canvasProps.setPreset}
              customSize={canvasProps.customSize}
              applyCustomSize={canvasProps.applyCustomSize}
              canvasBgColor={canvasProps.canvasBgColor}
              updateCanvasBgColor={canvasProps.updateCanvasBgColor}
              showGrid={canvasProps.showGrid}
              setShowGrid={canvasProps.setShowGrid}
              snapToGrid={canvasProps.snapToGrid}
              setSnapToGrid={canvasProps.setSnapToGrid}
              updateSelectedProperty={canvasProps.updateSelectedProperty}
              duplicateSelected={canvasProps.duplicateSelected}
              deleteSelected={canvasProps.deleteSelected}
              alignSelected={canvasProps.alignSelected}
              bringForward={canvasProps.bringForward}
              sendBackward={canvasProps.sendBackward}
              bringToFront={canvasProps.bringToFront}
              sendToBack={canvasProps.sendToBack}
              flipObject={canvasProps.flipObject}
              groupSelected={canvasProps.groupSelected}
              ungroupSelected={canvasProps.ungroupSelected}
            />
          )}

          <CanvasWorkspace
            canvasContainerRef={canvasProps.canvasContainerRef}
            canvasRef={canvasProps.canvasRef}
            showGrid={canvasProps.showGrid}
            zoom={canvasProps.zoom}
            zoomIn={canvasProps.zoomIn}
            zoomOut={canvasProps.zoomOut}
            resetZoom={canvasProps.resetZoom}
            isEmpty={canvasProps.canvasObjects.length === 0}
            isBgTransparent={isBgTransparent}
            onQuickAddEnglish={() =>
              canvasProps.addText('Your Text', {
                fontSize: 48,
                fontWeight: 'bold',
                name: 'Your Text',
              })
            }
            onQuickAddDevanagari={() =>
              canvasProps.addText('नमस्ते', {
                fontSize: 64,
                fontFamily: 'Kalam',
                name: 'नमस्ते',
              })
            }
            onOpenGraphics={() => {
              setIsFontDrawerOpen(false);
              setMobileEditSheet(null);
              setActiveTab('graphics');
              if (isMobile) setIsMobileAddOpen(true);
            }}
          />
        </div>
      </div>

      {isMobile && (
        <MobileDock
          activeObject={canvasProps.activeObject}
          activeProperties={canvasProps.activeProperties}
          activeTab={activeTab}
          isAddSheetOpen={isMobileAddOpen}
          isFontDrawerOpen={isFontDrawerOpen}
          editSheet={mobileEditSheet}
          setEditSheet={(sheet) => {
            if (sheet) {
              setIsMobileAddOpen(false);
              setIsFontDrawerOpen(false);
            }
            setMobileEditSheet(sheet);
          }}
          onSelectAddTab={handleMobileSelectAddTab}
          onOpenFontDrawer={handleMobileOpenFontDrawer}
          onDeselect={() => {
            setMobileEditSheet(null);
            setIsFontDrawerOpen(false);
            canvasProps.deselectAll();
          }}
          canvasObjectsCount={canvasProps.canvasObjects.length}
          preset={canvasProps.preset}
          setPreset={canvasProps.setPreset}
          customSize={canvasProps.customSize}
          applyCustomSize={canvasProps.applyCustomSize}
          canvasBgColor={canvasProps.canvasBgColor}
          updateCanvasBgColor={canvasProps.updateCanvasBgColor}
          showGrid={canvasProps.showGrid}
          setShowGrid={canvasProps.setShowGrid}
          snapToGrid={canvasProps.snapToGrid}
          setSnapToGrid={canvasProps.setSnapToGrid}
          updateSelectedProperty={canvasProps.updateSelectedProperty}
          duplicateSelected={canvasProps.duplicateSelected}
          deleteSelected={canvasProps.deleteSelected}
          alignSelected={canvasProps.alignSelected}
          bringForward={canvasProps.bringForward}
          sendBackward={canvasProps.sendBackward}
          bringToFront={canvasProps.bringToFront}
          sendToBack={canvasProps.sendToBack}
          flipObject={canvasProps.flipObject}
          groupSelected={canvasProps.groupSelected}
          ungroupSelected={canvasProps.ungroupSelected}
        />
      )}

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
