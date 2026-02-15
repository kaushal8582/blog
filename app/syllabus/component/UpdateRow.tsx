import React from "react";
import { Download } from "lucide-react";
import type { RecentUpdate, UpdateTag } from "./types";

const tagStyles: Record<UpdateTag, string> = {
  REVISED: "bg-red-100 text-red-700",
  "NEW UPDATE": "bg-green-100 text-green-700",
  TRENDING: "bg-blue-100 text-blue-700",
  UPDATED: "bg-slate-100 text-slate-700",
};

export default function UpdateRow({ item }: { item: RecentUpdate }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-3">
          <span className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold ${tagStyles[item.tag]}`}>
            {item.tag}
          </span>
          <span className="text-[12px] text-slate-400 whitespace-nowrap">{item.time}</span>
        </div>

        <p className="mt-2 font-extrabold text-slate-900 leading-6">
          {item.title}
        </p>

        <p className="mt-2 text-[12px] text-slate-500">{item.meta}</p>
      </div>

      <button
        type="button"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#135BEC] transition hover:bg-blue-100"
      >
        <Download size={18} />
      </button>
    </div>
  );
}
