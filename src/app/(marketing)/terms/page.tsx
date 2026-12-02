import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/marketing/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms And Conditions",
  description: `The rules for using ${site.name}, for students, schools and staff.`,
  alternates: { canonical: "/terms" },
};

const sections: LegalSection[] = [
  {
    title: "About These Terms",
    paragraphs: [
      `These terms set out the rules for using ${site.name}. By creating a Student ID, signing in or otherwise using the platform, you agree to them. If you are under 18, please read them with a parent, guardian or teacher.`,
    ],
  },
  {
    title: "Who Can Use EduMate",
    paragraphs: [
      `${site.name} is for school students whose school has joined the platform, and for the teachers, moderators and administrators who support them. Schools are responsible for making sure their students are allowed to take part.`,
    ],
  },
  {
    title: "Your Account",
    points: [
      "Keep your password private and do not share your account with anyone.",
      "Only create one Student ID, and only join the school you actually attend.",
      "You are responsible for what happens on your account. Tell a teacher or contact us straight away if you think someone else has used it.",
    ],
  },
  {
    title: "Acceptable Use",
    paragraphs: ["Please help keep EduMate a safe and friendly place to learn. You must not:"],
    points: [
      "Post anything that is unkind, bullying, offensive, unsafe or inappropriate for school.",
      "Share personal details, such as phone numbers or home addresses, in community posts.",
      "Pretend to be someone else or use another student's account.",
      "Cheat, use bots or exploit errors to gain credits, quiz results or rankings.",
      "Try to access parts of the platform you are not allowed to, or interfere with how it works.",
      "Copy, sell or republish lessons or other content from the platform.",
    ],
  },
  {
    title: "Community Content",
    paragraphs: [
      "When you post in the community or share project work, you keep ownership of it, but you allow us to show it on the platform and use it to run the service.",
      "Posts may be moderated. We can remove content that breaks these terms, and anyone can report something they think is inappropriate.",
    ],
  },
  {
    title: "Credits, Boosts And Leaderboards",
    paragraphs: [
      "Credits, boosts, streaks and rankings are part of the learning experience. They have no cash value, cannot be exchanged for money and cannot be transferred to another person.",
      "We may adjust credits or rankings to correct mistakes or remove the effect of cheating, and we may change how credits and rewards work over time.",
    ],
  },
  {
    title: "AI Generated Quizzes",
    paragraphs: [
      "Quizzes are generated using AI from the lesson you have just read. We work to keep them accurate, but AI can occasionally make mistakes. If a question looks wrong, please let a teacher know or contact us.",
    ],
  },
  {
    title: "Certificates",
    paragraphs: [
      `Certificates show that a student has completed a level on ${site.name}. They recognise learning on the platform and are not official school qualifications.`,
    ],
  },
  {
    title: "Our Content",
    paragraphs: [
      `Lessons, quizzes, designs and other material on ${site.name} belong to us or to the people who license them to us. You may use them for your own learning but not for any other purpose. Some resources link to external websites, which have their own terms.`,
    ],
  },
  {
    title: "Suspending Or Closing Accounts",
    paragraphs: [
      "We, or your school, may suspend or remove an account that breaks these terms or puts others at risk. If your school leaves the platform, student accounts linked to it may be closed.",
    ],
  },
  {
    title: "Availability And Changes",
    paragraphs: [
      "We work to keep EduMate running smoothly, but we cannot promise it will always be available or free from errors. We may add, change or remove features at any time.",
    ],
  },
  {
    title: "Our Responsibility",
    paragraphs: [
      "EduMate is provided to support learning. As far as the law allows, we are not responsible for any indirect loss arising from use of the platform. Nothing in these terms limits any rights you have under the law.",
    ],
  },
  {
    title: "Changes To These Terms",
    paragraphs: [
      "We may update these terms from time to time. When we make important changes, we will update the date at the top of this page and, where appropriate, let schools know. Continuing to use EduMate after a change means you accept the updated terms.",
    ],
  },
  {
    title: "Contact Us",
    paragraphs: [`If you have any questions about these terms, email us at ${site.contactEmail}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms And Conditions"
      intro={`The rules for using ${site.name}, written to be clear for students, parents and schools.`}
      updated={site.legalUpdated}
      sections={sections}
      related={{ href: "/privacy", label: "Privacy Policy" }}
    />
  );
}
