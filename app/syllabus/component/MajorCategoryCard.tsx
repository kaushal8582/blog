import React from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Building2, Landmark, Shield, Train } from "lucide-react";
import type { MajorCategory } from "./types";

const toneStyles: Record<
  MajorCategory["tone"],
  { bg: string; iconBg: string; Icon: LucideIcon }
> = {
  orange: { bg: "bg-orange-50", iconBg: "bg-orange-100", Icon: Landmark },
  blue: { bg: "bg-blue-50", iconBg: "bg-blue-100", Icon: Building2 },
  green: { bg: "bg-green-50", iconBg: "bg-green-100", Icon: Shield },
  red: { bg: "bg-red-50", iconBg: "bg-red-100", Icon: Train },
};

export default function MajorCategoryCard({ item }: { item: MajorCategory }) {
  const { bg, iconBg, Icon } = toneStyles[item.tone];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-sm transition">
      <div className="flex items-start justify-between gap-4">
        <div className={`h-12 w-12 rounded-2xl ${bg} flex items-center justify-center`}>
          <div className={`h-10 w-10 rounded-xl ${iconBg} flex items-center justify-center`}>
            <Icon size={18} className="text-slate-700" />
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-blue-50 text-[#135BEC] text-[12px] font-bold">
          {item.filesCount} Files
        </span>
      </div>

      <h3 className="mt-4 text-[16px] font-extrabold text-slate-900">{item.title}</h3>
      <p className="mt-2 text-slate-600 text-[14px] leading-6">{item.subtitle}</p>

      <button
        type="button"
        className="mt-4 flex items-center gap-2 font-bold text-[#135BEC] hover:underline"
      >
        Browse Syllabus <ArrowRight size={16} />
      </button>
    </div>
  );
}
