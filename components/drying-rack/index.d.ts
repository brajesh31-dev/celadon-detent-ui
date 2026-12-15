export declare const RACK_HOURS: readonly [6,20];
export interface DryingWindow {start: number; end: number}
export declare function normalizeWindow(start: number|string|null, end: number|string|null, moving?: 'start'|'end'): DryingWindow;
export declare class DryingRack extends HTMLElement { readonly window: DryingWindow; }
