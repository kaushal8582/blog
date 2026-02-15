import React from "react";
import { Clock, Dot } from "lucide-react";
import UpdateRow from "./UpdateRow";
import type { RecentUpdate } from "./types";

export default function RecentUpdatesCard({ items }: { items: RecentUpdate[] }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Clock size={18} className="text-[#135BEC]" />
          <h3 className="font-extrabold text-slate-900">Recent Updates</h3>
        </div>
        <span className="h-2 w-2 rounded-full bg-red-500" />
      </div>

      <div className="px-6 divide-y divide-slate-100">
        {items.map((it) => (
          <UpdateRow key={it.id} item={it} />
        ))}
      </div>

      <button
        type="button"
        className="w-full border-t border-slate-100 py-4 font-extrabold text-[#135BEC] transition hover:bg-blue-50"
      >
        View All Recent Updates
      </button>
    </div>
  );
}
