import React from "react";
import { BookOpen } from "lucide-react";

export default function SubscribeMiniCard() {
  return (
    <div className="border-2 border-dashed border-blue-200 rounded-2xl bg-blue-50/40 p-6 text-center">
      <div className="mx-auto h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#135BEC] border border-blue-200">
        <BookOpen size={18} />
      </div>

      <h4 className="mt-3 font-extrabold text-slate-900">Prepare with Confidence</h4>
      <p className="mt-2 text-[13px] text-slate-600 leading-6">
        Get daily syllabus updates and practice questions directly in your inbox.
      </p>

      <button
        type="button"
        className="mt-4 h-11 w-full rounded-xl bg-[#135BEC] font-extrabold text-white transition hover:opacity-95"
      >
        Subscribe for Free
      </button>
    </div>
  );
}
