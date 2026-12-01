/** Public marketing-site settings shared by the (marketing) pages. */
export const site = {
  name: "EduMate",
  tagline: "Read. Compete. Enjoy.",
  /** TODO: replace with the real enquiries inbox before launch. */
  contactEmail: "hello@edumate.example",
  /** App entry points the marketing pages link to. */
  appStart: "/start",
  signIn: "/create-student-id?mode=signin",
  joinSchool: "/join-school",
} as const;
