import React from "react";

type Props = {
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
};

export default function ResultLayout({ left, center, right }: Props) {
  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-3 space-y-6">{left}</aside>
          <main className="lg:col-span-6 space-y-6">{center}</main>
          <aside className="lg:col-span-3 space-y-6">{right}</aside>
        </div>
      </div>
    </div>
  );
}
