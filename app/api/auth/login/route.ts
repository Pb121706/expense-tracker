import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { createSession } from "@/lib/session";
import { User } from "@/models/User";

// 帳號不存在時也做一次 bcrypt 比對，讓回應時間差不多，避免從快慢推測 Email 是否註冊過
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("dummy-password-for-timing", 10));

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password) return Response.json({ error: "請輸入 Email 和密碼" }, { status: 400 });

  try {
    await connectDB();
    const user = await User.findOne({ email }).select("+passwordHash");
    const ok = user
      ? await bcrypt.compare(password, user.passwordHash)
      : (await bcrypt.compare(password, await getDummyHash()), false);

    // 不分別提示「帳號不存在」或「密碼錯誤」，避免被拿來探測哪些 email 有註冊
    if (!user || !ok) return Response.json({ error: "Email 或密碼錯誤" }, { status: 401 });

    await createSession({ userId: user._id.toString() });
    return Response.json({ email: user.email });
  } catch (err) {
    console.error("[POST /api/auth/login]", err);
    return Response.json({ error: "登入失敗，請稍後再試" }, { status: 500 });
  }
}
