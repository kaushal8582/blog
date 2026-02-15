"use client";

import {
  Gavel,
  Landmark,
  Train,
  BadgeCheck,
  MapPin,
  Shield,
  type LucideIcon,
} from "lucide-react";

const categories: { label: string; Icon: LucideIcon }[] = [
  { label: "UPSC", Icon: Gavel },
  { label: "Banking", Icon: Landmark },
  { label: "Railways", Icon: Train },
  { label: "SSC", Icon: BadgeCheck },
  { label: "State PSC", Icon: MapPin },
  { label: "Police", Icon: Shield },
];

export default function CategoryCardsRow() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#135BEC]/30 hover:shadow-md sm:gap-3 sm:p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#135BEC] sm:h-14 sm:w-14">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2} />
              </div>
              <span className="text-center text-sm font-semibold text-slate-900 sm:text-base">
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
