import type { Lang } from "./i18n";

export type SymbologyCategory = "retail" | "industrial" | "gs1" | "2d";

export interface Symbology {
  /** Stable id used in settings; also the bwip-js encoder name. */
  id: string;
  name: string;
  category: SymbologyCategory;
  is2D: boolean;
  /**
   * Human-readable text is part of the symbol layout (EAN/UPC digits between
   * guard bars) and drawn by bwip-js. All other types get an HTML caption.
   */
  integratedText: boolean;
  example: string;
  hint: Record<Lang, string>;
}

export const SYMBOLOGIES: Symbology[] = [
  // Retail
  {
    id: "ean13",
    name: "EAN-13",
    category: "retail",
    is2D: false,
    integratedText: true,
    example: "590123412345",
    hint: {
      tr: "12 veya 13 hane. Kontrol hanesi 12 hanede otomatik eklenir, 13 hanede doğrulanır.",
      en: "12 or 13 digits. Check digit is added for 12 digits and verified for 13.",
    },
  },
  {
    id: "ean8",
    name: "EAN-8",
    category: "retail",
    is2D: false,
    integratedText: true,
    example: "9638507",
    hint: {
      tr: "7 veya 8 hane; küçük ürünler için.",
      en: "7 or 8 digits; for small packages.",
    },
  },
  {
    id: "upca",
    name: "UPC-A",
    category: "retail",
    is2D: false,
    integratedText: true,
    example: "03600029145",
    hint: { tr: "11 veya 12 hane (Kuzey Amerika).", en: "11 or 12 digits (North America)." },
  },
  {
    id: "upce",
    name: "UPC-E",
    category: "retail",
    is2D: false,
    integratedText: true,
    example: "0123456",
    hint: { tr: "7 veya 8 hane; sıkıştırılmış UPC.", en: "7 or 8 digits; compressed UPC." },
  },
  {
    id: "isbn",
    name: "ISBN",
    category: "retail",
    is2D: false,
    integratedText: true,
    example: "978-1-56581-231-4",
    hint: { tr: "Tireli ISBN-13 kitap numarası.", en: "Hyphenated ISBN-13 book number." },
  },
  // Industrial / logistics
  {
    id: "code128",
    name: "Code 128",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "ABC-123456",
    hint: {
      tr: "Tüm ASCII karakterler; en yaygın genel amaçlı barkod.",
      en: "Full ASCII; the most common general-purpose barcode.",
    },
  },
  {
    id: "code39",
    name: "Code 39",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "CODE39-01",
    hint: {
      tr: "Büyük harf, rakam, boşluk ve - . $ / + % karakterleri.",
      en: "Uppercase letters, digits, space and - . $ / + %.",
    },
  },
  {
    id: "code39ext",
    name: "Code 39 Extended",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "Code39 Ext",
    hint: { tr: "Code 39'un tüm ASCII destekli hali.", en: "Full-ASCII variant of Code 39." },
  },
  {
    id: "code93",
    name: "Code 93",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "CODE93",
    hint: { tr: "Code 39'dan daha kompakt.", en: "More compact than Code 39." },
  },
  {
    id: "interleaved2of5",
    name: "Interleaved 2 of 5",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "12345678",
    hint: { tr: "Yalnızca rakam, çift sayıda hane.", en: "Digits only, even number of digits." },
  },
  {
    id: "itf14",
    name: "ITF-14",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "1540014128876",
    hint: {
      tr: "13 veya 14 hane; koli ve dış ambalaj.",
      en: "13 or 14 digits; cartons and outer packaging.",
    },
  },
  {
    id: "rationalizedCodabar",
    name: "Codabar",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "A40156B",
    hint: {
      tr: "Rakam ve - $ : / . + ; başta ve sonda A–D.",
      en: "Digits and - $ : / . + ; A–D start/stop characters.",
    },
  },
  {
    id: "msi",
    name: "MSI Plessey",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "0123456",
    hint: { tr: "Yalnızca rakam; raf etiketleri.", en: "Digits only; shelf labels." },
  },
  {
    id: "pharmacode",
    name: "Pharmacode",
    category: "industrial",
    is2D: false,
    integratedText: false,
    example: "117480",
    hint: {
      tr: "3 ile 131070 arası sayı; ilaç ambalajı.",
      en: "Number between 3 and 131070; pharmaceutical packaging.",
    },
  },
  // GS1
  {
    id: "gs1-128",
    name: "GS1-128",
    category: "gs1",
    is2D: false,
    integratedText: false,
    example: "(01)09501101530003(17)271231(10)ABC123",
    hint: {
      tr: "Uygulama tanımlayıcıları parantez içinde: (01) GTIN, (17) SKT YYAAGG, (10) parti.",
      en: "Application identifiers in parentheses: (01) GTIN, (17) expiry YYMMDD, (10) batch.",
    },
  },
  {
    id: "databaromni",
    name: "GS1 DataBar",
    category: "gs1",
    is2D: false,
    integratedText: false,
    example: "(01)09501101530003",
    hint: { tr: "(01) ile 14 haneli GTIN.", en: "(01) followed by a 14-digit GTIN." },
  },
  {
    id: "gs1datamatrix",
    name: "GS1 DataMatrix",
    category: "gs1",
    is2D: true,
    integratedText: false,
    example: "(01)09501101530003(17)271231(10)ABC123(21)SN0001",
    hint: {
      tr: "İlaç karekodu (İTS) gibi uygulamalar; AI'lar parantez içinde.",
      en: "E.g. pharmaceutical serialization; AIs in parentheses.",
    },
  },
  {
    id: "gs1qrcode",
    name: "GS1 QR Code",
    category: "gs1",
    is2D: true,
    integratedText: false,
    example: "(01)09501101530003(10)ABC123",
    hint: { tr: "GS1 verisi içeren QR kod.", en: "QR code carrying GS1 data." },
  },
  // 2D
  {
    id: "qrcode",
    name: "QR Code",
    category: "2d",
    is2D: true,
    integratedText: false,
    example: "https://example.com",
    hint: { tr: "URL, metin, iletişim bilgisi vb.", en: "URLs, text, contact details, etc." },
  },
  {
    id: "datamatrix",
    name: "Data Matrix",
    category: "2d",
    is2D: true,
    integratedText: false,
    example: "SN-0001-ABC",
    hint: {
      tr: "Küçük alanlarda yüksek veri yoğunluğu.",
      en: "High data density in small spaces.",
    },
  },
  {
    id: "pdf417",
    name: "PDF417",
    category: "2d",
    is2D: true,
    integratedText: false,
    example: "PDF417 sample data",
    hint: { tr: "Yığılmış 2D kod; kimlik ve kargo.", en: "Stacked 2D code; IDs and shipping." },
  },
  {
    id: "azteccode",
    name: "Aztec",
    category: "2d",
    is2D: true,
    integratedText: false,
    example: "Aztec sample",
    hint: { tr: "Bilet ve biniş kartları.", en: "Tickets and boarding passes." },
  },
];

export const CATEGORY_ORDER: SymbologyCategory[] = ["retail", "industrial", "gs1", "2d"];

export function getSymbology(id: string): Symbology {
  return SYMBOLOGIES.find((s) => s.id === id) ?? SYMBOLOGIES.find((s) => s.id === "code128")!;
}
