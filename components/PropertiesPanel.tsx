'use client';

import { EditableElement } from '@/types/editor';

interface PropertiesPanelProps {
  selectedElement: EditableElement | null;
  onElementUpdate: (id: string, updates: Partial<EditableElement>) => void;
}

/**
 * PropertiesPanel - Panel for editing selected element properties
 * Provides contextual editing based on element type
 */
export function PropertiesPanel({ selectedElement, onElementUpdate }: PropertiesPanelProps) {
  if (!selectedElement) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="text-2xl mb-2">📝</div>
          <p>Select an element to edit its properties</p>
        </div>
      </div>
    );
  }

  const updateAttribute = (key: string, value: string) => {
    onElementUpdate(selectedElement.id, {
      attributes: {
        ...selectedElement.attributes,
        [key]: value
      }
    });
  };

  const updateStyle = (property: string, value: string) => {
    onElementUpdate(selectedElement.id, {
      styles: {
        ...selectedElement.styles,
        [property]: value
      }
    });
  };

  const updatePosition = (axis: 'x' | 'y', value: number) => {
    onElementUpdate(selectedElement.id, {
      position: {
        ...selectedElement.position,
        [axis]: Math.max(0, Math.min(axis === 'x' ? 720 - selectedElement.dimensions.width : 720 - selectedElement.dimensions.height, value))
      }
    });
  };

  const updateDimensions = (dimension: 'width' | 'height', value: number) => {
    const maxWidth = 720 - selectedElement.position.x;
    const maxHeight = 720 - selectedElement.position.y;
    
    const maxValue = dimension === 'width' ? maxWidth : maxHeight;
    const constrainedValue = Math.max(10, Math.min(maxValue, value));
    
    onElementUpdate(selectedElement.id, {
      dimensions: {
        ...selectedElement.dimensions,
        [dimension]: constrainedValue
      }
    });
  };

  return (
    <div className="h-full overflow-y-auto p-4 space-y-6 bg-white text-gray-900">
      <div>
        <h3 className="text-lg font-semibold mb-3 capitalize text-gray-900">
          {selectedElement.type} Properties
        </h3>
      </div>

      {/* Content Properties */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-800">Content</h4>
        
        {(selectedElement.type === 'text' || selectedElement.type === 'heading' || selectedElement.type === 'button' || selectedElement.type === 'div') && (
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              Text Content
            </label>
            <textarea
              value={selectedElement.attributes.text || ''}
              onChange={(e) => updateAttribute('text', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              rows={3}
              placeholder="Enter text content..."
            />
          </div>
        )}

        {selectedElement.type === 'image' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Image Source URL
              </label>
              <input
                type="url"
                value={selectedElement.attributes.src || ''}
                onChange={(e) => updateAttribute('src', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">
                Alt Text
              </label>
              <input
                type="text"
                value={selectedElement.attributes.alt || ''}
                onChange={(e) => updateAttribute('alt', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="Describe the image..."
              />
            </div>
          </>
        )}

        {selectedElement.type === 'heading' && (
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              Heading Level
            </label>
            <select
              value={selectedElement.attributes.level || 'h1'}
              onChange={(e) => updateAttribute('level', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            >
              <option value="h1">H1 - Largest</option>
              <option value="h2">H2 - Large</option>
              <option value="h3">H3 - Medium</option>
              <option value="h4">H4 - Small</option>
            </select>
          </div>
        )}
      </div>

      {/* Position & Size */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-800">Position & Size</h4>
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">X Position</label>
            <input
              type="number"
              value={selectedElement.position.x}
              onChange={(e) => updatePosition('x', parseInt(e.target.value) || 0)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              min="0"
              max={720 - selectedElement.dimensions.width}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Y Position</label>
            <input
              type="number"
              value={selectedElement.position.y}
              onChange={(e) => updatePosition('y', parseInt(e.target.value) || 0)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              min="0"
              max={720 - selectedElement.dimensions.height}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Width</label>
            <input
              type="number"
              value={selectedElement.dimensions.width}
              onChange={(e) => updateDimensions('width', parseInt(e.target.value) || 1)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              min="1"
              max={720 - selectedElement.position.x}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">Height</label>
            <input
              type="number"
              value={selectedElement.dimensions.height}
              onChange={(e) => updateDimensions('height', parseInt(e.target.value) || 1)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              min="1"
              max={720 - selectedElement.position.y}
            />
          </div>
        </div>
      </div>

      {/* Styling */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-800">Styling</h4>
        
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Background Color</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={selectedElement.styles.backgroundColor || '#ffffff'}
              onChange={(e) => updateStyle('backgroundColor', e.target.value)}
              className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
            />
            <input
              type="text"
              value={selectedElement.styles.backgroundColor || ''}
              onChange={(e) => updateStyle('backgroundColor', e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              placeholder="transparent"
            />
          </div>
        </div>

        {(selectedElement.type === 'text' || selectedElement.type === 'heading' || selectedElement.type === 'button' || selectedElement.type === 'div') && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Text Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedElement.styles.color || '#000000'}
                  onChange={(e) => updateStyle('color', e.target.value)}
                  className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
                />
                <input
                  type="text"
                  value={selectedElement.styles.color || ''}
                  onChange={(e) => updateStyle('color', e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  placeholder="#000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Font Size</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={parseInt(selectedElement.styles.fontSize?.replace('px', '') || '16')}
                  onChange={(e) => updateStyle('fontSize', `${e.target.value}px`)}
                  className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  min="1"
                  max="200"
                />
                <span className="text-gray-600 text-sm">px</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Font Weight</label>
              <select
                value={selectedElement.styles.fontWeight || 'normal'}
                onChange={(e) => updateStyle('fontWeight', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="lighter">Lighter</option>
                <option value="100">100 - Thin</option>
                <option value="300">300 - Light</option>
                <option value="400">400 - Normal</option>
                <option value="500">500 - Medium</option>
                <option value="600">600 - Semi Bold</option>
                <option value="700">700 - Bold</option>
                <option value="900">900 - Black</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1">Text Align</label>
              <select
                value={selectedElement.styles.textAlign || 'left'}
                onChange={(e) => updateStyle('textAlign', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
                <option value="justify">Justify</option>
              </select>
            </div>
          </>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Border Radius</label>
          <input
            type="text"
            value={selectedElement.styles.borderRadius || ''}
            onChange={(e) => updateStyle('borderRadius', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            placeholder="0px"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-800 mb-1">Border</label>
          <input
            type="text"
            value={selectedElement.styles.border || ''}
            onChange={(e) => updateStyle('border', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            placeholder="1px solid #000000"
          />
        </div>
      </div>
    </div>
  );
}