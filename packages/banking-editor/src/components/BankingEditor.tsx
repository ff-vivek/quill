/**
 * Banking Editor - Main React Component
 * A feature-rich Quill-based editor with:
 * - Advanced Tables (merge, resize, context menu)
 * - Track Changes (suggestion mode)
 * - Comment Threads
 * - Clean Paste from Word
 * - Email-ready export
 */
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
import Quill from 'quill';
import Delta from 'quill-delta';
// Note: Consumer must import 'quill/dist/quill.snow.css' separately

import { Toolbar } from './Toolbar';
import { CommentSidebar } from './CommentSidebar';
import { AdvancedTableModule } from '../modules/AdvancedTableModule';
import { SuggestionModule, EditorMode, Suggestion, SuggestionUser } from '../modules/SuggestionModule';
import { CommentModule, CommentThread, Comment, CommentUser } from '../modules/CommentModule';
import { CleanPasteModule } from '../modules/CleanPasteModule';
import { convertToEmailHTML, EmailExportOptions } from '../utils/emailExporter';

// Import styles
import '../styles/index.css';

// Register custom modules
Quill.register('modules/advancedTable', AdvancedTableModule);
Quill.register('modules/suggestion', SuggestionModule);
Quill.register('modules/comment', CommentModule);
Quill.register('modules/clipboard', CleanPasteModule, true);

export interface BankingEditorUser {
  id: string;
  name: string;
  avatar?: string;
}

export interface BankingEditorProps {
  /** Initial content as Delta or HTML */
  defaultValue?: Delta | string;
  /** Current user for comments and suggestions */
  user?: BankingEditorUser;
  /** Placeholder text when editor is empty */
  placeholder?: string;
  /** Whether the editor is read-only */
  readOnly?: boolean;
  /** Initial editor mode */
  initialMode?: EditorMode;
  /** Show comments sidebar by default */
  showCommentsSidebar?: boolean;
  /** Callback when content changes */
  onTextChange?: (delta: Delta, oldDelta: Delta, source: string) => void;
  /** Callback when selection changes */
  onSelectionChange?: (range: any, oldRange: any, source: string) => void;
  /** Callback when mode changes */
  onModeChange?: (mode: EditorMode) => void;
  /** Callback when a suggestion is created */
  onSuggestionCreate?: (suggestion: Suggestion) => void;
  /** Callback when a suggestion is accepted */
  onSuggestionAccept?: (suggestion: Suggestion) => void;
  /** Callback when a suggestion is rejected */
  onSuggestionReject?: (suggestion: Suggestion) => void;
  /** Callback when a comment thread is created */
  onCommentThreadCreate?: (thread: CommentThread) => void;
  /** Callback when a comment is added */
  onCommentAdd?: (comment: Comment) => void;
  /** Callback when exporting email HTML */
  onExport?: (html: string) => void;
  /** Custom email export options */
  emailExportOptions?: Partial<EmailExportOptions>;
  /** Additional CSS class */
  className?: string;
}

export interface BankingEditorRef {
  getQuill: () => Quill | null;
  getContents: () => Delta;
  getHTML: () => string;
  getEmailHTML: (options?: Partial<EmailExportOptions>) => string;
  getText: () => string;
  setContents: (delta: Delta) => void;
  insertText: (index: number, text: string, formats?: Record<string, any>) => void;
  format: (name: string, value: any) => void;
  getMode: () => EditorMode;
  setMode: (mode: EditorMode) => void;
  getCommentThreads: () => CommentThread[];
  getSuggestions: () => Suggestion[];
  acceptAllSuggestions: () => void;
  rejectAllSuggestions: () => void;
  focus: () => void;
  blur: () => void;
}

const defaultUser: BankingEditorUser = {
  id: 'default-user',
  name: 'User',
};

