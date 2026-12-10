/** All dimensions are in millimetres. */
export interface LabelTemplate {
  id: string;
  /** roll: thermal printer, one page = one row of labels. sheet: A4 label paper. */
  kind: "roll" | "sheet";
  name: string;
  pageW: number;
  pageH: number;
  labelW: number;
  labelH: number;
  cols: number;
  rows: number;
  marginTop: number;
  marginLeft: number;
  gapX: number;
  gapY: number;
}

const roll = (w: number, h: number): LabelTemplate => ({
  id: `roll-${w}x${h}`,
  kind: "roll",
  name: `${w} × ${h} mm`,
  pageW: w,
  pageH: h,
  labelW: w,
  labelH: h,
  cols: 1,
  rows: 1,
  marginTop: 0,
  marginLeft: 0,
  gapX: 0,
  gapY: 0,
});

const a4 = (
  code: string,
  cols: number,
  rows: number,
  labelW: number,
  labelH: number,
  marginTop: number,
  marginLeft: number,
  gapX: number,
  gapY: number,
): LabelTemplate => ({
  id: `a4-${cols}x${rows}-${labelW}x${labelH}`,
  kind: "sheet",
  name: `${cols}×${rows} · ${labelW} × ${labelH} mm (${cols * rows})${code ? ` · ${code}` : ""}`,
  pageW: 210,
  pageH: 297,
  labelW,
  labelH,
  cols,
  rows,
  marginTop,
  marginLeft,
  gapX,
  gapY,
});

export const TEMPLATES: LabelTemplate[] = [
  roll(100, 50),
  roll(100, 100),
  roll(100, 150),
  roll(80, 50),
  roll(60, 40),
  roll(58, 40),
  roll(50, 30),
  roll(50, 25),
  roll(40, 30),
  roll(38, 25),
  {
    id: "roll-100x150-3up",
    kind: "roll",
    name: "100 × 150 mm · 3 × (100 × 50)",
    pageW: 100,
    pageH: 150,
    labelW: 100,
    labelH: 50,
    cols: 1,
    rows: 3,
    marginTop: 0,
    marginLeft: 0,
    gapX: 0,
    gapY: 0,
  },
  a4("", 3, 8, 70, 37, 0.5, 0, 0, 0),
  a4("", 3, 7, 70, 42.3, 0.45, 0, 0, 0),
  a4("L7163", 2, 7, 99.1, 38.1, 15.15, 4.65, 2.5, 0),
  a4("L7165", 2, 4, 99.1, 67.7, 13.1, 4.65, 2.5, 0),
  a4("L7651", 5, 13, 38.1, 21.2, 10.7, 4.75, 2.5, 0),
  a4("3657", 4, 10, 48.5, 25.4, 21.5, 8, 0, 0),
];

export const CUSTOM_TEMPLATE_ID = "custom";

export const DEFAULT_CUSTOM_TEMPLATE: LabelTemplate = {
  id: CUSTOM_TEMPLATE_ID,
  kind: "roll",
  name: "custom",
  pageW: 100,
  pageH: 50,
  labelW: 100,
  labelH: 50,
  cols: 1,
  rows: 1,
  marginTop: 0,
  marginLeft: 0,
  gapX: 0,
  gapY: 0,
};

/** Keeps a custom template self-consistent (roll pages are exactly one label). */
export function normalizeCustom(t: LabelTemplate): LabelTemplate {
  if (t.kind === "roll") {
    return {
      ...t,
      pageW: t.labelW,
      pageH: t.labelH,
      cols: 1,
      rows: 1,
      marginTop: 0,
      marginLeft: 0,
      gapX: 0,
      gapY: 0,
    };
  }
  return t;
}

export function resolveTemplate(id: string, custom: LabelTemplate): LabelTemplate {
  if (id === CUSTOM_TEMPLATE_ID) return normalizeCustom({ ...custom, id: CUSTOM_TEMPLATE_ID });
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

export function labelsPerPage(t: LabelTemplate): number {
  return t.cols * t.rows;
}

export function slotPosition(t: LabelTemplate, index: number): { x: number; y: number } {
  const col = index % t.cols;
  const row = Math.floor(index / t.cols);
  return {
    x: t.marginLeft + col * (t.labelW + t.gapX),
    y: t.marginTop + row * (t.labelH + t.gapY),
  };
}

/**
 * Splits items into pages. `startPosition` (1-based) skips already-used
 * labels on the first sheet.
 */
export function paginate<T>(items: T[], t: LabelTemplate, startPosition = 1): (T | null)[][] {
  const per = labelsPerPage(t);
  const skip = Math.min(Math.max(startPosition - 1, 0), per - 1);
  const slots: (T | null)[] = [...Array<null>(skip).fill(null), ...items];
  const pages: (T | null)[][] = [];
  for (let i = 0; i < slots.length; i += per) pages.push(slots.slice(i, i + per));
  return pages;
}
