"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "tr" | "en";

const dict = {
  tr: {
    appTitle: "Barkod Oluşturucu",
    appSubtitle: "1D, GS1 ve 2D barkodlar için etiket hazırlama ve yazdırma",
    // Sections
    symbology: "Barkod tipi",
    data: "Veriler",
    label: "Etiket",
    appearance: "Görünüm",
    preview: "Önizleme",
    // Categories
    cat_retail: "Perakende",
    cat_industrial: "Endüstriyel ve lojistik",
    cat_gs1: "GS1",
    cat_2d: "2D kodlar",
    example: "Örnek",
    // Data
    dataPlaceholder: "Her satıra bir barkod verisi girin",
    fillExample: "Örnek veri ekle",
    clear: "Temizle",
    validCount: "{n} geçerli",
    invalidCount: "{n} hatalı",
    lineError: "Satır {line}",
    moreErrors: "ve {n} hata daha",
    copies: "Her barkoddan kopya",
    // Label
    template: "Şablon",
    groupRoll: "Termal etiket (rulo)",
    groupSheet: "A4 etiket kağıdı",
    custom: "Özel ölçü",
    customKind: "Kağıt tipi",
    kindRoll: "Rulo",
    kindSheet: "Sayfa",
    labelW: "Etiket genişliği",
    labelH: "Etiket yüksekliği",
    pageW: "Sayfa genişliği",
    pageH: "Sayfa yüksekliği",
    cols: "Sütun",
    rows: "Satır",
    marginTop: "Üst boşluk",
    marginLeft: "Sol boşluk",
    gapX: "Yatay aralık",
    gapY: "Dikey aralık",
    startPosition: "İlk etiket konumu",
    startPositionHint: "Kısmen kullanılmış sayfada boş etiketlerden başlamak için",
    // Appearance
    showText: "Barkod metnini göster",
    textFormat: "Metin biçimi",
    textFormatData: "Veri olduğu gibi",
    textFormatParen: "İlk karakterler parantez içinde",
    parenLength: "Parantez içi karakter",
    textSize: "Metin boyutu",
    barHeight: "Barkod yüksekliği",
    padding: "Kenar boşluğu",
    // Preview / print
    print: "Yazdır",
    printHint:
      "Yazdırma penceresinde ölçek %100 ve kenar boşluğu “Yok” olmalı. Termal yazıcıda kağıt boyutunu etiket ölçüsüne ayarlayın.",
    pages: "{n} sayfa",
    pageOne: "1 sayfa",
    labels: "{n} etiket",
    labelOne: "1 etiket",
    previewLimited: "Önizlemede ilk {n} sayfa gösteriliyor; yazdırmada tümü basılır.",
    emptyPreview: "Önizleme için soldan veri girin.",
    language: "Dil",
    themeLight: "Açık temaya geç",
    themeDark: "Koyu temaya geç",
    errNonAscii:
      "Türkçe karakter ve ASCII dışı karakterler bu barkod tipinde desteklenmez. 2D kod (QR, Data Matrix) kullanın.",
  },
  en: {
    appTitle: "Barcode Generator",
    appSubtitle: "Design and print labels for 1D, GS1 and 2D barcodes",
    symbology: "Barcode type",
    data: "Data",
    label: "Label",
    appearance: "Appearance",
    preview: "Preview",
    cat_retail: "Retail",
    cat_industrial: "Industrial & logistics",
    cat_gs1: "GS1",
    cat_2d: "2D codes",
    example: "Example",
    dataPlaceholder: "Enter one barcode value per line",
    fillExample: "Add sample data",
    clear: "Clear",
    validCount: "{n} valid",
    invalidCount: "{n} invalid",
    lineError: "Line {line}",
    moreErrors: "and {n} more errors",
    copies: "Copies of each barcode",
    template: "Template",
    groupRoll: "Thermal labels (roll)",
    groupSheet: "A4 label sheets",
    custom: "Custom size",
    customKind: "Paper type",
    kindRoll: "Roll",
    kindSheet: "Sheet",
    labelW: "Label width",
    labelH: "Label height",
    pageW: "Page width",
    pageH: "Page height",
    cols: "Columns",
    rows: "Rows",
    marginTop: "Top margin",
    marginLeft: "Left margin",
    gapX: "Horizontal gap",
    gapY: "Vertical gap",
    startPosition: "First label position",
    startPositionHint: "Start on empty labels of a partially used sheet",
    showText: "Show human-readable text",
    textFormat: "Text format",
    textFormatData: "Value as is",
    textFormatParen: "Leading characters in parentheses",
    parenLength: "Characters in parentheses",
    textSize: "Text size",
    barHeight: "Barcode height",
    padding: "Padding",
    print: "Print",
    printHint:
      "In the print dialog set scale to 100% and margins to “None”. On thermal printers set the paper size to the label size.",
    pages: "{n} pages",
    pageOne: "1 page",
    labels: "{n} labels",
    labelOne: "1 label",
    previewLimited: "Preview shows the first {n} pages; all pages are printed.",
    emptyPreview: "Enter data on the left to see a preview.",
    language: "Language",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    errNonAscii: "Non-ASCII characters are not supported by this barcode type. Use a 2D code (QR, Data Matrix).",
  },
} as const;

export type MessageKey = keyof (typeof dict)["tr"];

type T = (key: MessageKey, vars?: Record<string, string | number>) => string;

const I18nContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: T } | null>(null);

const STORAGE_KEY = "barcode.lang";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("tr");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "tr" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  };

  const t: T = (key, vars) => {
    let s: string = dict[lang][key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
