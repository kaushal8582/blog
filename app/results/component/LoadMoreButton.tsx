import React from "react";
import { ChevronDown } from "lucide-react";

export default function LoadMoreButton() {
  return (
    <div className="flex justify-center pt-2">
      <button
        type="button"
        className="flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 font-bold text-slate-700 transition hover:bg-slate-50"
      >
        Load More Results
        <ChevronDown size={18} className="text-slate-500" />
      </button>
    </div>
  );
}
