"use client";

import { ArrowUpDown } from "lucide-react";

interface ListHeaderProps {
  /** Total number of jobs from API; when set, shows "X jobs found" */
  total?: number;
}

export default function ListHeader({ total }: ListHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="min-w-0">
        <h2 className="text-lg font-extrabold text-slate-900 sm:text-[22px]">
          Latest Job Vacancies
        </h2>
        <p className="mt-1 text-sm text-slate-500 sm:text-base">
          {total != null ? (
            <>{total.toLocaleString("en-IN")} jobs found</>
          ) : (
            <>Loading…</>
          )}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <ArrowUpDown className="h-4 w-4 shrink-0 text-slate-500" strokeWidth={2} />
        <span className="text-sm font-medium text-slate-500 sm:text-base">
          Sort by:
        </span>
        <select
          className="h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-700 outline-none sm:h-11 sm:w-auto"
          aria-label="Sort by"
        >
          <option>Latest Date</option>
          <option>Oldest Date</option>
          <option>Most Vacancies</option>
        </select>
      </div>
    </div>
  );
}
