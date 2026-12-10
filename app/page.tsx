"use client";

import { useDeferredValue, useMemo } from "react";
import { AppearancePanel } from "./components/AppearancePanel";
import { DataInput, type LineError } from "./components/DataInput";
import { LabelSettings } from "./components/LabelSettings";
import { Logo } from "./components/Logo";
import { Preview } from "./components/Preview";
import { SymbologyPicker } from "./components/SymbologyPicker";
import { ThemeToggle } from "./components/ThemeToggle";
import { I18nProvider, useI18n, type Lang } from "./lib/i18n";
import { buildPrintHtml, printHtml, type PrintLabel } from "./lib/print";
import { captionHeightMm, renderBarcode, usesCaption, type RenderResult } from "./lib/render";
import { DEFAULT_SETTINGS, usePersistentState, type Settings } from "./lib/settings";
import { getSymbology } from "./lib/symbologies";
import { labelsPerPage, paginate, resolveTemplate } from "./lib/templates";

function BarcodeStudio() {
  const { t, lang, setLang } = useI18n();
  const [settings, setSettings] = usePersistentState<Settings>("barcode.settings", DEFAULT_SETTINGS);
  const [input, setInput] = usePersistentState<string>("barcode.input", "");
  const deferredInput = useDeferredValue(input);

  const update = <K extends keyof Settings>(k: K, v: Settings[K]) =>
    setSettings((s) => ({ ...s, [k]: v }));

  const sym = getSymbology(settings.symbology);
  const template = resolveTemplate(settings.templateId, settings.customTemplate);
  const a = settings.appearance;

  const lines = useMemo(
    () =>
      deferredInput
        .split("\n")
        .map((raw, i) => ({ line: i + 1, value: raw.trim() }))
        .filter((l) => l.value.length > 0),
    [deferredInput],
  );

  // Content box of a label in mm (captions take space below the symbol).
  const boxW = Math.max(1, template.labelW - 2 * a.padding);
  const boxH = Math.max(
    1,
    template.labelH - 2 * a.padding - (usesCaption(sym, a) ? captionHeightMm(a) : 0),
  );

  const rendered = useMemo(() => {
    const map = new Map<string, RenderResult>();
    for (const { value } of lines) {
      if (!map.has(value)) map.set(value, renderBarcode(value, sym, a, boxW, boxH));
    }
    return map;
  }, [lines, sym, a, boxW, boxH]);

  const { labels, errors } = useMemo(() => {
    const labels: PrintLabel[] = [];
    const errors: LineError[] = [];
    for (const { line, value } of lines) {
      const r = rendered.get(value)!;
      if (!r.ok) {
        errors.push({ line, value, error: r.errorKey ? t(r.errorKey) : r.error });
        continue;
      }
      for (let c = 0; c < settings.copies; c++) labels.push({ svg: r.svg, caption: r.caption });
    }
    return { labels, errors };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `t` changes only with `lang`
  }, [lines, rendered, settings.copies, lang]);

  const startPosition = Math.min(settings.startPosition, labelsPerPage(template));
  const pages = useMemo(
    () => paginate(labels, template, startPosition),
    [labels, template, startPosition],
  );

  const handlePrint = () => {
    printHtml(
      buildPrintHtml({
        pages,
        template,
        padding: a.padding,
        captionSizePt: a.textSize,
        title: t("appTitle"),
      }),
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-pd-line bg-pd-bar/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <div className="flex items-center gap-3">
            <a href="https://polat.dev" target="_blank" rel="noopener noreferrer" aria-label="polat.dev">
              <Logo className="h-9 w-9 drop-shadow-[0_0_14px_rgba(52,211,153,0.35)]" />
            </a>
            <div>
              <h1 className="font-mono text-sm font-semibold text-pd-hi">
                {t("appTitle")}
                <span className="font-normal text-pd-dim"> · polat</span>
                <span className="font-normal text-pd-accent">.dev</span>
              </h1>
              <p className="text-xs text-pd-muted">{t("appSubtitle")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
          <ThemeToggle />
          <div
            className="flex rounded-lg border border-pd-line2 bg-pd-field p-0.5 font-mono text-xs"
            role="group"
            aria-label={t("language")}
          >
            {(["tr", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`rounded-md px-2.5 py-1 uppercase ${
                  lang === l ? "bg-pd-sel text-pd-accent" : "text-pd-dim hover:text-pd-hi"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 py-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 space-y-4 lg:w-[380px]">
          <SymbologyPicker value={sym.id} onChange={(id) => update("symbology", id)} />
          <DataInput
            value={input}
            onChange={setInput}
            example={sym.example}
            validCount={lines.length - errors.length}
            errors={errors}
            copies={settings.copies}
            onCopiesChange={(v) => update("copies", Math.round(v))}
          />
          <LabelSettings
            templateId={settings.templateId}
            onTemplateChange={(id) => update("templateId", id)}
            custom={settings.customTemplate}
            onCustomChange={(c) => update("customTemplate", c)}
            template={template}
            startPosition={startPosition}
            onStartPositionChange={(v) => update("startPosition", Math.round(v))}
          />
          <AppearancePanel
            value={a}
            onChange={(v) => update("appearance", v)}
            symbology={sym}
          />
        </aside>

        <section className="min-w-0 flex-1">
          <div className="sticky top-0 z-10 -mx-2 mb-4 flex flex-wrap items-center justify-between gap-3 bg-pd-bg/90 px-2 py-2 backdrop-blur">
            <div className="flex items-baseline gap-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-pd-muted">
                {t("preview")}
              </h2>
              {labels.length > 0 && (
                <span className="font-mono text-xs text-pd-dim">
                  {labels.length === 1 ? t("labelOne") : t("labels", { n: labels.length })} ·{" "}
                  {pages.length === 1 ? t("pageOne") : t("pages", { n: pages.length })} ·{" "}
                  {template.pageW} × {template.pageH} mm
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handlePrint}
              disabled={labels.length === 0}
              className="rounded-lg bg-pd-accent px-5 py-2 text-sm font-semibold text-pd-ink transition hover:-translate-y-px hover:brightness-110 disabled:cursor-not-allowed disabled:bg-pd-line2 disabled:text-pd-dim disabled:hover:translate-y-0"
            >
              {t("print")}
            </button>
          </div>
          {labels.length > 0 && <p className="mb-4 text-xs text-pd-dim">{t("printHint")}</p>}
          <Preview
            pages={pages}
            template={template}
            padding={a.padding}
            captionSizePt={a.textSize}
          />
        </section>
      </main>

      <footer className="border-t border-pd-line bg-pd-bar/60 py-5 text-center font-mono text-xs text-pd-dim">
        <a
          href="https://polat.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pd-muted transition-colors hover:text-pd-accent"
        >
          polat<span className="text-pd-accent">.dev</span>
        </a>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <I18nProvider>
      <BarcodeStudio />
    </I18nProvider>
  );
}
