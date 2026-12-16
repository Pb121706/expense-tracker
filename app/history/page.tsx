import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LevelBadge } from "@/components/level-badge";
import { getCurrentUser } from "@/lib/auth";
import { formatDateTime, formatFileSize } from "@/lib/format";
import { connectDB } from "@/lib/mongodb";
import type { Level } from "@/lib/types";
import { Contract } from "@/models/Contract";

export const metadata: Metadata = { title: "歷史紀錄｜AI 合約審查器" };

async function HistoryList() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/history");

  await connectDB();
  // 只查這個會員自己的合約
  const contracts = await Contract.find({ userId: user.id })
    .sort({ createdAt: -1 })
    .select("fileName fileSize createdAt review.contractType review.riskLevel review.summary review.risks")
    .lean();

  if (contracts.length === 0) {
    return (
      <div className="card mt-10 p-14 text-center">
        <p className="font-serif text-xl font-semibold">還沒有審查紀錄</p>
        <p className="mt-2 text-sm text-ink-mute">上傳第一份合約，審查結果會自動保存在這裡。</p>
        <Link href="/review" className="btn-primary mt-8">
          上傳第一份合約
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-10 space-y-4">
      {contracts.map((c) => (
        <li key={c._id.toString()}>
          <Link
            href={`/history/${c._id}`}
            className="card block p-6 transition hover:-translate-y-0.5 hover:border-plum/30"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-serif text-lg font-semibold tracking-wide">{c.review?.contractType}</p>
                <p className="mt-1 truncate text-sm text-ink-mute">
                  {c.fileName} · {formatFileSize(c.fileSize)} · {formatDateTime(c.createdAt)}
                </p>
              </div>
              {c.review?.riskLevel && <LevelBadge level={c.review.riskLevel as Level} />}
            </div>
            <p className="mt-4 line-clamp-2 text-sm leading-7 text-ink-soft">{c.review?.summary}</p>
            <p className="mt-4 flex items-center justify-between text-xs text-ink-mute">
              <span>風險條款 {c.review?.risks?.length ?? 0} 項</span>
              <span className="text-plum">查看完整結果 →</span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function HistoryPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-16">
      <p className="eyebrow">History</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold tracking-wide sm:text-4xl">歷史紀錄</h1>
      <p className="mt-4 leading-8 text-ink-soft">你審查過的合約，只有你自己看得到。</p>
      <Suspense fallback={<p className="mt-10 text-sm text-ink-mute">載入中…</p>}>
        <HistoryList />
      </Suspense>
    </div>
  );
}
