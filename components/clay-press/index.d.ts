export interface ClayPressProgress {value: number; complete: boolean}
export declare function clampProgress(value: unknown): number;
export declare function pressPose(value: unknown): number;
export declare class ClayPress extends HTMLElement {
  value: number;
  addEventListener(type: 'cd-press', listener: (event: CustomEvent<ClayPressProgress>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { 'cd-clay-press': ClayPress } }
