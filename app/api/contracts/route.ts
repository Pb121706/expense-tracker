import { del, put } from "@vercel/blob";
import mammoth from "mammoth";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { reviewContract, type ContractInput } from "@/lib/openai";
import { Contract } from "@/models/Contract";

// AI 審查長合約可能要幾十秒
export const maxDuration = 60;

// Vercel 的 Serverless Function 請求內容上限約 4.5 MB
const MAX_SIZE = 4 * 1024 * 1024;

const PDF = "application/pdf";
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const TXT = "text/plain";

function detectType(file: File): string | null {
  const name = file.name.toLowerCase();
  if (file.type === PDF || name.endsWith(".pdf")) return PDF;
  if (file.type === DOCX || name.endsWith(".docx")) return DOCX;
  if (file.type === TXT || name.endsWith(".txt")) return TXT;
  return null;
}

async function toContractInput(file: File, type: string, buffer: Buffer): Promise<ContractInput> {
  if (type === PDF) {
    return { kind: "pdf", filename: file.name, base64: buffer.toString("base64") };
  }
  const text =
    type === DOCX ? (await mammoth.extractRawText({ buffer })).value : buffer.toString("utf-8");
  if (!text.trim()) throw new Error("讀不到檔案中的文字內容");
  return { kind: "text", text };
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "請先登入" }, { status: 401 });

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "請選擇要上傳的合約檔案" }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "檔案不能超過 4 MB" }, { status: 400 });
  }
  const type = detectType(file);
  if (!type) {
    return NextResponse.json({ error: "只支援 PDF、DOCX、TXT 檔" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  // 上傳 Blob 與 AI 審查互不相依，同時進行比較快；用 allSettled 等兩邊都結束，才知道要不要清掉檔案
  const [blobResult, reviewResult] = await Promise.allSettled([
    put(`contracts/${user.id}/${file.name}`, buffer, {
      access: "public",
      addRandomSuffix: true,
      contentType: type,
    }),
    toContractInput(file, type, buffer).then(reviewContract),
  ]);
  const blobUrl = blobResult.status === "fulfilled" ? blobResult.value.url : null;

  try {
    if (blobResult.status === "rejected") throw blobResult.reason;
    if (reviewResult.status === "rejected") throw reviewResult.reason;
    const blob = blobResult.value;
    const review = reviewResult.value;

    await connectDB();
    const contract = await Contract.create({
      userId: user.id,
      fileName: file.name,
      fileType: type,
      fileSize: file.size,
      blobUrl: blob.url,
      blobPathname: blob.pathname,
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      review,
    });

    return NextResponse.json({ contract }, { status: 201 });
  } catch (err) {
    // 任一步失敗就把已上傳的檔案刪掉，避免 Blob 裡留下沒有紀錄的孤兒檔案
    if (blobUrl) await del(blobUrl).catch(() => {});
    console.error(err);
    let message = err instanceof Error ? err.message : "審查失敗";
    if (message.includes("bad auth")) {
      message = "資料庫登入失敗：MongoDB 帳號或密碼錯誤，請檢查 .env.local 的 MONGODB_URI";
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
