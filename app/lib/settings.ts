"use client";

import { useEffect, useState } from "react";
import { DEFAULT_CUSTOM_TEMPLATE, type LabelTemplate } from "./templates";

export interface AppearanceSettings {
  showText: boolean;
  textFormat: "data" | "paren";
  parenLength: number;
  /** Human-readable text size on paper, in points. */
  textSize: number;
  /** Bar height as a percentage of the height that would fill the label. */
  barHeightPct: number;
  /** Inner padding of each label, mm. */
  padding: number;
}

export interface Settings {
  symbology: string;
  templateId: string;
  customTemplate: LabelTemplate;
  startPosition: number;
  copies: number;
  appearance: AppearanceSettings;
}

export const DEFAULT_SETTINGS: Settings = {
  symbology: "code128",
  templateId: "roll-100x50",
  customTemplate: DEFAULT_CUSTOM_TEMPLATE,
  startPosition: 1,
  copies: 1,
  appearance: {
    showText: true,
    textFormat: "data",
    parenLength: 2,
    textSize: 10,
    barHeightPct: 70,
    padding: 3,
  },
};

/** State persisted in localStorage; loaded after mount to keep SSR output stable. */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        setValue((prev) =>
          isPlainObject(prev) && isPlainObject(parsed) ? deepMerge(prev, parsed) : parsed,
        );
      }
    } catch {
      // Ignore corrupt storage.
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    // Only write after the saved value was read, so the initial default never overwrites it.
    if (loaded) localStorage.setItem(key, JSON.stringify(value));
  }, [key, value, loaded]);

  return [value, setValue] as const;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Merges saved values over defaults so newly added settings get their default. */
function deepMerge<T>(base: T, saved: Record<string, unknown>): T {
  const out = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(saved)) {
    if (!(k in out)) continue;
    const b = out[k];
    if (isPlainObject(b) && isPlainObject(v)) out[k] = deepMerge(b, v);
    else if (typeof v === typeof b) out[k] = v;
  }
  return out as T;
}
