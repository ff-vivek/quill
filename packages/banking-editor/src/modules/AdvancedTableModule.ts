/**
 * Advanced Table Module for Banking Editor
 * Provides: Context menu, Column resize, Merge/Unmerge operations
 */
import Quill from 'quill';
import Delta from 'quill-delta';
import {
  AdvancedTableCell,
  AdvancedTableRow,
  AdvancedTableBody,
  AdvancedTableContainer,
  registerAdvancedTable,
  tableId,
  rowId,
} from '../formats/AdvancedTable';

const Module = Quill.import('core/module') as any;

interface TableSelection {
  startRow: number;
  startCol: number;
  endRow: number;
  endCol: number;
}

interface ContextMenuPosition {
  x: number;
  y: number;
}

export class AdvancedTableModule extends Module {
  static DEFAULTS = {
    contextMenu: true,
    resizable: true,
  };

  quill: any;
  options: any;
  contextMenu: HTMLDivElement | null = null;
  resizeHandle: HTMLDivElement | null = null;
  isResizing: boolean = false;
  resizeStartX: number = 0;
  resizeColumnIndex: number = -1;
  resizeTable: AdvancedTableContainer | null = null;
  resizeStartWidth: number = 0;
  selectedCells: Set<HTMLTableCellElement> = new Set();
  tableSelection: TableSelection | null = null;

  constructor(quill: any, options: any) {
    super(quill, options);
    
    // Register table formats
    registerAdvancedTable(Quill);
    
    this.quill = quill;
    this.options = options;

    // Set up event listeners
    this.setupEventListeners();
    this.createContextMenu();
    this.listenBalanceCells();
  }

  setupEventListeners(): void {
    // Right-click for context menu
    this.quill.root.addEventListener('contextmenu', this.handleContextMenu.bind(this));
    
    // Click outside to close context menu
    document.addEventListener('click', this.closeContextMenu.bind(this));
    
    // Mouse events for resize
    this.quill.root.addEventListener('mousemove', this.handleMouseMove.bind(this));
    this.quill.root.addEventListener('mousedown', this.handleMouseDown.bind(this));
    document.addEventListener('mousemove', this.handleResizeMove.bind(this));
    document.addEventListener('mouseup', this.handleResizeEnd.bind(this));

    // Cell selection
    this.quill.root.addEventListener('mousedown', this.handleCellSelection.bind(this));
  }