export const BankingEditor = forwardRef<BankingEditorRef, BankingEditorProps>(
  (
    {
      defaultValue,
      user = defaultUser,
      placeholder = 'Start typing...',
      readOnly = false,
      initialMode = 'editing',
      showCommentsSidebar: initialShowComments = true,
      onTextChange,
      onSelectionChange,
      onModeChange,
      onSuggestionCreate,
      onSuggestionAccept,
      onSuggestionReject,
      onCommentThreadCreate,
      onCommentAdd,
      onExport,
      emailExportOptions,
      className = '',
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const quillRef = useRef<Quill | null>(null);
    
    const [mode, setModeState] = useState<EditorMode>(initialMode);
    const [showComments, setShowComments] = useState(initialShowComments);
    const [commentThreads, setCommentThreads] = useState<CommentThread[]>([]);
    const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
    const [isReady, setIsReady] = useState(false);

    // Store callbacks in refs to avoid recreating Quill on every render
    const callbackRefs = useRef({
      onTextChange,
      onSelectionChange,
      onModeChange,
      onSuggestionCreate,
      onSuggestionAccept,
      onSuggestionReject,
      onCommentThreadCreate,
      onCommentAdd,
    });

    useLayoutEffect(() => {
      callbackRefs.current = {
        onTextChange,
        onSelectionChange,
        onModeChange,
        onSuggestionCreate,
        onSuggestionAccept,
        onSuggestionReject,
        onCommentThreadCreate,
        onCommentAdd,
      };
    });

    // Initialize Quill
    useEffect(() => {
      if (!containerRef.current) return;

      const editorContainer = containerRef.current.appendChild(
        containerRef.current.ownerDocument.createElement('div')
      );

      const quill = new Quill(editorContainer, {
        theme: 'snow',
        placeholder,
        readOnly,
        modules: {
          toolbar: false, // We use our custom toolbar
          advancedTable: {
            contextMenu: true,
            resizable: true,
          },
          suggestion: {
            enabled: true,
            user: { id: user.id, name: user.name },
            onModeChange: (newMode: EditorMode) => {
              setModeState(newMode);
              callbackRefs.current.onModeChange?.(newMode);
            },
            onSuggestionCreate: (suggestion: Suggestion) => {
              callbackRefs.current.onSuggestionCreate?.(suggestion);
            },
            onSuggestionAccept: (suggestion: Suggestion) => {
              callbackRefs.current.onSuggestionAccept?.(suggestion);
            },
            onSuggestionReject: (suggestion: Suggestion) => {
              callbackRefs.current.onSuggestionReject?.(suggestion);
            },
          },
          comment: {
            enabled: true,
            user: { id: user.id, name: user.name },
            onThreadCreate: (thread: CommentThread) => {
              setCommentThreads(prev => [...prev, thread]);
              setActiveThreadId(thread.id);
              callbackRefs.current.onCommentThreadCreate?.(thread);
            },
            onCommentAdd: (comment: Comment) => {
              setCommentThreads(prev => 
                prev.map(t => 
                  t.id === comment.threadId 
                    ? { ...t, comments: [...t.comments, comment] }
                    : t
                )
              );
              callbackRefs.current.onCommentAdd?.(comment);
            },
            onActiveThreadChange: (threadId: string | null) => {
              setActiveThreadId(threadId);
            },
          },
          clipboard: {
            enabled: true,
            stripImages: false,
            convertImagesToPlaceholder: true,
          },
          history: {
            delay: 1000,
            maxStack: 100,
            userOnly: true,
          },
        },
      });

      quillRef.current = quill;

      // Set initial content
      if (defaultValue) {
        if (typeof defaultValue === 'string') {
          quill.clipboard.dangerouslyPasteHTML(defaultValue);
        } else {
          quill.setContents(defaultValue);
        }
        quill.history.clear();
      }

      // Set initial mode
      const suggestionModule = quill.getModule('suggestion') as SuggestionModule;
      if (suggestionModule) {
        suggestionModule.setMode(initialMode);
      }

      // Set up event listeners
      quill.on('text-change', (delta: Delta, oldDelta: Delta, source: string) => {
        callbackRefs.current.onTextChange?.(delta, oldDelta, source);
      });

      quill.on('selection-change', (range: any, oldRange: any, source: string) => {
        callbackRefs.current.onSelectionChange?.(range, oldRange, source);
      });

      setIsReady(true);

      return () => {
        quillRef.current = null;
        containerRef.current!.innerHTML = '';
      };
    }, []); // Only run once on mount

    // Update user when it changes
    useEffect(() => {
      if (!quillRef.current) return;

      const suggestionModule = quillRef.current.getModule('suggestion') as SuggestionModule;
      if (suggestionModule) {
        suggestionModule.setUser({ id: user.id, name: user.name });
      }

      const commentModule = quillRef.current.getModule('comment') as CommentModule;
      if (commentModule) {
        commentModule.setUser({ id: user.id, name: user.name });
      }
    }, [user]);

    // Update read-only state
    useEffect(() => {
      quillRef.current?.enable(!readOnly);
    }, [readOnly]);

    // Handle mode change
    const handleModeChange = useCallback((newMode: EditorMode) => {
      if (!quillRef.current) return;

      const suggestionModule = quillRef.current.getModule('suggestion') as SuggestionModule;
      if (suggestionModule) {
        suggestionModule.setMode(newMode);
        setModeState(newMode);
        onModeChange?.(newMode);
      }
    }, [onModeChange]);

    // Handle export
    const handleExport = useCallback(() => {
      if (!quillRef.current) return;

      const html = quillRef.current.getSemanticHTML();
      const emailHtml = convertToEmailHTML(html, emailExportOptions);
      
      onExport?.(emailHtml);

      // Also copy to clipboard
      navigator.clipboard.writeText(emailHtml).then(() => {
        // Could show a toast notification here
        console.log('Email HTML copied to clipboard');
      }).catch(console.error);
    }, [emailExportOptions, onExport]);

    // Handle insert table
    const handleInsertTable = useCallback(() => {
      // This is handled by the Toolbar component directly
    }, []);

    // Handle comment actions
    const handleThreadClick = useCallback((threadId: string) => {
      if (!quillRef.current) return;

      const commentModule = quillRef.current.getModule('comment') as CommentModule;
      if (commentModule) {
        commentModule.setActiveThread(threadId);
      }
    }, []);

    const handleAddComment = useCallback((threadId: string, content: string) => {
      if (!quillRef.current) return;

      const commentModule = quillRef.current.getModule('comment') as CommentModule;
      if (commentModule) {
        const comment = commentModule.addCommentToThread(threadId, content);
        if (comment) {
          setCommentThreads(prev =>
            prev.map(t =>
              t.id === threadId
                ? { ...t, comments: [...t.comments, comment] }
                : t
            )
          );
        }
      }
    }, []);

    const handleResolveThread = useCallback((threadId: string) => {
      if (!quillRef.current) return;

      const commentModule = quillRef.current.getModule('comment') as CommentModule;
      if (commentModule) {
        commentModule.resolveThread(threadId);
        setCommentThreads(prev =>
          prev.map(t =>
            t.id === threadId ? { ...t, resolved: true } : t
          )
        );
      }
    }, []);

    const handleDeleteThread = useCallback((threadId: string) => {
      if (!quillRef.current) return;

      const commentModule = quillRef.current.getModule('comment') as CommentModule;
      if (commentModule) {
        commentModule.deleteThread(threadId);
        setCommentThreads(prev => prev.filter(t => t.id !== threadId));
      }
    }, []);

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
      getQuill: () => quillRef.current,
      getContents: () => quillRef.current?.getContents() || new Delta(),
      getHTML: () => quillRef.current?.getSemanticHTML() || '',
      getEmailHTML: (options?: Partial<EmailExportOptions>) => {
        const html = quillRef.current?.getSemanticHTML() || '';
        return convertToEmailHTML(html, { ...emailExportOptions, ...options });
      },
      getText: () => quillRef.current?.getText() || '',
      setContents: (delta: Delta) => {
        quillRef.current?.setContents(delta);
      },
      insertText: (index: number, text: string, formats?: Record<string, any>) => {
        if (formats) {
          quillRef.current?.insertText(index, text, formats);
        } else {
          quillRef.current?.insertText(index, text);
        }
      },
      format: (name: string, value: any) => {
        quillRef.current?.format(name, value);
      },
      getMode: () => mode,
      setMode: (newMode: EditorMode) => {
        handleModeChange(newMode);
      },
      getCommentThreads: () => commentThreads,
      getSuggestions: () => {
        const suggestionModule = quillRef.current?.getModule('suggestion') as SuggestionModule;
        return suggestionModule?.getSuggestions() || [];
      },
      acceptAllSuggestions: () => {
        const suggestionModule = quillRef.current?.getModule('suggestion') as SuggestionModule;
        suggestionModule?.acceptAllSuggestions();
      },
      rejectAllSuggestions: () => {
        const suggestionModule = quillRef.current?.getModule('suggestion') as SuggestionModule;
        suggestionModule?.rejectAllSuggestions();
      },
      focus: () => {
        quillRef.current?.focus();
      },
      blur: () => {
        quillRef.current?.blur();
      },
    }), [mode, commentThreads, emailExportOptions, handleModeChange]);

    return (
      <div className={`banking-editor-container ${className}`}>
        <div className="banking-editor-main">
          <Toolbar
            quillRef={quillRef}
            mode={mode}
            onModeChange={handleModeChange}
            onInsertTable={handleInsertTable}
            onExportEmail={handleExport}
            showComments={showComments}
            onToggleComments={() => setShowComments(prev => !prev)}
          />
          <div className="banking-editor-content">
            <div ref={containerRef} />
          </div>
        </div>

        {showComments && (
          <CommentSidebar
            threads={commentThreads}
            activeThreadId={activeThreadId}
            currentUser={{ id: user.id, name: user.name }}
            onThreadClick={handleThreadClick}
            onAddComment={handleAddComment}
            onResolveThread={handleResolveThread}
            onDeleteThread={handleDeleteThread}
          />
        )}
      </div>
    );
  }
);

BankingEditor.displayName = 'BankingEditor';

export default BankingEditor;
