import Icon from "@/components/Icon";

/** Illustrative, static preview of the student app shown on the marketing pages. */
export default function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]" aria-hidden>
      {/* Decorative orbit */}
      <span className="absolute -left-10 top-16 h-24 w-24 rounded-full bg-brand-soft/50 blur-2xl" />
      <span className="absolute -right-8 bottom-24 h-28 w-28 rounded-full bg-[#ffd66b]/50 blur-2xl" />

      <div className="relative rounded-[2.75rem] bg-slate-950 p-3 shadow-[0_40px_80px_-30px_rgba(4,43,68,0.6)]">
        <div className="overflow-hidden rounded-[2.2rem] bg-slate-50">
          {/* Status bar notch */}
          <div className="flex justify-center bg-brand pt-2">
            <span className="h-5 w-24 rounded-full bg-slate-950" />
          </div>

          {/* App header */}
          <div className="bg-brand px-5 pb-10 pt-4 text-white">
            <p className="text-xs text-white/75">Good Morning</p>
            <p className="text-lg font-semibold">Keep Learning, Amaya</p>
          </div>

          <div className="-mt-7 space-y-3 px-4 pb-6">
            {/* Credits card */}
            <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
              <div>
                <p className="text-[11px] font-medium text-slate-500">Available Credits</p>
                <p className="text-2xl font-semibold text-slate-900">1,240</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Icon name="bolt" className="h-5 w-5" />
              </span>
            </div>

            {/* Continue reading */}
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-brand">
                  <Icon name="book" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">Cells And Organisms</p>
                  <p className="text-[11px] text-slate-500">Biology · Level 2</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-slate-100">
                <div className="h-full w-[68%] rounded-full bg-brand" />
              </div>
            </div>

            {/* Quiz + rank */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-900 p-3.5 text-white">
                <Icon name="brain" className="h-5 w-5 text-brand-soft" />
                <p className="mt-2 text-xs font-semibold">Quiz Ready</p>
                <p className="text-[10px] text-white/60">10 questions</p>
              </div>
              <div className="rounded-2xl bg-white p-3.5 ring-1 ring-slate-200/70">
                <Icon name="trophy" className="h-5 w-5 text-amber-500" />
                <p className="mt-2 text-xs font-semibold text-slate-900">Rank #4</p>
                <p className="text-[10px] text-slate-500">In your school</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -left-6 bottom-28 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-xl ring-1 ring-slate-200/70 sm:-left-14">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
          <Icon name="check-circle" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-slate-900">Quiz Passed</p>
          <p className="text-[10px] text-slate-500">+40 credits</p>
        </div>
      </div>
    </div>
  );
}
