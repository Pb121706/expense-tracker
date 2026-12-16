import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "註冊｜AI 合約審查器" };

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-md px-6 pt-20">
      <p className="eyebrow">Get started</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold tracking-wide">註冊</h1>
      <p className="mt-3 mb-8 leading-7 text-ink-soft">用 Email 建立帳號，你上傳的合約只有你自己看得到。</p>
      {/* AuthForm 讀網址參數（登入後要回到哪頁），需要 Suspense 包起來 */}
      <Suspense>
        <AuthForm mode="register" />
      </Suspense>
    </div>
  );
}
