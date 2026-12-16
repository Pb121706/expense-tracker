import Link from "next/link";

// 品牌標誌：深色圓角方塊裡一份文件加上勾勾，旁邊是明體字的產品名稱
export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-ink to-plum-deep shadow-[0_6px_16px_-6px_rgb(62_44_99/0.6)]">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="white" strokeWidth="1.6" aria-hidden>
          <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1-1.5Z" strokeLinejoin="round" />
          <path d="M14 3.5V8h4" strokeLinejoin="round" />
          <path d="m9 14 2 2 4-4.5" strokeLinecap="round" strokeLinejoin="round" stroke="#e7c9d5" />
        </svg>
      </span>
      <span className="font-serif text-lg font-semibold tracking-wide text-ink">AI 合約審查器</span>
    </Link>
  );
}
