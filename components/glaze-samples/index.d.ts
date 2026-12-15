export interface Sample {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly rim: string;
  readonly dark: string;
  readonly detail: string;
}
export declare const samples: readonly Sample[];
export declare function shortestRotation(current: number, target: number): number;
export declare class GlazeSamples extends HTMLElement {
  value: string;
}
