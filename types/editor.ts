// Types for the HTML editor

export type ElementType = 'text' | 'image' | 'div' | 'button' | 'heading';

export interface EditableElement {
  id: string;
  type: ElementType;
  tagName?: string;
  textContent?: string;
  attributes: Record<string, any>;
  styles: Record<string, any>;
  position: {
    x: number;
    y: number;
  };
  dimensions: {
    width: number;
    height: number;
  };
}

export interface ElementPosition {
  x: number;
  y: number;
}

export interface ElementDimensions {
  width: number;
  height: number;
}

export interface ImportedHtml {
  content: string;
  sanitized: string;
}

export interface PropertiesPanelData {
  element: EditableElement | null;
  isEditing: boolean;
}