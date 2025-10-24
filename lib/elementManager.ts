import { EditableElement, ElementPosition } from '@/types/editor';

/**
 * ElementManager - Manages element operations
 * Follows Single Responsibility Principle and Open/Closed Principle
 */
export class ElementManager {
  private elements: Map<string, EditableElement> = new Map();
  private selectedElementId: string | null = null;

  /**
   * Adds an element to the manager
   */
  addElement(element: EditableElement): void {
    this.elements.set(element.id, element);
  }

  /**
   * Removes an element from the manager
   */
  removeElement(id: string): boolean {
    return this.elements.delete(id);
  }

  /**
   * Gets an element by ID
   */
  getElement(id: string): EditableElement | undefined {
    return this.elements.get(id);
  }

  /**
   * Gets all elements
   */
  getAllElements(): EditableElement[] {
    return Array.from(this.elements.values());
  }

  /**
   * Updates an element's position
   */
  updateElementPosition(id: string, position: ElementPosition): boolean {
    const element = this.elements.get(id);
    if (element) {
      element.position = position;
      return true;
    }
    return false;
  }

  /**
   * Updates an element's text content
   */
  updateElementText(id: string, textContent: string): boolean {
    const element = this.elements.get(id);
    if (element) {
      element.textContent = textContent;
      return true;
    }
    return false;
  }

  /**
   * Updates an element's attributes
   */
  updateElementAttributes(id: string, attributes: Record<string, string>): boolean {
    const element = this.elements.get(id);
    if (element) {
      element.attributes = { ...element.attributes, ...attributes };
      return true;
    }
    return false;
  }

  /**
   * Updates entire element with partial data
   */
  updateElement(id: string, updates: Partial<EditableElement>): boolean {
    const element = this.elements.get(id);
    if (!element) return false;
    
    Object.assign(element, updates);
    return true;
  }

  /**
   * Selects an element
   */
  selectElement(id: string): boolean {
    if (!this.elements.has(id)) return false;
    this.selectedElementId = id;
    return true;
  }

  /**
   * Clears selection
   */
  clearSelection(): void {
    this.selectedElementId = null;
  }

  /**
   * Clears all elements (alias for clear)
   */
  clearAll(): void {
    this.clear();
  }

  /**
   * Sets the selected element
   */
  setSelectedElement(id: string | null): void {
    this.selectedElementId = id;
  }

  /**
   * Gets the currently selected element
   */
  getSelectedElement(): EditableElement | null {
    if (this.selectedElementId) {
      return this.elements.get(this.selectedElementId) || null;
    }
    return null;
  }

  /**
   * Generates a unique ID for new elements
   */
  generateElementId(): string {
    return `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Clears all elements
   */
  clear(): void {
    this.elements.clear();
    this.selectedElementId = null;
  }
}