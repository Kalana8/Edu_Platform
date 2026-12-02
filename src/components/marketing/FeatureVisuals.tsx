import type { JSX } from "react";
import Icon from "@/components/Icon";

/**
 * Small illustrated scenes for the feature cards on the home page.
 * Each one is a static, decorative preview of that part of the app.
 */
export type FeatureVisualName = "read" | "quiz" | "credits" | "ranks" | "certified" | "school";

const card = "rounded-2xl bg-white shadow-[0_14px_30px_-16px_rgba(4,43,68,0.35)] ring-1 ring-slate-900/5";

export default function FeatureVisual({ name }: { name: FeatureVisualName }) {
  const Scene = scenes[name];
  return (
    <div className={`relative flex h-48 items-center justify-center overflow-hidden rounded-2xl ${backgrounds[name]}`} aria-hidden>
      <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/40" />
      <span className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/30" />
      <div className="relative transition duration-300 group-hover:-translate-y-1">
        <Scene />
      </div>
    </div>
  );
}

const backgrounds: Record<FeatureVisualName, string> = {
  read: "bg-linear-to-br from-blue-100 to-sky-200/70",
  quiz: "bg-linear-to-br from-violet-100 to-fuchsia-200/60",
  credits: "bg-linear-to-br from-amber-100 to-orange-200/60",
  ranks: "bg-linear-to-br from-rose-100 to-pink-200/60",
  certified: "bg-linear-to-br from-emerald-100 to-teal-200/60",
  school: "bg-linear-to-br from-slate-100 to-blue-200/50",
};

const scenes: Record<FeatureVisualName, () => JSX.Element> = {
  read: ReadScene,
  quiz: QuizScene,
  credits: CreditsScene,
  ranks: RanksScene,
  certified: CertifiedScene,
  school: SchoolScene,
};

function Line({ w, className = "bg-slate-200" }: { w: string; className?: string }) {
  return <span className={`block h-1.5 rounded-full ${w} ${className}`} />;
}

function ReadScene() {
  return (
    <div className="relative">
      <div className={`absolute -right-6 top-3 h-32 w-44 rotate-6 ${card} opacity-70`} />
      <div className={`relative w-48 p-4 ${card}`}>
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-brand">
            <Icon name="book" className="h-4 w-4" />
          </span>
          <div className="space-y-1">
            <p className="text-[10px] font-semibold leading-none text-slate-900">The Water Cycle</p>
            <p className="text-[9px] leading-none text-slate-400">Science · Level 2</p>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          <Line w="w-full" />
          <Line w="w-11/12" />
          <Line w="w-4/5" />
          <Line w="w-2/3" />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-blue-100">
            <span className="block h-full w-3/5 rounded-full bg-brand" />
          </span>
          <span className="text-[9px] font-semibold text-brand">60%</span>
        </div>
      </div>
    </div>
  );
}

