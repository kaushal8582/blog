import React from "react";

type Props = { children: React.ReactNode };

export default function PageShell({ children }: Props) {
  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </div>
  );
}
