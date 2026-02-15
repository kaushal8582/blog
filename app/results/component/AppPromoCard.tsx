import React from "react";
import { Apple, Play } from "lucide-react";

export default function AppPromoCard() {
  return (
    <div className="rounded-2xl bg-[#135BEC] text-white p-6 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

      <h3 className="text-[18px] font-extrabold">GovtAlerts App</h3>
      <p className="mt-2 text-white/85 text-[13px] leading-6">
        Download our mobile app for faster result notifications and offline access.
      </p>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 transition hover:bg-white/20"
          aria-label="Download on App Store"
        >
          <Apple size={18} />
        </button>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 transition hover:bg-white/20"
          aria-label="Get it on Google Play"
        >
          <Play size={18} />
        </button>
      </div>

      {/* small phone block */}
      <div className="absolute right-4 top-6 h-16 w-12 rounded-lg bg-white/15 border border-white/20" />
    </div>
  );
}
