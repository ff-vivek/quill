/**
 * Clean Paste Module for Banking Editor
 * Strips MS Word garbage while preserving formatting
 */
import Quill from 'quill';
import Delta from 'quill-delta';

const Clipboard = Quill.import('modules/clipboard') as any;

interface CleanPasteOptions {
  enabled: boolean;
  stripImages: boolean;
  convertImagesToPlaceholder: boolean;
  onPasteClean?: (originalSize: number, cleanedSize: number) => void;
}

export class CleanPasteModule extends Clipboard {
  static DEFAULTS: CleanPasteOptions = {
    enabled: true,
    stripImages: false,
    convertImagesToPlaceholder: true,
  };

  options: CleanPasteOptions;

  constructor(quill: any, options: Partial<CleanPasteOptions>) {
    super(quill, options);
    this.options = { ...CleanPasteModule.DEFAULTS, ...options };
  }

  /**
   * Override the normalizeHTML method to clean Word content
   */
  protected normalizeHTML(doc: Document): void {
    // First, call the parent's normalizer
    super.normalizeHTML(doc);
    
    // Then apply our custom cleaning
    this.cleanMSWordContent(doc);
    this.cleanGoogleDocsContent(doc);
    this.normalizeStyles(doc);
  }

  /**
   * Deep clean MS Word content
   */
  private cleanMSWordContent(doc: Document): void {
    // Check if this is MS Word content
    const isWordContent = 
      doc.documentElement.getAttribute('xmlns:w') === 'urn:schemas-microsoft-com:office:word' ||
      doc.documentElement.innerHTML.includes('urn:schemas-microsoft-com:office') ||
      doc.documentElement.innerHTML.includes('mso-') ||
      doc.documentElement.innerHTML.includes('MsoNormal');

    if (!isWordContent) return;

    // Remove Word-specific XML namespaces and elements
    this.removeWordXMLElements(doc);
    
    // Clean MsoNormal and other MS classes
    this.cleanMsoClasses(doc);
    
    // Clean up conditional comments
    this.removeConditionalComments(doc);
    
    // Clean up Word-specific styles
    this.cleanWordStyles(doc);
    
    // Handle Word lists
    this.convertWordLists(doc);
    
    // Handle images
    this.handleImages(doc);
    
    // Clean empty paragraphs
    this.cleanEmptyElements(doc);
  }

  /**
   * Remove Word XML elements (o:p, w:*, etc.)
   */
  private removeWordXMLElements(doc: Document): void {
    // Remove Office-specific elements
    const officeElements = doc.querySelectorAll(
      'o\\:p, o\\:smarttagtype, w\\:sdt, w\\:sdtpr, w\\:sdtcontent, ' +
      'xml, style, meta, link, title, head'
    );
    officeElements.forEach(el => {
      if (el.tagName.toLowerCase() === 'o:p') {
        // Replace o:p with its content
        const parent = el.parentNode;
        while (el.firstChild) {
          parent?.insertBefore(el.firstChild, el);
        }
      }
      el.remove();
    });

    // Remove elements with specific Word tags using XPath-like approach
    const wordTags = ['o:p', 'v:shapetype', 'v:shape', 'v:textbox', 'w:WordDocument'];
    wordTags.forEach(tag => {
      const elements = doc.getElementsByTagName(tag);
      while (elements.length > 0) {
        elements[0].remove();
      }
    });
  }

  /**
   * Clean MsoNormal and other MS-specific classes
   */
  private cleanMsoClasses(doc: Document): void {
    // Find all elements with Mso* classes
    const msoElements = doc.querySelectorAll('[class*="Mso"]');
    msoElements.forEach(el => {
      const element = el as HTMLElement;
      // Get all classes and filter out Mso ones
      const classes = element.className.split(' ')
        .filter(cls => !cls.startsWith('Mso') && cls.trim() !== '');
      
      if (classes.length === 0) {
        element.removeAttribute('class');
      } else {
        element.className = classes.join(' ');
      }
    });
  }

  /**
   * Remove conditional comments (<!--[if ...]> ... <![endif]-->)
   */
  private removeConditionalComments(doc: Document): void {
    const html = doc.body.innerHTML;
    
    // Remove IE conditional comments
    const cleaned = html
      .replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, '')
      .replace(/<!--\[if[\s\S]*?endif\]-->/gi, '')
      .replace(/<!\[if[\s\S]*?\]>/gi, '')
      .replace(/<!\[endif\]>/gi, '');
    
