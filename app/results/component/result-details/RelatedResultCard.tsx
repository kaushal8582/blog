"use client";

import React, { useMemo } from "react";
import type { RelatedItem } from "./types";

export default function RelatedResultsCard() {
  const items = useMemo<RelatedItem[]>(
    () => [
      {
        id: "1",
        category: "STAFF SELECTION COMMISSION",
        title: "SSC MTS & Havaldar 2023 Results",
        time: "2 days ago",
      },
      { id: "2", category: "BANKING", title: "IBPS PO Mains Result 2023", time: "1 week ago" },
      { id: "3", category: "UPSC", title: "CMS Exam Final Results", time: "Oct 12, 2023" },
    ],
    []
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="font-extrabold text-slate-900">Related Results</h3>
      </div>

      <div className="p-5 space-y-5">
        {items.map((r) => (
          <div key={r.id} className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-[#135BEC]">
                {r.category}
              </p>
              <p className="mt-1 font-extrabold text-slate-900 hover:text-[#135BEC] transition cursor-pointer">
                {r.title}
              </p>
            </div>
            <p className="text-[11px] text-slate-400">{r.time}</p>
          </div>
        ))}

        <button
          type="button"
          className="h-11 w-full rounded-xl bg-blue-50 font-extrabold text-[#135BEC] transition hover:bg-blue-100"
        >
          View All Results
        </button>
      </div>
    </div>
  );
}
