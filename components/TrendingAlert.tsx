"use client";

import { TrendingUp, ChevronRight } from "lucide-react";

const alerts = [
  { title: "UPSC IAS 2024 Admit Card Download Link", time: "2 hours ago" },
  { title: "SSC GD Constable Exam City Intimation Slips", time: "5 hours ago" },
  { title: "Railway RRB NTPC Phase 2 Result Update", time: "Yesterday" },
  {
    title: "Uttar Pradesh UPPSC Prelims New Date Notification",
    time: "Yesterday",
  },
];

export default function TrendingAlertsCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#135BEC]">
          <TrendingUp className="h-5 w-5" strokeWidth={2} />
        </div>
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          Trending Alerts
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {alerts.map((a) => (
          <div
            key={a.title}
            className="flex gap-3 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4"
          >
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#135BEC]" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900 sm:text-[15px]">
                {a.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{a.time}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 py-4 font-semibold text-[#135BEC] transition hover:bg-blue-50"
      >
        View More Alerts
        <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
      </button>
    </div>
  );
}