  createContextMenu(): void {
    this.contextMenu = document.createElement('div');
    this.contextMenu.className = 'table-context-menu';
    this.contextMenu.style.display = 'none';
    this.contextMenu.innerHTML = `
      <div class="table-context-menu-item" data-action="insertRowAbove">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
        </svg>
        Insert Row Above
      </div>
      <div class="table-context-menu-item" data-action="insertRowBelow">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
        Insert Row Below
      </div>
      <div class="table-context-menu-separator"></div>
      <div class="table-context-menu-item" data-action="insertColumnLeft">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Insert Column Left
      </div>
      <div class="table-context-menu-item" data-action="insertColumnRight">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
        Insert Column Right
      </div>
      <div class="table-context-menu-separator"></div>
      <div class="table-context-menu-item" data-action="mergeCells">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"/>
        </svg>
        Merge Cells
      </div>
      <div class="table-context-menu-item" data-action="unmergeCells">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16"/>
        </svg>
        Unmerge Cells
      </div>
      <div class="table-context-menu-separator"></div>
      <div class="table-context-menu-item text-red-600" data-action="deleteRow">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
        Delete Row
      </div>
      <div class="table-context-menu-item text-red-600" data-action="deleteColumn">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
        Delete Column
      </div>
      <div class="table-context-menu-item text-red-600" data-action="deleteTable">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
        Delete Table
      </div>
    `;

    // Add click handlers for menu items
    this.contextMenu.querySelectorAll('.table-context-menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = (item as HTMLElement).dataset.action;
        if (action) {
          this.executeAction(action);
        }
        this.closeContextMenu();
      });
    });

    document.body.appendChild(this.contextMenu);
  }

  handleContextMenu(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    const cell = target.closest('td');
    
    if (cell && cell.closest('.banking-advanced-table')) {
      e.preventDefault();
      this.showContextMenu(e.clientX, e.clientY);
    }
  }

  showContextMenu(x: number, y: number): void {
    if (!this.contextMenu) return;
    
    // Position the menu
    this.contextMenu.style.display = 'block';
    this.contextMenu.style.left = `${x}px`;
    this.contextMenu.style.top = `${y}px`;

    // Ensure menu stays within viewport
    const rect = this.contextMenu.getBoundingClientRect();
    if (rect.right > window.innerWidth) {
      this.contextMenu.style.left = `${x - rect.width}px`;
    }
    if (rect.bottom > window.innerHeight) {
      this.contextMenu.style.top = `${y - rect.height}px`;
    }
  }

  closeContextMenu(): void {
    if (this.contextMenu) {
      this.contextMenu.style.display = 'none';
    }
  }

  executeAction(action: string): void {
    const [table, row, cell] = this.getTable();
    if (!table || !cell) return;

    switch (action) {
      case 'insertRowAbove':
        this.insertRowAbove();
        break;
      case 'insertRowBelow':
        this.insertRowBelow();
        break;
      case 'insertColumnLeft':
        this.insertColumnLeft();
        break;
      case 'insertColumnRight':
        this.insertColumnRight();
        break;
      case 'mergeCells':
        this.mergeCells();
        break;
      case 'unmergeCells':
        this.unmergeCells();
        break;
      case 'deleteRow':
        this.deleteRow();
        break;
      case 'deleteColumn':
        this.deleteColumn();
        break;
      case 'deleteTable':
        this.deleteTable();
        break;
    }
  }

  // Column resize handling
  handleMouseMove(e: MouseEvent): void {
    if (this.isResizing) return;

    const target = e.target as HTMLElement;
    const cell = target.closest('td') as HTMLTableCellElement;
    
    if (cell && cell.closest('.banking-advanced-table')) {
      const rect = cell.getBoundingClientRect();
      const isNearRightEdge = e.clientX >= rect.right - 5;

      if (isNearRightEdge) {
        cell.style.cursor = 'col-resize';
      } else {
        cell.style.cursor = '';
      }
    }
  }

  handleMouseDown(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    const cell = target.closest('td') as HTMLTableCellElement;
    
    if (!cell || !cell.closest('.banking-advanced-table')) return;

    const rect = cell.getBoundingClientRect();
    const isNearRightEdge = e.clientX >= rect.right - 5;

    if (isNearRightEdge) {
      e.preventDefault();
      this.isResizing = true;
      this.resizeStartX = e.clientX;
      this.resizeStartWidth = cell.offsetWidth;
      
      // Get column index
      const [table, row, tableCell] = this.getTableAtCell(cell);
      if (table && tableCell) {
        this.resizeTable = table;
        this.resizeColumnIndex = tableCell.cellOffset();
      }
    }
  }

  handleResizeMove(e: MouseEvent): void {
    if (!this.isResizing || !this.resizeTable) return;

    const delta = e.clientX - this.resizeStartX;
    const newWidth = Math.max(50, this.resizeStartWidth + delta);
    
    this.resizeTable.setColumnWidth(this.resizeColumnIndex, `${newWidth}px`);
  }

  handleResizeEnd(): void {
    if (this.isResizing) {
      this.isResizing = false;
      this.resizeTable = null;
      this.resizeColumnIndex = -1;
      this.quill.update(Quill.sources.USER);
    }
  }

  // Cell selection for merge
  handleCellSelection(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    const cell = target.closest('td') as HTMLTableCellElement;
    
    if (!cell || !cell.closest('.banking-advanced-table')) {
      this.clearSelection();
      return;
    }

    if (e.shiftKey && this.selectedCells.size > 0) {
      // Extend selection
      this.extendSelection(cell);
    } else {
      // Start new selection
      this.clearSelection();
      this.selectCell(cell);
    }
  }

  selectCell(cell: HTMLTableCellElement): void {
    cell.classList.add('selected');
    this.selectedCells.add(cell);
  }

  extendSelection(endCell: HTMLTableCellElement): void {
    const startCell = Array.from(this.selectedCells)[0];
    if (!startCell) return;

    const table = startCell.closest('table');
    if (!table || table !== endCell.closest('table')) return;

    this.clearSelection();

    const startRow = (startCell.parentElement as HTMLTableRowElement).rowIndex;
    const endRow = (endCell.parentElement as HTMLTableRowElement).rowIndex;
    const startCol = startCell.cellIndex;
    const endCol = endCell.cellIndex;

    const minRow = Math.min(startRow, endRow);
    const maxRow = Math.max(startRow, endRow);
    const minCol = Math.min(startCol, endCol);
    const maxCol = Math.max(startCol, endCol);

    this.tableSelection = {
      startRow: minRow,
      startCol: minCol,
      endRow: maxRow,
      endCol: maxCol,
    };

    const rows = table.querySelectorAll('tr');
    for (let r = minRow; r <= maxRow; r++) {
      const cells = rows[r].querySelectorAll('td');
      for (let c = minCol; c <= maxCol; c++) {
        if (cells[c]) {
          this.selectCell(cells[c] as HTMLTableCellElement);
        }
      }
    }
  }

  clearSelection(): void {
    this.selectedCells.forEach(cell => {
      cell.classList.remove('selected');
    });
    this.selectedCells.clear();
    this.tableSelection = null;
  }

  // Table operations
  getTable(range = this.quill.getSelection()): [AdvancedTableContainer | null, AdvancedTableRow | null, AdvancedTableCell | null, number] {
    if (range == null) return [null, null, null, -1];
    
    const [cell, offset] = this.quill.getLine(range.index);
    if (cell == null || cell.statics.blotName !== AdvancedTableCell.blotName) {
      return [null, null, null, -1];
    }
    
    const row = cell.parent as AdvancedTableRow;
    const table = row.parent?.parent as AdvancedTableContainer;
    
    return [table, row, cell, offset];
  }

  getTableAtCell(domCell: HTMLTableCellElement): [AdvancedTableContainer | null, AdvancedTableRow | null, AdvancedTableCell | null] {
    const blot = Quill.find(domCell);
    if (!blot || blot.statics.blotName !== AdvancedTableCell.blotName) {
      return [null, null, null];
    }
    
    const cell = blot as AdvancedTableCell;
    const row = cell.parent as AdvancedTableRow;
    const table = row.parent?.parent as AdvancedTableContainer;
    
    return [table, row, cell];
  }

  insertRowAbove(): void {
    const [table, row] = this.getTable();
    if (!table || !row) return;
    
    const index = row.rowOffset();
    table.insertRow(index);
    this.quill.update(Quill.sources.USER);
  }

  insertRowBelow(): void {
    const [table, row] = this.getTable();
    if (!table || !row) return;
    
    const index = row.rowOffset() + 1;
    table.insertRow(index);
    this.quill.update(Quill.sources.USER);
  }

  insertColumnLeft(): void {
    const [table, , cell] = this.getTable();
    if (!table || !cell) return;
    
    const index = cell.cellOffset();
    table.insertColumn(index);
    this.quill.update(Quill.sources.USER);
  }

  insertColumnRight(): void {
    const [table, , cell] = this.getTable();
    if (!table || !cell) return;
    
    const index = cell.cellOffset() + 1;
    table.insertColumn(index);
    this.quill.update(Quill.sources.USER);
  }

  mergeCells(): void {
    if (!this.tableSelection) return;
    
    const [table] = this.getTable();
    if (!table) return;
    
    const { startRow, startCol, endRow, endCol } = this.tableSelection;
    table.mergeCells(startRow, startCol, endRow, endCol);
    this.clearSelection();
    this.quill.update(Quill.sources.USER);
  }

  unmergeCells(): void {
    const [table, row, cell] = this.getTable();
    if (!table || !row || !cell) return;
    
    const rowIndex = row.rowOffset();
    const colIndex = cell.cellOffset();
    table.unmergeCells(rowIndex, colIndex);
    this.quill.update(Quill.sources.USER);
  }

  deleteRow(): void {
    const [table, row] = this.getTable();
    if (!table || !row) return;
    
    const index = row.rowOffset();
    table.deleteRow(index);
    this.quill.update(Quill.sources.USER);
  }

  deleteColumn(): void {
    const [table, , cell] = this.getTable();
    if (!table || !cell) return;
    
    const index = cell.cellOffset();
    table.deleteColumn(index);
    this.quill.update(Quill.sources.USER);
  }

  deleteTable(): void {
    const [table] = this.getTable();
    if (!table) return;
    
    const offset = table.offset(this.quill.scroll);
    table.remove();
    this.quill.update(Quill.sources.USER);
    this.quill.setSelection(offset, Quill.sources.SILENT);
  }

  balanceTables(): void {
    this.quill.scroll.descendants(AdvancedTableContainer).forEach((table: AdvancedTableContainer) => {
      table.balanceCells();
    });
  }

  listenBalanceCells(): void {
    this.quill.on(Quill.events.SCROLL_OPTIMIZE, (mutations: MutationRecord[]) => {
      mutations.some((mutation) => {
        const tagName = (mutation.target as HTMLElement).tagName;
        if (['TD', 'TR', 'TBODY', 'TABLE'].includes(tagName)) {
          this.quill.once(Quill.events.TEXT_CHANGE, (delta: Delta, old: Delta, source: string) => {
            if (source !== Quill.sources.USER) return;
            this.balanceTables();
          });
          return true;
        }
        return false;
      });
    });
  }

  /**
   * Insert a new table with specified dimensions
   */
  insertTable(rows: number, columns: number): void {
    const range = this.quill.getSelection();
    if (range == null) return;

    const tableIdValue = tableId();
    let tableHtml = `<table class="banking-advanced-table" data-table-id="${tableIdValue}" style="width: 100%; border-collapse: collapse;"><tbody>`;
    
    for (let r = 0; r < rows; r++) {
      const rowIdValue = rowId();
      tableHtml += '<tr>';
      for (let c = 0; c < columns; c++) {
        tableHtml += `<td class="banking-table-cell" data-row="${rowIdValue}" style="border: 1px solid #d1d5db; padding: 8px; min-width: 80px;"><br></td>`;
      }
      tableHtml += '</tr>';
    }
    
    tableHtml += '</tbody></table><p><br></p>';

    // Insert the table
    this.quill.clipboard.dangerouslyPasteHTML(range.index, tableHtml, Quill.sources.USER);
    this.quill.setSelection(range.index + 1, Quill.sources.SILENT);
  }

  destroy(): void {
    if (this.contextMenu) {
      this.contextMenu.remove();
    }
    document.removeEventListener('click', this.closeContextMenu.bind(this));
    document.removeEventListener('mousemove', this.handleResizeMove.bind(this));
    document.removeEventListener('mouseup', this.handleResizeEnd.bind(this));
  }
}

export default AdvancedTableModule;
