import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line/70 bg-paper/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-7 text-ink-mute">
            簽約之前，讓 AI 先替你讀過每一條。找出風險、整理重點、提供修改建議。
          </p>
        </div>
        <div>
          <p className="eyebrow">產品</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li><Link href="/#features" className="hover:text-ink">功能介紹</Link></li>
            <li><Link href="/#how" className="hover:text-ink">使用流程</Link></li>
            <li><Link href="/#privacy" className="hover:text-ink">資料隱私</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">帳號</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li><Link href="/review" className="hover:text-ink">審查合約</Link></li>
            <li><Link href="/history" className="hover:text-ink">歷史紀錄</Link></li>
            <li><Link href="/register" className="hover:text-ink">免費註冊</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs leading-6 text-ink-mute">
          © 2026 AI 合約審查器 · AI 審查結果僅供參考，不構成法律意見；重要合約請諮詢專業律師。
        </p>
      </div>
    </footer>
  );
}
