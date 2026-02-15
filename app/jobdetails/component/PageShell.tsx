import React from "react";

interface PageShellProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export default function PageShell({ left, right }: PageShellProps) {
  return (
    <div className="w-full bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">{left}</div>
          <div className="space-y-6 lg:col-span-4">{right}</div>
        </div>
      </div>
    </div>
  );
}
