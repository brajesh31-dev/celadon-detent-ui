export class FiringQueue extends HTMLElement {
  readonly order: string[];
  setOrder(order: string[]): boolean;
  moveTo(id: string, index: number): boolean;
}
declare global {
  interface HTMLElementTagNameMap { 'cd-firing-queue': FiringQueue; }
}
