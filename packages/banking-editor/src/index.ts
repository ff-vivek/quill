/**
 * Banking Editor - A feature-rich Quill-based editor for banking CMS
 * 
 * Features:
 * - Advanced Tables (merge, resize, context menu)
 * - Track Changes (suggestion mode with accept/reject)
 * - Comment Threads
 * - Clean Paste from Word
 * - Email-ready HTML export
 */

// Main component
export { BankingEditor, BankingEditor as default } from './components/BankingEditor';
export type { BankingEditorProps, BankingEditorRef, BankingEditorUser } from './components/BankingEditor';

// Sub-components
export { Toolbar } from './components/Toolbar';
export { CommentSidebar } from './components/CommentSidebar';

// Modules
export { AdvancedTableModule } from './modules/AdvancedTableModule';
export { SuggestionModule } from './modules/SuggestionModule';
export type { EditorMode, Suggestion, SuggestionUser } from './modules/SuggestionModule';
export { CommentModule } from './modules/CommentModule';
export type { CommentThread, Comment, CommentUser } from './modules/CommentModule';
export { CleanPasteModule } from './modules/CleanPasteModule';

// Formats
export { 
  AdvancedTableCell, 
  AdvancedTableRow, 
  AdvancedTableBody, 
  AdvancedTableContainer,
  registerAdvancedTable,
} from './formats/AdvancedTable';
export { 
  SuggestionInsert, 
  SuggestionDelete,
  registerSuggestionFormats,
} from './formats/Suggestion';
export { 
  CommentHighlight,
  registerCommentFormat,
} from './formats/Comment';

// Utilities
export { 
  convertToEmailHTML, 
  deltaToEmailHTML, 
  getCleanHTML,
  copyEmailHTMLToClipboard,
} from './utils/emailExporter';
export type { EmailExportOptions } from './utils/emailExporter';

// Re-export Quill types for convenience
export { default as Quill } from 'quill';
export { default as Delta } from 'quill-delta';
