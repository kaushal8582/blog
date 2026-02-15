import React from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function YearSelect({ value, onChange }: Props) {
  return (
    <div className="mt-6">
      <p className="text-[12px] font-extrabold tracking-[1.6px] uppercase text-slate-400">
        Year
      </p>

      <div className="mt-4 relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 pr-10 text-slate-700 outline-none"
          aria-label="Select year"
        >
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
        </select>
        <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
      </div>
    </div>
  );
}
