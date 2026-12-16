import "server-only";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { ResponseInputContent } from "openai/resources/responses/responses";
import { z } from "zod";

const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";

export const ReviewSchema = z.object({
  contractType: z.string().describe("合約類型，例如「租賃契約」「勞動契約」「保密協議」"),
  parties: z.array(z.string()).describe("合約當事人，例如「甲方：○○公司」"),
  summary: z.string().describe("用 2～4 句話摘要這份合約的主要內容"),
  riskLevel: z.enum(["low", "medium", "high"]).describe("整體風險等級"),
  keyTerms: z
    .array(
      z.object({
        term: z.string().describe("重點項目，例如「合約期間」「金額」「付款方式」「終止條件」"),
        detail: z.string().describe("合約中對應的內容"),
      })
    )
    .describe("合約重點條款整理"),
  risks: z
    .array(
      z.object({
        clause: z.string().describe("有疑慮的條款原文或條號"),
        issue: z.string().describe("為什麼有風險"),
        severity: z.enum(["low", "medium", "high"]),
        suggestion: z.string().describe("建議如何修改或協商"),
      })
    )
    .describe("風險條款，依嚴重程度由高到低排列"),
  missingClauses: z.array(z.string()).describe("這類合約通常應有、但本合約缺少的條款"),
});

export type Review = z.infer<typeof ReviewSchema>;

// 合約內容可以是純文字（txt、docx 轉出的文字），或直接把 PDF 檔交給模型讀
export type ContractInput =
  | { kind: "text"; text: string }
  | { kind: "pdf"; filename: string; base64: string };

export async function reviewContract(input: ContractInput): Promise<Review> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("缺少環境變數 OPENAI_API_KEY，請在 .env.local 中設定");
  }

  const content: ResponseInputContent[] =
    input.kind === "pdf"
      ? [
          {
            type: "input_file",
            filename: input.filename,
            file_data: `data:application/pdf;base64,${input.base64}`,
          },
          { type: "input_text", text: "請審查上面這份合約。" },
        ]
      : [{ type: "input_text", text: `請審查以下合約：\n\n${input.text}` }];

  // 等到真的要呼叫時才建立 client，沒設定金鑰時才能回傳清楚的錯誤訊息
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await openai.responses.parse({
    model: MODEL,
    instructions: [
      "你是專業的合約審查助理，站在「簽署這份合約的使用者」的立場審查合約。",
      "找出對使用者不利、權利義務不對等、定義模糊或可能違法的條款，並給出具體修改建議。",
      "若文件不是合約，contractType 填「非合約文件」，riskLevel 填 low，其餘陣列回傳空陣列。",
      "所有文字使用繁體中文。",
    ].join("\n"),
    input: [{ role: "user", content }],
    text: { format: zodTextFormat(ReviewSchema, "contract_review") },
  });

  if (!response.output_parsed) {
    throw new Error("OpenAI 未回傳可解析的結果");
  }
  return response.output_parsed;
}
