import Link from "next/link";

export type LegalSection = { title: string; paragraphs?: string[]; points?: string[] };

/** Shared layout for the Privacy Policy and Terms And Conditions pages. */
export default function LegalPage({
  title,
  intro,
  updated,
  sections,
  related,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  related: { href: string; label: string };
}) {
  return (
    <>
      <section className="relative -mt-16 overflow-hidden bg-linear-to-b from-[#3f93d1] via-brand to-blue-700 pb-16 pt-32 text-white md:pb-20 md:pt-40">
        <span className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/75">Legal</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-white/85">{intro}</p>
          <p className="mt-6 text-sm text-white/70">Last Updated: {updated}</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 px-5 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">On This Page</p>
              <ol className="mt-4 space-y-2.5 border-l border-slate-200">
                {sections.map((s, i) => (
                  <li key={s.title}>
                    <a href={`#section-${i + 1}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-slate-500 transition hover:border-brand hover:text-slate-900">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="max-w-3xl">
            {sections.map((s, i) => (
              <div key={s.title} id={`section-${i + 1}`} className="scroll-mt-24 border-b border-slate-100 py-8 first:pt-0 last:border-0">
                <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-slate-950">
                  <span className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-4 leading-7 text-slate-600">
                    {p}
                  </p>
                ))}
                {s.points && (
                  <ul className="mt-4 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-7 text-slate-600">
                        <span className="mt-2.75 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <p className="mt-8 rounded-2xl bg-slate-50 p-5 text-sm leading-6 text-slate-600 ring-1 ring-slate-200/70">
              Please also read our{" "}
              <Link href={related.href} className="font-semibold text-brand underline-offset-4 hover:underline">
                {related.label}
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
