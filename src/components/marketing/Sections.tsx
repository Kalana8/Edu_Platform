import { ArrowRight, CtaLink } from "@/components/marketing/SiteChrome";
import { site } from "@/lib/site";

export function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      {body && <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">{body}</p>}
    </div>
  );
}

export function FinalCta({
  title = "Ready To Keep Learning?",
  body = "Join your school on EduMate and start earning credits today.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-5 py-20 md:py-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-4xl bg-brand px-8 py-16 text-center text-white sm:px-16">
        <span className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" aria-hidden />
        <span className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10" aria-hidden />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{body}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaLink href={site.appStart} variant="light">
              Get Started
              <ArrowRight />
            </CtaLink>
            <CtaLink href={site.signIn} variant="ghost-light">
              I Already Have An Account
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}
