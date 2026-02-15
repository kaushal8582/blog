"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppCard() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-2xl bg-[#135BEC] text-white">
      <div className="relative z-10 p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2} />
          <h4 className="text-base font-bold sm:text-lg">Need Job Alerts?</h4>
        </div>
        <p className="mt-2 text-sm leading-6 text-white/90 sm:text-[14px]">
          Get instant WhatsApp notifications for new govt jobs.
        </p>
        <button
          type="button"
          className="mt-4 h-11 w-full rounded-xl bg-white font-bold text-[#135BEC] transition hover:opacity-95"
        >
          Subscribe Now
        </button>
      </div>
      <div className="absolute -bottom-8 -right-10 h-40 w-40 rounded-full bg-white/10" />
    </div>
  );
}
