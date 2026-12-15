export class BatchLedger extends HTMLElement {
  value: string;
  setDate(value: string, options?: {animate?: boolean; notify?: boolean}): boolean;
}
declare global { interface HTMLElementTagNameMap { 'cd-batch-ledger': BatchLedger; } }
