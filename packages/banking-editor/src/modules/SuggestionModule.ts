/**
 * Suggestion Module for Track Changes
 * Provides: Editing/Suggesting mode toggle, Accept/Reject suggestions
 */
import Quill from 'quill';
import Delta from 'quill-delta';
import {
  SuggestionInsert,
  SuggestionDelete,
  SuggestionData,
  registerSuggestionFormats,
  generateSuggestionId,
} from '../formats/Suggestion';

const Module = Quill.import('core/module') as any;

export type EditorMode = 'editing' | 'suggesting';

export interface SuggestionUser {
  id: string;
  name: string;
  color?: string;
}

export interface Suggestion {
  id: string;
  type: 'insert' | 'delete';
  author: SuggestionUser;
  timestamp: number;
  index: number;
  length: number;
  text: string;
  originalText?: string;
}

interface SuggestionModuleOptions {
  enabled: boolean;
  user: SuggestionUser;
  onModeChange?: (mode: EditorMode) => void;
  onSuggestionCreate?: (suggestion: Suggestion) => void;
  onSuggestionAccept?: (suggestion: Suggestion) => void;
  onSuggestionReject?: (suggestion: Suggestion) => void;
}

export class SuggestionModule extends Module {
  static DEFAULTS: SuggestionModuleOptions = {
    enabled: true,
    user: {
      id: 'default-user',
      name: 'User',
    },
  };

  quill: any;
  options: SuggestionModuleOptions;
  mode: EditorMode = 'editing';
  tooltip: HTMLDivElement | null = null;
  currentSuggestion: Suggestion | null = null;
  suggestions: Map<string, Suggestion> = new Map();
  private originalHandlers: {
    delete?: (range: any, context: any) => boolean | void;
    backspace?: (range: any, context: any) => boolean | void;
  } = {};

  constructor(quill: any, options: Partial<SuggestionModuleOptions>) {
    super(quill, options);
    
    // Register suggestion formats
    registerSuggestionFormats(Quill);
    
    this.quill = quill;
    this.options = { ...SuggestionModule.DEFAULTS, ...options };

    this.createTooltip();
    this.setupEventListeners();
    this.interceptKeyboardHandlers();
  }

