import { toSVG, type RenderOptions } from "bwip-js/browser";
import type { MessageKey } from "./i18n";
import type { AppearanceSettings } from "./settings";
import type { Symbology } from "./symbologies";

export type RenderResult =
  | { ok: true; svg: string; caption: string | null }
  | { ok: false; error: string; errorKey?: MessageKey };

const SCALE = 2;
/** bwip-js drawing units per millimetre of bar height at our scale. */
const UNITS_PER_MM = (SCALE * 72) / 25.4;
const PROBE_HEIGHT_MM = 10;
const MIN_BAR_HEIGHT_MM = 3;
const PT_TO_MM = 25.4 / 72;
const CAPTION_LINE = 1.3;

export function formatText(value: string, a: AppearanceSettings): string {
  if (a.textFormat === "paren" && value.length > a.parenLength && a.parenLength > 0) {
    return `(${value.slice(0, a.parenLength)})${value.slice(a.parenLength)}`;
  }
  return value;
}

/** Whether the human-readable text is drawn as an HTML caption under the symbol. */
export function usesCaption(sym: Symbology, a: AppearanceSettings): boolean {
  return a.showText && !sym.integratedText;
}

/** Height (mm) reserved under the symbol for its caption. */
export function captionHeightMm(a: AppearanceSettings): number {
  return a.textSize * PT_TO_MM * CAPTION_LINE;
}

function viewBoxSize(svg: string): { w: number; h: number } {
  const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return m ? { w: parseFloat(m[1]), h: parseFloat(m[2]) } : { w: 1, h: 1 };
}

function cleanError(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  // "bwipp.ean13badLength#6878: EAN-13 must be 12 or 13 digits" -> the readable part
  const i = msg.indexOf(": ");
  return i >= 0 ? msg.slice(i + 2) : msg;
}

/**
 * Renders a barcode as an SVG string sized for a box of `boxW` x `boxH` mm
 * (the label's content area). Linear codes get a bar height that fills the
 * box proportionally; the SVG is later scaled to fit with its aspect ratio kept.
 */
export function renderBarcode(
  value: string,
  sym: Symbology,
  a: AppearanceSettings,
  boxW: number,
  boxH: number,
): RenderResult {
  const nonAscii = /[^\x00-\x7f]/.test(value);
  if (nonAscii && (!sym.is2D || sym.category === "gs1")) {
    return { ok: false, error: "", errorKey: "errNonAscii" };
  }

  try {
    const opts: Record<string, unknown> = {
      bcid: sym.id,
      // 2D codes carry UTF-8 bytes so phone scanners decode Turkish characters correctly.
      text: nonAscii ? toUtf8Binary(value) : value,
      scale: SCALE,
    };
    const caption = usesCaption(sym, a) ? formatText(value, a) : null;

    if (sym.is2D) {
      return { ok: true, svg: toSVG(opts as unknown as RenderOptions), caption };
    }

    // EAN/UPC digits are part of the symbol and scale with it, as the standard intends.
    opts.includetext = sym.integratedText && a.showText;
    const svgAt = (heightMm: number) =>
      toSVG({ ...opts, height: heightMm } as unknown as RenderOptions);

    // Learn the symbol width and the non-bar (text) height, then size the bars
    // so the symbol fills the box (times the user's height percentage).
    const probe = viewBoxSize(svgAt(PROBE_HEIGHT_MM));
    const extra = probe.h - PROBE_HEIGHT_MM * UNITS_PER_MM;
    const fillUnits = probe.w * (boxH / boxW) - extra;
    const heightMm = Math.max(
      MIN_BAR_HEIGHT_MM,
      ((fillUnits / UNITS_PER_MM) * a.barHeightPct) / 100,
    );

    return { ok: true, svg: svgAt(heightMm), caption };
  } catch (e) {
    return { ok: false, error: cleanError(e) };
  }
}

function toUtf8Binary(s: string): string {
  return Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join("");
}
