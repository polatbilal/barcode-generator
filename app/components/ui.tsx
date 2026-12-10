import React from "react";

export function Card({
  title,
  children,
  actions,
}: {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-pd-line2 bg-pd-win shadow-[var(--pd-card-shadow)]">
      <header className="flex h-10 items-center justify-between border-b border-pd-line bg-pd-bar px-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-pd-muted">{title}</h2>
        {actions}
      </header>
      <div className="space-y-4 p-4">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-pd-muted">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-pd-dim">{hint}</span>}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-pd-line2 bg-pd-field px-3 py-2 text-sm text-pd-hi transition-colors hover:border-pd-dim focus:border-pd-accent focus:outline-none focus:ring-2 focus:ring-pd-accent/20";

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={inputClass} />;
}

export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <div className="relative">
      <input
        type="number"
        value={Number.isFinite(value) ? value : ""}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const v = parseFloat(e.target.value);
          if (Number.isNaN(v)) return;
          onChange(clamp(v, min, max));
        }}
        className={`${inputClass} ${suffix ? "pr-10" : ""}`}
      />
      {suffix && (
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs text-pd-dim">
          {suffix}
        </span>
      )}
    </div>
  );
}

export function Range({
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
}: {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: (v: number) => string;
}) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 accent-pd-accent"
      />
      <span className="w-14 text-right font-mono text-xs tabular-nums text-pd-muted">
        {format ? format(value) : value}
      </span>
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      <span className="text-sm text-pd-text">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 shrink-0 rounded-full transition ${
          checked ? "bg-pd-accent" : "bg-pd-line2"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full shadow transition-all ${
            checked ? "left-[18px] bg-pd-ink" : "left-0.5 bg-pd-muted"
          }`}
        />
      </button>
    </label>
  );
}

export function clamp(v: number, min?: number, max?: number) {
  if (min !== undefined && v < min) return min;
  if (max !== undefined && v > max) return max;
  return v;
}
