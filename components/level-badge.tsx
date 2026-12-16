import type { Level } from "@/lib/types";

const LEVEL_LABEL: Record<Level, string> = { low: "低風險", medium: "中風險", high: "高風險" };
const LEVEL_STYLE: Record<Level, string> = {
  low: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  medium: "bg-amber-50 text-amber-700 ring-amber-200",
  high: "bg-red-50 text-red-700 ring-red-200",
};

export function LevelBadge({ level }: { level: Level }) {
  return (
    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${LEVEL_STYLE[level]}`}>
      {LEVEL_LABEL[level]}
    </span>
  );
}
