"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/jobs", label: "Jobs" },
  { href: "/exam", label: "Exams" },
  { href: "/results", label: "Results" },
  { href: "/syllabus", label: "Syllabus" },
];

function LogoIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"
        fill="currentColor"
      />
    </svg>
  );
}

function PostJobIcon() {
  return (
    <svg
      width="14"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
        fill="currentColor"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"
        fill="currentColor"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Nav() {
  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 769px)");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Top Navigation - matches design */}
      <header
        className=" flex box-border flex h-[65px]  items-center justify-between bg-[#FFFFFF] "
        style={{
          borderBottom: "1px solid #E2E8F0",
          fontFamily: "var(--font-public-sans), sans-serif",
        }}
      >
        <div className="flex items-center justify-between w-full px-10">
          {/* Logo block */}
          <div className="flex flex-none flex-grow-0 flex-row items-center gap-2">
            <div className="flex h-10 w-10 flex-none flex-grow-0 items-center justify-center rounded bg-[#135BEC] text-white">
              <LogoIcon />
            </div>
            <span className="flex h-7 items-center text-xl font-bold leading-7 tracking-[-0.5px] text-[#0F172A]">
              ExamJob
            </span>
          </div>

          {isDesktop ? (
            <>
              {/* Desktop nav links */}
              <nav className="flex flex-none flex-grow-0 flex-row items-center gap-8">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`flex h-6 items-center text-base leading-6 ${
                      isActive(href)
                        ? "font-semibold text-[#135BEC]"
                        : "font-normal text-[#475569] hover:text-[#135BEC]"
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              {/* CTA Button */}
              <button
                type="button"
                className="flex h-11 flex-none flex-grow-0 flex-row items-center gap-2 rounded-lg bg-[#135BEC] px-5 py-2.5 text-white shadow-[0px_10px_15px_-3px_rgba(19,91,236,0.2),0px_4px_6px_-4px_rgba(19,91,236,0.2)]"
              >
                <span className="flex h-5 w-3.5 items-center justify-center text-sm leading-5">
                  <Image src={"/telegram.svg"} alt="Telegram" width={20} height={20} />
                </span>
                <span className="text-center text-base font-medium leading-6">
                 Join Telegram
                </span>
              </button>
            </>
          ) : (
            <>
              {/* Mobile menu trigger */}
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded text-[#0F172A] hover:bg-[#E2E8F0]"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <MenuIcon />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Mobile overlay / drawer */}
      {!isDesktop && mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40"
            aria-hidden
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed right-0 top-0 z-50 flex h-full w-[min(320px,100%)] flex-col bg-[#FFFFFF] shadow-xl">
            <div className="flex h-[65px] items-center justify-between border-b border-[#E2E8F0] px-6">
              <span className="text-lg font-bold text-[#0F172A]">Menu</span>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded text-[#0F172A] hover:bg-[#E2E8F0]"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <CloseIcon />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3 text-base leading-6 ${
                    isActive(href)
                      ? "font-semibold text-[#135BEC]"
                      : "font-normal text-[#475569]"
                  } hover:bg-[#F1F5F9]`}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto border-t border-[#E2E8F0] p-4">
              <button
                type="button"
                className="flex w-full flex-row items-center justify-center gap-2 rounded-lg bg-[#135BEC] px-5 py-2.5 text-white shadow-[0px_10px_15px_-3px_rgba(19,91,236,0.2),0px_4px_6px_-4px_rgba(19,91,236,0.2)]"
              >
                <PostJobIcon />
                <span className="text-base font-medium leading-6">
                  Post a Job
                </span>
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
