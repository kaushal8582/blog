import React from "react";

type Props = {
  left: React.ReactNode;
  right: React.ReactNode;
  header: React.ReactNode;
};

export default function PageShell({ left, right,header }: Props) {
  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
        {header}

        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <main className="lg:col-span-8 space-y-6">{left}</main>
          <aside className="lg:col-span-4 space-y-6">{right}</aside>
        </div>
      </div>
    </div>
  );
}
