# Banking-Grade Quill Editor (Pro Features)

A feature-rich React-based rich text editor built on **Quill v2**, designed for banking CMS and enterprise email creation. This editor replicates "Paid" features from enterprise editors (like CKEditor/TinyMCE) using open-source technologies.

## 🚀 Features

### 📊 Advanced Tables (The "Excel" Experience)
- **Context Menu**: Right-click on any cell to access table operations
- **Merge/Unmerge Cells**: Combine or split cells with Shift+Click selection
- **Column Resize**: Drag column borders to adjust width
- **Row/Column Operations**: Insert and delete rows/columns
- **Delete Table**: Remove entire tables easily

### ✏️ Suggestion Mode (Track Changes)
- **Mode Toggle**: Switch between "Editing" and "Suggesting" modes
- **Visual Indicators**:
  - Added text: Green background + Underline
  - Deleted text: Red background + Strikethrough (text remains visible)
- **Accept/Reject**: Click any suggestion to open tooltip with Accept/Reject buttons
- **Bulk Actions**: Accept or reject all suggestions at once
- **Author Attribution**: Each suggestion tracks who made the change

### 💬 Comment Threads
- **Inline Comments**: Select text and click the comment button
- **Sidebar View**: All comments displayed in a collapsible sidebar
- **Reply Support**: Add replies to existing comment threads
- **Resolve/Delete**: Mark threads as resolved or delete them
- **Navigation**: Click a comment in sidebar to navigate to the highlighted text

### 📋 Clean Paste from Word
- **Automatic Detection**: Recognizes MS Word content on paste
- **Smart Cleaning**:
  - Strips `MsoNormal` classes and Office XML tags
  - Removes conditional comments
  - Cleans Word-specific styles (mso-*, tab-stops, etc.)
- **Preserves Formatting**: Keeps bold, italic, underline, and tables
- **List Conversion**: Converts Word list formatting to proper HTML lists
- **Image Handling**: Optionally strips or converts images to placeholders

### 📧 Email-Ready Output
- **Inline Styles**: Exports HTML with inline CSS (no classes)
- **Email Client Compatible**: Works with Outlook, Gmail, Apple Mail, etc.
- **Clean Output**: Auto-accepts suggestions, strips comments
- **Table Wrapper**: Optional wrapper table for maximum compatibility
- **Customizable**: Configure fonts, colors, and styling

## 📦 Installation

```bash
npm install banking-editor
# or
yarn add banking-editor
```

## 🔧 Usage

### Basic Usage

```tsx
import React, { useRef } from 'react';
import { BankingEditor, BankingEditorRef } from 'banking-editor';

function App() {
  const editorRef = useRef<BankingEditorRef>(null);

  return (
    <BankingEditor
      ref={editorRef}
      user={{ id: 'user-1', name: 'John Doe' }}
      placeholder="Start typing..."
      onTextChange={(delta, oldDelta, source) => {
        console.log('Content changed:', delta);
      }}
      onExport={(html) => {
        console.log('Email HTML:', html);
      }}
    />
  );
}
```

### With All Features

```tsx
import { 
  BankingEditor, 
  BankingEditorRef,
  EditorMode,
  Suggestion,
  CommentThread
} from 'banking-editor';

function App() {
  const editorRef = useRef<BankingEditorRef>(null);

  return (
    <BankingEditor
      ref={editorRef}
      defaultValue="<p>Initial content...</p>"
      user={{ id: 'user-1', name: 'John Banker' }}
      placeholder="Start typing your email..."
      readOnly={false}
      initialMode="editing"
      showCommentsSidebar={true}
      onModeChange={(mode: EditorMode) => {
        console.log('Mode:', mode);
      }}
      onSuggestionCreate={(suggestion: Suggestion) => {
        console.log('Suggestion created:', suggestion);
      }}
      onSuggestionAccept={(suggestion: Suggestion) => {
        console.log('Suggestion accepted:', suggestion);
      }}
      onSuggestionReject={(suggestion: Suggestion) => {
        console.log('Suggestion rejected:', suggestion);
      }}
      onCommentThreadCreate={(thread: CommentThread) => {
        console.log('Comment thread created:', thread);
      }}
      onExport={(html: string) => {
        // Send email HTML to your API
        sendEmail(html);
      }}
      emailExportOptions={{
        baseFontFamily: 'Arial, sans-serif',
        baseFontSize: '14px',
        maxWidth: '600px',
      }}
    />
  );
}
```

### Using the Ref API

