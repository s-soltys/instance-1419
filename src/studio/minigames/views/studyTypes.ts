export interface StudyFrame {
  c: CanvasRenderingContext2D;
  /** Logical coordinates on the 1000 × 500 plate. */
  x: number;
  y: number;
  t: number;
  dt: number;
  down: boolean;
  state: Record<string, number>;
}

export interface Study {
  name: string;
  hint: string;
  draw(frame: StudyFrame): number;
}
