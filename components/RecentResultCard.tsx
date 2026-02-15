"use client";

import { CheckCircle } from "lucide-react";

const results = [
  "RBI Grade B Final Result 2024",
  "Indian Army Agniveer Rally Result",
  "CSIR NET June 2024 Scorecard",
];

export default function RecentResultsCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle className="h-5 w-5" strokeWidth={2} />
        </div>
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          Recent Results
        </h3>
      </div>

      <div className="mt-4 space-y-2 sm:mt-5 sm:space-y-3">
        {results.map((r) => (
          <button
            key={r}
            type="button"
            className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100 sm:py-4 sm:text-base"
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}
