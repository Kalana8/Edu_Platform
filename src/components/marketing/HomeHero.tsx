import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import PhoneMockup from "@/components/marketing/PhoneMockup";
import { site } from "@/lib/site";

/**
 * Drop a transparent cut-out photo (PNG/WebP, roughly 900x1100) at this path
 * and the hero shows it in the centre. Until then the app mock-up is used.
 */
const HERO_IMAGE = "/marketing/hero-student.png";
const hasHeroImage = fs.existsSync(path.join(process.cwd(), "public", HERO_IMAGE));

const avatars = [
  { initial: "A", bg: "bg-rose-200 text-rose-800" },
  { initial: "K", bg: "bg-amber-200 text-amber-800" },
  { initial: "N", bg: "bg-emerald-200 text-emerald-800" },
  { initial: "S", bg: "bg-violet-200 text-violet-800" },
];

export default function HomeHero() {
  return (
    <section className="relative -mt-16 overflow-hidden bg-linear-to-b from-[#3f93d1] via-brand to-blue-700 pt-16 text-white">
      {/* Concentric rings behind the centre visual */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" aria-hidden>
        <span className="absolute left-1/2 top-1/2 h-275 w-275 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />
        <span className="absolute left-1/2 top-1/2 h-205 w-205 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.07]" />
        <span className="absolute left-1/2 top-1/2 h-140 w-140 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-14 text-center md:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-sm">
          <Icon name="graduation" className="h-4 w-4 text-brand" />
          Built For School Students
        </span>

        <div className="relative mx-auto mt-7 max-w-4xl">
          <Squiggle className="absolute -left-4 -top-6 hidden h-20 w-24 text-white/90 lg:block" />
          <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Learn Anywhere, Anytime
            <br />
            Read, Compete And Enjoy
          </h1>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
          Short lessons, AI-generated quizzes, credits and leaderboards. Join your school on EduMate and turn everyday
          study into progress you can see.
        </p>

        {/* School search: hands the query to the real join flow */}
        <form action={site.joinSchool} method="get" className="mx-auto mt-9 flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_18px_40px_-14px_rgba(4,43,68,0.55)]">
          <Icon name="school" className="h-5 w-5 shrink-0 text-slate-400" />
          <label htmlFor="hero-school-search" className="sr-only">
            Search for your school
          </label>
          <input
            id="hero-school-search"
            name="q"
            type="search"
            minLength={2}
            placeholder="Search for your school..."
            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition hover:bg-blue-700"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>
        <p className="mt-4 text-sm text-white/75">
          Already have an account?{" "}
          <Link href={site.signIn} className="font-semibold text-white underline-offset-4 hover:underline">
            Sign In
          </Link>
        </p>

        {/* Decorations */}
        <Sparkle className="absolute right-[8%] top-[36%] hidden h-14 w-14 text-[#ffd66b] md:block" />
        <Sunburst className="absolute left-[10%] top-[62%] hidden h-16 w-16 text-[#ffd66b] md:block" />

        {/* Centre visual + floating cards */}
        <div className="relative mx-auto mt-14 flex max-w-5xl justify-center">
          {hasHeroImage ? (
            <Image
              src={HERO_IMAGE}
              alt="A smiling student holding her books"
              width={900}
              height={1100}
              priority
              className="relative h-auto w-75 sm:w-95 md:w-105"
            />
          ) : (
            <div className="relative -mb-24 sm:-mb-32">
              <PhoneMockup />
            </div>
          )}

          <div className="absolute bottom-10 left-0 hidden w-64 rounded-3xl bg-white p-5 text-left text-slate-900 shadow-[0_24px_48px_-20px_rgba(4,43,68,0.55)] lg:block">
            <p className="text-4xl font-semibold tracking-tight">+5</p>
            <div className="mt-2 flex gap-1 text-amber-400">
              {Array.from({ length: 5 }, (_, i) => (
                <Icon key={i} name="bolt" className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">Credits for every correct quiz answer you give.</p>
          </div>

          <div className="absolute right-0 top-16 hidden w-72 rounded-3xl bg-white p-5 text-left text-slate-900 shadow-[0_24px_48px_-20px_rgba(4,43,68,0.55)] lg:block">
            <div className="flex -space-x-2.5">
              {avatars.map((a) => (
                <span key={a.initial} className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ring-2 ring-white ${a.bg}`}>
                  {a.initial}
                </span>
              ))}
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white ring-2 ring-white">
                <Icon name="trophy" className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tracking-tight">Top 10</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">Live leaderboards for your classmates and your school.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Squiggle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden>
      <path d="M8 74c6-22 18-40 34-50 10-6 22-6 22 2s-12 8-12 0 12-16 26-18" />
      <path d="M4 44l14 8M10 30l12 12M24 22l6 14" />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c.9 6.6 4.8 10.6 12 12-7.2 1.4-11.1 5.4-12 12-.9-6.6-4.8-10.6-12-12C7.2 10.6 11.1 6.6 12 0z" />
    </svg>
  );
}

function Sunburst({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
      <circle cx="24" cy="24" r="6" fill="currentColor" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={24 + Math.cos(a) * 10}
            y1={24 + Math.sin(a) * 10}
            x2={24 + Math.cos(a) * (i % 2 ? 17 : 22)}
            y2={24 + Math.sin(a) * (i % 2 ? 17 : 22)}
          />
        );
      })}
    </svg>
  );
}
