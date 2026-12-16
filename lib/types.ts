// 前後端共用的資料型別（前端拿到的是 JSON，所以 id 和日期都是字串）

export type Level = "low" | "medium" | "high";

export type ContractReview = {
  contractType: string;
  parties: string[];
  summary: string;
  riskLevel: Level;
  keyTerms: { term: string; detail: string }[];
  risks: { clause: string; issue: string; severity: Level; suggestion: string }[];
  missingClauses: string[];
};

export type ContractRecord = {
  _id: string;
  fileName: string;
  fileSize: number;
  blobUrl: string;
  createdAt: string;
  review: ContractReview;
};
