import React from "react";
import { Bell, ChevronDown } from "lucide-react";

export default function ReminderCard() {
  return (
    <div className="bg-[#135BEC] rounded-2xl p-6 text-white shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center">
          <Bell size={18} />
        </div>
        <h3 className="text-[20px] font-extrabold">Set Reminder</h3>
      </div>

      <p className="mt-4 text-white/85 text-[14px] leading-6">
        Never miss a deadline. Get instant alerts for registration, admit cards,
        and results directly via SMS or Email.
      </p>

      <div className="mt-6 space-y-4">
        <Field label="FULL NAME">
          <input
            type="text"
            className="h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4 outline-none placeholder:text-white/60"
            placeholder="John Doe"
            aria-label="Full name"
          />
        </Field>

        <Field label="EMAIL OR MOBILE">
          <input
            type="text"
            className="h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4 outline-none placeholder:text-white/60"
            placeholder="example@mail.com"
            aria-label="Email or mobile"
          />
        </Field>

        <Field label="TARGET EXAM">
          <div className="relative">
            <select
              className="h-11 w-full appearance-none rounded-xl border border-white/20 bg-white/10 px-4 outline-none"
              aria-label="Target exam"
            >
              <option>UPSC CSE</option>
              <option>SSC CGL</option>
              <option>SBI Clerk</option>
              <option>RRB ALP</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" size={18} />
          </div>
        </Field>

        <button
          type="button"
          className="h-12 w-full rounded-xl bg-white font-extrabold text-[#135BEC] transition hover:opacity-95"
        >
          Activate Alerts
        </button>

        <p className="text-[11px] text-white/60 text-center">
          By activating, you agree to our privacy policy and terms.
        </p>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-extrabold tracking-[1.4px] uppercase text-white/70">
        {label}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}
