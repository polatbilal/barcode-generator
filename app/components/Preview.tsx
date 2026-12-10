"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/app/lib/i18n";
import type { PrintLabel } from "@/app/lib/print";
import { slotPosition, type LabelTemplate } from "@/app/lib/templates";

const PX_PER_MM = 96 / 25.4;
const MAX_PREVIEW_PAGES = 20;

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export function Preview({
  pages,
  template: t,
  padding,
  captionSizePt,
}: {
  pages: (PrintLabel | null)[][];
  template: LabelTemplate;
  padding: number;
  captionSizePt: number;
}) {
  const { t: tr } = useI18n();
  const [ref, width] = useWidth<HTMLDivElement>();

  const pageWpx = t.pageW * PX_PER_MM;
  const pageHpx = t.pageH * PX_PER_MM;
  // Sheets fill the available width; small roll labels are shown at 1:1 up to 1.5x.
  const scale = width ? Math.min(t.kind === "sheet" ? 1 : 1.5, width / pageWpx) : 0;
  const shown = pages.slice(0, MAX_PREVIEW_PAGES);

  return (
    <div ref={ref} className="w-full">
      {pages.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-pd-line2 font-mono text-sm text-pd-dim">
          {tr("emptyPreview")}
        </div>
      ) : (
        scale > 0 && (
          <>
            <div className="flex flex-wrap gap-4">
              {shown.map((slots, pi) => (
                <div
                  key={pi}
                  className="relative shrink-0 overflow-hidden rounded-sm bg-white shadow-[var(--pd-page-shadow)] ring-1 ring-pd-line2"
                  style={{ width: pageWpx * scale, height: pageHpx * scale }}
                >
                  <div
                    className="absolute left-0 top-0 origin-top-left"
                    style={{
                      width: `${t.pageW}mm`,
                      height: `${t.pageH}mm`,
                      transform: `scale(${scale})`,
                    }}
                  >
                    {Array.from({ length: t.cols * t.rows }).map((_, i) => {
                      const { x, y } = slotPosition(t, i);
                      const label = slots[i];
                      return (
                        <div
                          key={i}
                          className="absolute flex flex-col items-center justify-center overflow-hidden"
                          style={{
                            left: `${x}mm`,
                            top: `${y}mm`,
                            width: `${t.labelW}mm`,
                            height: `${t.labelH}mm`,
                            padding: `${padding}mm`,
                            outline: t.cols * t.rows > 1 ? "1px dashed #cbd5e1" : undefined,
                            outlineOffset: "-1px",
                          }}
                        >
                          {label && (
                            <>
                              <div
                                className="flex min-h-0 w-full flex-1 [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                                dangerouslySetInnerHTML={{ __html: label.svg }}
                              />
                              {label.caption && (
                                <div
                                  className="max-w-full truncate text-center text-black"
                                  style={{
                                    font: `${captionSizePt}pt/1.3 Arial, Helvetica, sans-serif`,
                                  }}
                                >
                                  {label.caption}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            {pages.length > MAX_PREVIEW_PAGES && (
              <p className="mt-4 text-xs text-pd-dim">
                {tr("previewLimited", { n: MAX_PREVIEW_PAGES })}
              </p>
            )}
          </>
        )
      )}
    </div>
  );
}
