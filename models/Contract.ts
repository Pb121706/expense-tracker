import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const LEVELS = ["low", "medium", "high"] as const;

// 一份上傳的合約一個 document：上傳的會員 + 檔案資訊 + Vercel Blob 連結 + AI 審查結果
const ContractSchema = new Schema(
  {
    // 綁定上傳的會員，查詢時一律加上 userId 條件，每個會員只看得到自己的合約
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    fileSize: { type: Number, required: true },
    blobUrl: { type: String, required: true },
    blobPathname: { type: String, required: true },
    model: { type: String, required: true },
    review: {
      contractType: String,
      parties: [String],
      summary: String,
      riskLevel: { type: String, enum: LEVELS },
      keyTerms: [{ _id: false, term: String, detail: String }],
      risks: [
        {
          _id: false,
          clause: String,
          issue: String,
          severity: { type: String, enum: LEVELS },
          suggestion: String,
        },
      ],
      missingClauses: [String],
    },
  },
  { timestamps: true }
);

// 歷史紀錄頁依「某會員、由新到舊」查詢
ContractSchema.index({ userId: 1, createdAt: -1 });

export type ContractDoc = InferSchemaType<typeof ContractSchema>;

// 開發時熱重載會重新執行這個檔案：先移除舊的 model 再註冊，schema 修改才會立即生效
if (mongoose.models.Contract) mongoose.deleteModel("Contract");
export const Contract: Model<ContractDoc> = mongoose.model<ContractDoc>("Contract", ContractSchema);
