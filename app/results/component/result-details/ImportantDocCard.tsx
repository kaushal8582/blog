"use client";

import React, { useMemo } from "react";
import { Download, Eye, FileText } from "lucide-react";
import type { DocItem } from "./types";

export default function ImportantDocsCard() {
  const docs = useMemo<DocItem[]>(
    () => [
      { id: "1", title: "Download Merit List", kind: "pdf", action: "download" },
      { id: "2", title: "Official Write-up PDF", kind: "pdf", action: "download" },
      { id: "3", title: "Category-wise Seats", kind: "table", action: "view" },
    ],
    []
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="font-extrabold text-slate-900">Important Documents</h3>
      </div>

      <div className="p-4 space-y-3">
        {docs.map((d, idx) => (
          <button
            type="button"
            key={d.id}
            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 transition ${
              idx === 0 ? "bg-blue-50 border-blue-200" : "bg-slate-50 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                idx === 0 ? "bg-white text-[#135BEC]" : "bg-white text-slate-600"
              } border border-slate-200`}>
                <FileText size={18} />
              </span>
              <span className={`${idx === 0 ? "text-[#135BEC]" : "text-slate-700"} font-bold`}>
                {d.title}
              </span>
            </div>

            {d.action === "download" ? (
              <Download size={18} className={idx === 0 ? "text-[#135BEC]" : "text-slate-500"} />
            ) : (
              <Eye size={18} className="text-slate-500" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
