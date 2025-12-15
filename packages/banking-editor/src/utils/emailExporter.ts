/**
 * Email Exporter Utility
 * Converts Quill HTML output to email-safe inline styles
 * Compatible with Outlook, Gmail, and other email clients
 */

export interface EmailExportOptions {
  // Base styles
  baseFontFamily?: string;
  baseFontSize?: string;
  baseLineHeight?: string;
  baseColor?: string;
  
  // Link styles
  linkColor?: string;
  linkUnderline?: boolean;
  
  // Table styles
  tableBorder?: string;
  tableCellPadding?: string;
  
  // Content width
  maxWidth?: string;
  
  // Strip track changes
  acceptSuggestions?: boolean;
  stripComments?: boolean;
  
  // Include wrapper
  wrapInTable?: boolean;
  backgroundColor?: string;
}

const DEFAULT_OPTIONS: EmailExportOptions = {
  baseFontFamily: 'Arial, Helvetica, sans-serif',
  baseFontSize: '14px',
  baseLineHeight: '1.5',
  baseColor: '#333333',
  linkColor: '#0066cc',
  linkUnderline: true,
  tableBorder: '1px solid #dddddd',
  tableCellPadding: '8px',
  maxWidth: '600px',
  acceptSuggestions: true,
  stripComments: true,
  wrapInTable: true,
  backgroundColor: '#ffffff',
};

// CSS styles that map to inline styles
const STYLE_MAP: Record<string, Record<string, string>> = {
  // Block elements
  'p': {
    'margin': '0 0 16px 0',
    'padding': '0',
  },
  'h1': {
    'margin': '0 0 16px 0',
    'padding': '0',
    'font-size': '32px',
    'font-weight': 'bold',
    'line-height': '1.2',
  },
  'h2': {
    'margin': '0 0 14px 0',
    'padding': '0',
    'font-size': '24px',
    'font-weight': 'bold',
    'line-height': '1.3',
  },
  'h3': {
    'margin': '0 0 12px 0',
    'padding': '0',
    'font-size': '20px',
    'font-weight': 'bold',
    'line-height': '1.4',
  },
  'h4': {
    'margin': '0 0 10px 0',
    'padding': '0',
    'font-size': '16px',
    'font-weight': 'bold',
    'line-height': '1.4',
  },
  'blockquote': {
    'margin': '0 0 16px 0',
    'padding': '10px 20px',
    'border-left': '4px solid #dddddd',
    'background-color': '#f9f9f9',
  },
  'pre': {
    'margin': '0 0 16px 0',
    'padding': '16px',
    'background-color': '#f4f4f4',
    'border-radius': '4px',
    'overflow-x': 'auto',
    'font-family': 'Consolas, Monaco, monospace',
    'font-size': '13px',
    'white-space': 'pre-wrap',
  },
  'ul': {
    'margin': '0 0 16px 0',
    'padding': '0 0 0 30px',
  },
  'ol': {
    'margin': '0 0 16px 0',
    'padding': '0 0 0 30px',
  },
  'li': {
    'margin': '0 0 8px 0',
    'padding': '0',
  },
  'table': {
    'border-collapse': 'collapse',
    'width': '100%',
    'margin': '0 0 16px 0',
  },
  'th': {
    'text-align': 'left',
    'font-weight': 'bold',
    'background-color': '#f4f4f4',
  },
  'td': {
    'vertical-align': 'top',
  },
  
  // Inline elements
  'strong': {
    'font-weight': 'bold',
  },
  'b': {
    'font-weight': 'bold',
  },
  'em': {
    'font-style': 'italic',
  },
  'i': {
    'font-style': 'italic',
  },
  'u': {
    'text-decoration': 'underline',
  },
  's': {
    'text-decoration': 'line-through',
  },
  'strike': {
    'text-decoration': 'line-through',
  },
  'sub': {
    'vertical-align': 'sub',
    'font-size': '0.8em',
  },
  'sup': {
    'vertical-align': 'super',
    'font-size': '0.8em',
  },
  'code': {
    'font-family': 'Consolas, Monaco, monospace',
    'font-size': '0.9em',
    'background-color': '#f4f4f4',
    'padding': '2px 4px',
    'border-radius': '3px',
  },
  'img': {
    'max-width': '100%',
    'height': 'auto',
    'display': 'block',
    'margin': '0 auto 16px auto',
  },
};

