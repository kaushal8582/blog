import React from "react";
import { TrendingUp, ArrowRight } from "lucide-react";
import type { TrendingItem } from "./types";

const trending: TrendingItem[] = [
  { rank: "01", title: "Agniveer Vayu 01/2024 Merit List", searches: "2.4K SEARCHES TODAY" },
  { rank: "02", title: "SBI Clerk Prelims 2024 Date", searches: "1.8K SEARCHES TODAY" },
  { rank: "03", title: "SSC MTS 2023 Tier I Result", searches: "1.5K SEARCHES TODAY" },
  { rank: "04", title: "UPPSC PCS 2023 Final Selection", searches: "900 SEARCHES TODAY" },
];

export default function TrendingNowCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="bg-[#135BEC] px-5 py-4 flex items-center gap-3 text-white">
        <TrendingUp size={18} />
        <h3 className="font-extrabold">Trending Now</h3>
      </div>

      <div className="p-5 space-y-5">
        {trending.map((t) => (
          <div key={t.rank} className="flex gap-4">
            <div className="text-slate-200 font-extrabold text-[22px] leading-none w-10">
              {t.rank}
            </div>
            <div>
              <p className="text-slate-900 font-extrabold">{t.title}</p>
              <p className="mt-1 text-[11px] text-slate-400 font-bold">{t.searches}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="flex w-full items-center justify-center gap-2 border-t border-slate-100 py-4 font-bold text-[#135BEC] transition hover:bg-blue-50"
      >
        View Weekly Report <ArrowRight size={16} />
      </button>
    </div>
  );
}
