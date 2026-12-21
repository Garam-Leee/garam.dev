export interface CaseNode {
  label: string;
  detail?: string;
  children?: CaseNode[];
}

export interface CaseVisual {
  mode: "flow" | "compare" | "parallel";
  lanes: { label: string; steps: CaseNode[] }[];
}

export interface CaseScoreComparison {
  before: number;
  after: number;
  max: number;
}

export type CaseBlock = { title: string; visual?: CaseVisual } & (
  | { kind: "statement"; text: string }
  | { kind: "list"; items: string[]; columns?: 1 | 2 }
  | {
      kind: "metrics";
      items: { value: string; label: string }[];
      scoreComparison?: CaseScoreComparison;
    }
  | { kind: "flow"; steps: CaseNode[] }
  | { kind: "causes"; roots: CaseNode[] }
  | { kind: "table"; columns: string[]; rows: { label: string; cells: string[] }[] }
  | {
      kind: "matrix";
      cells: [{ items: string[] }, { items: string[] }, { items: string[] }, { items: string[] }];
    }
);
