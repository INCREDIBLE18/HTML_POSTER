'use client';

import React, { useState, useRef, useCallback } from 'react';
import { EditableElement } from '@/types/editor';
import { ElementManager } from '@/lib/elementManager';
import clsx from 'clsx';

interface EditableCanvasProps {
  elements: EditableElement[];
  selectedElementId: string | null;
  onElementSelect: (id: string | null) => void;
  onElementUpdate: (id: string, updates: Partial<EditableElement>) => void;
  elementManager: ElementManager;
}

/**
 * EditableCanvas - 720x720 canvas for displaying and editing HTML elements
 * Handles drag, drop, selection, and positioning
 */
export function EditableCanvas({
  elements,
  selectedElementId,
  onElementSelect,
  onElementUpdate,
  elementManager
}: EditableCanvasProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((event: React.MouseEvent, elementId: string) => {
    event.preventDefault();
    event.stopPropagation();
    
    const element = elementManager.getElement(elementId);
    if (!element) return;

    onElementSelect(elementId);
    setIsDragging(true);

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = event.clientX - rect.left - element.position.x;
    const offsetY = event.clientY - rect.top - element.position.y;
    setDragOffset({ x: offsetX, y: offsetY });
  }, [elementManager, onElementSelect]);

  const handleMouseMove = useCallback((event: React.MouseEvent) => {
    if (!isDragging || !selectedElementId) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const element = elementManager.getElement(selectedElementId);
    if (!element) return;

    // Calculate new position with proper bounds checking
    const newX = Math.max(0, Math.min(720 - element.dimensions.width, event.clientX - rect.left - dragOffset.x));
    const newY = Math.max(0, Math.min(720 - element.dimensions.height, event.clientY - rect.top - dragOffset.y));

    elementManager.updateElementPosition(selectedElementId, { x: newX, y: newY });
    onElementUpdate(selectedElementId, {
      position: { x: newX, y: newY }
    });
  }, [isDragging, selectedElementId, elementManager, onElementUpdate, dragOffset]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  const handleCanvasClick = useCallback((event: React.MouseEvent) => {
    // If clicking on the canvas background, deselect all elements
    if (event.target === event.currentTarget) {
      onElementSelect(null);
    }
  }, [onElementSelect]);

  const renderElement = (element: EditableElement) => {
    const isSelected = element.id === selectedElementId;
    const isDraggingThis = isDragging && isSelected;

    const style: React.CSSProperties = {
      position: 'absolute',
      left: element.position.x,
      top: element.position.y,
      width: element.dimensions.width,
      height: element.dimensions.height,
      ...element.styles,
      cursor: 'move',
      userSelect: 'none'
    };

    const commonProps = {
      key: element.id,
      style,
      className: clsx(
        'absolute border-2 border-transparent',
        isSelected && 'selected-element',
        isDraggingThis && 'dragging'
      ),
      onMouseDown: (e: React.MouseEvent) => handleMouseDown(e, element.id)
    };

    switch (element.type) {
      case 'text':
        return (
          <div {...commonProps}>
            {element.attributes.text || 'Text Element'}
          </div>
        );

      case 'image':
        return (
          <img
            {...commonProps}
            src={element.attributes.src || 'https://via.placeholder.com/200x200?text=Image'}
            alt={element.attributes.alt || 'Image'}
            draggable={false}
          />
        );

      case 'div':
        return (
          <div {...commonProps}>
            {element.attributes.text || ''}
          </div>
        );

      case 'button':
        return (
          <button
            {...commonProps}
            type="button"
            disabled
          >
            {element.attributes.text || 'Button'}
          </button>
        );

      case 'heading':
        const HeadingTag = (element.attributes.level === 'h2' ? 'h2' : 
                           element.attributes.level === 'h3' ? 'h3' : 
                           element.attributes.level === 'h4' ? 'h4' : 'h1') as 'h1' | 'h2' | 'h3' | 'h4';
        return React.createElement(HeadingTag, commonProps, element.attributes.text || 'Heading');

      default:
        return (
          <div {...commonProps}>
            Unknown Element
          </div>
        );
    }
  };

  return (
    <div className="relative">
      <div
        ref={canvasRef}
        className="stage-container relative bg-white border-2 border-gray-300"
        style={{ width: 720, height: 720, overflow: 'hidden' }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleCanvasClick}
      >
        {elements.map(renderElement)}
        
        {/* Grid overlay for better positioning */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, #000 1px, transparent 1px),
              linear-gradient(to bottom, #000 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>
      
      {/* Canvas info */}
      <div className="mt-2 text-xs text-gray-500 text-center">
        720 × 720 Canvas • {elements.length} element{elements.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}