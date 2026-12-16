import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

// 合約審查器自己的會員。project1 裡的 users collection 是記帳專案在用的，
// 所以這裡存到獨立的 contract_users collection，兩邊帳號互不影響
const UserSchema = new Schema(
  {
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    // bcrypt 雜湊後的密碼（不存明碼）；一般查詢不帶出，登入時要 .select("+passwordHash")
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof UserSchema>;

// 開發時熱重載會重新執行這個檔案：先移除舊的 model 再註冊，schema 修改才會立即生效
if (mongoose.models.User) mongoose.deleteModel("User");
export const User: Model<UserDoc> = mongoose.model<UserDoc>("User", UserSchema, "contract_users");
