"use client";

import { ArrowRight } from "lucide-react";

const related = [
  {
    title: "SSC Multi Tasking Staff (MTS) Recruitment 2024",
    vac: "12,000+ Vacancies",
  },
  {
    title: "IBPS PO/MT XIV Bank Recruitment Online Form",
    vac: "4,455 Vacancies",
  },
  {
    title: "UPSC Combined Defence Services Exam II",
    vac: "450 Vacancies",
  },
];

export default function RelatedJobsCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="text-sm font-extrabold text-slate-900">Related Jobs</h3>
      <div className="mt-4 space-y-4">
        {related.map((r) => (
          <a
            key={r.title}
            href="#"
            className="flex items-start justify-between gap-2 transition hover:opacity-90"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-slate-900 transition hover:text-[#135BEC]">
                {r.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">{r.vac}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
          </a>
        ))}
      </div>
      <button
        type="button"
        className="mt-5 h-10 w-full rounded-xl bg-blue-50 font-bold text-[#135BEC] transition hover:bg-blue-100"
      >
        View All Central Jobs
      </button>
    </div>
  );
}
