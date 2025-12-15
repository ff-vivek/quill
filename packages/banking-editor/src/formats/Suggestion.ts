/**
 * Suggestion Formats for Track Changes
 * Supports: Insert suggestions (green underline), Delete suggestions (red strikethrough)
 */
import Quill from 'quill';

const Inline = Quill.import('blots/inline') as any;

export interface SuggestionData {
  id: string;
  type: 'insert' | 'delete';
  author: string;
  authorId: string;
  timestamp: number;
  originalText?: string; // For delete suggestions
}

/**
 * Suggestion Insert Format - Green background with underline
 */
export class SuggestionInsert extends Inline {
  static blotName = 'suggestion-insert';
  static tagName = 'SPAN';
  static className = 'suggestion-insert';

  static create(value: SuggestionData | string): HTMLElement {
    const node = super.create() as HTMLElement;
    
    if (typeof value === 'string') {
      node.setAttribute('data-suggestion-id', value);
    } else if (value) {
      node.setAttribute('data-suggestion-id', value.id);
      node.setAttribute('data-suggestion-type', 'insert');
      node.setAttribute('data-author', value.author);
      node.setAttribute('data-author-id', value.authorId);
      node.setAttribute('data-timestamp', String(value.timestamp));
    }
    
    node.classList.add('suggestion-marker');
    node.setAttribute('data-author', value && typeof value !== 'string' ? value.author : 'Unknown');
    
    return node;
  }

  static formats(domNode: HTMLElement): SuggestionData | undefined {
    if (!domNode.hasAttribute('data-suggestion-id')) return undefined;
    
    return {
      id: domNode.getAttribute('data-suggestion-id') || '',
      type: 'insert',
      author: domNode.getAttribute('data-author') || 'Unknown',
      authorId: domNode.getAttribute('data-author-id') || '',
      timestamp: parseInt(domNode.getAttribute('data-timestamp') || '0', 10),
    };
  }

  static value(domNode: HTMLElement): SuggestionData | undefined {
    return SuggestionInsert.formats(domNode);
  }

  format(name: string, value: any): void {
    if (name === SuggestionInsert.blotName && value) {
      if (typeof value === 'object') {
        this.domNode.setAttribute('data-suggestion-id', value.id);
        this.domNode.setAttribute('data-author', value.author);
        this.domNode.setAttribute('data-author-id', value.authorId);
        this.domNode.setAttribute('data-timestamp', String(value.timestamp));
      }
    } else {
      super.format(name, value);
    }
  }
}

/**
 * Suggestion Delete Format - Red background with strikethrough
 * The text remains visible but marked for deletion
 */
export class SuggestionDelete extends Inline {
  static blotName = 'suggestion-delete';
  static tagName = 'SPAN';
  static className = 'suggestion-delete';

  static create(value: SuggestionData | string): HTMLElement {
    const node = super.create() as HTMLElement;
    
    if (typeof value === 'string') {
      node.setAttribute('data-suggestion-id', value);
    } else if (value) {
      node.setAttribute('data-suggestion-id', value.id);
      node.setAttribute('data-suggestion-type', 'delete');
      node.setAttribute('data-author', value.author);
      node.setAttribute('data-author-id', value.authorId);
      node.setAttribute('data-timestamp', String(value.timestamp));
      if (value.originalText) {
        node.setAttribute('data-original-text', value.originalText);
      }
    }
    
    node.classList.add('suggestion-marker');
    node.setAttribute('data-author', value && typeof value !== 'string' ? value.author : 'Unknown');
    
    return node;
  }

  static formats(domNode: HTMLElement): SuggestionData | undefined {
    if (!domNode.hasAttribute('data-suggestion-id')) return undefined;
    
    return {
      id: domNode.getAttribute('data-suggestion-id') || '',
      type: 'delete',
      author: domNode.getAttribute('data-author') || 'Unknown',
      authorId: domNode.getAttribute('data-author-id') || '',
      timestamp: parseInt(domNode.getAttribute('data-timestamp') || '0', 10),
      originalText: domNode.getAttribute('data-original-text') || undefined,
    };
  }

  static value(domNode: HTMLElement): SuggestionData | undefined {
    return SuggestionDelete.formats(domNode);
  }

  format(name: string, value: any): void {
    if (name === SuggestionDelete.blotName && value) {
      if (typeof value === 'object') {
        this.domNode.setAttribute('data-suggestion-id', value.id);
        this.domNode.setAttribute('data-author', value.author);
        this.domNode.setAttribute('data-author-id', value.authorId);
        this.domNode.setAttribute('data-timestamp', String(value.timestamp));
        if (value.originalText) {
          this.domNode.setAttribute('data-original-text', value.originalText);
        }
      }
    } else {
      super.format(name, value);
    }
  }
}

// Export for registration
export function registerSuggestionFormats(QuillInstance: typeof Quill): void {
  QuillInstance.register(SuggestionInsert, true);
  QuillInstance.register(SuggestionDelete, true);
}

// Utility function to generate suggestion IDs
export function generateSuggestionId(): string {
  return `sug-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
