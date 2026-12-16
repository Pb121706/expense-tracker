import type { ContractRecord } from "@/lib/types";
import { formatDateTime } from "@/lib/format";
import { LevelBadge } from "./level-badge";

function SectionTitle({ children, count }: { children: React.ReactNode; count?: number }) {
  return (
    <h3 className="flex items-baseline gap-2 font-serif text-lg font-normal tracking-wide">
      {children}
      {count !== undefined && <span className="font-sans text-sm font-normal text-ink-mute">{count} 項</span>}
    </h3>
  );
}

// 審查結果的完整呈現：審查完、以及歷史紀錄的詳細頁都共用這個元件
export function ReviewResult({ contract }: { contract: ContractRecord }) {
  const { review } = contract;

  return (
    <section className="space-y-6">
      {/* 法律免責提醒：放在結果最上方，確保使用者一定會看到 */}
      <p className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm leading-6 text-amber-900">
        <span aria-hidden>⚖️</span>
        <span>AI 審查結果僅供參考，不構成法律意見；重要合約請諮詢專業律師。</span>
      </p>
      <div className="card p-7 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs tracking-widest text-ink-mute">審查結果</p>
            <h2 className="mt-1 font-serif text-2xl font-normal tracking-wide">{review.contractType}</h2>
          </div>
          <LevelBadge level={review.riskLevel} />
        </div>
        {review.parties.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {review.parties.map((p) => (
              <span key={p} className="rounded-full border border-line bg-white/70 px-3 py-1 text-xs text-ink-soft">
                {p}
              </span>
            ))}
          </div>
        )}
        <p className="mt-6 border-l-2 border-plum/40 pl-4 leading-8 text-ink-soft">{review.summary}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 text-sm">
          <a href={contract.blobUrl} target="_blank" rel="noopener noreferrer" className="link">
            查看原始檔案：{contract.fileName} ↗
          </a>
          <span className="text-ink-mute">{formatDateTime(contract.createdAt)}</span>
        </div>
      </div>

      {review.keyTerms.length > 0 && (
        <div className="card p-7 sm:p-8">
          <SectionTitle>重點條款</SectionTitle>
          <dl className="mt-4 divide-y divide-line">
            {review.keyTerms.map((t, i) => (
              <div key={i} className="grid gap-1 py-3.5 text-sm sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-medium text-ink">{t.term}</dt>
                <dd className="leading-7 text-ink-soft">{t.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="card p-7 sm:p-8">
        <SectionTitle count={review.risks.length}>風險條款</SectionTitle>
        {review.risks.length === 0 ? (
          <p className="mt-4 text-sm text-ink-soft">沒有發現明顯的風險條款。</p>
        ) : (
          <ul className="mt-5 space-y-4">
            {review.risks.map((r, i) => (
              <li key={i} className="rounded-2xl border border-line bg-white/70 p-5 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium leading-7 text-ink">{r.clause}</p>
                  <LevelBadge level={r.severity} />
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-red-50/60 p-4">
                    <p className="text-xs font-medium tracking-wider text-red-700">問題</p>
                    <p className="mt-1.5 leading-7 text-ink-soft">{r.issue}</p>
                  </div>
                  <div className="rounded-xl bg-plum/[0.06] p-4">
                    <p className="text-xs font-medium tracking-wider text-plum-deep">建議</p>
                    <p className="mt-1.5 leading-7 text-ink-soft">{r.suggestion}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {review.missingClauses.length > 0 && (
        <div className="card p-7 sm:p-8">
          <SectionTitle count={review.missingClauses.length}>建議補充的條款</SectionTitle>
          <ul className="mt-4 space-y-2.5 text-sm">
            {review.missingClauses.map((c, i) => (
              <li key={i} className="flex gap-3 leading-7 text-ink-soft">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-plum" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}

    </section>
  );
}
