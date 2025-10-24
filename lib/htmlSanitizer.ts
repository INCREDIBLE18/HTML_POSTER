// Simple client-side HTML sanitizer
// Note: Using basic sanitization instead of DOMPurify for simplicity

/**
 * HtmlSanitizer - Responsible for sanitizing HTML content
 * Follows Single Responsibility Principle
 */
export class HtmlSanitizer {
  private static readonly ALLOWED_TAGS = [
    'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 
    'span', 'strong', 'em', 'img', 'a', 'ul', 'ol', 
    'li', 'br', 'hr', 'button'
  ];

  static sanitize(html: string): string {
    if (typeof window === 'undefined') {
      // Server-side fallback
      return html;
    }

    // Basic client-side sanitization
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    
    // Remove script tags and event handlers
    const scripts = tempDiv.querySelectorAll('script');
    scripts.forEach(script => script.remove());
    
    const elements = tempDiv.querySelectorAll('*');
    elements.forEach(element => {
      // Remove event handler attributes
      Array.from(element.attributes).forEach(attr => {
        if (attr.name.startsWith('on')) {
          element.removeAttribute(attr.name);
        }
      });
    });
    
    return tempDiv.innerHTML;
  }

  static sanitizeWithCustomConfig(html: string, config: any): string {
    // For now, use the basic sanitization
    return HtmlSanitizer.sanitize(html);
  }
}