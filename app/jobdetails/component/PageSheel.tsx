import React from "react";

export default function PageShell({ left, right }) {
  return (
    <div className="w-full bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">{left}</div>
          <div className="lg:col-span-4 space-y-6">{right}</div>
        </div>
      </div>
    </div>
  );
}
