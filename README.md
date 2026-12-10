# Barkod Oluşturucu | Barcode Generator

[Türkçe](#türkçe) | [English](#english)

## Türkçe

1D, GS1 ve 2D barkodlar için etiket hazırlama ve yazdırma aracı. [Next.js](https://nextjs.org) ve [bwip-js](https://github.com/metafloor/bwip-js) ile geliştirilmiştir.

### Özellikler

- **22 barkod tipi**
  - Perakende: EAN-13, EAN-8, UPC-A, UPC-E, ISBN
  - Endüstriyel: Code 128, Code 39, Code 93, ITF, ITF-14, Codabar, MSI, Pharmacode
  - GS1: GS1-128, GS1 DataBar, GS1 DataMatrix, GS1 QR
  - 2D: QR, Data Matrix, PDF417, Aztec
- **Satır bazında doğrulama:** Hatalı satırlar numarasıyla listelenir. Kontrol haneleri otomatik hesaplanır.
- **Etiket şablonları**
  - Termal rulo: 100×50, 60×40, 38×25 mm vb.
  - A4 etiket kağıtları: 3×8, 2×7, 5×13 vb.
  - Özel ölçü
- **A4 sayfalarında başlangıç konumu:** Kısmen kullanılmış sayfalarda boş etiketten başlanabilir.
- **Görünüm ayarları:** metin göster/gizle, metin boyutu (punto), barkod yüksekliği, kenar boşluğu ve "ilk N karakter parantez içinde" biçimi.
- **Türkçe karakterler:** 2D kodlarda UTF-8 olarak kodlanır. 1D barkodlarda desteklenmediği için uyarı verilir.
- **Kalıcı ayarlar:** Ayarlar ve veriler tarayıcıda saklanır.
- **İki dilli arayüz:** Türkçe ve İngilizce.

### Başlangıç

```bash
pnpm install
pnpm dev
```

### Yazdırma ipuçları

- Yazdırma penceresinde ölçek **%100**, kenar boşluğu **Yok** olmalı.
- Termal yazıcılarda kağıt boyutunu etiket ölçüsüne ayarlayın.

### Kod yapısı

| Yol | İçerik |
| --- | --- |
| `app/lib/symbologies.ts` | Barkod tipleri, örnekler, açıklamalar |
| `app/lib/templates.ts` | Etiket şablonları ve sayfalama |
| `app/lib/render.ts` | bwip-js ile SVG üretimi ve etikete sığdırma |
| `app/lib/print.ts` | Yazdırma HTML'i ve iframe ile yazdırma |
| `app/lib/i18n.tsx` | TR/EN çeviriler |
| `app/components/` | Arayüz bileşenleri |

---

## English

A label design and printing tool for 1D, GS1 and 2D barcodes, built with [Next.js](https://nextjs.org) and [bwip-js](https://github.com/metafloor/bwip-js).

### Features

- **22 symbologies**
  - Retail: EAN/UPC, ISBN
  - Industrial: Code 128/39/93, ITF, Codabar, MSI, Pharmacode
  - GS1: GS1-128, DataBar, GS1 DataMatrix and QR
  - 2D: QR, Data Matrix, PDF417, Aztec
- **Per-line validation:** Invalid lines are reported with their line numbers. Check digits are computed automatically.
- **Label templates:** thermal roll sizes, A4 label sheets and a custom size.
- **Start position on A4 sheets:** Printing can start on the first empty label of a partially used sheet.
- **Appearance settings:** text toggle, text size in points, bar height, padding and a "leading characters in parentheses" format.
- **Persistent settings:** Settings and data are saved in the browser.
- **Bilingual interface:** Turkish and English.

### Getting started

```bash
pnpm install
pnpm dev
```

### Printing tips

- In the print dialog, set scale to **100%** and margins to **None**.
- On thermal printers, set the paper size to the label size.
