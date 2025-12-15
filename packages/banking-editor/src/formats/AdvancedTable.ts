/**
 * Advanced Table Formats for Banking Editor
 * Supports: Merge/Unmerge cells, Column resize, Row/Column operations
 */
import Quill from 'quill';

const Block = Quill.import('blots/block') as any;
const Container = Quill.import('blots/container') as any;
const Parchment = Quill.import('parchment') as any;

// Generate unique table/row IDs
function tableId(): string {
  return `table-${Math.random().toString(36).slice(2, 8)}`;
}

function rowId(): string {
  return `row-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Advanced Table Cell with merge support
 */
export class AdvancedTableCell extends Block {
  static blotName = 'advanced-table-cell';
  static tagName = 'TD';
  static className = 'banking-table-cell';

  static create(value: {
    row?: string;
    colspan?: number;
    rowspan?: number;
    width?: string;
  } | string) {
    const node = super.create() as HTMLTableCellElement;
    
    if (typeof value === 'string') {
      node.setAttribute('data-row', value);
    } else if (value) {
      if (value.row) node.setAttribute('data-row', value.row);
      if (value.colspan && value.colspan > 1) {
        node.setAttribute('colspan', String(value.colspan));
        node.setAttribute('data-colspan', String(value.colspan));
      }
      if (value.rowspan && value.rowspan > 1) {
        node.setAttribute('rowspan', String(value.rowspan));
        node.setAttribute('data-rowspan', String(value.rowspan));
      }
      if (value.width) {
        node.style.width = value.width;
        node.setAttribute('data-width', value.width);
      }
    } else {
      node.setAttribute('data-row', rowId());
    }
    
    return node;
  }

  static formats(domNode: HTMLElement): any {
    const formats: any = {};
    if (domNode.hasAttribute('data-row')) {
      formats.row = domNode.getAttribute('data-row');
    }
    if (domNode.hasAttribute('colspan')) {
      formats.colspan = parseInt(domNode.getAttribute('colspan') || '1', 10);
    }
    if (domNode.hasAttribute('rowspan')) {
      formats.rowspan = parseInt(domNode.getAttribute('rowspan') || '1', 10);
    }
    if (domNode.style.width) {
      formats.width = domNode.style.width;
    }
    return Object.keys(formats).length > 0 ? formats : undefined;
  }

  next: this | null = null;

  format(name: string, value: any) {
    if (name === AdvancedTableCell.blotName) {
      if (typeof value === 'object') {
        if (value.row) this.domNode.setAttribute('data-row', value.row);
        if (value.colspan) {
          this.domNode.setAttribute('colspan', String(value.colspan));
          this.domNode.setAttribute('data-colspan', String(value.colspan));
        }
        if (value.rowspan) {
          this.domNode.setAttribute('rowspan', String(value.rowspan));
          this.domNode.setAttribute('data-rowspan', String(value.rowspan));
        }
        if (value.width) {
          this.domNode.style.width = value.width;
          this.domNode.setAttribute('data-width', value.width);
        }
      } else if (typeof value === 'string') {
        this.domNode.setAttribute('data-row', value);
      }
    } else {
      super.format(name, value);
    }
  }

  cellOffset(): number {
    if (this.parent) {
      return (this.parent as any).children.indexOf(this);
    }
    return -1;
  }

  row(): AdvancedTableRow {
    return this.parent as AdvancedTableRow;
  }

  rowOffset(): number {
    const row = this.row();
    return row ? row.rowOffset() : -1;
  }

  table(): AdvancedTableContainer {
    const row = this.row();
    return row && row.table();
  }

  getColspan(): number {
    return parseInt(this.domNode.getAttribute('colspan') || '1', 10);
  }

  getRowspan(): number {
    return parseInt(this.domNode.getAttribute('rowspan') || '1', 10);
  }

  setColspan(span: number): void {
    if (span > 1) {
      this.domNode.setAttribute('colspan', String(span));
      this.domNode.setAttribute('data-colspan', String(span));
    } else {
      this.domNode.removeAttribute('colspan');
      this.domNode.removeAttribute('data-colspan');
    }
  }

  setRowspan(span: number): void {
    if (span > 1) {
      this.domNode.setAttribute('rowspan', String(span));
      this.domNode.setAttribute('data-rowspan', String(span));
    } else {
      this.domNode.removeAttribute('rowspan');
      this.domNode.removeAttribute('data-rowspan');
    }
  }

  setWidth(width: string): void {
    this.domNode.style.width = width;
    this.domNode.setAttribute('data-width', width);
  }
}

/**
 * Advanced Table Row
 */
export class AdvancedTableRow extends Container {
  static blotName = 'advanced-table-row';
  static tagName = 'TR';

  children: any;
  next: this | null = null;

  checkMerge(): boolean {
    const parentCheckMerge = Container.prototype.checkMerge?.call(this);
    if (parentCheckMerge && this.next?.children?.head != null) {
      const thisHead = this.children.head?.formats?.();
      const thisTail = this.children.tail?.formats?.();
      const nextHead = this.next.children.head?.formats?.();
      const nextTail = this.next.children.tail?.formats?.();
      
      if (!thisHead || !thisTail || !nextHead || !nextTail) return false;
      
      const thisTable = thisHead['advanced-table-cell']?.row;
      const thisTableTail = thisTail['advanced-table-cell']?.row;
      const nextTable = nextHead['advanced-table-cell']?.row;
      const nextTableTail = nextTail['advanced-table-cell']?.row;
      
      return (
        thisTable === thisTableTail &&
        thisTable === nextTable &&
        thisTable === nextTableTail
      );
    }
    return false;
  }

  rowOffset(): number {
    if (this.parent) {
      return (this.parent as any).children.indexOf(this);
    }
    return -1;
  }

  table(): AdvancedTableContainer {
    return this.parent && (this.parent as any).parent;
  }

  cells(): AdvancedTableCell[] {
    const cells: AdvancedTableCell[] = [];
    this.children.forEach((child: any) => {
      if (child instanceof AdvancedTableCell) {
        cells.push(child);
      }
    });
    return cells;
  }
}

/**
 * Table Body Container
 */
export class AdvancedTableBody extends Container {
  static blotName = 'advanced-table-body';
  static tagName = 'TBODY';

  children: any;

  rows(): AdvancedTableRow[] {
    const rows: AdvancedTableRow[] = [];
    this.children.forEach((child: any) => {
      if (child instanceof AdvancedTableRow) {
        rows.push(child);
      }
    });
    return rows;
  }
}

/**
 * Advanced Table Container with merge/resize support
 */
export class AdvancedTableContainer extends Container {
  static blotName = 'advanced-table-container';
  static tagName = 'TABLE';
  static className = 'banking-advanced-table';

  children: any;
  scroll: any;

  static create(value?: any): HTMLElement {
    const node = super.create() as HTMLTableElement;
    node.setAttribute('data-table-id', value?.id || tableId());
    node.style.width = value?.width || '100%';
    node.style.borderCollapse = 'collapse';
    return node;
  }

  balanceCells(): void {
    const rows = this.rows();
    if (rows.length === 0) return;

    const maxColumns = rows.reduce((max: number, row: AdvancedTableRow) => {
      let count = 0;
      row.cells().forEach(cell => {
        count += cell.getColspan();
      });
      return Math.max(count, max);
    }, 0);

    rows.forEach((row: AdvancedTableRow) => {
      let currentCount = 0;
      row.cells().forEach(cell => {
        currentCount += cell.getColspan();
      });
      
      const cellsToAdd = maxColumns - currentCount;
      for (let i = 0; i < cellsToAdd; i++) {
        const rowValue = row.children.head?.domNode?.getAttribute?.('data-row') || rowId();
        const cell = this.scroll.create(AdvancedTableCell.blotName, { row: rowValue });
        row.appendChild(cell);
        cell.optimize();
      }
    });
  }

  rows(): AdvancedTableRow[] {
    const body = this.children.head;
    if (!body) return [];
    return body.rows ? body.rows() : [];
  }

  insertColumn(index: number): void {
    const body = this.children.head as AdvancedTableBody;
    if (!body) return;

    body.rows().forEach((row: AdvancedTableRow) => {
      const cells = row.cells();
      let currentCol = 0;
      let insertBeforeCell: AdvancedTableCell | null = null;

      for (const cell of cells) {
        if (currentCol >= index) {
          insertBeforeCell = cell;
          break;
        }
        currentCol += cell.getColspan();
      }

      const rowValue = row.children.head?.domNode?.getAttribute?.('data-row') || rowId();
      const newCell = this.scroll.create(AdvancedTableCell.blotName, { row: rowValue });
      
      if (insertBeforeCell) {
        row.insertBefore(newCell, insertBeforeCell);
      } else {
        row.appendChild(newCell);
      }
    });
  }

  deleteColumn(index: number): void {
    const body = this.children.head as AdvancedTableBody;
    if (!body) return;

    body.rows().forEach((row: AdvancedTableRow) => {
      const cells = row.cells();
      let currentCol = 0;

      for (const cell of cells) {
        const colspan = cell.getColspan();
        if (currentCol <= index && index < currentCol + colspan) {
          if (colspan > 1) {
            cell.setColspan(colspan - 1);
          } else {
            cell.remove();
          }
          break;
        }
        currentCol += colspan;
      }
    });
  }

  insertRow(index: number): void {
    const body = this.children.head as AdvancedTableBody;
    if (!body || body.children.length === 0) return;

    const refRow = body.rows()[index];
    const templateRow = refRow || body.rows()[0];
    const columnCount = templateRow.cells().reduce((sum: number, cell: AdvancedTableCell) => 
      sum + cell.getColspan(), 0);

    const newRowId = rowId();
    const newRow = this.scroll.create(AdvancedTableRow.blotName);

    for (let i = 0; i < columnCount; i++) {
      const cell = this.scroll.create(AdvancedTableCell.blotName, { row: newRowId });
      newRow.appendChild(cell);
    }

    if (refRow) {
      body.insertBefore(newRow, refRow);
    } else {
      body.appendChild(newRow);
    }
  }

  deleteRow(index: number): void {
    const body = this.children.head as AdvancedTableBody;
    if (!body) return;

    const rows = body.rows();
    if (index >= 0 && index < rows.length) {
      rows[index].remove();
    }
  }

  /**
   * Merge selected cells
   */
  mergeCells(startRow: number, startCol: number, endRow: number, endCol: number): void {
    const rows = this.rows();
    if (rows.length === 0) return;

    const rowSpan = endRow - startRow + 1;
    const colSpan = endCol - startCol + 1;

    // Get the first cell to expand
    let firstCell: AdvancedTableCell | null = null;
    let collectedContent = '';

    for (let r = startRow; r <= endRow; r++) {
      const row = rows[r];
      if (!row) continue;
      
      const cells = row.cells();
      let col = 0;
      
      for (const cell of cells) {
        const cellColspan = cell.getColspan();
        
        if (col >= startCol && col <= endCol) {
          if (!firstCell) {
            firstCell = cell;
          } else {
            // Collect content and remove cell
            collectedContent += ' ' + cell.domNode.innerText;
            cell.remove();
          }
        }
        col += cellColspan;
      }
    }

    if (firstCell) {
      firstCell.setColspan(colSpan);
      firstCell.setRowspan(rowSpan);
      firstCell.domNode.setAttribute('data-merged', 'true');
    }
  }

  /**
   * Unmerge a merged cell
   */
  unmergeCells(row: number, col: number): void {
    const rows = this.rows();
    const targetRow = rows[row];
    if (!targetRow) return;

    const cells = targetRow.cells();
    let currentCol = 0;
    
    for (const cell of cells) {
      if (currentCol === col) {
        const colspan = cell.getColspan();
        const rowspan = cell.getRowspan();

        if (colspan > 1 || rowspan > 1) {
          // Reset the original cell
          cell.setColspan(1);
          cell.setRowspan(1);
          cell.domNode.removeAttribute('data-merged');

          // Add cells to fill the space
          const rowValue = cell.domNode.getAttribute('data-row') || rowId();
          
          // Add horizontal cells
          for (let c = 1; c < colspan; c++) {
            const newCell = this.scroll.create(AdvancedTableCell.blotName, { row: rowValue });
            targetRow.insertBefore(newCell, cell.next);
          }

          // Add cells to rows below
          for (let r = 1; r < rowspan; r++) {
            const belowRow = rows[row + r];
            if (belowRow) {
              for (let c = 0; c < colspan; c++) {
                const newRowValue = belowRow.children.head?.domNode?.getAttribute?.('data-row') || rowId();
                const newCell = this.scroll.create(AdvancedTableCell.blotName, { row: newRowValue });
                
                // Find the right position
                const belowCells = belowRow.cells();
                if (belowCells[col + c]) {
                  belowRow.insertBefore(newCell, belowCells[col + c]);
                } else {
                  belowRow.appendChild(newCell);
                }
              }
            }
          }
        }
        break;
      }
      currentCol += cell.getColspan();
    }
  }

  setColumnWidth(columnIndex: number, width: string): void {
    const rows = this.rows();
    rows.forEach((row: AdvancedTableRow) => {
      const cells = row.cells();
      let col = 0;
      for (const cell of cells) {
        if (col === columnIndex) {
          cell.setWidth(width);
          break;
        }
        col += cell.getColspan();
      }
    });
  }
}

// Set up container relationships
AdvancedTableContainer.allowedChildren = [AdvancedTableBody];
AdvancedTableBody.requiredContainer = AdvancedTableContainer;

AdvancedTableBody.allowedChildren = [AdvancedTableRow];
AdvancedTableRow.requiredContainer = AdvancedTableBody;

AdvancedTableRow.allowedChildren = [AdvancedTableCell];
AdvancedTableCell.requiredContainer = AdvancedTableRow;

// Export for registration
export function registerAdvancedTable(QuillInstance: typeof Quill): void {
  QuillInstance.register(AdvancedTableCell, true);
  QuillInstance.register(AdvancedTableRow, true);
  QuillInstance.register(AdvancedTableBody, true);
  QuillInstance.register(AdvancedTableContainer, true);
}

export { tableId, rowId };
