import React from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppJoinCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0F172A] text-white p-6 relative">
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

      <h3 className="text-[18px] font-extrabold">Get Results via WhatsApp</h3>
      <p className="mt-2 text-white/80 text-[13px] leading-6">
        Subscribe to our alert service and never miss any government job update.
      </p>

      <button
        type="button"
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-500 font-extrabold text-white transition hover:opacity-95"
      >
        <MessageCircle size={18} />
        Join WhatsApp Group
      </button>
    </div>
  );
}
