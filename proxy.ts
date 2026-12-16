import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/jwt";

// 頁面層級的登入檢查：產品介紹頁（/）大家都能看；其他頁沒登入就導到登入頁；
// 已登入就不讓他再看到登入／註冊頁。
// （API 和頁面本身仍會再用 getCurrentUser 檢查一次，這裡只是讓畫面先導向正確的地方）
const PUBLIC_PAGES = ["/"];
const AUTH_PAGES = ["/login", "/register"];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const loggedIn = token ? Boolean(await verifySession(token)) : false;
  const isAuthPage = AUTH_PAGES.includes(pathname);

  if (PUBLIC_PAGES.includes(pathname)) return NextResponse.next();

  if (!loggedIn && !isAuthPage) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }
  if (loggedIn && isAuthPage) {
    return NextResponse.redirect(new URL("/review", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // 只管頁面：排除 API、Next.js 內部檔案和 public 裡的靜態檔
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.[^/]+$).*)"],
};