  createTooltip(): void {
    this.tooltip = document.createElement('div');
    this.tooltip.className = 'suggestion-tooltip';
    this.tooltip.style.display = 'none';
    this.tooltip.innerHTML = `
      <button class="accept" title="Accept this change">
        ✓ Accept
      </button>
      <button class="reject" title="Reject this change">
        ✗ Reject
      </button>
    `;

    this.tooltip.querySelector('.accept')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.acceptCurrentSuggestion();
    });

    this.tooltip.querySelector('.reject')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.rejectCurrentSuggestion();
    });

    document.body.appendChild(this.tooltip);
  }

  setupEventListeners(): void {
    // Click on suggestion to show tooltip
    this.quill.root.addEventListener('click', this.handleClick.bind(this));
    
    // Close tooltip when clicking outside
    document.addEventListener('click', this.hideTooltip.bind(this));

    // Intercept text changes in suggestion mode
    this.quill.on('text-change', this.handleTextChange.bind(this));
  }

  interceptKeyboardHandlers(): void {
    // In suggesting mode, we need to intercept delete/backspace
    const keyboard = this.quill.getModule('keyboard');
    if (!keyboard) return;

    // Store original handlers
    const deleteBinding = keyboard.bindings['Delete']?.[0];
    const backspaceBinding = keyboard.bindings['Backspace']?.[0];

    // Wrap the delete handler
    if (deleteBinding) {
      this.originalHandlers.delete = deleteBinding.handler;
      deleteBinding.handler = (range: any, context: any) => {
        if (this.mode === 'suggesting') {
          return this.handleSuggestionDelete(range, 'forward');
        }
        return this.originalHandlers.delete?.(range, context);
      };
    }

    // Wrap the backspace handler
    if (backspaceBinding) {
      this.originalHandlers.backspace = backspaceBinding.handler;
      backspaceBinding.handler = (range: any, context: any) => {
        if (this.mode === 'suggesting') {
          return this.handleSuggestionDelete(range, 'backward');
        }
        return this.originalHandlers.backspace?.(range, context);
      };
    }
  }

  handleClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    const suggestionEl = target.closest('.suggestion-insert, .suggestion-delete');
    
    if (suggestionEl) {
      e.stopPropagation();
      const id = suggestionEl.getAttribute('data-suggestion-id');
      if (id) {
        this.showTooltipForSuggestion(suggestionEl as HTMLElement, id);
      }
    }
  }

  showTooltipForSuggestion(element: HTMLElement, suggestionId: string): void {
    if (!this.tooltip) return;

    const rect = element.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    this.tooltip.style.display = 'flex';
    this.tooltip.style.left = `${rect.left + scrollLeft}px`;
    this.tooltip.style.top = `${rect.bottom + scrollTop + 5}px`;

    // Store the current suggestion
    this.currentSuggestion = this.getSuggestionFromElement(element);
  }

  hideTooltip(): void {
    if (this.tooltip) {
      this.tooltip.style.display = 'none';
    }
    this.currentSuggestion = null;
  }

  getSuggestionFromElement(element: HTMLElement): Suggestion | null {
    const id = element.getAttribute('data-suggestion-id');
    if (!id) return null;

    const blot = Quill.find(element);
    if (!blot) return null;

    const index = this.quill.getIndex(blot);
    const length = blot.length();
    const text = element.textContent || '';

    return {
      id,
      type: element.classList.contains('suggestion-insert') ? 'insert' : 'delete',
      author: {
        id: element.getAttribute('data-author-id') || '',
        name: element.getAttribute('data-author') || 'Unknown',
      },
      timestamp: parseInt(element.getAttribute('data-timestamp') || '0', 10),
      index,
      length,
      text,
      originalText: element.getAttribute('data-original-text') || undefined,
    };
  }

  acceptCurrentSuggestion(): void {
    if (!this.currentSuggestion) return;

    const { type, index, length, id } = this.currentSuggestion;

    if (type === 'insert') {
      // Remove the insert format but keep the text
      this.quill.formatText(index, length, 'suggestion-insert', false, Quill.sources.USER);
    } else {
      // Delete suggestions: actually delete the text
      this.quill.deleteText(index, length, Quill.sources.USER);
    }

    this.suggestions.delete(id);
    this.options.onSuggestionAccept?.(this.currentSuggestion);
    this.hideTooltip();
  }

  rejectCurrentSuggestion(): void {
    if (!this.currentSuggestion) return;

    const { type, index, length, id, originalText } = this.currentSuggestion;

    if (type === 'insert') {
      // Remove the inserted text
      this.quill.deleteText(index, length, Quill.sources.USER);
    } else {
      // Remove the delete format but keep the text
      this.quill.formatText(index, length, 'suggestion-delete', false, Quill.sources.USER);
    }

    this.suggestions.delete(id);
    this.options.onSuggestionReject?.(this.currentSuggestion);
    this.hideTooltip();
  }

  handleTextChange(delta: Delta, oldDelta: Delta, source: string): void {
    if (source !== Quill.sources.USER || this.mode !== 'suggesting') return;

    // We handle insertions here
    delta.ops.forEach((op, index) => {
      if (op.insert && typeof op.insert === 'string' && !op.attributes?.['suggestion-insert']) {
        // This is a new insertion - we need to format it as a suggestion
        // But we need to do this after the current operation completes
        setTimeout(() => {
          this.markInsertionAsSuggestion(delta, index);
        }, 0);
      }
    });
  }

  markInsertionAsSuggestion(delta: Delta, opIndex: number): void {
    let index = 0;
    for (let i = 0; i < opIndex; i++) {
      const op = delta.ops[i];
      if (op.retain) index += op.retain as number;
      if (op.insert) {
        if (typeof op.insert === 'string') {
          index += op.insert.length;
        } else {
          index += 1;
        }
      }
    }

    const op = delta.ops[opIndex];
    if (!op.insert || typeof op.insert !== 'string') return;

    const length = op.insert.length;
    const suggestionData: SuggestionData = {
      id: generateSuggestionId(),
      type: 'insert',
      author: this.options.user.name,
      authorId: this.options.user.id,
      timestamp: Date.now(),
    };

    // Check if already formatted
    const format = this.quill.getFormat(index, length);
    if (format['suggestion-insert']) return;

    this.quill.formatText(index, length, 'suggestion-insert', suggestionData, Quill.sources.SILENT);

    const suggestion: Suggestion = {
      ...suggestionData,
      index,
      length,
      text: op.insert,
      author: this.options.user,
    };

    this.suggestions.set(suggestion.id, suggestion);
    this.options.onSuggestionCreate?.(suggestion);
  }

  handleSuggestionDelete(range: any, direction: 'forward' | 'backward'): boolean {
    if (!range) return true;

    let index = range.index;
    let length = range.length || 1;

    if (direction === 'backward' && range.length === 0) {
      index = Math.max(0, index - 1);
    }

    // Get the text that would be deleted
    const text = this.quill.getText(index, length);
    if (!text || text === '\n') return true;

    // Instead of deleting, mark as delete suggestion
    const suggestionData: SuggestionData = {
      id: generateSuggestionId(),
      type: 'delete',
      author: this.options.user.name,
      authorId: this.options.user.id,
      timestamp: Date.now(),
      originalText: text,
    };

    this.quill.formatText(index, length, 'suggestion-delete', suggestionData, Quill.sources.USER);

    // Move cursor appropriately
    if (direction === 'forward') {
      this.quill.setSelection(index + length, 0, Quill.sources.SILENT);
    } else {
      this.quill.setSelection(index, 0, Quill.sources.SILENT);
    }

    const suggestion: Suggestion = {
      ...suggestionData,
      index,
      length,
      text,
      author: this.options.user,
    };

    this.suggestions.set(suggestion.id, suggestion);
    this.options.onSuggestionCreate?.(suggestion);

    return false; // Prevent default delete behavior
  }

  setMode(mode: EditorMode): void {
    this.mode = mode;
    this.options.onModeChange?.(mode);
  }

  getMode(): EditorMode {
    return this.mode;
  }

  toggleMode(): void {
    this.setMode(this.mode === 'editing' ? 'suggesting' : 'editing');
  }

  setUser(user: SuggestionUser): void {
    this.options.user = user;
  }

  getUser(): SuggestionUser {
    return this.options.user;
  }

  getSuggestions(): Suggestion[] {
    return Array.from(this.suggestions.values());
  }

  acceptAllSuggestions(): void {
    const suggestions = this.getSuggestions();
    // Process from end to start to maintain indices
    suggestions
      .sort((a, b) => b.index - a.index)
      .forEach(suggestion => {
        this.currentSuggestion = suggestion;
        this.acceptCurrentSuggestion();
      });
  }

  rejectAllSuggestions(): void {
    const suggestions = this.getSuggestions();
    // Process from end to start to maintain indices
    suggestions
      .sort((a, b) => b.index - a.index)
      .forEach(suggestion => {
        this.currentSuggestion = suggestion;
        this.rejectCurrentSuggestion();
      });
  }

  destroy(): void {
    if (this.tooltip) {
      this.tooltip.remove();
    }
    document.removeEventListener('click', this.hideTooltip.bind(this));
  }
}

export default SuggestionModule;
