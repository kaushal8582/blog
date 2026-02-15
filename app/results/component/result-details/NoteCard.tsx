import React from "react";
import { Info } from "lucide-react";

export default function NoteCard() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-white flex items-center justify-center text-[#135BEC] border border-blue-200">
          <Info size={18} />
        </div>

        <div>
          <p className="font-extrabold text-[#135BEC]">Important Note</p>
          <p className="mt-1 text-slate-600 text-[14px] leading-6">
            Individual scorecards for all candidates (qualified/non-qualified) will be released shortly.
            Candidates are advised to keep their registration credentials ready.
          </p>
        </div>
      </div>
    </div>
  );
}
