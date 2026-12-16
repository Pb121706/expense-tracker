import type { Metadata } from "next";
import Link from "next/link";
import mongoose from "mongoose";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { ReviewResult } from "@/components/review-result";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import type { ContractRecord } from "@/lib/types";
import { Contract } from "@/models/Contract";

export const metadata: Metadata = { title: "審查結果｜AI 合約審查器" };

async function ContractDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/history/${id}`);
  if (!mongoose.isValidObjectId(id)) notFound();

  await connectDB();
  // 同時比對 _id 和 userId：就算知道別人的合約 id，也查不到別人的資料
  const doc = await Contract.findOne({ _id: id, userId: user.id }).lean();
  if (!doc) notFound();

  // 轉成純 JSON（ObjectId、Date 轉字串），才能交給元件顯示
  const contract = JSON.parse(JSON.stringify(doc)) as ContractRecord;
  return <ReviewResult contract={contract} />;
}

export default function Page({ params }: PageProps<"/history/[id]">) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-16">
      <Link href="/history" className="link text-sm">
        ← 回歷史紀錄
      </Link>
      <div className="mt-6">
        <Suspense fallback={<p className="text-sm text-ink-mute">載入中…</p>}>
          <ContractDetail params={params} />
        </Suspense>
      </div>
    </div>
  );
}
