import type { Metadata } from "next";
import { UploadForm } from "@/components/upload-form";

export const metadata: Metadata = { title: "審查合約｜AI 合約審查器" };

// 未登入時 proxy.ts 會先導到 /login，能看到這頁的一定是已登入的會員
export default function ReviewPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-16">
      <p className="eyebrow">New Review</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold tracking-wide sm:text-4xl">審查一份合約</h1>
      <p className="mt-4 leading-8 text-ink-soft">上傳 PDF、Word（.docx）或純文字檔，4 MB 以內。AI 會逐條檢視並標出風險條款。</p>
      <UploadForm />
    </div>
  );
}
