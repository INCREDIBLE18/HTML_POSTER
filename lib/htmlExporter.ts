import { EditableElement } from '@/types/editor';

/**
 * HtmlExporter - Exports edited content back to HTML
 * Follows Single Responsibility Principle
 */
export class HtmlExporter {
  /**
   * Exports elements back to HTML format
   */
  static exportToHtml(elements: EditableElement[], originalHtml?: string): string {
    const metadata = '<meta data-generated-by="editable-html-poster" />';
    
    // Create the basic structure
    const htmlDocument = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Edited HTML Poster</title>
  ${metadata}
  <style>
    body { margin: 0; padding: 0; font-family: sans-serif; }
    .poster-container {
      width: 720px;
      height: 720px;
      position: relative;
      overflow: hidden;
      background: #f3f4f6;
    }
    ${this.generateElementStyles(elements)}
  </style>
</head>
<body>
  <div class="poster-container">
    ${this.generateElementsHtml(elements)}
  </div>
</body>
</html>`;

    return htmlDocument;
  }

  /**
   * Generates CSS styles for all elements
   */
  private static generateElementStyles(elements: EditableElement[]): string {
    return elements.map(element => {
      const styles = this.convertStylesToCSS(element);
      return `#${element.id} { ${styles} }`;
    }).join('\n    ');
  }

  /**
   * Generates HTML for all elements
   */
  private static generateElementsHtml(elements: EditableElement[]): string {
    return elements.map(element => {
      const attributes = this.generateAttributesString(element);
      
      switch (element.type) {
        case 'image':
          return `<img ${attributes} />`;
        case 'heading':
          const level = element.attributes.level || 'h1';
          return `<${level} ${attributes}>${element.attributes.text || element.textContent || ''}</${level}>`;
        case 'button':
          return `<button ${attributes}>${element.attributes.text || element.textContent || ''}</button>`;
        case 'div':
          return `<div ${attributes}>${element.attributes.text || element.textContent || ''}</div>`;
        case 'text':
        default:
          return `<p ${attributes}>${element.attributes.text || element.textContent || ''}</p>`;
      }
    }).join('\n    ');
  }

  /**
   * Converts element properties to CSS string
   */
  private static convertStylesToCSS(element: EditableElement): string {
    const cssProperties: string[] = [];
    
    // Position
    cssProperties.push('position: absolute');
    cssProperties.push(`left: ${element.position.x}px`);
    cssProperties.push(`top: ${element.position.y}px`);
    
    // Dimensions
    if (element.dimensions.width) {
      cssProperties.push(`width: ${element.dimensions.width}px`);
    }
    if (element.dimensions.height && element.type !== 'image') {
      cssProperties.push(`height: ${element.dimensions.height}px`);
    }
    
    // Custom styles
    Object.entries(element.styles).forEach(([property, value]) => {
      if (!['position', 'left', 'top', 'width', 'height'].includes(property)) {
        cssProperties.push(`${property}: ${value}`);
      }
    });
    
    return cssProperties.join('; ');
  }

  /**
   * Generates attributes string for an element
   */
  private static generateAttributesString(element: EditableElement): string {
    const attributes: string[] = [`id="${element.id}"`];
    
    Object.entries(element.attributes).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'style') {
        attributes.push(`${key}="${value}"`);
      }
    });
    
    return attributes.join(' ');
  }

  /**
   * Downloads the HTML as a file
   */
  static downloadHtml(elements: EditableElement[], filename: string = 'edited-poster.html'): void {
    const html = this.exportToHtml(elements);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  }
}