"use client"
import React from "react";

export default function TelegramCTA({
  title = "Never Miss an Update Again!",
  subtitle = "Join 500,000+ aspirants on our Telegram channel and get real-time job alerts on your phone.",
  buttonText = "Join Our Telegram",
}) {
  return (
    <section className="w-full ">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl overflow-hidden">
          <div className="relative bg-gradient-to-r from-[#135BEC] to-[#1D62F0] px-6 sm:px-10 py-10 sm:py-12">
            {/* subtle top-right shine like design */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              {/* Left */}
              <div className="max-w-2xl">
                <h2 className="text-white text-[32px] sm:text-[40px] font-extrabold leading-tight">
                  {title}
                </h2>
                <p className="mt-3 text-white/80 text-[14px] sm:text-[16px] leading-6 sm:leading-7">
                  {subtitle}
                </p>
              </div>

              {/* Right Button */}
              <div className="md:shrink-0">
                <button
                  type="button"
                  onClick={()=>{}}
                  className="w-full md:w-auto h-14 px-8 rounded-xl bg-white text-[#135BEC] font-bold text-[16px] flex items-center justify-center gap-3 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.12)] hover:opacity-95 transition"
                >
                  <TelegramIcon />
                  {buttonText}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M21.6 3.6 2.9 10.9c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.2.6.2l-9 8.2-.3 4.6c.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.4c.9.5 1.5.3 1.7-.8l3.1-14.7c.3-1.3-.5-1.8-1.4-1.4Z"
        fill="#135BEC"
      />
    </svg>
  );
}
