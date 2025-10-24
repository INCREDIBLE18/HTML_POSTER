import { EditableElement, ElementType } from '@/types/editor';

/**
 * HtmlParser - Parses HTML content into manageable elements
 * Follows Single Responsibility Principle
 */
export class HtmlParser {
  /**
   * Parses HTML string into EditableElement objects
   */
  static parseHtmlToElements(htmlString: string): EditableElement[] {
    if (typeof window === 'undefined') {
      return [];
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const elements: EditableElement[] = [];

    const processElement = (element: Element, index: number): EditableElement | null => {
      if (element.nodeType !== Node.ELEMENT_NODE) {
        return null;
      }

      const rect = element.getBoundingClientRect();
      const computedStyle = window.getComputedStyle(element);
      
      const editableElement: EditableElement = {
        id: element.id || `parsed-element-${index}`,
        type: this.getElementType(element.tagName.toLowerCase()),
        tagName: element.tagName.toLowerCase(),
        textContent: element.textContent || '',
        attributes: this.extractAttributes(element),
        styles: this.extractStyles(computedStyle),
        position: {
          x: parseFloat(computedStyle.left) || 0,
          y: parseFloat(computedStyle.top) || 0,
        },
        dimensions: {
          width: parseFloat(computedStyle.width) || rect.width || 100,
          height: parseFloat(computedStyle.height) || rect.height || 20,
        },
      };

      return editableElement;
    };

    // Find all meaningful elements
    const allElements = doc.querySelectorAll('*');
    allElements.forEach((element, index) => {
      if (this.isEditableElement(element)) {
        const editableElement = processElement(element, index);
        if (editableElement) {
          elements.push(editableElement);
        }
      }
    });

    return elements;
  }

  /**
   * Determines if an element should be editable
   */
  private static isEditableElement(element: Element): boolean {
    const tagName = element.tagName.toLowerCase();
    const editableTags = ['div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span', 'img', 'a'];
    return editableTags.includes(tagName);
  }

  /**
   * Gets the element type for categorization
   */
  private static getElementType(tagName: string): ElementType {
    switch (tagName) {
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        return 'heading';
      case 'img':
        return 'image';
      case 'button':
        return 'button';
      case 'div':
        return 'div';
      case 'p':
      case 'span':
      default:
        return 'text';
    }
  }

  /**
   * Extracts all attributes from an element
   */
  private static extractAttributes(element: Element): Record<string, string> {
    const attributes: Record<string, string> = {};
    for (let i = 0; i < element.attributes.length; i++) {
      const attr = element.attributes[i];
      attributes[attr.name] = attr.value;
    }
    return attributes;
  }

  /**
   * Extracts relevant styles from computed style
   */
  private static extractStyles(computedStyle: CSSStyleDeclaration): Record<string, string> {
    const relevantStyles = [
      'position', 'top', 'left', 'right', 'bottom',
      'width', 'height', 'margin', 'padding',
      'font-size', 'font-weight', 'font-family',
      'color', 'background-color', 'border',
      'border-radius', 'z-index', 'opacity'
    ];

    const styles: Record<string, string> = {};
    relevantStyles.forEach(prop => {
      const value = computedStyle.getPropertyValue(prop);
      if (value && value !== 'auto' && value !== 'normal') {
        styles[prop] = value;
      }
    });

    return styles;
  }
}