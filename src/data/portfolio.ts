import {
  BadgeCheck,
  BookOpen,
  GraduationCap,
  HandHeart,
  Languages,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  firstName: "Priya",
  highlightName: "Rejowna",
  fullName: "Mst. Priya Rejowna Alam",
  role: "Diploma in Midwifery",
  email: "rezwanpriya@gmail.com",
  phone: "+88 01342069323",
  phoneHref: "tel:+8801342069323",
  location: "Chirirbandar, Dinajpur",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Commitment", href: "#commitment" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export type Skill = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const skills: Skill[] = [
  {
    icon: Languages,
    title: "Bangla & English",
    desc: "Comfortable reading, writing, and speaking in both Bangla and English.",
  },
  {
    icon: GraduationCap,
    title: "Midwifery Studies",
    desc: "Diploma in Midwifery at Manikganj Nursing College — third year CGPA 3.93, license passed in 2026.",
  },
  {
    icon: HandHeart,
    title: "Well-mannered",
    desc: "Able to work 10–12 hours at a stretch, in any place the work requires.",
  },
  {
    icon: BadgeCheck,
    title: "Hard Work",
    desc: "Committed to doing the work carefully and seeing it through.",
  },
  {
    icon: ShieldCheck,
    title: "Takes on Challenges",
    desc: "Ready to take challenging work and learn while contributing.",
  },
  {
    icon: Users,
    title: "Leadership",
    desc: "Good leadership skill, with a wish to work with people in a dynamic environment.",
  },
];

export type Experience = {
  period: string;
  role: string;
  place: string;
  desc: string;
};

export const experience: Experience[] = [
  {
    period: "Quality",
    role: "Steady and well-mannered",
    place: "Any workplace",
    desc: "Well-mannered, and able to work 10–12 hours at a stretch wherever the role requires.",
  },
  {
    period: "Commitment",
    role: "Hard work",
    place: "Every task",
    desc: "Committed to doing hard work and giving full attention to the responsibility at hand.",
  },
  {
    period: "Commitment",
    role: "Challenge and leadership",
    place: "With people",
    desc: "Committed to taking challenging work, and bringing good leadership when working with others.",
  },
];

export type YearResult = {
  year: string;
  label: string;
  gpa: string;
  scale: string;
};

export type Education = {
  icon: LucideIcon;
  title: string;
  place: string;
  period: string;
  board?: string;
  group?: string;
  result?: string;
  scale?: string;
  featured?: boolean;
  yearResults?: YearResult[];
  note?: string;
};

export const education: Education[] = [
  {
    icon: GraduationCap,
    title: "Diploma in Midwifery",
    place: "Manikganj Nursing College, Manikganj",
    period: "Exam year 2025",
    board: "Bangladesh Nursing and Midwifery Council",
    featured: true,
    yearResults: [
      { year: "1st", label: "First Year", gpa: "3.75", scale: "4.00" },
      { year: "2nd", label: "Second Year", gpa: "4.00", scale: "4.00" },
      { year: "3rd", label: "Third Year", gpa: "3.93", scale: "4.00" },
    ],
    note: "Comprehensive / License — Passed (2026) · BNMC Reg. No. 11735",
  },
  {
    icon: BookOpen,
    title: "Higher Secondary Certificate (H.S.C)",
    place: "Saidpur Adarsha Girl's School & College",
    period: "2021",
    board: "Dinajpur Board",
    group: "Science",
    result: "4.83",
    scale: "5.00",
  },
  {
    icon: BadgeCheck,
    title: "Secondary School Certificate (S.S.C)",
    place: "Nawkhair Ideal High School",
    period: "2019",
    board: "Dinajpur Board",
    group: "Science",
    result: "3.83",
    scale: "5.00",
  },
];

export const stats = [
  { value: "3.93", label: "Third Year CGPA" },
  { value: "4.00", label: "Second Year CGPA" },
  { value: "4.83", label: "HSC GPA" },
] as const;

export const contactItems = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
  },
  {
    label: "Address",
    value: "Bara Hashimpur, Hashimpur, Chirirbandar, Dinajpur",
  },
] as const;
