/**
 * Banking Editor Demo Application
 * Demonstrates all pro features of the editor
 */
import React, { useRef, useState, useCallback } from 'react';
import 'quill/dist/quill.snow.css';
import { BankingEditor, BankingEditorRef, EditorMode, Suggestion, CommentThread } from './index';

// Sample initial content
const sampleContent = `
<h2>Welcome to Banking Editor Pro</h2>
<p>This editor includes enterprise-grade features typically found only in paid solutions.</p>

<h3>Key Features</h3>
<ul>
  <li><strong>Advanced Tables</strong> - Right-click for context menu, merge cells, resize columns</li>
  <li><strong>Suggestion Mode</strong> - Track changes with Accept/Reject workflow</li>
  <li><strong>Comment Threads</strong> - Select text and add comments</li>
  <li><strong>Clean Paste</strong> - Paste from Word without garbage formatting</li>
  <li><strong>Email Export</strong> - Get inline-styled HTML for Outlook/Gmail</li>
</ul>

<h3>Try the Table Features</h3>
<p>Here's a sample table - right-click to access the context menu:</p>

<table style="width: 100%; border-collapse: collapse;">
  <tbody>
    <tr>
      <td style="border: 1px solid #d1d5db; padding: 8px;"><strong>Product</strong></td>
      <td style="border: 1px solid #d1d5db; padding: 8px;"><strong>Q1</strong></td>
      <td style="border: 1px solid #d1d5db; padding: 8px;"><strong>Q2</strong></td>
      <td style="border: 1px solid #d1d5db; padding: 8px;"><strong>Q3</strong></td>
    </tr>
    <tr>
      <td style="border: 1px solid #d1d5db; padding: 8px;">Savings Account</td>
      <td style="border: 1px solid #d1d5db; padding: 8px;">$1.2M</td>
      <td style="border: 1px solid #d1d5db; padding: 8px;">$1.4M</td>
      <td style="border: 1px solid #d1d5db; padding: 8px;">$1.6M</td>
    </tr>
    <tr>
      <td style="border: 1px solid #d1d5db; padding: 8px;">Credit Cards</td>
      <td style="border: 1px solid #d1d5db; padding: 8px;">$800K</td>
      <td style="border: 1px solid #d1d5db; padding: 8px;">$950K</td>
      <td style="border: 1px solid #d1d5db; padding: 8px;">$1.1M</td>
    </tr>
  </tbody>
</table>

<h3>Try Suggestion Mode</h3>
<p>Click the "Editing" toggle in the toolbar to switch to "Suggesting" mode. Any changes you make will be tracked and can be accepted or rejected.</p>

<h3>Try Comments</h3>
<p>Select any text and click the comment button that appears. Comments will show in the sidebar on the right.</p>
`;

