/**
 * Type declarations for Quill v2
 */
declare module 'quill' {
  import Delta from 'quill-delta';
  
  export interface QuillOptions {
    theme?: string;
    debug?: string | boolean;
    modules?: Record<string, any>;
    placeholder?: string;
    readOnly?: boolean;
    formats?: string[];
    bounds?: HTMLElement | string | null;
    container?: string | HTMLElement;
    registry?: any;
  }

  export interface Range {
    index: number;
    length: number;
  }

  export interface Bounds {
    left: number;
    top: number;
    right: number;
    bottom: number;
    height: number;
    width: number;
  }

  export interface Sources {
    API: 'api';
    USER: 'user';
    SILENT: 'silent';
  }

  export interface Events {
    EDITOR_CHANGE: 'editor-change';
    SCROLL_BEFORE_UPDATE: 'scroll-before-update';
    SCROLL_OPTIMIZE: 'scroll-optimize';
    SCROLL_UPDATE: 'scroll-update';
    SELECTION_CHANGE: 'selection-change';
    TEXT_CHANGE: 'text-change';
  }

  class Quill {
    static events: Events;
    static sources: Sources;
    static version: string;
    static imports: Record<string, unknown>;
    
    static import(name: string): any;
    static register(path: string, target: any, overwrite?: boolean): void;
    static register(target: any, overwrite?: boolean): void;
    static find(node: Node, bubble?: boolean): any;
    static debug(level: string | boolean): void;

    container: HTMLElement;
    root: HTMLDivElement;
    scroll: any;
    emitter: any;
    editor: any;
    selection: any;
    theme: any;
    keyboard: any;
    clipboard: any;
    history: any;
    uploader: any;
    options: any;

    constructor(container: string | HTMLElement, options?: QuillOptions);

    getContents(index?: number, length?: number): Delta;
    setContents(delta: Delta | any[], source?: string): Delta;
    getText(index?: number, length?: number): string;
    setText(text: string, source?: string): Delta;
    getSemanticHTML(index?: number, length?: number): string;
    getSemanticHTML(range: Range): string;
    
    getLength(): number;
    getSelection(focus?: boolean): Range | null;
    setSelection(index: number, length?: number, source?: string): void;
    setSelection(range: Range | null, source?: string): void;
    
    getBounds(index: number, length?: number): Bounds | null;
    getFormat(index?: number, length?: number): Record<string, any>;
    getFormat(range?: Range): Record<string, any>;
    
    format(name: string, value: any, source?: string): Delta;
    formatLine(index: number, length: number, formats: Record<string, any>, source?: string): Delta;
    formatLine(index: number, length: number, name: string, value: any, source?: string): Delta;
    formatText(index: number, length: number, formats: Record<string, any>, source?: string): Delta;
    formatText(index: number, length: number, name: string, value: any, source?: string): Delta;
    formatText(range: Range, name: string, value: any, source?: string): Delta;
    removeFormat(index: number, length: number, source?: string): Delta;
    
    insertText(index: number, text: string, source?: string): Delta;
    insertText(index: number, text: string, formats: Record<string, any>, source?: string): Delta;
    insertText(index: number, text: string, name: string, value: any, source?: string): Delta;
    insertEmbed(index: number, type: string, value: any, source?: string): Delta;
    deleteText(index: number, length: number, source?: string): Delta;
    
    updateContents(delta: Delta | any[], source?: string): Delta;
    
    getLine(index: number): [any, number];
    getLeaf(index: number): [any, number];
    getLines(index?: number | Range, length?: number): any[];
    getIndex(blot: any): number;
    
    getModule(name: string): any;
    
    hasFocus(): boolean;
    focus(options?: { preventScroll?: boolean }): void;
    blur(): void;
    
    enable(enabled?: boolean): void;
    disable(): void;
    isEnabled(): boolean;
    
    update(source?: string): void;
    
    on(eventName: string, handler: (...args: any[]) => void): any;
    once(eventName: string, handler: (...args: any[]) => void): any;
    off(eventName: string, handler: (...args: any[]) => void): any;
    
    scrollSelectionIntoView(options?: any): void;
    scrollRectIntoView(rect: any, options?: any): void;
  }

  export default Quill;
}

declare module 'quill-delta' {
  interface Op {
    insert?: string | Record<string, any>;
    delete?: number;
    retain?: number | Record<string, any>;
    attributes?: Record<string, any>;
  }

  interface DeltaStatic {
    Op: typeof Op;
  }

  class Delta {
    static Op: typeof Op;
    ops: Op[];
    
    constructor(ops?: Op[] | { ops: Op[] });
    
    insert(text: string | Record<string, any>, attributes?: Record<string, any>): Delta;
    delete(length: number): Delta;
    retain(length: number | Record<string, any>, attributes?: Record<string, any>): Delta;
    
    push(op: Op): Delta;
    concat(other: Delta): Delta;
    slice(start?: number, end?: number): Delta;
    compose(other: Delta): Delta;
    diff(other: Delta, cursor?: any): Delta;
    transform(other: Delta, priority?: boolean): Delta;
    transformPosition(index: number, priority?: boolean): number;
    
    length(): number;
    changeLength(): number;
    
    eachLine(predicate: (line: Delta, attributes: Record<string, any>, index: number) => boolean | void, newline?: string): void;
    filter(predicate: (op: Op, index: number) => boolean): Op[];
    forEach(predicate: (op: Op, index: number) => void): void;
    map<T>(predicate: (op: Op, index: number) => T): T[];
    reduce<T>(predicate: (acc: T, op: Op, index: number) => T, initial: T): T;
    partition(predicate: (op: Op) => boolean): [Op[], Op[]];
  }

  export { Op };
  export default Delta;
}
