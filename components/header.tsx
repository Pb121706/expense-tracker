import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { Logo } from "./logo";
import { LogoutButton } from "./logout-button";

const navLink = "text-sm tracking-wide text-ink-soft transition hover:text-ink";

// 讀 cookie 判斷登入狀態，所以是動態內容；在 layout 裡用 Suspense 包起來
export async function Header() {
  const user = await getCurrentUser();

  return (
    <HeaderShell>
      {user ? (
        <nav className="flex flex-wrap items-center gap-5">
          <Link href="/review" className={navLink}>
            審查合約
          </Link>
          <Link href="/history" className={navLink}>
            歷史紀錄
          </Link>
          <span className="hidden h-4 w-px bg-line md:block" />
          <span className="hidden text-sm text-ink-mute md:inline">{user.email}</span>
          <LogoutButton />
        </nav>
      ) : (
        <nav className="flex items-center gap-5">
          <Link href="/#features" className={`${navLink} hidden sm:inline`}>
            功能
          </Link>
          <Link href="/#how" className={`${navLink} hidden sm:inline`}>
            使用流程
          </Link>
          <Link href="/login" className={navLink}>
            登入
          </Link>
          <Link href="/register" className="btn-primary !px-5 !py-2 text-sm">
            免費註冊
          </Link>
        </nav>
      )}
    </HeaderShell>
  );
}

function HeaderShell({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Logo />
        {children}
      </div>
    </header>
  );
}

// header 讀取登入狀態時先顯示的佔位，高度相同避免畫面跳動
export function HeaderFallback() {
  return <HeaderShell />;
}