    doc.body.innerHTML = cleaned;
  }

  /**
   * Clean Word-specific inline styles
   */
  private cleanWordStyles(doc: Document): void {
    const elements = doc.querySelectorAll('[style]');
    
    elements.forEach(el => {
      const element = el as HTMLElement;
      const style = element.getAttribute('style') || '';
      
      // Parse and clean styles
      const cleanedStyles: string[] = [];
      const styleRules = style.split(';');
      
      styleRules.forEach(rule => {
        const trimmed = rule.trim();
        if (!trimmed) return;
        
        const [property] = trimmed.split(':').map(s => s.trim());
        
        // Skip Word-specific styles
        if (this.isWordSpecificStyle(property)) {
          return;
        }
        
        // Keep valid CSS properties
        if (this.isValidCSSProperty(property)) {
          cleanedStyles.push(trimmed);
        }
      });
      
      if (cleanedStyles.length > 0) {
        element.setAttribute('style', cleanedStyles.join('; '));
      } else {
        element.removeAttribute('style');
      }
    });
  }

  /**
   * Check if a style property is Word-specific
   */
  private isWordSpecificStyle(property: string): boolean {
    const wordStyles = [
      'mso-',
      'tab-stops',
      'panose-',
      'font-kerning',
      'text-justify-trim',
      'text-kashida-space',
      'text-combine-upright',
      'word-wrap',
      'word-break',
      'line-break',
      'layout-grid',
      'page-break',
      'punctuation-',
    ];
    
    return wordStyles.some(ws => property.toLowerCase().startsWith(ws));
  }

  /**
   * Check if a CSS property is valid for our purposes
   */
  private isValidCSSProperty(property: string): boolean {
    const validProperties = [
      'font-weight',
      'font-style',
      'font-size',
      'font-family',
      'color',
      'background-color',
      'background',
      'text-decoration',
      'text-align',
      'margin',
      'padding',
      'border',
      'width',
      'height',
    ];
    
    return validProperties.some(vp => property.toLowerCase().startsWith(vp));
  }

  /**
   * Convert Word list formatting to proper HTML lists
   */
  private convertWordLists(doc: Document): void {
    // Find paragraphs styled as list items
    const listItems = doc.querySelectorAll('[style*="mso-list"]');
    
    if (listItems.length === 0) return;
    
    // Group consecutive list items
    let currentList: HTMLElement | null = null;
    let previousElement: HTMLElement | null = null;
    
    listItems.forEach(item => {
      const element = item as HTMLElement;
      const style = element.getAttribute('style') || '';
      
      // Skip if marked to ignore
      if (style.includes('mso-list:Ignore')) {
        element.remove();
        return;
      }
      
      // Determine list type (bullet vs ordered)
      const isOrdered = style.includes('mso-list:l') && !style.includes('bullet');
      const listTag = isOrdered ? 'ol' : 'ul';
      
      // Create new list if needed
      if (!currentList || 
          (previousElement && !this.areAdjacent(previousElement, element))) {
        currentList = doc.createElement(listTag);
        element.parentNode?.insertBefore(currentList, element);
      }
      
      // Convert to li
      const li = doc.createElement('li');
      
      // Copy content
      while (element.firstChild) {
        li.appendChild(element.firstChild);
      }
      
      // Clean up list marker text (often the first text node is bullet/number)
      if (li.firstChild?.nodeType === Node.TEXT_NODE) {
        const text = li.firstChild.textContent || '';
        // Remove common list markers
        li.firstChild.textContent = text.replace(/^[\s\u00A0]*[·•○■□▪▫–—\d]+[\.\)\]]*\s*/u, '');
      }
      
      currentList.appendChild(li);
      previousElement = element;
      element.remove();
    });
  }

  /**
   * Check if two elements are adjacent siblings
   */
  private areAdjacent(el1: HTMLElement, el2: HTMLElement): boolean {
    return el1.nextElementSibling === el2;
  }

  /**
   * Handle images (strip or convert to placeholder)
   */
  private handleImages(doc: Document): void {
    const images = doc.querySelectorAll('img');
    
    images.forEach(img => {
      const src = img.getAttribute('src') || '';
      
      // Handle base64 images or file:// URLs
      if (src.startsWith('data:') || src.startsWith('file://')) {
        if (this.options.stripImages) {
          img.remove();
        } else if (this.options.convertImagesToPlaceholder) {
          // Replace with placeholder text
          const placeholder = doc.createElement('span');
          placeholder.textContent = '[Image]';
          placeholder.style.cssText = 'background: #f0f0f0; padding: 2px 8px; border-radius: 4px; color: #666;';
          img.parentNode?.replaceChild(placeholder, img);
        }
        // Otherwise keep the image (will be handled by uploader)
      }
    });
    
    // Remove VML images (Word's vector graphics)
    const vmlImages = doc.querySelectorAll('v\\:imagedata, v\\:fill');
    vmlImages.forEach(el => el.remove());
  }

  /**
   * Clean empty elements
   */
  private cleanEmptyElements(doc: Document): void {
    // Remove empty spans
    const emptySpans = doc.querySelectorAll('span:empty');
    emptySpans.forEach(span => span.remove());
    
    // Remove empty paragraphs (but keep ones with <br>)
    const paragraphs = doc.querySelectorAll('p');
    paragraphs.forEach(p => {
      if (!p.textContent?.trim() && !p.querySelector('br, img')) {
        // Keep at least one empty paragraph for spacing
        if (p.previousElementSibling?.tagName === 'P' || p.nextElementSibling?.tagName === 'P') {
          p.remove();
        }
      }
    });
    
    // Unwrap unnecessary nested elements
    const nestedElements = doc.querySelectorAll('span > span:only-child, div > div:only-child');
    nestedElements.forEach(el => {
      const parent = el.parentNode;
      if (parent && !el.hasAttribute('class') && !el.hasAttribute('style')) {
        while (el.firstChild) {
          parent.insertBefore(el.firstChild, el);
        }
        el.remove();
      }
    });
  }

  /**
   * Clean Google Docs content
   */
  private cleanGoogleDocsContent(doc: Document): void {
    const isGoogleDocs = doc.documentElement.innerHTML.includes('docs-internal-guid');
    
    if (!isGoogleDocs) return;
    
    // Remove Google Docs internal spans
    const gdocSpans = doc.querySelectorAll('[id*="docs-internal-guid"]');
    gdocSpans.forEach(span => {
      const parent = span.parentNode;
      while (span.firstChild) {
        parent?.insertBefore(span.firstChild, span);
      }
      span.remove();
    });
    
    // Clean up gdoc-specific styles
    const elements = doc.querySelectorAll('[style]');
    elements.forEach(el => {
      const element = el as HTMLElement;
      const style = element.getAttribute('style') || '';
      
      // Remove Google-specific properties
      const cleaned = style
        .replace(/font-variant-ligatures:\s*[^;]+;?/gi, '')
        .replace(/font-variant-caps:\s*[^;]+;?/gi, '')
        .replace(/font-variant-east-asian:\s*[^;]+;?/gi, '')
        .replace(/font-variant-position:\s*[^;]+;?/gi, '')
        .replace(/letter-spacing:\s*0px;?/gi, '')
        .replace(/-webkit-text-stroke-width:\s*[^;]+;?/gi, '')
        .trim();
      
      if (cleaned) {
        element.setAttribute('style', cleaned);
      } else {
        element.removeAttribute('style');
      }
    });
  }

  /**
   * Normalize remaining styles to ensure consistency
   */
  private normalizeStyles(doc: Document): void {
    // Convert font-weight numeric values to bold
    const boldElements = doc.querySelectorAll('[style*="font-weight"]');
    boldElements.forEach(el => {
      const element = el as HTMLElement;
      const style = element.style;
      const weight = style.fontWeight;
      
      if (weight && (parseInt(weight, 10) >= 600 || weight === 'bold')) {
        // Wrap in <strong> and remove style
        const strong = doc.createElement('strong');
        while (element.firstChild) {
          strong.appendChild(element.firstChild);
        }
        element.appendChild(strong);
        style.fontWeight = '';
      }
    });
    
    // Convert font-style: italic to <em>
    const italicElements = doc.querySelectorAll('[style*="font-style"]');
    italicElements.forEach(el => {
      const element = el as HTMLElement;
      const style = element.style;
      
      if (style.fontStyle === 'italic') {
        const em = doc.createElement('em');
        while (element.firstChild) {
          em.appendChild(element.firstChild);
        }
        element.appendChild(em);
        style.fontStyle = '';
      }
    });
    
    // Convert text-decoration: underline to <u>
    const underlineElements = doc.querySelectorAll('[style*="text-decoration"]');
    underlineElements.forEach(el => {
      const element = el as HTMLElement;
      const style = element.style;
      
      if (style.textDecoration?.includes('underline')) {
        const u = doc.createElement('u');
        while (element.firstChild) {
          u.appendChild(element.firstChild);
        }
        element.appendChild(u);
        style.textDecoration = '';
      }
    });
  }
}

export default CleanPasteModule;
