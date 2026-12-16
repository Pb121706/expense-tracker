import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Header, HeaderFallback } from "@/components/header";
import "./globals.css";

// 內文用黑體、標題用明體（襯線字），營造沉穩的高級感。
// 中文字型很大，preload: false 讓瀏覽器只下載頁面上用到的字
const notoSans = Noto_Sans_TC({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  preload: false,
});

const notoSerif = Noto_Serif_TC({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: "AI 合約審查器",
  description: "簽約之前，讓 AI 先替你讀過每一條。上傳合約，數十秒內找出風險條款並提供修改建議。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className={`${notoSans.variable} ${notoSerif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
