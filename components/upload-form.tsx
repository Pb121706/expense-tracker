"use client";

import Link from "next/link";
import { useState } from "react";
import type { ContractRecord } from "@/lib/types";
import { formatFileSize } from "@/lib/format";
import { ReviewResult } from "./review-result";

export function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ContractRecord | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/contracts", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "審查失敗");
      setResult(data.contract);
    } catch (err) {
      setError(err instanceof Error ? err.message : "審查失敗");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="card mt-10 p-6 sm:p-8">
        <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-plum/30 bg-gradient-to-b from-white/80 to-plum/[0.03] px-6 py-14 text-center transition hover:border-plum/60">
          <span className="grid size-14 place-items-center rounded-2xl bg-plum/10 text-plum-deep transition group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M12 15V4m0 0L8 8m4-4 4 4M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {file ? (
            <>
              <span className="mt-5 font-medium text-ink">{file.name}</span>
              <span className="mt-1 text-sm text-ink-mute">{formatFileSize(file.size)} · 點擊更換檔案</span>
            </>
          ) : (
            <>
              <span className="mt-5 font-medium text-ink">點擊選擇合約檔案</span>
              <span className="mt-1 text-sm text-ink-mute">PDF・DOCX・TXT，4 MB 以內</span>
            </>
          )}
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>
        <button type="submit" disabled={!file || loading} className="btn-primary mt-6 w-full">
          {loading ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              AI 正在逐條審查，請稍候…
            </>
          ) : (
            "開始審查"
          )}
        </button>
        {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <p className="mt-4 text-center text-xs leading-6 text-ink-mute">⚖️ AI 審查結果僅供參考，不構成法律意見；重要合約請諮詢專業律師。</p>
      </form>

      {result && (
        <div className="mt-12">
          <ReviewResult contract={result} />
          <p className="mt-8 text-center text-sm">
            <Link href="/history" className="link">
              這份審查已存到歷史紀錄 →
            </Link>
          </p>
        </div>
      )}
    </>
  );
}
