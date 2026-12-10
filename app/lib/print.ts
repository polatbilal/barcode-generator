import { slotPosition, type LabelTemplate } from "./templates";

export interface PrintLabel {
  svg: string;
  caption: string | null;
}

export interface PrintOptions {
  pages: (PrintLabel | null)[][];
  template: LabelTemplate;
  padding: number;
  captionSizePt: number;
  title: string;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildPrintHtml({ pages, template: t, padding, captionSizePt, title }: PrintOptions) {
  const pageHtml = pages
    .map((slots) => {
      const labels = slots
        .map((label, i) => {
          if (!label) return "";
          const { x, y } = slotPosition(t, i);
          const caption = label.caption
            ? `<div class="caption">${escapeHtml(label.caption)}</div>`
            : "";
          return `<div class="label" style="left:${x}mm;top:${y}mm"><div class="symbol">${label.svg}</div>${caption}</div>`;
        })
        .join("");
      return `<div class="page">${labels}</div>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<style>
  @page { size: ${t.pageW}mm ${t.pageH}mm; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .page {
    position: relative;
    width: ${t.pageW}mm;
    height: ${t.pageH}mm;
    overflow: hidden;
    break-after: page;
  }
  .page:last-child { break-after: auto; }
  .label {
    position: absolute;
    width: ${t.labelW}mm;
    height: ${t.labelH}mm;
    padding: ${padding}mm;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .symbol { flex: 1 1 auto; min-height: 0; width: 100%; display: flex; }
  .symbol svg { width: 100%; height: 100%; display: block; }
  .caption {
    font: ${captionSizePt}pt/1.3 Arial, Helvetica, sans-serif;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
</style>
</head>
<body>${pageHtml}</body>
</html>`;
}

/** Prints through a hidden iframe so the app page itself is not affected. */
export function printHtml(html: string) {
  const iframe = document.createElement("iframe");
  // display:none iframes are not printable in some browsers; keep it off-screen instead.
  Object.assign(iframe.style, {
    position: "fixed",
    right: "0",
    bottom: "0",
    width: "0",
    height: "0",
    border: "0",
    visibility: "hidden",
  });
  document.body.appendChild(iframe);

  const win = iframe.contentWindow;
  const doc = win?.document;
  if (!win || !doc) {
    iframe.remove();
    return;
  }

  let removed = false;
  const cleanup = () => {
    if (removed) return;
    removed = true;
    iframe.remove();
  };

  doc.open();
  doc.write(html);
  doc.close();

  win.addEventListener("afterprint", () => setTimeout(cleanup, 100));
  setTimeout(() => {
    win.focus();
    win.print();
    // Fallback for browsers that do not fire afterprint.
    setTimeout(cleanup, 60_000);
  }, 100);
}