function QuizScene() {
  const options = [
    { label: "Evaporation", state: "correct" },
    { label: "Condensation", state: "idle" },
    { label: "Erosion", state: "idle" },
  ] as const;
  return (
    <div className="relative">
      <span className="absolute -right-4 -top-3 z-10 inline-flex items-center gap-1 rounded-full bg-violet-600 px-2 py-0.5 text-[9px] font-semibold text-white shadow-md">
        <Icon name="brain" className="h-3 w-3" />
        AI Quiz
      </span>
      <div className={`w-52 p-4 ${card}`}>
        <p className="text-[9px] font-semibold uppercase tracking-wider text-violet-600">Question 2 Of 5</p>
        <p className="mt-1 text-[11px] font-semibold leading-snug text-slate-900">Water turning into vapour is called?</p>
        <div className="mt-3 space-y-1.5">
          {options.map((o) => (
            <div
              key={o.label}
              className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[10px] font-medium ${
                o.state === "correct" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-300" : "bg-slate-50 text-slate-500 ring-1 ring-slate-200"
              }`}
            >
              {o.label}
              {o.state === "correct" && <Icon name="check" className="h-3 w-3" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CreditsScene() {
  return (
    <div className="relative flex items-center gap-4">
      <div className="relative h-24 w-20">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute left-1/2 h-6 w-16 -translate-x-1/2 rounded-[50%] bg-amber-400 shadow-[inset_0_-3px_0_rgba(180,83,9,0.45)] ring-1 ring-amber-500/40"
            style={{ bottom: i * 9 }}
          />
        ))}
        <span className="absolute bottom-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-linear-to-br from-amber-300 to-amber-500 text-white shadow-lg ring-4 ring-amber-200">
          <Icon name="bolt" className="h-6 w-6 fill-current" />
        </span>
      </div>
      <div className="space-y-2">
        <div className={`px-3 py-2 ${card}`}>
          <p className="text-[9px] font-medium text-slate-400">Credits</p>
          <p className="text-base font-semibold leading-tight text-slate-900">1,245</p>
          <p className="text-[9px] font-semibold text-emerald-600">+5 Just Now</p>
        </div>
        <span className="flex w-fit items-center gap-1 rounded-full bg-white px-2 py-1 text-[9px] font-semibold text-amber-700 shadow-sm">
          <Icon name="shield" className="h-3 w-3" />
          Streak Shield
        </span>
      </div>
    </div>
  );
}

function RanksScene() {
  const podium = [
    { place: 2, initial: "K", h: "h-14", avatar: "bg-slate-200 text-slate-700", bar: "bg-rose-300" },
    { place: 1, initial: "A", h: "h-20", avatar: "bg-amber-200 text-amber-800", bar: "bg-rose-500" },
    { place: 3, initial: "N", h: "h-10", avatar: "bg-orange-200 text-orange-800", bar: "bg-rose-200" },
  ];
  return (
    <div className="flex items-end gap-2">
      {podium.map((p) => (
        <div key={p.place} className="flex w-16 flex-col items-center">
          {p.place === 1 && <Icon name="trophy" className="mb-1 h-5 w-5 text-amber-500" />}
          <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ring-4 ring-white shadow-md ${p.avatar}`}>
            {p.initial}
          </span>
          <span
            className={`mt-2 flex w-full items-start justify-center rounded-t-xl pt-1.5 text-sm font-semibold text-white ${p.h} ${p.bar}`}
          >
            {p.place}
          </span>
        </div>
      ))}
    </div>
  );
}

function CertifiedScene() {
  return (
    <div className={`relative w-52 -rotate-3 p-1.5 ${card}`}>
      <div className="rounded-xl border-2 border-dashed border-emerald-200 px-4 py-3 text-center">
        <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-emerald-600">Certificate</p>
        <p className="mt-1 text-xs font-semibold text-slate-900">Science · Level 3</p>
        <div className="mx-auto mt-2 w-3/4 space-y-1.5">
          <Line w="w-full" />
          <Line w="mx-auto w-2/3" />
        </div>
        <div className="mt-3 flex items-end justify-between">
          <Line w="w-14" className="bg-slate-300" />
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-emerald-100">
            <Icon name="graduation" className="h-5 w-5" />
          </span>
          <Line w="w-14" className="bg-slate-300" />
        </div>
      </div>
    </div>
  );
}

function SchoolScene() {
  const avatars = ["bg-rose-200", "bg-amber-200", "bg-emerald-200", "bg-violet-200"];
  return (
    <div className={`w-52 p-4 ${card}`}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
          <Icon name="school" className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-900">Your School</p>
          <p className="text-[9px] text-slate-400">248 Students Learning</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-2.5 py-2">
        <div className="flex -space-x-2">
          {avatars.map((bg) => (
            <span key={bg} className={`h-6 w-6 rounded-full ring-2 ring-white ${bg}`} />
          ))}
        </div>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">Joined</span>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 text-[9px] font-medium text-slate-500">
        <Icon name="chart" className="h-3 w-3 text-brand" />
        Ranked 3rd This Week
      </div>
    </div>
  );
}
