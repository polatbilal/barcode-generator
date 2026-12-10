import type { Metadata } from "next";
import { themeInitScript } from "./lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barkod Oluşturucu · polat.dev",
  description: "1D, GS1 ve 2D barkodlar için etiket hazırlama ve yazdırma aracı.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-theme is set by the inline script before hydration.
    <html lang="tr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
