import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "AI Kod Kalite Analizörü | Akıllı Kod Denetimi",
  description: "Yapay zeka destekli kod kalite analizi. Güvenlik açıkları, performans sorunları ve kod kalitesi hakkında anında geri bildirim alın.",
  keywords: ["kod analizi", "AI", "yapay zeka", "kod kalitesi", "güvenlik", "performans"],
  authors: [{ name: "Code Analyzer" }],
  openGraph: {
    title: "AI Kod Kalite Analizörü",
    description: "Yapay zeka destekli kod kalite analizi",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <head>
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
