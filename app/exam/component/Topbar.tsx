import React from "react";
import { CalendarDays, List, Search } from "lucide-react";

type Props = {
  view: "list" | "calendar";
  onChangeView: (v: "list" | "calendar") => void;
};

export default function TopBar({ view, onChangeView }: Props) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      {/* Search */}
      <div className="relative w-full lg:max-w-[720px]">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="search"
          className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-slate-700 outline-none placeholder:text-slate-400"
          placeholder="Search by Exam Name (e.g. UPSC, SSC CGL, Railways...)"
          aria-label="Search exams"
        />
      </div>

      {/* View Toggle */}
      <div className="bg-white border border-slate-200 rounded-xl p-1 flex items-center w-full lg:w-auto">
        <button
          type="button"
          onClick={() => onChangeView("list")}
          className={`flex-1 lg:flex-none h-10 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 ${
            view === "list" ? "bg-[#135BEC] text-white" : "text-slate-600"
          }`}
        >
          <List size={16} />
          List View
        </button>
        <button
          type="button"
          onClick={() => onChangeView("calendar")}
          className={`flex-1 lg:flex-none h-10 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 ${
            view === "calendar" ? "bg-[#135BEC] text-white" : "text-slate-600"
          }`}
        >
          <CalendarDays size={16} />
          Calendar
        </button>
      </div>
    </div>
  );
}
