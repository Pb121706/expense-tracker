import { SignJWT, jwtVerify } from "jose";

// 只處理 JWT 的簽章與驗證，不碰 cookies()，所以 proxy.ts 和伺服器端都能共用

export const SESSION_COOKIE = "session";
export const SESSION_MAX_AGE_DAYS = 30;

export type SessionPayload = { userId: string };

function secretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("缺少環境變數 SESSION_SECRET，請在 .env.local 中設定");
  return new TextEncoder().encode(secret);
}

export async function signSession(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_DAYS}d`)
    .sign(secretKey());
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    return typeof payload.userId === "string" ? { userId: payload.userId } : null;
  } catch {
    return null; // 過期或被竄改
  }
}