```tsx
const editorRef = useRef<BankingEditorRef>(null);

// Get content
const html = editorRef.current?.getHTML();
const delta = editorRef.current?.getContents();
const text = editorRef.current?.getText();

// Get email-ready HTML
const emailHtml = editorRef.current?.getEmailHTML({
  wrapInTable: true,
  maxWidth: '600px',
});

// Set content
editorRef.current?.setContents(new Delta().insert('Hello World\n'));

// Format
editorRef.current?.format('bold', true);

// Mode control
editorRef.current?.setMode('suggesting');
const mode = editorRef.current?.getMode();

// Suggestions
const suggestions = editorRef.current?.getSuggestions();
editorRef.current?.acceptAllSuggestions();
editorRef.current?.rejectAllSuggestions();

// Comments
const threads = editorRef.current?.getCommentThreads();

// Focus
editorRef.current?.focus();
editorRef.current?.blur();
```

## 🎨 Styling

The editor comes with built-in Tailwind CSS styles. Make sure you have Tailwind CSS configured in your project:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/banking-editor/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'bank-primary': '#1e40af',
        'bank-secondary': '#3b82f6',
        'suggestion-add': '#dcfce7',
        'suggestion-delete': '#fee2e2',
        'comment-highlight': '#fef9c3',
      },
    },
  },
};
```

Or import the pre-built CSS:

```tsx
import 'banking-editor/dist/style.css';
```

## 📚 API Reference

### BankingEditorProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultValue` | `Delta \| string` | - | Initial content |
| `user` | `BankingEditorUser` | `{ id: 'default', name: 'User' }` | Current user |
| `placeholder` | `string` | `'Start typing...'` | Placeholder text |
| `readOnly` | `boolean` | `false` | Read-only mode |
| `initialMode` | `EditorMode` | `'editing'` | Initial mode |
| `showCommentsSidebar` | `boolean` | `true` | Show comments sidebar |
| `onTextChange` | `function` | - | Content change callback |
| `onSelectionChange` | `function` | - | Selection change callback |
| `onModeChange` | `function` | - | Mode change callback |
| `onSuggestionCreate` | `function` | - | Suggestion created callback |
| `onSuggestionAccept` | `function` | - | Suggestion accepted callback |
| `onSuggestionReject` | `function` | - | Suggestion rejected callback |
| `onCommentThreadCreate` | `function` | - | Comment thread created callback |
| `onCommentAdd` | `function` | - | Comment added callback |
| `onExport` | `function` | - | Export callback |
| `emailExportOptions` | `EmailExportOptions` | - | Export options |
| `className` | `string` | - | Additional CSS class |

### EmailExportOptions

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `baseFontFamily` | `string` | `'Arial, Helvetica, sans-serif'` | Base font |
| `baseFontSize` | `string` | `'14px'` | Base font size |
| `baseLineHeight` | `string` | `'1.5'` | Line height |
| `baseColor` | `string` | `'#333333'` | Text color |
| `linkColor` | `string` | `'#0066cc'` | Link color |
| `linkUnderline` | `boolean` | `true` | Underline links |
| `tableBorder` | `string` | `'1px solid #dddddd'` | Table border |
| `tableCellPadding` | `string` | `'8px'` | Cell padding |
| `maxWidth` | `string` | `'600px'` | Max content width |
| `acceptSuggestions` | `boolean` | `true` | Accept all suggestions |
| `stripComments` | `boolean` | `true` | Remove comments |
| `wrapInTable` | `boolean` | `true` | Wrap in email table |
| `backgroundColor` | `string` | `'#ffffff'` | Background color |

## 🔌 Using Individual Modules

You can also use the individual modules separately:

```tsx
import Quill from 'quill';
import { 
  AdvancedTableModule,
  SuggestionModule,
  CommentModule,
  CleanPasteModule 
} from 'banking-editor';

// Register modules
Quill.register('modules/advancedTable', AdvancedTableModule);
Quill.register('modules/suggestion', SuggestionModule);
Quill.register('modules/comment', CommentModule);
Quill.register('modules/clipboard', CleanPasteModule, true);

// Use with vanilla Quill
const quill = new Quill('#editor', {
  modules: {
    advancedTable: { contextMenu: true, resizable: true },
    suggestion: { enabled: true, user: { id: '1', name: 'User' } },
    comment: { enabled: true, user: { id: '1', name: 'User' } },
    clipboard: { stripImages: false },
  },
});
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

## 📄 License

MIT License - feel free to use in commercial projects.

## 🙏 Acknowledgments

- Built on [Quill v2](https://quilljs.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- React support via [Vite](https://vitejs.dev/)
