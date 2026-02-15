import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination() {
  return (
    <div className="flex items-center justify-center gap-3 py-8">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        className="h-10 w-10 rounded-xl bg-[#135BEC] font-extrabold text-white"
      >
        1
      </button>
      <button
        type="button"
        className="h-10 w-10 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50"
      >
        2
      </button>
      <button
        type="button"
        className="h-10 w-10 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50"
      >
        3
      </button>
      <span className="px-2 font-bold text-slate-400">…</span>
      <button
        type="button"
        className="h-10 w-10 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-50"
      >
        12
      </button>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
