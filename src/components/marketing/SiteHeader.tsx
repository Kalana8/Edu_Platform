"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CtaLink, Logo } from "@/components/marketing/SiteChrome";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/for-schools", label: "For Schools" },
  { href: "/#faq", label: "FAQ" },
];

/** Pages whose hero is blue: the header starts transparent with white text there. */
const BRAND_HERO_PATHS = ["/"];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onBrand = BRAND_HERO_PATHS.includes(pathname) && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        onBrand ? "bg-transparent" : "border-b border-slate-200/70 bg-background/90 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Logo light={onBrand} />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition ${
                onBrand ? "text-white/85 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={site.signIn}
            className={`px-3 text-sm font-semibold ${onBrand ? "text-white hover:text-white/80" : "text-slate-700 hover:text-slate-900"}`}
          >
            Sign In
          </Link>
          <Link
            href={site.appStart}
            className={`group inline-flex h-11 items-center gap-3 rounded-full pl-5 pr-1.5 text-sm font-semibold transition ${
              onBrand ? "bg-white text-slate-900 hover:bg-blue-50" : "bg-brand text-white hover:bg-blue-700"
            }`}
          >
            Get Started
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:-rotate-12 ${
                onBrand ? "bg-brand text-white" : "bg-white text-brand"
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Mobile menu: native <details>, no extra state needed */}
        <details className="group relative md:hidden">
          <summary
            className={`flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl ring-1 [&::-webkit-details-marker]:hidden ${
              onBrand ? "text-white ring-white/40" : "text-slate-700 ring-slate-200"
            }`}
            aria-label="Open menu"
          >
            <svg className="h-5 w-5 group-open:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg className="hidden h-5 w-5 group-open:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </summary>
          <div className="absolute right-0 top-12 w-64 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-slate-200">
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-2 grid gap-2 border-t border-slate-200 pt-3">
              <CtaLink href={site.signIn} variant="secondary" className="h-10">
                Sign In
              </CtaLink>
              <CtaLink href={site.appStart} className="h-10">
                Get Started
              </CtaLink>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
