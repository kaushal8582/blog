"use client";

import { MapPin, LayoutGrid, Search } from "lucide-react";

export default function HeroSearch() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(20,91,236,0.95), rgba(13,60,170,0.95)), url('https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=1600&q=60')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/10" />

      <div className="relative mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="text-center text-white">
          <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Find Your Dream Government Career
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/90 sm:mt-4 sm:text-base lg:text-lg">
            Instant notifications for UPSC, SSC, Banking, Railways, and State PSC
            jobs
            <br className="hidden sm:block" />
            across India.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 sm:mt-12">
          <div className="mx-auto max-w-[980px] rounded-2xl border border-white/20 bg-white p-2 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 px-3 py-3 md:w-[260px] md:flex-none md:px-4 md:py-2">
                <MapPin
                  className="h-5 w-5 shrink-0 text-slate-400"
                  strokeWidth={1.8}
                />
                <select
                  className="w-full bg-transparent text-slate-700 outline-none text-sm sm:text-base"
                  defaultValue="All States"
                  aria-label="Select state"
                >
                  <option>All States</option>
                  <option>Maharashtra</option>
                  <option>Delhi</option>
                  <option>Gujarat</option>
                  <option>Tamil Nadu</option>
                </select>
              </div>

              <div className="hidden h-10 w-px bg-slate-200/90 md:block" />

              <div className="flex flex-1 items-center gap-3 px-3 py-3 md:w-[280px] md:flex-none md:px-4 md:py-2">
                <LayoutGrid
                  className="h-5 w-5 shrink-0 text-slate-400"
                  strokeWidth={1.8}
                />
                <select
                  className="w-full bg-transparent text-slate-700 outline-none text-sm sm:text-base"
                  defaultValue="All Categories"
                  aria-label="Select category"
                >
                  <option>All Categories</option>
                  <option>UPSC</option>
                  <option>SSC</option>
                  <option>Banking</option>
                  <option>Railways</option>
                </select>
              </div>

              <div className="hidden h-10 w-px bg-slate-200/90 md:block" />

              <div className="flex flex-1 items-center gap-3 px-3 py-3 md:px-4 md:py-2">
                <Search
                  className="h-5 w-5 shrink-0 text-slate-400"
                  strokeWidth={1.8}
                />
                <input
                  type="search"
                  className="w-full bg-transparent text-slate-700 outline-none placeholder:text-slate-400 text-sm sm:text-base"
                  placeholder="Search by job title or keyword..."
                  aria-label="Search jobs"
                />
              </div>

              <div className="p-2 md:pl-0">
                <button
                  type="button"
                  className="h-11 w-full rounded-xl bg-[#135BEC] px-4 font-semibold text-white shadow-[0_10px_15px_-3px_rgba(19,91,236,0.2),0_4px_6px_-4px_rgba(19,91,236,0.2)] transition hover:opacity-95 md:h-12 md:w-[170px] md:text-base"
                >
                  Search Jobs
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white/10 to-transparent sm:h-12" />
    </section>
  );
}
