import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/Icon";
import HomeHero from "@/components/marketing/HomeHero";
import { FinalCta, SectionIntro } from "@/components/marketing/Sections";
import { ArrowRight, CtaLink } from "@/components/marketing/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "EduMate | Read, Compete And Enjoy Learning" },
  alternates: { canonical: "/" },
};

const features: { icon: IconName; title: string; body: string; tint: string; soon?: boolean }[] = [
  {
    icon: "book",
    title: "Read Anywhere",
    body: "Bite-sized lessons organised by category and level, picked up right where you left off on any phone or laptop.",
    tint: "bg-blue-100 text-brand",
  },
  {
    icon: "brain",
    title: "AI-Powered Quizzes",
    body: "Finish a reading and get a fresh quiz generated from what you just read, so practice always matches the lesson.",
    tint: "bg-violet-100 text-violet-700",
  },
  {
    icon: "bolt",
    title: "Earn Credits",
    body: "Every quiz you pass earns credits. Spend them on boosts like double rewards or streak protection.",
    tint: "bg-amber-100 text-amber-700",
  },
  {
    icon: "trophy",
    title: "Climb The Ranks",
    body: "See where you stand against classmates and other schools on live leaderboards that reward consistency.",
    tint: "bg-rose-100 text-rose-700",
  },
  {
    icon: "graduation",
    title: "Get Certified",
    body: "Complete a level to unlock a certificate you can keep, share and show off.",
    tint: "bg-emerald-100 text-emerald-700",
    soon: true,
  },
  {
    icon: "school",
    title: "Built Around Your School",
    body: "Students join their own school, so progress, rankings and community stay close to home.",
    tint: "bg-slate-200 text-slate-700",
  },
];

const steps: { title: string; body: string }[] = [
  { title: "Find Your School", body: "Search for your school and join it in a few taps." },
  { title: "Create Your Student ID", body: "Pick a Student ID you will use to sign in. No email needed." },
  { title: "Choose What To Learn", body: "Select the categories you care about and start at your level." },
  { title: "Read, Quiz, Earn", body: "Read a lesson, pass the quiz, collect credits and move up the ranks." },
];

const explore: { icon: IconName; title: string; body: string }[] = [
  { icon: "globe", title: "Discover Subjects", body: "Browse engineering, computing, life sciences and more to find what excites you." },
  { icon: "flask", title: "Hands-On Labs", body: "Interactive simulations and practical projects, like controlling a robotic arm." },
  { icon: "users", title: "Community", body: "Share what you are working on and appreciate other students' projects." },
  { icon: "file-text", title: "Resource Library", body: "Curated reading and videos, from EduMate originals to trusted external sources." },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Who Is EduMate For?",
    a: "EduMate is built for school students. You join through your school, then learn at your own pace across the categories you choose.",
  },
  {
    q: "Do I Need To Download An App?",
    a: "No. EduMate runs in your browser and is designed mobile-first, so it works on any phone, tablet or laptop.",
  },
  {
    q: "How Do Credits Work?",
    a: "You earn credits by passing quizzes. Part of your credits are available to spend straight away on boosts, and part are held back to reward consistent learning.",
  },
  {
    q: "How Are Quizzes Created?",
    a: "Quizzes are generated with AI from the lesson you have just read, so questions always relate to the material in front of you.",
  },
  {
    q: "My School Is Not Listed. What Can I Do?",
    a: "Ask a teacher to get in touch with us, or have a look at our page for schools. We will help get your school set up.",
  },
];

export default function MarketingHome() {
  return (
    <>
      <HomeHero />

      {/* Features */}
      <section id="features" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionIntro
            eyebrow="Features"
            title="Everything A Student Needs To Keep Going"
            body="Short lessons, instant practice and real rewards, designed to keep motivation high from the first lesson to the last level."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <article
                key={f.title}
                className="rounded-3xl bg-slate-50 p-7 ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(4,43,68,0.35)]"
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.tint}`}>
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 flex items-center gap-2 text-lg font-semibold text-slate-900">
                  {f.title}
                  {f.soon && (
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200">
                      Coming Soon
                    </span>
                  )}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionIntro
            eyebrow="How It Works"
            title="Up And Running In Minutes"
            body="Four quick steps from finding your school to earning your first credits."
          />
          <ol className="mt-14 grid gap-5 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl bg-white p-7 ring-1 ring-slate-200/70">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex justify-center">
            <CtaLink href={site.joinSchool}>
              Find Your School
              <ArrowRight />
            </CtaLink>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section id="explore" className="bg-slate-950 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-soft">Explore</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Go Beyond The Syllabus</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Explore helps students discover future subjects and careers through hands-on labs, curated resources
              and a supportive community. Verified project work builds up into a Mastery Passport.
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <Icon name="medal" className="h-5 w-5" />
              </span>
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-white">Mastery Passport.</span> A record of the projects and skills
                each student has shown, reviewed and verified.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {explore.map((e) => (
              <article key={e.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <Icon name={e.icon} className="h-6 w-6 text-brand-soft" />
                <h3 className="mt-4 font-semibold">{e.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Schools teaser */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 overflow-hidden rounded-4xl bg-brand-tint p-8 sm:p-12 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">For Schools</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Give Every Student A Reason To Read
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                EduMate gives your students a safe, moderated space to learn and compete, and gives staff a clear view
                of how they are getting on.
              </p>
              <div className="mt-8">
                <CtaLink href="/for-schools">
                  See How It Works For Schools
                  <ArrowRight />
                </CtaLink>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                { icon: "shield" as const, text: "Moderated content and community" },
                { icon: "chart" as const, text: "Student progress and credits at a glance" },
                { icon: "users" as const, text: "School and inter-school leaderboards" },
              ].map((i) => (
                <li key={i.text} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-medium text-slate-800">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-brand">
                    <Icon name={i.icon} className="h-5 w-5" />
                  </span>
                  {i.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5">
          <SectionIntro eyebrow="FAQ" title="Questions, Answered" />
          <div className="mt-12 divide-y divide-slate-200 rounded-3xl ring-1 ring-slate-200">
            {faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
