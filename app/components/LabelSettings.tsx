"use client";

import { useI18n, type MessageKey } from "@/app/lib/i18n";
import {
  CUSTOM_TEMPLATE_ID,
  TEMPLATES,
  labelsPerPage,
  type LabelTemplate,
} from "@/app/lib/templates";
import { Card, Field, NumberInput, Select } from "./ui";

type NumKey = Exclude<keyof LabelTemplate, "id" | "kind" | "name">;

export function LabelSettings({
  templateId,
  onTemplateChange,
  custom,
  onCustomChange,
  template,
  startPosition,
  onStartPositionChange,
}: {
  templateId: string;
  onTemplateChange: (id: string) => void;
  custom: LabelTemplate;
  onCustomChange: (t: LabelTemplate) => void;
  /** The resolved template currently in use. */
  template: LabelTemplate;
  startPosition: number;
  onStartPositionChange: (v: number) => void;
}) {
  const { t } = useI18n();
  const isCustom = templateId === CUSTOM_TEMPLATE_ID;
  const per = labelsPerPage(template);

  const num = (key: NumKey, label: MessageKey, min: number, max: number, step = 0.1) => (
    <Field label={t(label)}>
      <NumberInput
        value={custom[key]}
        onChange={(v) => onCustomChange({ ...custom, [key]: v })}
        min={min}
        max={max}
        step={step}
        suffix={key === "cols" || key === "rows" ? undefined : "mm"}
      />
    </Field>
  );

  return (
    <Card title={t("label")}>
      <Field label={t("template")}>
        <Select value={templateId} onChange={(e) => onTemplateChange(e.target.value)}>
          <optgroup label={t("groupRoll")}>
            {TEMPLATES.filter((x) => x.kind === "roll").map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </optgroup>
          <optgroup label={t("groupSheet")}>
            {TEMPLATES.filter((x) => x.kind === "sheet").map((x) => (
              <option key={x.id} value={x.id}>
                A4 · {x.name}
              </option>
            ))}
          </optgroup>
          <option value={CUSTOM_TEMPLATE_ID}>{t("custom")}</option>
        </Select>
      </Field>

      {isCustom && (
        <div className="space-y-3 rounded-lg border border-pd-line bg-pd-side p-3">
          <Field label={t("customKind")}>
            <Select
              value={custom.kind}
              onChange={(e) => {
                const kind = e.target.value as LabelTemplate["kind"];
                onCustomChange(
                  kind === "sheet" && custom.kind === "roll"
                    ? { ...custom, kind, pageW: 210, pageH: 297, cols: 2, rows: 5 }
                    : { ...custom, kind },
                );
              }}
            >
              <option value="roll">{t("kindRoll")}</option>
              <option value="sheet">{t("kindSheet")}</option>
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            {num("labelW", "labelW", 10, 300)}
            {num("labelH", "labelH", 5, 300)}
            {custom.kind === "sheet" && (
              <>
                {num("pageW", "pageW", 20, 500)}
                {num("pageH", "pageH", 20, 500)}
                {num("cols", "cols", 1, 20, 1)}
                {num("rows", "rows", 1, 40, 1)}
                {num("marginTop", "marginTop", 0, 100)}
                {num("marginLeft", "marginLeft", 0, 100)}
                {num("gapX", "gapX", 0, 50)}
                {num("gapY", "gapY", 0, 50)}
              </>
            )}
          </div>
        </div>
      )}

      {per > 1 && (
        <Field label={t("startPosition")} hint={t("startPositionHint")}>
          <NumberInput
            value={Math.min(startPosition, per)}
            onChange={onStartPositionChange}
            min={1}
            max={per}
          />
        </Field>
      )}
    </Card>
  );
}
