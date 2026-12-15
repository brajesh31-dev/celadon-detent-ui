export declare const MAX_TILES: 8;
export declare function normalizeTiles(value: string|number|null, fallback?: number): number;
export declare class TileStack extends HTMLElement { count: number; adjust(delta: number): void; }
