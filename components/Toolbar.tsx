'use client';

import { EditableElement, ElementType } from '@/types/editor';

interface ToolbarProps {
  onAddElement: (type: ElementType) => void;
  onExportHtml: () => void;
  selectedElementId: string | null;
  onDeleteElement: (id: string) => void;
}

/**
 * Toolbar - Action buttons for adding elements and exporting
 * Provides quick access to common editing actions
 */
export function Toolbar({ onAddElement, onExportHtml, selectedElementId, onDeleteElement }: ToolbarProps) {
  const elementTypes: { type: ElementType; label: string; icon: string }[] = [
    { type: 'text', label: 'Text', icon: '📝' },
    { type: 'heading', label: 'Heading', icon: '📰' },
    { type: 'image', label: 'Image', icon: '🖼️' },
    { type: 'button', label: 'Button', icon: '🔘' },
    { type: 'div', label: 'Container', icon: '📦' }
  ];

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-gray-50 border-b border-gray-200">
      {/* Add Element Buttons */}
      <div className="flex gap-2">
        <span className="text-sm font-semibold text-gray-800 flex items-center mr-2">
          Add Element:
        </span>
        {elementTypes.map(({ type, label, icon }) => (
          <button
            key={type}
            onClick={() => onAddElement(type)}
            className="flex items-center gap-1 px-3 py-2 bg-white border border-gray-300 rounded-md hover:bg-blue-50 hover:border-blue-400 transition-colors text-sm text-gray-700 hover:text-blue-700"
            title={`Add ${label}`}
          >
            <span className="text-lg">{icon}</span>
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="h-8 w-px bg-gray-300 mx-2" />

      {/* Action Buttons */}
      <div className="flex gap-2">
        {selectedElementId && (
          <button
            onClick={() => onDeleteElement(selectedElementId)}
            className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
            title="Delete Selected Element"
          >
            🗑️ Delete
          </button>
        )}
        
        <button
          onClick={onExportHtml}
          className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
          title="Export as HTML"
        >
          💾 Export HTML
        </button>
      </div>
    </div>
  );
}