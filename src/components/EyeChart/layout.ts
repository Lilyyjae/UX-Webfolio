import type { ChartRow, ChartTarget } from '../../config/eyeChart';

export type LaidOutGlyph = {
  char: string;
  /** Horizontal center, 0–1 of usable width. */
  x: number;
  /** Index into the targets list (visit order) when this glyph is a target. */
  targetIndex?: number;
  id?: string;
};

export type LaidOutRow = ChartRow & { glyphs: LaidOutGlyph[] };

/**
 * Places each row's glyphs on an even, centered grid and inserts the row's
 * target in the slot closest to its preferred `x`.
 */
export function layoutRows(rows: ChartRow[], targets: ChartTarget[]): LaidOutRow[] {
  return rows.map((row, rowIndex) => {
    const targetIndex = targets.findIndex((t) => t.row === rowIndex);
    const target = targets[targetIndex];
    const n = row.fillers.length + (target ? 1 : 0);
    const slotX = (i: number) => (i + 0.5) / n;

    const chars: LaidOutGlyph[] = [...row.fillers].map((char) => ({ char, x: 0 }));

    if (target) {
      const k = Math.min(n - 1, Math.max(0, Math.round(target.x * n - 0.5)));
      chars.splice(k, 0, { char: target.letter, x: 0, targetIndex, id: target.id });
    }

    return { ...row, glyphs: chars.map((g, i) => ({ ...g, x: slotX(i) })) };
  });
}
