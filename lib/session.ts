import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_MAX_AGE_DAYS, signSession, verifySession, type SessionPayload } from "@/lib/jwt";

// 登入成功後把簽章過的 JWT 存進 httpOnly cookie，關掉瀏覽器再打開也會保持登入（30 天）
export async function createSession(payload: SessionPayload) {
  const token = await signSession(payload);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true, // 前端 JS 讀不到，防止 XSS 偷走 cookie
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_DAYS * 24 * 60 * 60,
  });
}

export async function readSession(): Promise<SessionPayload | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? verifySession(token) : null;
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
