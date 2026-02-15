"use client";

import { Megaphone } from "lucide-react";

const updates = [
  "SSC CGL 2026 Tier 1 Admit Card Out!",
  "RRB NTPC Notification expected soon.",
  "IBPS PO Final Results Declared - Check Now.",
  "UPSC CSE 2026 Application Window Closing Tomorrow.",
];

export default function ScrollingTicker() {
  return (
    <div className="flex w-full items-center gap-3 overflow-hidden bg-[#EFEFEF] px-4 py-2">
      <div className="flex shrink-0 items-center gap-2 rounded-lg bg-[#EF4444] px-3 py-2 font-bold text-xs text-white shadow-sm sm:text-[12px]">
        <Megaphone className="h-3.5 w-3.5" strokeWidth={2.5} />
        <span className="hidden sm:inline">LATEST UPDATES</span>
        <span className="sm:hidden">UPDATES</span>
      </div>

      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="flex animate-marquee gap-12 whitespace-nowrap">
          <ul className="flex gap-12 text-sm font-medium text-black">
            {updates.map((text, index) => (
              <li key={`a-${index}`} className="flex items-center gap-2">
                <span className="text-[#EF4444]">•</span> {text}
              </li>
            ))}
          </ul>
          <ul className="flex gap-12 text-sm font-medium text-black" aria-hidden>
            {updates.map((text, index) => (
              <li key={`b-${index}`} className="flex items-center gap-2">
                <span className="text-[#EF4444]">•</span> {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
