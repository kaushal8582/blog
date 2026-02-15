"use client";

import React from "react";

type Props = {
  title: string;
  actionText?: string;
  onAction?: () => void;
  accent?: boolean;
};

export default function SectionHeader({
  title,
  actionText,
  onAction,
  accent = true,
}: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {accent ? <span className="w-[5px] h-6 rounded-full bg-[#135BEC]" /> : null}
        <h2 className="text-[18px] sm:text-[20px] font-extrabold text-slate-900">
          {title}
        </h2>
      </div>

      {actionText ? (
        <button
          type="button"
          onClick={onAction}
          className="text-[14px] font-bold text-[#135BEC] hover:underline"
        >
          {actionText}
        </button>
      ) : null}
    </div>
  );
}
