import React from "react";

export default function CTARequestCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="max-w-2xl">
        <h3 className="text-[20px] font-extrabold text-slate-900">
          Can't find what you're looking for?
        </h3>
        <p className="mt-2 text-slate-600 leading-7">
          Our team updates the hub daily with the latest government notifications. If an exam syllabus is
          missing, let us know and we'll prioritize it.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            className="h-11 rounded-xl bg-slate-100 px-5 font-bold text-slate-800 transition hover:bg-slate-200"
          >
            Request Syllabus
          </button>
          <button
            type="button"
            className="h-11 rounded-xl border border-[#135BEC] font-bold text-[#135BEC] transition hover:bg-blue-50"
          >
            Previous Year Papers
          </button>
        </div>
      </div>

      {/* placeholders like screenshot */}
      <div className="flex gap-4">
        <div className="h-20 w-28 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 font-bold">
          USC
        </div>
        <div className="h-20 w-28 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 font-bold">
          SC
        </div>
      </div>
    </div>
  );
}
