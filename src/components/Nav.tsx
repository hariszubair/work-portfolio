"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-700 dark:focus-visible:outline-accent-300";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const ids = profile.nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!("IntersectionObserver" in window) || els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto max-w-6xl rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-slate-200/80 bg-white/75 shadow-lg shadow-slate-900/5 dark:border-slate-700/60 dark:bg-slate-900/70 dark:shadow-black/30"
            : "border-transparent bg-white/40 dark:bg-slate-900/30"
        }`}
      >
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-3 px-3 sm:px-4">
          <a
            href="#top"
            className={`flex shrink-0 items-center gap-2.5 rounded-lg font-semibold text-slate-900 dark:text-white ${focusRing}`}
            onClick={() => setOpen(false)}
          >
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent-600 to-accent-800 text-xs font-bold tracking-wide text-white shadow-sm shadow-accent-900/30"
            >
              {profile.initials}
            </span>
            <span className="hidden whitespace-nowrap text-[15px] sm:inline md:hidden lg:inline">
              {profile.name}
            </span>
            <span className="sr-only sm:hidden md:inline lg:hidden">{profile.name} — home</span>
          </a>

          <ul className="hidden items-center gap-0.5 rounded-xl bg-slate-100/70 p-1 md:flex dark:bg-slate-800/60">
            {profile.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white text-accent-700 shadow-sm dark:bg-slate-700 dark:text-white"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    } ${focusRing}`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <span className="mr-1 hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-800 xl:inline-flex dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-200">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </span>
            <ThemeToggle />
            <a
              href={profile.links.resume}
              download
              className={`hidden items-center gap-2 whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-px hover:bg-accent-700 hover:shadow-md sm:inline-flex dark:bg-white dark:text-slate-900 dark:hover:bg-accent-100 ${focusRing}`}
            >
              <DownloadIcon className="h-4 w-4" />
              Download resume
            </a>
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-slate-800 ${focusRing}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <div id="mobile-menu" hidden={!open} className="border-t border-slate-200/80 md:hidden dark:border-slate-700/60">
          <ul className="space-y-1 p-3">
            {profile.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={profile.links.resume}
                download
                onClick={() => setOpen(false)}
                className={`flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-base font-semibold text-white dark:bg-white dark:text-slate-900 ${focusRing}`}
              >
                <DownloadIcon className="h-4 w-4" />
                Download resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
