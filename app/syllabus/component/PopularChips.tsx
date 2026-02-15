import React from "react";

type Props = { items?: string[] };

export default function PopularChips({
  items = ["UPSC Prelims", "IBPS Clerk", "RRB NTPC", "NEET"],
}: Props) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] text-slate-500">
      <span className="text-slate-400 font-semibold">Popular:</span>
      {items.map((x) => (
        <button
          type="button"
          key={x}
          className="text-slate-600 transition hover:text-[#135BEC] hover:underline underline-offset-4"
        >
          {x}
        </button>
      ))}
    </div>
  );
}
