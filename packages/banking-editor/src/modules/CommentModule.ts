/**
 * Comment Module for Banking Editor
 * Provides: Comment threads, sidebar integration, comment creation/deletion
 */
import Quill from 'quill';
import {
  CommentHighlight,
  CommentData,
  registerCommentFormat,
  generateThreadId,
} from '../formats/Comment';

const Module = Quill.import('core/module') as any;

export interface CommentUser {
  id: string;
  name: string;
  avatar?: string;
}

export interface Comment {
  id: string;
  threadId: string;
  author: CommentUser;
  content: string;
  timestamp: number;
  isReply: boolean;
}

export interface CommentThread {
  id: string;
  comments: Comment[];
  selectedText: string;
  index: number;
  length: number;
  resolved: boolean;
  createdAt: number;
}

interface CommentModuleOptions {
  enabled: boolean;
  user: CommentUser;
  onThreadCreate?: (thread: CommentThread) => void;
  onThreadResolve?: (threadId: string) => void;
  onThreadDelete?: (threadId: string) => void;
  onCommentAdd?: (comment: Comment) => void;
  onActiveThreadChange?: (threadId: string | null) => void;
}

export class CommentModule extends Module {
  static DEFAULTS: CommentModuleOptions = {
    enabled: true,
    user: {
      id: 'default-user',
      name: 'User',
    },
  };

  quill: any;
  options: CommentModuleOptions;
  threads: Map<string, CommentThread> = new Map();
  activeThreadId: string | null = null;
  addCommentButton: HTMLButtonElement | null = null;
  private showButtonTimeout: NodeJS.Timeout | null = null;

  constructor(quill: any, options: Partial<CommentModuleOptions>) {
    super(quill, options);
    
    // Register comment format
    registerCommentFormat(Quill);
    
    this.quill = quill;
    this.options = { ...CommentModule.DEFAULTS, ...options };

    this.createAddCommentButton();
    this.setupEventListeners();
  }

