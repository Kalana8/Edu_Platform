/** Public marketing-site settings shared by the (marketing) pages. */
export const site = {
  name: "EduMate",
  tagline: "Read. Compete. Enjoy.",
  /** Legal owner details shown in the footer. */
  copyrightHolder: "BizYep",
  company: "9 Gens Group Pty Ltd",
  abn: "73 697 588 855",
  /** TODO: replace with the real enquiries inbox before launch. */
  contactEmail: "hello@edumate.example",
  /** Shown as "Last Updated" on the Privacy Policy and Terms pages. Change it whenever either page changes. */
  legalUpdated: "2 December 2026",
  /** App entry points the marketing pages link to. */
  appStart: "/start",
  signIn: "/create-student-id?mode=signin",
  joinSchool: "/join-school",
} as const;
