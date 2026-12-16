import Link from "next/link";
import { Parallax, Reveal } from "@/components/motion";

// 產品介紹頁（不需登入）。「開始審查」連到 /review，未登入時 proxy.ts 會先帶去登入，登入後再回來

const FEATURES = [
  {
    title: "風險條款標示",
    body: "逐條檢視權利義務是否對等，把對你不利、定義模糊或可能違法的條款挑出來，並依嚴重程度分級。",
    icon: "M12 3 3.5 18.5h17L12 3Zm0 6v4.5m0 2.5v.5",
  },
  {
    title: "重點條款整理",
    body: "合約期間、金額、付款方式、終止條件……一眼看懂這份合約真正約定了什麼，不必從頭讀到尾。",
    icon: "M5 6h14M5 12h14M5 18h9",
  },
  {
    title: "具體修改建議",
    body: "不只告訴你哪裡有問題，也告訴你可以怎麼改、怎麼談，讓你帶著方向回到談判桌。",
    icon: "M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4",
  },
  {
    title: "缺漏條款提醒",
    body: "對照同類型合約的常見內容，提醒你這份合約少了哪些應該要有的保障。",
    icon: "M12 5v14M5 12h14",
  },
];

const STEPS = [
  { no: "01", title: "上傳合約", body: "支援 PDF、Word（.docx）與純文字檔，單檔 4 MB 以內。" },
  { no: "02", title: "AI 逐條審查", body: "AI 站在簽約方的立場閱讀全文，通常數十秒內完成。" },
  { no: "03", title: "檢視與保存", body: "風險、重點與建議一次呈現，結果自動存進你的歷史紀錄。" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// 首屏右側的示意卡片：用一份虛構的企業合約展示審查結果長什麼樣子
function PreviewCard() {
  const risks = [
    {
      label: "高風險",
      style: "bg-red-50 text-red-700 ring-red-200",
      clause: "第七條 智慧財產權",
      note: "成果與乙方既有技術一併歸甲方所有，範圍過廣。",
    },
    {
      label: "高風險",
      style: "bg-red-50 text-red-700 ring-red-200",
      clause: "第九條 損害賠償",
      note: "乙方賠償責任未設上限，風險難以預估。",
    },
    {
      label: "中風險",
      style: "bg-amber-50 text-amber-700 ring-amber-200",
      clause: "第十二條 契約終止",
      note: "甲方得隨時終止，且未約定已完成部分的費用。",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-sm lg:mr-0">
      <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-plum/15 via-rose/10 to-transparent blur-2xl" />
      <div className="card p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-widest text-ink-mute">審查結果 · 範例</p>
            <p className="mt-0.5 font-serif text-lg font-normal">企業服務委託合約</p>
          </div>
          <span className="shrink-0 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-medium text-red-700 ring-1 ring-red-200">
            整體高風險
          </span>
        </div>
        <div className="mt-4 flex divide-x divide-line rounded-xl border border-line bg-white/70 py-2 text-center">
          {[
            ["6", "重點條款"],
            ["3", "風險條款"],
            ["2", "建議補充"],
          ].map(([n, t]) => (
            <div key={t} className="flex-1">
              <p className="font-serif text-lg font-normal leading-tight text-plum-deep">{n}</p>
              <p className="text-xs text-ink-mute">{t}</p>
            </div>
          ))}
        </div>
        <ul className="mt-4 space-y-2">
          {risks.map((r) => (
            <li key={r.clause} className="rounded-xl border border-line bg-white/80 px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">{r.clause}</p>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${r.style}`}>
                  {r.label}
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-5 text-ink-soft">{r.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      {/* 首屏 */}
      <section className="relative">
        {/* 背景光球：三顆以不同速度移動，捲動時產生前後景深 */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-16 -z-10 h-[52rem] overflow-hidden">
          <Parallax speed={-0.25} className="absolute -left-24 top-10">
            <div className="size-[28rem] rounded-full bg-plum/20 blur-3xl" />
          </Parallax>
          <Parallax speed={-0.45} className="absolute right-[-6rem] top-40">
            <div className="size-[24rem] rounded-full bg-rose/25 blur-3xl" />
          </Parallax>
          <Parallax speed={-0.12} className="absolute left-1/2 top-[30rem]">
            <div className="size-64 rounded-full bg-[#d9c8f5]/40 blur-3xl" />
          </Parallax>
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pt-20 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pt-28">
          <Parallax speed={0.08}>
            <Reveal>
              <p className="eyebrow">AI Contract Review</p>
              <h1 className="mt-6 font-serif text-4xl leading-[1.3] font-normal tracking-wide text-ink sm:text-5xl sm:leading-[1.25]">
                簽約之前，
                <br />
                讓 AI 先替你
                <br />
                <span className="whitespace-nowrap bg-gradient-to-r from-plum-deep via-plum to-rose bg-clip-text text-transparent">
                  讀過每一條
                </span>
                。
              </h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-ink-soft sm:text-lg sm:leading-9">
                上傳租賃、企業合約、勞動、委託、保密合約等，數十秒內找出對你不利的條款，整理重點並提供具體的修改建議。
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/review" className="btn-primary">
                  開始審查合約
                  <span aria-hidden>→</span>
                </Link>
                <Link href="#how" className="btn-secondary">
                  了解運作方式
                </Link>
              </div>
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-mute">
                {["支援 PDF・DOCX・TXT", "數十秒完成審查", "結果只有你看得到"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-plum" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Parallax>
          <Parallax speed={-0.1}>
            <Reveal delay={200}>
              <PreviewCard />
            </Reveal>
          </Parallax>
        </div>
      </section>

      {/* 功能 */}
      <section id="features" className="scroll-mt-20 border-y border-line/70 bg-paper/50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Features</p>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 120} className="card p-8">
                <span className="grid size-11 place-items-center rounded-xl bg-plum/10 text-plum-deep">
                  <Icon d={f.icon} />
                </span>
                <h3 className="mt-6 font-serif text-xl font-normal tracking-wide">{f.title}</h3>
                <p className="mt-3 leading-8 text-ink-soft">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 使用流程 */}
      <section id="how" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-4 font-serif text-3xl leading-snug font-normal tracking-wide sm:text-4xl">
              三個步驟，看懂一份合約。
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.no}>
                <Reveal delay={i * 150} className="border-t border-ink/15 pt-6">
                  <p className="font-serif text-5xl font-normal text-plum/35">{s.no}</p>
                  <h3 className="mt-4 font-serif text-xl font-normal tracking-wide">{s.title}</h3>
                  <p className="mt-3 leading-8 text-ink-soft">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 隱私 */}
      <section id="privacy" className="scroll-mt-20 px-6">
        <Reveal className="relative mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink via-plum-deep to-[#5a3d78] px-8 py-16 text-white sm:px-14 md:grid-cols-[1.2fr_1fr] md:items-center">
          <Parallax speed={-0.2} className="pointer-events-none absolute -right-16 -top-24">
            <div aria-hidden className="size-80 rounded-full bg-rose/25 blur-3xl" />
          </Parallax>
          <Parallax speed={0.15} className="pointer-events-none absolute -bottom-32 left-1/4">
            <div aria-hidden className="size-72 rounded-full bg-plum/40 blur-3xl" />
          </Parallax>
          <div className="relative">
            <p className="text-xs font-normal tracking-[0.25em] text-rose uppercase">Privacy</p>
            <h2 className="mt-4 font-serif text-3xl leading-snug font-normal tracking-wide">你的合約，只屬於你。</h2>
            <p className="mt-5 leading-8 font-light text-white/75">
              每份審查都綁定在你的帳號下，其他會員無法查看。密碼經過加密雜湊後才儲存，登入狀態以安全的 Cookie 保存。
            </p>
          </div>
          <ul className="relative space-y-4 text-sm font-light text-white/85">
            {["審查紀錄僅限本人存取", "密碼以 bcrypt 加密儲存", "HttpOnly Cookie 保持登入"].map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 text-rose"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 結尾行動呼籲 */}
      <Reveal className="mx-auto max-w-3xl px-6 pt-28 text-center">
        <h2 className="font-serif text-3xl leading-snug font-normal tracking-wide sm:text-4xl">
          下一份合約，先讓AI檢查再簽。
        </h2>
        <p className="mt-5 leading-8 text-ink-soft">免費註冊，立即開始你的第一份合約審查。</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/review" className="btn-primary">
            開始審查合約 <span aria-hidden>→</span>
          </Link>
          <Link href="/register" className="btn-secondary">
            建立帳號
          </Link>
        </div>
      </Reveal>
    </>
  );
}
