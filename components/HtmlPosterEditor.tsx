'use client';

import { useState, useCallback } from 'react';
import { EditableElement, ElementType, ImportedHtml } from '@/types/editor';
import { ElementManager } from '@/lib/elementManager';
import { HtmlParser } from '@/lib/htmlParser';
import { HtmlExporter } from '@/lib/htmlExporter';
import { HtmlSanitizer } from '@/lib/htmlSanitizer';

import { HtmlImport } from '@/components/HtmlImport';
import { EditableCanvas } from '@/components/EditableCanvas';
import { PropertiesPanel } from '@/components/PropertiesPanel';
import { Toolbar } from '@/components/Toolbar';

/**
 * HtmlPosterEditor - Main component orchestrating the HTML poster editing experience
 * Integrates all components and manages state using SOLID principles
 */
export function HtmlPosterEditor() {
  const [elements, setElements] = useState<EditableElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [elementManager] = useState(() => new ElementManager());
  const [hasImportedHtml, setHasImportedHtml] = useState(false);

  const handleHtmlImported = useCallback(async (importedHtml: ImportedHtml) => {
    try {
      // Sanitize the HTML
      const sanitized = HtmlSanitizer.sanitize(importedHtml.content);
      
      // Parse HTML to elements
      const parsedElements = HtmlParser.parseHtmlToElements(sanitized);
      
      // Clear existing elements and add new ones
      elementManager.clearAll();
      parsedElements.forEach((element: EditableElement) => {
        elementManager.addElement(element);
      });
      
      setElements([...parsedElements]);
      setSelectedElementId(null);
      setHasImportedHtml(true);
    } catch (error) {
      console.error('Error processing imported HTML:', error);
      alert('Error processing HTML. Please check your content and try again.');
    }
  }, [elementManager]);

  const handleElementSelect = useCallback((id: string | null) => {
    if (id) {
      elementManager.selectElement(id);
    } else {
      elementManager.clearSelection();
    }
    setSelectedElementId(id);
  }, [elementManager]);

  const handleElementUpdate = useCallback((id: string, updates: Partial<EditableElement>) => {
    const success = elementManager.updateElement(id, updates);
    if (success) {
      const updatedElements = elementManager.getAllElements();
      setElements([...updatedElements]);
    }
  }, [elementManager]);

  const handleAddElement = useCallback((type: ElementType) => {
    // Calculate a good starting position that doesn't overlap with existing elements
    const existingElements = elementManager.getAllElements();
    let startX = 50;
    let startY = 50;
    
    // Simple positioning logic to avoid overlap
    if (existingElements.length > 0) {
      startX = 50 + (existingElements.length * 20) % 300;
      startY = 50 + Math.floor(existingElements.length / 15) * 40;
    }
    
    const defaultDims = getDefaultDimensions(type);
    
    // Ensure element fits within canvas
    startX = Math.min(startX, 720 - defaultDims.width);
    startY = Math.min(startY, 720 - defaultDims.height);

    const newElement: EditableElement = {
      id: `${type}-${Date.now()}`,
      type,
      attributes: getDefaultAttributes(type),
      styles: getDefaultStyles(type),
      position: { x: startX, y: startY },
      dimensions: defaultDims
    };

    elementManager.addElement(newElement);
    setElements([...elementManager.getAllElements()]);
    setSelectedElementId(newElement.id);
    setHasImportedHtml(true);
  }, [elementManager]);

  const handleDeleteElement = useCallback((id: string) => {
    const success = elementManager.removeElement(id);
    if (success) {
      setElements([...elementManager.getAllElements()]);
      if (selectedElementId === id) {
        setSelectedElementId(null);
      }
    }
  }, [elementManager, selectedElementId]);

  const handleExportHtml = useCallback(() => {
    try {
      const allElements = elementManager.getAllElements();
      HtmlExporter.downloadHtml(allElements);
    } catch (error) {
      console.error('Error exporting HTML:', error);
      alert('Error exporting HTML. Please try again.');
    }
  }, [elementManager]);

  const selectedElement = selectedElementId ? elementManager.getElement(selectedElementId) || null : null;

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">
          HTML Poster Editor
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Import HTML, edit visually, and export your poster
        </p>
      </div>

      {/* Toolbar */}
      <Toolbar
        onAddElement={handleAddElement}
        onExportHtml={handleExportHtml}
        selectedElementId={selectedElementId}
        onDeleteElement={handleDeleteElement}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Import or Canvas */}
        <div className="flex-1 flex flex-col">
          {!hasImportedHtml ? (
            /* Import Panel */
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="max-w-md w-full">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🎨</div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Import HTML to Get Started
                  </h2>
                  <p className="text-gray-600">
                    Upload an HTML file or paste HTML content to begin editing your poster
                  </p>
                </div>
                <HtmlImport onHtmlImported={handleHtmlImported} />
              </div>
            </div>
          ) : (
            /* Canvas Panel */
            <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
              <EditableCanvas
                elements={elements}
                selectedElementId={selectedElementId}
                onElementSelect={handleElementSelect}
                onElementUpdate={handleElementUpdate}
                elementManager={elementManager}
              />
            </div>
          )}
        </div>

        {/* Right Panel - Properties (only show when HTML is imported) */}
        {hasImportedHtml && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Properties</h3>
            </div>
            <div className="flex-1 overflow-hidden">
              <PropertiesPanel
                selectedElement={selectedElement}
                onElementUpdate={handleElementUpdate}
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div>
            {hasImportedHtml ? (
              <>Canvas: 720×720 • Elements: {elements.length}</>
            ) : (
              'Ready to import HTML'
            )}
          </div>
          <div>
            HTML Poster Editor v1.0
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions for default element properties
function getDefaultAttributes(type: ElementType): Record<string, any> {
  switch (type) {
    case 'text':
      return { text: 'New Text Element' };
    case 'heading':
      return { text: 'New Heading', level: 'h1' };
    case 'image':
      return { 
        src: 'https://via.placeholder.com/200x200?text=Image',
        alt: 'New Image'
      };
    case 'button':
      return { text: 'Click Me' };
    case 'div':
      return { text: 'Container' };
    default:
      return {};
  }
}

function getDefaultStyles(type: ElementType): Record<string, any> {
  const baseStyles = {
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '0px',
    padding: '8px'
  };

  switch (type) {
    case 'text':
    case 'div':
      return {
        ...baseStyles,
        fontSize: '16px',
        color: '#000000',
        fontWeight: 'normal',
        textAlign: 'left'
      };
    case 'heading':
      return {
        ...baseStyles,
        fontSize: '24px',
        color: '#000000',
        fontWeight: 'bold',
        textAlign: 'left'
      };
    case 'button':
      return {
        ...baseStyles,
        fontSize: '14px',
        color: '#ffffff',
        backgroundColor: '#3b82f6',
        borderRadius: '6px',
        padding: '12px 24px',
        textAlign: 'center',
        fontWeight: '500'
      };
    case 'image':
      return {
        ...baseStyles,
        objectFit: 'cover'
      };
    default:
      return baseStyles;
  }
}

function getDefaultDimensions(type: ElementType): { width: number; height: number } {
  switch (type) {
    case 'text':
    case 'div':
      return { width: 200, height: 50 };
    case 'heading':
      return { width: 250, height: 60 };
    case 'image':
      return { width: 150, height: 150 };
    case 'button':
      return { width: 120, height: 40 };
    default:
      return { width: 100, height: 40 };
  }
}