"use client";

import { useI18n } from "@/app/lib/i18n";
import type { AppearanceSettings } from "@/app/lib/settings";
import type { Symbology } from "@/app/lib/symbologies";
import { Card, Field, NumberInput, Range, Select, Toggle } from "./ui";

export function AppearancePanel({
  value,
  onChange,
  symbology,
}: {
  value: AppearanceSettings;
  onChange: (v: AppearanceSettings) => void;
  symbology: Symbology;
}) {
  const { t } = useI18n();
  const set = <K extends keyof AppearanceSettings>(k: K, v: AppearanceSettings[K]) =>
    onChange({ ...value, [k]: v });

  // EAN/UPC text is drawn inside the symbol: no custom format or size.
  const hasCaption = !symbology.integratedText;

  return (
    <Card title={t("appearance")}>
      <Toggle checked={value.showText} onChange={(v) => set("showText", v)} label={t("showText")} />

      {value.showText && hasCaption && (
        <>
          <div className="grid grid-cols-[1fr_auto] gap-3">
              <Field label={t("textFormat")}>
                <Select
                  value={value.textFormat}
                  onChange={(e) => set("textFormat", e.target.value as AppearanceSettings["textFormat"])}
                >
                  <option value="data">{t("textFormatData")}</option>
                  <option value="paren">{t("textFormatParen")}</option>
                </Select>
              </Field>
              {value.textFormat === "paren" && (
                <div className="w-24">
                  <Field label={t("parenLength")}>
                    <NumberInput
                      value={value.parenLength}
                      onChange={(v) => set("parenLength", v)}
                      min={1}
                      max={20}
                    />
                  </Field>
                </div>
              )}
          </div>
          <Field label={t("textSize")}>
            <Range value={value.textSize} onChange={(v) => set("textSize", v)} min={6} max={20} />
          </Field>
        </>
      )}

      {!symbology.is2D && (
        <Field label={t("barHeight")}>
          <Range
            value={value.barHeightPct}
            onChange={(v) => set("barHeightPct", v)}
            min={20}
            max={100}
            step={5}
            format={(v) => `%${v}`}
          />
        </Field>
      )}

      <Field label={t("padding")}>
        <Range
          value={value.padding}
          onChange={(v) => set("padding", v)}
          min={0}
          max={10}
          step={0.5}
          format={(v) => `${v} mm`}
        />
      </Field>
    </Card>
  );
}
