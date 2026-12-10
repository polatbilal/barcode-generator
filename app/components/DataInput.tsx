"use client";

import { useI18n } from "@/app/lib/i18n";
import { Card, Field, NumberInput } from "./ui";

export interface LineError {
  line: number;
  value: string;
  error: string;
}

const MAX_ERRORS_SHOWN = 5;

export function DataInput({
  value,
  onChange,
  example,
  validCount,
  errors,
  copies,
  onCopiesChange,
}: {
  value: string;
  onChange: (v: string) => void;
  example: string;
  validCount: number;
  errors: LineError[];
  copies: number;
  onCopiesChange: (v: number) => void;
}) {
  const { t } = useI18n();

  const addExample = () => {
    const sep = value && !value.endsWith("\n") ? "\n" : "";
    onChange(value + sep + example);
  };

  return (
    <Card
      title={t("data")}
      actions={
        <div className="flex gap-3 text-xs">
          <button
            type="button"
            onClick={addExample}
            className="font-mono font-medium text-pd-accent hover:text-pd-accent2"
          >
            {t("fillExample")}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="font-mono text-pd-dim hover:text-pd-hi"
            >
              {t("clear")}
            </button>
          )}
        </div>
      }
    >
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("dataPlaceholder")}
        spellCheck={false}
        className="h-44 w-full resize-y rounded-lg border border-pd-line2 bg-pd-field p-3 font-mono text-sm leading-relaxed text-pd-hi placeholder:font-sans placeholder:text-pd-dim focus:border-pd-accent focus:outline-none focus:ring-2 focus:ring-pd-accent/20"
      />

      {(validCount > 0 || errors.length > 0) && (
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-pd-accent/10 px-2 py-0.5 font-mono font-medium text-pd-accent">
            {t("validCount", { n: validCount })}
          </span>
          {errors.length > 0 && (
            <span className="rounded-full bg-pd-rose/10 px-2 py-0.5 font-mono font-medium text-pd-rose">
              {t("invalidCount", { n: errors.length })}
            </span>
          )}
        </div>
      )}

      {errors.length > 0 && (
        <ul className="space-y-1 rounded-lg border border-pd-rose/25 bg-pd-rose/5 p-3 text-xs text-pd-text">
          {errors.slice(0, MAX_ERRORS_SHOWN).map((e) => (
            <li key={e.line}>
              <span className="font-mono font-semibold text-pd-rose">{t("lineError", { line: e.line })}</span>{" "}
              <code className="font-mono text-pd-hi">{e.value}</code>: {e.error}
            </li>
          ))}
          {errors.length > MAX_ERRORS_SHOWN && (
            <li className="text-pd-muted">
              {t("moreErrors", { n: errors.length - MAX_ERRORS_SHOWN })}
            </li>
          )}
        </ul>
      )}

      <Field label={t("copies")}>
        <NumberInput value={copies} onChange={onCopiesChange} min={1} max={999} />
      </Field>
    </Card>
  );
}
