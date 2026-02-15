import React from "react";

type Props = {
  title: string;
  icon?: React.ReactNode;
};

export default function SectionTitle({ title, icon }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#135BEC]">
        {icon}
      </div>
      <h2 className="text-[18px] sm:text-[20px] font-extrabold text-slate-900">
        {title}
      </h2>
    </div>
  );
}