const App: React.FC = () => {
  const editorRef = useRef<BankingEditorRef>(null);
  const [events, setEvents] = useState<string[]>([]);
  const [exportedHtml, setExportedHtml] = useState<string>('');
  const [showExport, setShowExport] = useState(false);

  const addEvent = useCallback((event: string) => {
    setEvents(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${event}`]);
  }, []);

  const handleModeChange = useCallback((mode: EditorMode) => {
    addEvent(`Mode changed to: ${mode}`);
  }, [addEvent]);

  const handleSuggestionCreate = useCallback((suggestion: Suggestion) => {
    addEvent(`Suggestion created: ${suggestion.type} by ${suggestion.author.name}`);
  }, [addEvent]);

  const handleSuggestionAccept = useCallback((suggestion: Suggestion) => {
    addEvent(`Suggestion accepted: ${suggestion.type}`);
  }, [addEvent]);

  const handleSuggestionReject = useCallback((suggestion: Suggestion) => {
    addEvent(`Suggestion rejected: ${suggestion.type}`);
  }, [addEvent]);

  const handleCommentCreate = useCallback((thread: CommentThread) => {
    addEvent(`Comment thread created on: "${thread.selectedText.substring(0, 20)}..."`);
  }, [addEvent]);

  const handleExport = useCallback((html: string) => {
    setExportedHtml(html);
    setShowExport(true);
    addEvent('Content exported as email HTML');
  }, [addEvent]);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Banking-Grade Quill Editor
          </h1>
          <p className="text-gray-600">
            Enterprise features powered by Quill v2 - Open Source Alternative to CKEditor/TinyMCE Pro
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {[
            'Advanced Tables',
            'Track Changes',
            'Comments',
            'Clean Paste',
            'Email Export',
          ].map(feature => (
            <span
              key={feature}
              className="px-3 py-1 bg-bank-primary text-white text-sm rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Editor */}
        <div className="mb-6">
          <BankingEditor
            ref={editorRef}
            defaultValue={sampleContent}
            user={{ id: 'user-1', name: 'John Banker' }}
            placeholder="Start typing your email content..."
            initialMode="editing"
            showCommentsSidebar={true}
            onModeChange={handleModeChange}
            onSuggestionCreate={handleSuggestionCreate}
            onSuggestionAccept={handleSuggestionAccept}
            onSuggestionReject={handleSuggestionReject}
            onCommentThreadCreate={handleCommentCreate}
            onExport={handleExport}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-6 justify-center">
          <button
            onClick={() => {
              const html = editorRef.current?.getHTML();
              console.log('HTML:', html);
              addEvent('Logged HTML to console');
            }}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Log HTML
          </button>
          <button
            onClick={() => {
              const delta = editorRef.current?.getContents();
              console.log('Delta:', delta);
              addEvent('Logged Delta to console');
            }}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Log Delta
          </button>
          <button
            onClick={() => {
              editorRef.current?.acceptAllSuggestions();
              addEvent('Accepted all suggestions');
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Accept All Suggestions
          </button>
          <button
            onClick={() => {
              editorRef.current?.rejectAllSuggestions();
              addEvent('Rejected all suggestions');
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Reject All Suggestions
          </button>
        </div>

        {/* Event Log */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <h3 className="font-semibold text-gray-700 mb-2">Event Log</h3>
          <div className="bg-gray-50 rounded p-3 h-32 overflow-y-auto font-mono text-sm">
            {events.length === 0 ? (
              <span className="text-gray-400">Events will appear here...</span>
            ) : (
              events.map((event, i) => (
                <div key={i} className="text-gray-600">{event}</div>
              ))
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">How to Use</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-bank-primary mb-2">📊 Advanced Tables</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Click "Table" in toolbar to insert a new table</li>
                <li>• Right-click on any cell for context menu</li>
                <li>• Shift+Click to select multiple cells</li>
                <li>• Drag column borders to resize</li>
                <li>• Use "Merge Cells" with selected range</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-bank-primary mb-2">✏️ Suggestion Mode</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Toggle between "Editing" and "Suggesting"</li>
                <li>• In Suggesting: additions are green, deletions red</li>
                <li>• Click on a suggestion to Accept/Reject</li>
                <li>• Use bulk actions to accept/reject all</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-bank-primary mb-2">💬 Comments</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Select text to see the comment button</li>
                <li>• Click the comment thread in sidebar to navigate</li>
                <li>• Reply to existing comments</li>
                <li>• Resolve or delete threads when done</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-bank-primary mb-2">📧 Email Export</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Click "Export Email" to generate inline-styled HTML</li>
                <li>• HTML is copied to clipboard automatically</li>
                <li>• Compatible with Outlook, Gmail, and more</li>
                <li>• Suggestions are auto-accepted, comments stripped</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Export Modal */}
        {showExport && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] flex flex-col">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-semibold">Exported Email HTML</h3>
                <button
                  onClick={() => setShowExport(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="flex-1 overflow-auto p-4">
                <pre className="bg-gray-50 p-4 rounded text-xs overflow-x-auto whitespace-pre-wrap">
                  {exportedHtml}
                </pre>
              </div>
              <div className="p-4 border-t flex gap-2 justify-end">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(exportedHtml);
                    addEvent('HTML copied to clipboard');
                  }}
                  className="px-4 py-2 bg-bank-primary text-white rounded-lg hover:bg-bank-secondary"
                >
                  Copy to Clipboard
                </button>
                <button
                  onClick={() => setShowExport(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