// Quill class to style mappings
const QUILL_CLASS_MAP: Record<string, Record<string, string>> = {
  'ql-align-center': { 'text-align': 'center' },
  'ql-align-right': { 'text-align': 'right' },
  'ql-align-justify': { 'text-align': 'justify' },
  'ql-indent-1': { 'padding-left': '30px' },
  'ql-indent-2': { 'padding-left': '60px' },
  'ql-indent-3': { 'padding-left': '90px' },
  'ql-indent-4': { 'padding-left': '120px' },
  'ql-indent-5': { 'padding-left': '150px' },
  'ql-indent-6': { 'padding-left': '180px' },
  'ql-indent-7': { 'padding-left': '210px' },
  'ql-indent-8': { 'padding-left': '240px' },
  'ql-font-serif': { 'font-family': 'Georgia, Times New Roman, serif' },
  'ql-font-monospace': { 'font-family': 'Consolas, Monaco, monospace' },
  'ql-size-small': { 'font-size': '0.75em' },
  'ql-size-large': { 'font-size': '1.5em' },
  'ql-size-huge': { 'font-size': '2.5em' },
};

/**
 * Convert Quill HTML to email-safe inline styles
 */
export function convertToEmailHTML(
  html: string,
  options: Partial<EmailExportOptions> = {}
): string {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  
  // Parse HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  
  // Process suggestions if needed
  if (opts.acceptSuggestions) {
    processSuggestions(doc, true);
  }
  
  // Strip comments if needed
  if (opts.stripComments) {
    stripComments(doc);
  }
  
  // Apply inline styles to all elements
  applyInlineStyles(doc.body, opts);
  
  // Get the processed HTML
  let result = doc.body.innerHTML;
  
  // Wrap in email-safe table if requested
  if (opts.wrapInTable) {
    result = wrapInEmailTable(result, opts);
  }
  
  return result;
}

/**
 * Process track changes suggestions
 */
function processSuggestions(doc: Document, accept: boolean): void {
  // Handle insert suggestions
  const insertSuggestions = doc.querySelectorAll('.suggestion-insert');
  insertSuggestions.forEach(el => {
    if (accept) {
      // Keep the text, remove the wrapper
      const parent = el.parentNode;
      while (el.firstChild) {
        parent?.insertBefore(el.firstChild, el);
      }
      el.remove();
    } else {
      // Reject: remove entirely
      el.remove();
    }
  });
  
  // Handle delete suggestions
  const deleteSuggestions = doc.querySelectorAll('.suggestion-delete');
  deleteSuggestions.forEach(el => {
    if (accept) {
      // Accept deletion: remove the element
      el.remove();
    } else {
      // Reject: keep the text, remove the wrapper
      const parent = el.parentNode;
      while (el.firstChild) {
        parent?.insertBefore(el.firstChild, el);
      }
      el.remove();
    }
  });
}

/**
 * Strip comment highlights
 */
function stripComments(doc: Document): void {
  const comments = doc.querySelectorAll('.comment-highlight');
  comments.forEach(el => {
    const parent = el.parentNode;
    while (el.firstChild) {
      parent?.insertBefore(el.firstChild, el);
    }
    el.remove();
  });
}

/**
 * Apply inline styles to all elements recursively
 */
