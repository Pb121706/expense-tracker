import type { Metadata } from "next";
import { LXGW_WenKai_TC } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Header, HeaderFallback } from "@/components/header";
import "./globals.css";

// 全站使用「霞鶩文楷」：楷書風格但筆畫圓潤，比標楷體柔和。
// 中文字型很大，preload: false 讓瀏覽器只下載頁面上用到的字
const wenkai = LXGW_WenKai_TC({
  variable: "--font-wenkai",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: "AI 合約審查器",
  description: "簽約之前，讓 AI 先替你讀過每一條。上傳合約，數十秒內找出風險條款並提供修改建議。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-Hant" className={`${wenkai.variable} h-full antialiased`}>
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
