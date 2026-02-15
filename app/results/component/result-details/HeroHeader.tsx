import React from "react";
import { CalendarDays, ExternalLink } from "lucide-react";

export default function HeroHeader() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6">
      {/* top small row */}
      <div className="flex flex-wrap items-center gap-3 text-[13px]">
        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-extrabold tracking-wide">
          DECLARED NOW
        </span>
        <span className="flex items-center gap-2 text-slate-500">
          <CalendarDays size={16} className="text-slate-400" />
          Released on Oct 24, 2023
        </span>
      </div>

      <div className="mt-4 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[26px] sm:text-[32px] font-extrabold text-slate-900 leading-tight">
            Staff Selection Commission (SSC) CGL 2023 Tier-I Exam Results
          </h1>

          <p className="mt-3 text-slate-600 leading-7">
            Check your combined graduate level (CGL) examination results for Tier-I posts.
            Find category-wise cut-off marks and merit list below.
          </p>
        </div>

        <a
          href="https://ssc.nic.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#135BEC] px-5 font-extrabold text-white shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] transition hover:opacity-95 lg:w-auto"
        >
          <ExternalLink size={18} />
          Check Official Result
        </a>
      </div>
    </div>
  );
}
