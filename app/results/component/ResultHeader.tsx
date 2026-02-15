import React from "react";
import { ChevronDown } from "lucide-react";

export default function ResultsHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h1 className="text-[22px] sm:text-[26px] font-extrabold text-slate-900">
        Latest Exam Results
      </h1>

      <div className="flex items-center gap-3">
        <span className="text-slate-500 font-medium text-[14px]">Sort By:</span>
        <div className="relative">
          <select
            className="h-10 rounded-xl border border-slate-200 bg-white px-4 pr-10 text-slate-700 outline-none"
            aria-label="Sort results"
          >
            <option>Latest Release</option>
            <option>Oldest Release</option>
            <option>Most Searches</option>
          </select>
          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      </div>
    </div>
  );
}
