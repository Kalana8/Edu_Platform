import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/marketing/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects information about students, schools and staff.`,
  alternates: { canonical: "/privacy" },
};

const sections: LegalSection[] = [
  {
    title: "Who We Are",
    paragraphs: [
      `${site.name} is a learning platform for school students. Students join through their school to read lessons, take quizzes, earn credits and take part in leaderboards and community features.`,
      `This policy explains what information we collect, why we collect it and the choices you have. If you have any questions, contact us at ${site.contactEmail}.`,
    ],
  },
  {
    title: "Information We Collect",
    paragraphs: ["We only collect what we need to run the platform. Students do not need to give us an email address."],
    points: [
      "Account details: your Student ID, a securely hashed version of your password and the school you joined.",
      "Learning activity: the lessons you read, your reading progress, quiz results, credits and boosts.",
      "Explore activity: subjects you save, lab project progress, community posts, appreciations and any reports you make.",
      "Staff accounts: name, email address, role and last sign in time for teachers, moderators and administrators.",
      "Technical information: basic information your browser sends when you use the site, such as device type, used to keep the service secure and working.",
    ],
  },
  {
    title: "How We Use Information",
    points: [
      "To create your account and sign you in.",
      "To save your progress so you can pick up where you left off.",
      "To calculate credits and show school and inter school leaderboards.",
      "To let your school's staff see how students are getting on.",
      "To moderate community content and keep the platform safe.",
      "To fix problems and improve lessons and features.",
    ],
    paragraphs: ["We do not sell personal information and we do not use it for advertising."],
  },
  {
    title: "AI Generated Quizzes",
    paragraphs: [
      "Quizzes are generated using Google Gemini. When a quiz is created, we send the text of the lesson you have just read. We do not send your name, Student ID or any other personal information as part of that request.",
    ],
  },
  {
    title: "What Others Can See",
    points: [
      "Leaderboards show your Student ID or display name, your school and your ranking.",
      "Community posts show a privacy safe display name, such as a first name and initial, not your full name.",
      "Staff and moderators at EduMate and your school can see your account and activity so they can support you and keep the platform safe.",
    ],
  },
  {
    title: "Who We Share Information With",
    paragraphs: [
      "We use a small number of trusted service providers to run the platform, including Supabase for secure data storage and Google for quiz generation. They may only use information to provide their service to us.",
      "We may also share information if the law requires it, or to protect the safety of students and others.",
    ],
  },
  {
    title: "Cookies And Local Storage",
    paragraphs: [
      "We use cookies and your browser's local storage to keep you signed in and to remember simple settings, such as whether you have already seen the welcome screens. We do not use advertising or tracking cookies.",
    ],
  },
  {
    title: "How Long We Keep Information",
    paragraphs: [
      "We keep your information for as long as your account is active. If your account or your school's account is removed, the related student information is deleted. Some records may be kept for a limited time where the law requires it.",
    ],
  },
  {
    title: "Keeping Information Safe",
    paragraphs: [
      "Passwords are stored in hashed form, never as plain text. Access to student information is limited to the people who need it. No system is completely secure, so please keep your password private and tell a teacher or contact us if you think someone else has used your account.",
    ],
  },
  {
    title: "Children's Privacy",
    paragraphs: [
      `${site.name} is designed for school students, including children. Students join through their school, and we work with schools so that parents and guardians are informed. If you are a parent or guardian and have a concern about your child's information, please contact us or your child's school.`,
    ],
  },
  {
    title: "Your Choices And Rights",
    paragraphs: [
      "You, or your parent or guardian, can ask to see, correct or delete the information we hold about you. You can make a request through your school or by contacting us directly. We will respond within a reasonable time.",
    ],
  },
  {
    title: "Changes To This Policy",
    paragraphs: [
      "We may update this policy from time to time. When we make important changes, we will update the date at the top of this page and, where appropriate, let schools know.",
    ],
  },
  {
    title: "Contact Us",
    paragraphs: [`If you have any questions about this policy or your information, email us at ${site.contactEmail}.`],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`How ${site.name} collects, uses and looks after information about the students, schools and staff who use it.`}
      updated={site.legalUpdated}
      sections={sections}
      related={{ href: "/terms", label: "Terms And Conditions" }}
    />
  );
}