  createAddCommentButton(): void {
    this.addCommentButton = document.createElement('button');
    this.addCommentButton.className = 'add-comment-btn';
    this.addCommentButton.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
      </svg>
    `;
    this.addCommentButton.style.display = 'none';
    this.addCommentButton.title = 'Add comment';
    
    this.addCommentButton.addEventListener('click', (e) => {
      e.stopPropagation();
      this.createThreadFromSelection();
    });

    document.body.appendChild(this.addCommentButton);
  }

  setupEventListeners(): void {
    // Show add comment button on selection
    this.quill.on('selection-change', this.handleSelectionChange.bind(this));
    
    // Click on comment highlight to activate thread
    this.quill.root.addEventListener('click', this.handleClick.bind(this));
    
    // Hide button when clicking outside
    document.addEventListener('click', this.handleDocumentClick.bind(this));
  }

  handleSelectionChange(range: any, oldRange: any, source: string): void {
    if (this.showButtonTimeout) {
      clearTimeout(this.showButtonTimeout);
    }

    if (!range || range.length === 0) {
      this.hideAddCommentButton();
      return;
    }

    // Delay showing button slightly to avoid flicker
    this.showButtonTimeout = setTimeout(() => {
      this.showAddCommentButton(range);
    }, 200);
  }

  showAddCommentButton(range: any): void {
    if (!this.addCommentButton) return;

    const bounds = this.quill.getBounds(range.index, range.length);
    const containerBounds = this.quill.container.getBoundingClientRect();
    
    const top = containerBounds.top + bounds.top + window.scrollY;
    const left = containerBounds.left + bounds.right + window.scrollX + 10;

    this.addCommentButton.style.display = 'block';
    this.addCommentButton.style.top = `${top}px`;
    this.addCommentButton.style.left = `${left}px`;
  }

  hideAddCommentButton(): void {
    if (this.addCommentButton) {
      this.addCommentButton.style.display = 'none';
    }
  }

  handleClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    const highlightEl = target.closest('.comment-highlight');
    
    if (highlightEl) {
      const threadId = highlightEl.getAttribute('data-thread-id');
      if (threadId) {
        this.setActiveThread(threadId);
      }
    }
  }

  handleDocumentClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.add-comment-btn') && !target.closest('.ql-editor')) {
      this.hideAddCommentButton();
    }
  }

  createThreadFromSelection(): void {
    const range = this.quill.getSelection();
    if (!range || range.length === 0) return;

    const selectedText = this.quill.getText(range.index, range.length);
    const threadId = generateThreadId();

    // Create the thread
    const thread: CommentThread = {
      id: threadId,
      comments: [],
      selectedText,
      index: range.index,
      length: range.length,
      resolved: false,
      createdAt: Date.now(),
    };

    // Highlight the text
    this.quill.formatText(
      range.index,
      range.length,
      'comment-highlight',
      { threadId },
      Quill.sources.USER
    );

    // Store the thread
    this.threads.set(threadId, thread);
    
    // Set as active
    this.setActiveThread(threadId);

    // Hide the button
    this.hideAddCommentButton();

    // Trigger callback
    this.options.onThreadCreate?.(thread);

    return;
  }

  addCommentToThread(threadId: string, content: string): Comment | null {
    const thread = this.threads.get(threadId);
    if (!thread) return null;

    const comment: Comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      threadId,
      author: this.options.user,
      content,
      timestamp: Date.now(),
      isReply: thread.comments.length > 0,
    };

    thread.comments.push(comment);
    this.options.onCommentAdd?.(comment);

    return comment;
  }

  resolveThread(threadId: string): void {
    const thread = this.threads.get(threadId);
    if (!thread) return;

    thread.resolved = true;

    // Remove highlight
    this.removeThreadHighlight(threadId);

    this.options.onThreadResolve?.(threadId);
  }

  deleteThread(threadId: string): void {
    const thread = this.threads.get(threadId);
    if (!thread) return;

    // Remove highlight
    this.removeThreadHighlight(threadId);

    // Remove from storage
    this.threads.delete(threadId);

    if (this.activeThreadId === threadId) {
      this.setActiveThread(null);
    }

    this.options.onThreadDelete?.(threadId);
  }

  removeThreadHighlight(threadId: string): void {
    // Find all elements with this thread ID and remove the format
    const elements = this.quill.root.querySelectorAll(`[data-thread-id="${threadId}"]`);
    
    elements.forEach((el: HTMLElement) => {
      const blot = Quill.find(el);
      if (blot) {
        const index = this.quill.getIndex(blot);
        const length = blot.length();
        this.quill.formatText(index, length, 'comment-highlight', false, Quill.sources.SILENT);
      }
    });
  }

  setActiveThread(threadId: string | null): void {
    // Remove active class from previous
    if (this.activeThreadId) {
      const prevElements = this.quill.root.querySelectorAll(
        `[data-thread-id="${this.activeThreadId}"]`
      );
      prevElements.forEach((el: HTMLElement) => {
        el.classList.remove('active');
      });
    }

    this.activeThreadId = threadId;

    // Add active class to new
    if (threadId) {
      const elements = this.quill.root.querySelectorAll(`[data-thread-id="${threadId}"]`);
      elements.forEach((el: HTMLElement) => {
        el.classList.add('active');
      });
    }

    this.options.onActiveThreadChange?.(threadId);
  }

  getActiveThread(): CommentThread | null {
    if (!this.activeThreadId) return null;
    return this.threads.get(this.activeThreadId) || null;
  }

  getAllThreads(): CommentThread[] {
    return Array.from(this.threads.values());
  }

  getUnresolvedThreads(): CommentThread[] {
    return this.getAllThreads().filter(t => !t.resolved);
  }

  getResolvedThreads(): CommentThread[] {
    return this.getAllThreads().filter(t => t.resolved);
  }

  setUser(user: CommentUser): void {
    this.options.user = user;
  }

  getUser(): CommentUser {
    return this.options.user;
  }

  // Import threads from external source (e.g., from server)
  importThreads(threads: CommentThread[]): void {
    threads.forEach(thread => {
      this.threads.set(thread.id, thread);
      
      // Apply highlight if text still exists at the position
      try {
        this.quill.formatText(
          thread.index,
          thread.length,
          'comment-highlight',
          { threadId: thread.id },
          Quill.sources.SILENT
        );
      } catch (e) {
        console.warn(`Could not apply highlight for thread ${thread.id}`);
      }
    });
  }

  // Export threads for saving
  exportThreads(): CommentThread[] {
    const threads = this.getAllThreads();
    
    // Update indices based on current highlight positions
    threads.forEach(thread => {
      const element = this.quill.root.querySelector(`[data-thread-id="${thread.id}"]`);
      if (element) {
        const blot = Quill.find(element);
        if (blot) {
          thread.index = this.quill.getIndex(blot);
          thread.length = blot.length();
        }
      }
    });

    return threads;
  }

  destroy(): void {
    if (this.addCommentButton) {
      this.addCommentButton.remove();
    }
    if (this.showButtonTimeout) {
      clearTimeout(this.showButtonTimeout);
    }
    document.removeEventListener('click', this.handleDocumentClick.bind(this));
  }
}

export default CommentModule;
