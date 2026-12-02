import Link from "next/link";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
          light ? "bg-white text-brand" : "bg-brand text-white"
        }`}
      >
        <Icon name="graduation" className="h-5 w-5" />
      </span>
      <span className={`text-lg font-semibold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
        {site.name}
      </span>
    </Link>
  );
}

export function CtaLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost-light";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-blue-700 shadow-[0_12px_32px_-12px_rgba(2,125,197,0.7)]",
    secondary: "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100",
    light: "bg-white text-slate-900 hover:bg-blue-50 shadow-[0_12px_32px_-8px_rgba(4,43,68,0.45)]",
    "ghost-light": "text-white ring-1 ring-white/40 hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30 active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const columns = [
    {
      title: "Product",
      links: [
        { href: "/#features", label: "Features" },
        { href: "/#explore", label: "Explore And Labs" },
        { href: "/#how-it-works", label: "How It Works" },
        { href: "/#faq", label: "FAQ" },
      ],
    },
    {
      title: "For Schools",
      links: [
        { href: "/for-schools", label: "Why EduMate" },
        { href: "/for-schools#onboarding", label: "Getting Your School On" },
        { href: `mailto:${site.contactEmail}`, label: "Contact Us" },
      ],
    },
    {
      title: "Get Going",
      links: [
        { href: site.appStart, label: "Get Started" },
        { href: site.signIn, label: "Student Sign In" },
        { href: "/admin/login", label: "Staff Login" },
      ],
    },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo light />
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Reading, quizzes, credits and certificates for students, built around their school.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-white">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-slate-400 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {year} {site.copyrightHolder}. All rights reserved.
            </p>
            <p>
              {site.company} &middot; ABN {site.abn}
            </p>
          </div>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms And Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
