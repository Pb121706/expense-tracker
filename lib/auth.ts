import "server-only";
import { cache } from "react";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { readSession } from "@/lib/session";
import { User } from "@/models/User";

export type CurrentUser = { id: string; email: string };

// 從 cookie 取得目前登入的會員；未登入、cookie 無效或帳號已不存在時回傳 null。
// 用 cache 包起來，同一次請求裡 header 和頁面都呼叫也只查一次資料庫
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await readSession();
  if (!session || !mongoose.isValidObjectId(session.userId)) return null;

  await connectDB();
  const user = await User.findById(session.userId).lean();
  if (!user) return null;
  return { id: user._id.toString(), email: user.email };
});

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 8;
