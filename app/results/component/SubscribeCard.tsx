import React from "react";

export default function SubscribeCard() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
      <h4 className="text-[#135BEC] font-extrabold">Get Instant Alerts</h4>
      <p className="mt-2 text-slate-600 text-[13px] leading-6">
        Subscribe to receive result notifications directly on WhatsApp.
      </p>

      <button
        type="button"
        className="mt-5 h-11 w-full rounded-xl bg-[#135BEC] font-extrabold text-white transition hover:opacity-95"
      >
        SUBSCRIBE NOW
      </button>
    </div>
  );
}
