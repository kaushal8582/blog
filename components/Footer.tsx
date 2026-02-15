import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-[#135BEC] flex items-center justify-center">
                {/* building icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-9.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="text-[22px] leading-7 font-extrabold tracking-[-0.5px] text-slate-900">
                GovtJob<span className="text-[#135BEC]">Alerts</span>
              </div>
            </div>

            <p className="max-w-[320px] text-[18px] leading-8 text-slate-600">
              Leading portal for government job seekers in India. We provide accurate
              and timely information for vacancies, exams, and results.
            </p>
          </div>

          {/* IMPORTANT LINKS */}
          <div className="space-y-6">
            <h4 className="text-[12px] font-extrabold tracking-[2px] uppercase text-slate-900">
              Important Links
            </h4>

            <ul className="space-y-5 text-[18px] text-slate-600">
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  Contact Support
                </a>
              </li>
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* JOB CATEGORIES */}
          <div className="space-y-6">
            <h4 className="text-[12px] font-extrabold tracking-[2px] uppercase text-slate-900">
              Job Categories
            </h4>

            <ul className="space-y-5 text-[18px] text-slate-600">
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  Central Govt Jobs
                </a>
              </li>
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  Teaching Jobs
                </a>
              </li>
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  Defense Jobs
                </a>
              </li>
              <li>
                <a className="hover:text-[#135BEC] transition" href="#">
                  IT Jobs in PSUs
                </a>
              </li>
            </ul>
          </div>

          {/* FOLLOW US + SUBSCRIBE */}
          <div className="space-y-6">
            <h4 className="text-[12px] font-extrabold tracking-[2px] uppercase text-slate-900">
              Follow Us
            </h4>

            {/* Social buttons */}
            <div className="flex gap-5">
              <SocialBtn aria="Facebook">
                {/* Facebook */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M14 9h2V6h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13v-2c0-.6.4-1 1-1Z"
                    fill="currentColor"
                  />
                </svg>
              </SocialBtn>

              <SocialBtn aria="Instagram">
                {/* Camera */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M17.5 6.5h.01"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </SocialBtn>

              <SocialBtn aria="X">
                {/* X */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 4l7.6 9.2L4.6 20H8l5-5.8L18 20h2l-7.9-9.7L19.3 4H16l-4.4 5.2L7.9 4H4Z"
                    fill="currentColor"
                  />
                </svg>
              </SocialBtn>
            </div>

            {/* Subscribe */}
            <div className="space-y-3">
              <p className="text-[14px] text-slate-500">Subscribe for newsletters</p>

              <div className="flex w-full max-w-[420px]">
                <input
                  type="email"
                  placeholder="Email address"
                  className="h-12 flex-1 rounded-l-xl bg-slate-100 px-5 text-[16px] text-slate-700 placeholder:text-slate-400 outline-none"
                />
                <button
                  type="button"
                  className="h-12 w-16 rounded-r-xl bg-[#135BEC] flex items-center justify-center shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)]"
                  aria-label="Subscribe"
                >
                  {/* arrow */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h12"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M13 6l6 6-6 6"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-slate-100 pt-8">
          <p className="text-center text-[14px] text-slate-500">
            © 2024 GovtJobAlerts Portal. All rights reserved. Designed for Indian Job Aspirants.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialBtn({ children, aria }) {
  return (
    <a
      href="#"
      aria-label={aria}
      className="h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition"
    >
      {children}
    </a>
  );
}
