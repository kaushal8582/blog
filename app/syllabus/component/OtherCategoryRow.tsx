import React from "react";
import { ChevronRight, GraduationCap, Shield } from "lucide-react";
import type { OtherCategory } from "./types";

export default function OtherCategoryRow({ item, icon }: { item: OtherCategory; icon: "edu" | "def" }) {
  const Icon = icon === "edu" ? GraduationCap : Shield;

  return (
    <button
      type="button"
      className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:bg-slate-50"
    >
      <div className="flex items-center gap-4">
        <div className="h-11 w-11 rounded-xl bg-slate-100 flex items-center justify-center">
          <Icon size={18} className="text-slate-700" />
        </div>
        <div className="text-left">
          <p className="font-extrabold text-slate-900">{item.title}</p>
          <p className="text-[12px] text-slate-500 mt-1">{item.meta}</p>
        </div>
      </div>

      <ChevronRight size={18} className="text-slate-400" />
    </button>
  );
}
