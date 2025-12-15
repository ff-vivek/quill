/**
 * Comment Format for Banking Editor
 * Highlights text that has comments attached
 */
import Quill from 'quill';

const Inline = Quill.import('blots/inline') as any;

export interface CommentData {
  threadId: string;
}

/**
 * Comment Highlight Format - Yellow background
 */
export class CommentHighlight extends Inline {
  static blotName = 'comment-highlight';
  static tagName = 'SPAN';
  static className = 'comment-highlight';

  static create(value: CommentData | string): HTMLElement {
    const node = super.create() as HTMLElement;
    
    const threadId = typeof value === 'string' ? value : value?.threadId;
    if (threadId) {
      node.setAttribute('data-thread-id', threadId);
    }
    
    return node;
  }

  static formats(domNode: HTMLElement): CommentData | undefined {
    const threadId = domNode.getAttribute('data-thread-id');
    if (!threadId) return undefined;
    
    return { threadId };
  }

  static value(domNode: HTMLElement): CommentData | undefined {
    return CommentHighlight.formats(domNode);
  }

  format(name: string, value: any): void {
    if (name === CommentHighlight.blotName && value) {
      const threadId = typeof value === 'string' ? value : value.threadId;
      this.domNode.setAttribute('data-thread-id', threadId);
    } else if (name === CommentHighlight.blotName && !value) {
      this.domNode.removeAttribute('data-thread-id');
      this.unwrap();
    } else {
      super.format(name, value);
    }
  }

  getThreadId(): string | null {
    return this.domNode.getAttribute('data-thread-id');
  }
}

// Export for registration
export function registerCommentFormat(QuillInstance: typeof Quill): void {
  QuillInstance.register(CommentHighlight, true);
}

// Utility function to generate thread IDs
export function generateThreadId(): string {
  return `thread-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