function applyInlineStyles(element: Element, opts: EmailExportOptions): void {
  // Process children first
  Array.from(element.children).forEach(child => {
    applyInlineStyles(child, opts);
  });
  
  const tagName = element.tagName.toLowerCase();
  const htmlElement = element as HTMLElement;
  
  // Get base styles for this tag
  const baseStyles = STYLE_MAP[tagName] || {};
  
  // Get styles from Quill classes
  const classStyles: Record<string, string> = {};
  if (htmlElement.className) {
    const classes = htmlElement.className.split(' ');
    classes.forEach(cls => {
      const mapping = QUILL_CLASS_MAP[cls];
      if (mapping) {
        Object.assign(classStyles, mapping);
      }
    });
  }
  
  // Merge with existing inline styles
  const existingStyle = htmlElement.getAttribute('style') || '';
  const existingStyles = parseStyleString(existingStyle);
  
  // Apply default font styles to root-level elements
  const isBlockElement = ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'td', 'th', 'blockquote'].includes(tagName);
  const defaultStyles: Record<string, string> = {};
  
  if (isBlockElement) {
    defaultStyles['font-family'] = opts.baseFontFamily!;
    defaultStyles['font-size'] = opts.baseFontSize!;
    defaultStyles['line-height'] = opts.baseLineHeight!;
    defaultStyles['color'] = opts.baseColor!;
  }
  
  // Special handling for links
  if (tagName === 'a') {
    defaultStyles['color'] = opts.linkColor!;
    if (opts.linkUnderline) {
      defaultStyles['text-decoration'] = 'underline';
    }
  }
  
  // Special handling for tables
  if (tagName === 'table') {
    baseStyles['border'] = opts.tableBorder!;
  }
  if (tagName === 'td' || tagName === 'th') {
    baseStyles['border'] = opts.tableBorder!;
    baseStyles['padding'] = opts.tableCellPadding!;
  }
  
  // Merge all styles (priority: existing > class > base > default)
  const mergedStyles = {
    ...defaultStyles,
    ...baseStyles,
    ...classStyles,
    ...existingStyles,
  };
  
  // Convert to style string
  const styleString = Object.entries(mergedStyles)
    .map(([prop, val]) => `${prop}: ${val}`)
    .join('; ');
  
  if (styleString) {
    htmlElement.setAttribute('style', styleString);
  }
  
  // Remove class attribute (not needed in email)
  htmlElement.removeAttribute('class');
  
  // Remove data attributes
  Array.from(htmlElement.attributes)
    .filter(attr => attr.name.startsWith('data-'))
    .forEach(attr => htmlElement.removeAttribute(attr.name));
}

/**
 * Parse a style string into an object
 */
function parseStyleString(styleString: string): Record<string, string> {
  const styles: Record<string, string> = {};
  
  styleString.split(';').forEach(rule => {
    const [property, value] = rule.split(':').map(s => s.trim());
    if (property && value) {
      styles[property] = value;
    }
  });
  
  return styles;
}

/**
 * Wrap content in email-safe table structure
 */
function wrapInEmailTable(content: string, opts: EmailExportOptions): string {
  return `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email</title>
  <!--[if mso]>
  <style type="text/css">
    table { border-collapse: collapse; }
    td, th { padding: ${opts.tableCellPadding}; }
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: ${opts.baseFontFamily};">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="${opts.maxWidth}" style="max-width: ${opts.maxWidth}; background-color: ${opts.backgroundColor}; border-radius: 4px;">
          <tr>
            <td style="padding: 30px; font-family: ${opts.baseFontFamily}; font-size: ${opts.baseFontSize}; line-height: ${opts.baseLineHeight}; color: ${opts.baseColor};">
              ${content}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}

/**
 * Convert Quill Delta to email-safe HTML
 */
export function deltaToEmailHTML(
  quill: any,
  options: Partial<EmailExportOptions> = {}
): string {
  const html = quill.getSemanticHTML();
  return convertToEmailHTML(html, options);
}

/**
 * Get plain HTML without email wrapper (for preview)
 */
export function getCleanHTML(html: string): string {
  return convertToEmailHTML(html, {
    wrapInTable: false,
    acceptSuggestions: true,
    stripComments: true,
  });
}

/**
 * Export for use in email clients (copies to clipboard)
 */
export async function copyEmailHTMLToClipboard(
  html: string,
  options: Partial<EmailExportOptions> = {}
): Promise<boolean> {
  try {
    const emailHtml = convertToEmailHTML(html, options);
    await navigator.clipboard.writeText(emailHtml);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

export default {
  convertToEmailHTML,
  deltaToEmailHTML,
  getCleanHTML,
  copyEmailHTMLToClipboard,
};
