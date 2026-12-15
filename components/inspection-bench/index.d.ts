export type InspectionCheck = 'glaze' | 'flatness' | 'mark' | 'rim';
export interface InspectionResult { selected: InspectionCheck[]; complete: boolean; changed: InspectionCheck; description: string; }
export declare const checks: readonly Readonly<{id: InspectionCheck; title: string; description: string}>[];
export declare function normalizeChecks(values?: Iterable<InspectionCheck>): InspectionCheck[];
export declare class InspectionBench extends HTMLElement {
  get selected(): InspectionCheck[];
  set selected(values: Iterable<InspectionCheck>);
  get complete(): boolean;
  addEventListener(type: 'cd-inspection', listener: (event: CustomEvent<InspectionResult>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
}
declare global { interface HTMLElementTagNameMap { 'cd-inspection-bench': InspectionBench } }
