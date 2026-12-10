"use client";

import { useI18n } from "@/app/lib/i18n";
import { CATEGORY_ORDER, SYMBOLOGIES, getSymbology } from "@/app/lib/symbologies";
import { Card, Select } from "./ui";

export function SymbologyPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  const { t, lang } = useI18n();
  const sym = getSymbology(value);

  return (
    <Card title={t("symbology")}>
      <Select value={sym.id} onChange={(e) => onChange(e.target.value)}>
        {CATEGORY_ORDER.map((cat) => (
          <optgroup key={cat} label={t(`cat_${cat}`)}>
            {SYMBOLOGIES.filter((s) => s.category === cat).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </optgroup>
        ))}
      </Select>
      <div className="rounded-lg border border-pd-line bg-pd-side px-3 py-2.5 text-xs leading-relaxed text-pd-muted">
        <p>{sym.hint[lang]}</p>
        <p className="mt-1 text-pd-dim">
          {t("example")}: <code className="font-mono text-pd-accent2">{sym.example}</code>
        </p>
      </div>
    </Card>
  );
}
