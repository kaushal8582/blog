import React from "react";
import type { ResultTag } from "./types";

const toneMap: Record<ResultTag["tone"], string> = {
  blue: "bg-blue-50 text-[#135BEC]",
  green: "bg-green-100 text-green-700",
  orange: "bg-orange-100 text-orange-700",
  gray: "bg-slate-100 text-slate-600",
};

export function TagPill({ label, tone }: ResultTag) {
  return (
    <span className={`px-3 py-1 rounded-lg text-[11px] font-extrabold tracking-wide ${toneMap[tone]}`}>
      {label}
    </span>
  );
}
