import React from "react";
import type { CutoffRow } from "./types";

type Props = { rows: CutoffRow[] };

export default function CutoffTable({ rows }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-3 px-5 py-4 bg-slate-50 text-[13px] font-extrabold text-slate-700">
        <div>Category</div>
        <div>Cut-off Marks</div>
        <div className="text-right">Candidates Available</div>
      </div>

      <div className="divide-y divide-slate-100">
        {rows.map((r) => (
          <div key={r.category} className="grid grid-cols-3 px-5 py-4 text-slate-700">
            <div className="font-medium">{r.category}</div>
            <div>
              <span className="inline-flex px-3 py-1 rounded-lg bg-blue-50 text-[#135BEC] font-bold">
                {r.cutoff}
              </span>
            </div>
            <div className="text-right font-medium">{r.candidates}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
