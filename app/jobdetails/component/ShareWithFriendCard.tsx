"use client";

import type { LucideIcon } from "lucide-react";
import { Linkedin, MessageCircle, Share2 } from "lucide-react";

function ShareBtn({
  bg,
  icon: Icon,
  label,
}: {
  bg: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <button
      type="button"
      className={`flex h-10 flex-1 items-center justify-center gap-2 rounded-xl font-bold text-white transition hover:opacity-90 ${bg}`}
      aria-label={label}
    >
      <Icon className="h-5 w-5" strokeWidth={2} />
    </button>
  );
}

export default function ShareWithFriendsCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
        Share with friends
      </p>
      <div className="mt-4 flex items-center gap-3">
        <ShareBtn
          bg="bg-green-500"
          icon={MessageCircle}
          label="Share on WhatsApp"
        />
        <ShareBtn bg="bg-sky-500" icon={Share2} label="Share on X" />
        <ShareBtn bg="bg-blue-700" icon={Linkedin} label="Share on LinkedIn" />
      </div>
    </div>
  );
}
