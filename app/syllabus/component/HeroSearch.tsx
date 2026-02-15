import React from "react";
import { Search } from "lucide-react";
import PopularChips from "./PopularChips";

export default function HeroSearch() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
      {/* subtle corner circle */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-50" />

      <div className="text-center">
        <h1 className="text-[24px] sm:text-[30px] font-extrabold text-slate-900">
          Master Your Preparation
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl mx-auto leading-7">
          Access detailed, up-to-date exam patterns and syllabus files for all major
          government recruitment exams in India.
        </p>

        {/* Search bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-white outline-none text-slate-700 placeholder:text-slate-400"
              placeholder="Search for Exam Syllabus (e.g. UPSC CSE, SSC CGL 2024)..."
            />
          </div>

          <button
            type="button"
            className="h-12 rounded-xl bg-[#135BEC] px-8 font-extrabold text-white transition hover:opacity-95"
          >
            Search
          </button>
        </div>

        <PopularChips />
      </div>
    </div>
  );
}
