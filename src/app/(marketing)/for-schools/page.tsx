import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/Icon";
import { FinalCta, SectionIntro } from "@/components/marketing/Sections";
import { ArrowRight, CtaLink } from "@/components/marketing/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Schools",
  description:
    "Bring EduMate to your school: moderated reading, AI quizzes and leaderboards that motivate students, with clear oversight for staff.",
  alternates: { canonical: "/for-schools" },
};

const benefits: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "target",
    title: "Motivation That Lasts",
    body: "Credits, boosts and streaks reward students for showing up every day, not just before exams.",
  },
  {
    icon: "brain",
    title: "Practice Matched To Reading",
    body: "Each quiz is generated from the lesson a student has just finished, so practice reinforces exactly what they read.",
  },
  {
    icon: "trophy",
    title: "Healthy Competition",
    body: "Students see their place within the school, and schools can see how they compare with others in their tier.",
  },
  {
    icon: "shield",
    title: "Moderated And Safe",
    body: "Content and community posts go through moderation, and anything inappropriate can be reported and reviewed.",
  },
  {
    icon: "chart",
    title: "Clear Oversight",
    body: "Staff dashboards show students, schools, credits and approvals in one place.",
  },
  {
    icon: "flask",
    title: "Beyond The Classroom",
    body: "Explore introduces students to future subjects through labs, simulations and verified project work.",
  },
];

const onboarding: { title: string; body: string }[] = [
  { title: "Get In Touch", body: "Tell us about your school and we will add it to EduMate." },
  { title: "Verification", body: "We confirm your school's details so only genuine students can join." },
  { title: "Students Join", body: "Students search for your school, create a Student ID and start learning." },
  { title: "Track And Celebrate", body: "Follow progress, cheer on top readers and watch your school climb the ranks." },
];

export default function ForSchoolsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-120 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(160,195,226,0.55),transparent_70%)]"
          aria-hidden
        />
        <div className="mx-auto max-w-3xl px-5 pb-16 pt-16 text-center md:pb-24 md:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand ring-1 ring-brand-soft">
            <Icon name="school" className="h-4 w-4" />
            EduMate For Schools
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl">
            Turn Reading Into A School-Wide Habit
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            EduMate gives your students a reason to read every day, and gives your staff a clear, moderated view of how
            they are progressing.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaLink href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Bringing EduMate to our school")}`}>
              Talk To Us
              <ArrowRight />
            </CtaLink>
            <CtaLink href="#onboarding" variant="secondary">
              How Onboarding Works
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionIntro
            eyebrow="Why EduMate"
            title="Built For Students, Designed With Schools In Mind"
            body="Everything students love about learning games, with the structure and oversight schools need."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <article key={b.title} className="rounded-3xl bg-slate-50 p-7 ring-1 ring-slate-200/70">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-brand">
                  <Icon name={b.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding */}
      <section id="onboarding" className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5">
          <SectionIntro eyebrow="Onboarding" title="Getting Your School On EduMate" />
          <ol className="mt-14 space-y-4">
            {onboarding.map((s, i) => (
              <li key={s.title} className="flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-slate-200/70">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta
        title="Already On EduMate?"
        body="If your school is already listed, students can join in a few taps."
      />
    </>
  );
}
