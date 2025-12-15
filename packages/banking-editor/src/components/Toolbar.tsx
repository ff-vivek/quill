/**
 * Banking Editor Toolbar Component
 * Includes all formatting options plus table and mode controls
 */
import React, { useCallback, useState } from 'react';

interface ToolbarProps {
  quillRef: React.MutableRefObject<any>;
  mode: 'editing' | 'suggesting';
  onModeChange: (mode: 'editing' | 'suggesting') => void;
  onInsertTable: () => void;
  onExportEmail: () => void;
  showComments: boolean;
  onToggleComments: () => void;
}

interface TableDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (rows: number, cols: number) => void;
}

const TableDialog: React.FC<TableDialogProps> = ({ isOpen, onClose, onInsert }) => {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-80">
        <h3 className="text-lg font-semibold mb-4">Insert Table</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rows
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={rows}
              onChange={(e) => setRows(parseInt(e.target.value, 10) || 1)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bank-secondary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Columns
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={cols}
              onChange={(e) => setCols(parseInt(e.target.value, 10) || 1)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bank-secondary focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex gap-2 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onInsert(rows, cols);
              onClose();
            }}
            className="flex-1 px-4 py-2 bg-bank-primary text-white rounded-lg hover:bg-bank-secondary"
          >
            Insert
          </button>
        </div>
      </div>
    </div>
  );
};

export const Toolbar: React.FC<ToolbarProps> = ({
  quillRef,
  mode,
  onModeChange,
  onInsertTable,
  onExportEmail,
  showComments,
  onToggleComments,
}) => {
  const [showTableDialog, setShowTableDialog] = useState(false);

  const format = useCallback((formatName: string, value?: any) => {
    const quill = quillRef.current;
    if (!quill) return;

    const currentFormat = quill.getFormat();
    quill.format(formatName, value === undefined ? !currentFormat[formatName] : value);
  }, [quillRef]);

  const handleInsertTable = useCallback((rows: number, cols: number) => {
    const quill = quillRef.current;
    if (!quill) return;

    const tableModule = quill.getModule('advancedTable');
    if (tableModule) {
      tableModule.insertTable(rows, cols);
    }
  }, [quillRef]);

  return (
    <>
      <div className="banking-editor-toolbar">
        {/* Text Formatting */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => format('bold')}
            title="Bold (Ctrl+B)"
            className="font-bold"
          >
            B
          </button>
          <button
            onClick={() => format('italic')}
            title="Italic (Ctrl+I)"
            className="italic"
          >
            I
          </button>
          <button
            onClick={() => format('underline')}
            title="Underline (Ctrl+U)"
            className="underline"
          >
            U
          </button>
          <button
            onClick={() => format('strike')}
            title="Strikethrough"
            className="line-through"
          >
            S
          </button>
        </div>

        <div className="separator" />

        {/* Headers */}
        <div className="flex items-center gap-1">
          <select
            onChange={(e) => format('header', e.target.value ? parseInt(e.target.value, 10) : false)}
            className="px-2 py-1.5 border border-gray-300 rounded text-sm"
            defaultValue=""
          >
            <option value="">Normal</option>
            <option value="1">Heading 1</option>
            <option value="2">Heading 2</option>
            <option value="3">Heading 3</option>
          </select>
        </div>

        <div className="separator" />

        {/* Lists */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => format('list', 'bullet')}
            title="Bullet List"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button
            onClick={() => format('list', 'ordered')}
            title="Numbered List"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="separator" />

        {/* Alignment */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => format('align', false)}
            title="Align Left"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h16" />
            </svg>
          </button>
          <button
            onClick={() => format('align', 'center')}
            title="Align Center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M7 12h10M4 18h16" />
            </svg>
          </button>
          <button
            onClick={() => format('align', 'right')}
            title="Align Right"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M10 12h10M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="separator" />

        {/* Table */}
        <button
          onClick={() => setShowTableDialog(true)}
          title="Insert Table"
          className="flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M10 3v18M14 3v18M3 3h18v18H3V3z" />
          </svg>
          <span className="text-xs">Table</span>
        </button>

        <div className="separator" />

        {/* Link */}
        <button
          onClick={() => {
            const url = prompt('Enter URL:');
            if (url) format('link', url);
          }}
          title="Insert Link"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </button>

        <div className="flex-1" />

        {/* Mode Toggle */}
        <div
          className={`mode-toggle cursor-pointer ${mode}`}
          onClick={() => onModeChange(mode === 'editing' ? 'suggesting' : 'editing')}
        >
          <span className="w-2 h-2 rounded-full bg-current" />
          <span className="font-medium capitalize">{mode}</span>
        </div>

        {/* Comments Toggle */}
        <button
          onClick={onToggleComments}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-colors ${
            showComments
              ? 'bg-yellow-50 border-yellow-500 text-yellow-700'
              : 'border-gray-300 text-gray-600 hover:bg-gray-50'
          }`}
          title="Toggle Comments"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <span className="text-xs">Comments</span>
        </button>

        {/* Export */}
        <button
          onClick={onExportEmail}
          className="export-button"
          title="Export as Email-Ready HTML"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          Export Email
        </button>
      </div>

      <TableDialog
        isOpen={showTableDialog}
        onClose={() => setShowTableDialog(false)}
        onInsert={handleInsertTable}
      />
    </>
  );
};

export default Toolbar;
