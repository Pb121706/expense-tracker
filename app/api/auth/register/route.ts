import bcrypt from "bcryptjs";
import { EMAIL_RE, MIN_PASSWORD_LENGTH } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { createSession } from "@/lib/session";
import { User } from "@/models/User";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!EMAIL_RE.test(email)) return Response.json({ error: "Email 格式不正確" }, { status: 400 });
  if (password.length < MIN_PASSWORD_LENGTH) {
    return Response.json({ error: `密碼至少 ${MIN_PASSWORD_LENGTH} 個字元` }, { status: 400 });
  }

  try {
    await connectDB();
    if (await User.exists({ email })) {
      return Response.json({ error: "這個 Email 已經註冊過了" }, { status: 409 });
    }

    // 密碼用 bcrypt 加密（雜湊）後才存進資料庫，資料庫裡看不到原本的密碼
    const user = await User.create({ email, passwordHash: await bcrypt.hash(password, 10) });
    await createSession({ userId: user._id.toString() });
    return Response.json({ email: user.email }, { status: 201 });
  } catch (err) {
    // 兩個人同時用同一個 email 註冊時，unique index 會擋下
    if (err && typeof err === "object" && "code" in err && err.code === 11000) {
      return Response.json({ error: "這個 Email 已經註冊過了" }, { status: 409 });
    }
    console.error("[POST /api/auth/register]", err);
    return Response.json({ error: "註冊失敗，請稍後再試" }, { status: 500 });
  }
}
