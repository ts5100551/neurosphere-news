import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neurosphere News - 全球AI趨勢新聞",
  description: "Automated global AI news aggregator powered by intelligent crawlers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className="antialiased">{children}</body>
    </html>
  );
}
