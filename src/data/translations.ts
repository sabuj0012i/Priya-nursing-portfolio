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
import { profile } from "@/data/portfolio";

export type Locale = "en" | "bn";

export type NavLink = { label: string; href: string };
export type SkillItem = { icon: LucideIcon; title: string; desc: string };
export type ExperienceItem = {
  period: string;
  role: string;
  place: string;
  desc: string;
};
export type YearResult = {
  year: string;
  label: string;
  gpa: string;
  scale: string;
};
export type EducationItem = {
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
  gpaLabel?: string;
};
export type StatItem = { value: string; label: string };
export type ContactItem = {
  key: "email" | "phone" | "address";
  label: string;
  value: string;
  href?: string;
};

export type Dictionary = {
  role: string;
  firstName: string;
  highlightName: string;
  fullName: string;
  nav: NavLink[];
  getInTouch: string;
  viewEducation: string;
  heroIntro: string;
  portraitAlt: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  skillsKicker: string;
  skillsTitle: string;
  experienceKicker: string;
  experienceTitle: string;
  educationKicker: string;
  educationTitle: string;
  contactKicker: string;
  contactTitle: string;
  rights: string;
  cgpaOutOf: string;
  gpaOutOf: string;
  skills: SkillItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  stats: StatItem[];
  contact: ContactItem[];
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    role: "Diploma in Midwifery",
    firstName: profile.firstName,
    highlightName: profile.highlightName,
    fullName: profile.fullName,
    nav: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Skills", href: "/skills" },
      { label: "Experience", href: "/experience" },
      { label: "Education", href: "/education" },
      { label: "Contact", href: "/contact" },
    ],
    getInTouch: "Get in Touch",
    viewEducation: "View Education",
    heroIntro:
      "Looking for a creative, challenging place to work with people, keep learning, and contribute in a dynamic environment.",
    portraitAlt: `${profile.fullName}, midwifery student`,
    aboutKicker: "About Me",
    aboutTitle: "Career Objective",
    aboutP1:
      "To build a career through a creative and challenging position, where there is a chance to work with people in a dynamic environment, gather knowledge, and contribute as well.",
    aboutP2:
      "I am studying for a Diploma in Midwifery at Manikganj Nursing College. I can read, write, and speak both Bangla and English.",
    skillsKicker: "Skills & Qualities",
    skillsTitle: "What I Bring",
    experienceKicker: "Experience",
    experienceTitle: "Internship & Clinical Work",
    educationKicker: "Education",
    educationTitle: "Academic Qualifications",
    contactKicker: "Contact",
    contactTitle: "Let's Start the Conversation",
    rights: "All rights reserved.",
    cgpaOutOf: "CGPA out of",
    gpaOutOf: "GPA /",
    skills: [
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
    ],
    experience: [
      {
        period: "1 Month",
        role: "Clinical Work Experience",
        place: "Sajeda Clinic & Amrin Diagnostic Center",
        desc: "Worked for 1 month in a clinic and diagnostic center environment, supporting day-to-day clinical and patient-care duties.",
      },
      {
        period: "6 Months",
        role: "Internship",
        place: "Manikganj Medical College Hospital, Manikganj",
        desc: "Completed a 6-month clinical internship, gaining hands-on experience in patient care and midwifery practice in a hospital setting.",
      },
    ],
    education: [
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
    ],
    stats: [
      { value: "3.93", label: "Third Year CGPA" },
      { value: "4.00", label: "Second Year CGPA" },
      { value: "4.83", label: "HSC GPA" },
    ],
    contact: [
      {
        key: "email",
        label: "Email",
        value: profile.email,
        href: `mailto:${profile.email}`,
      },
      {
        key: "phone",
        label: "Phone",
        value: profile.phone,
        href: profile.phoneHref,
      },
      {
        key: "address",
        label: "Address",
        value: "Bara Hashimpur, Hashimpur, Chirirbandar, Dinajpur",
      },
    ],
  },
  bn: {
    role: "মিডওয়াইফারিতে ডিপ্লোমা",
    firstName: profile.firstNameBn,
    highlightName: profile.highlightNameBn,
    fullName: profile.fullNameBn,
    nav: [
      { label: "হোম", href: "/" },
      { label: "সম্পর্কে", href: "/about" },
      { label: "দক্ষতা", href: "/skills" },
      { label: "অভিজ্ঞতা", href: "/experience" },
      { label: "শিক্ষা", href: "/education" },
      { label: "যোগাযোগ", href: "/contact" },
    ],
    getInTouch: "যোগাযোগ করুন",
    viewEducation: "শিক্ষা দেখুন",
    heroIntro:
      "মানুষের সাথে কাজ করা, শেখা চালিয়ে যাওয়া এবং গতিশীল পরিবেশে অবদান রাখার মতো সৃজনশীল ও চ্যালেঞ্জিং কর্মক্ষেত্র খুঁজছি।",
    portraitAlt: `${profile.fullNameBn}, মিডওয়াইফারি শিক্ষার্থী`,
    aboutKicker: "আমার সম্পর্কে",
    aboutTitle: "ক্যারিয়ার অবজেক্টিভ",
    aboutP1:
      "এমন একটি সৃজনশীল ও চ্যালেঞ্জিং পদে ক্যারিয়ার গড়তে চাই, যেখানে গতিশীল পরিবেশে মানুষের সাথে কাজ করার, জ্ঞান অর্জনের এবং অবদান রাখার সুযোগ থাকবে।",
    aboutP2:
      "আমি মানিকগঞ্জ নার্সিং কলেজে মিডওয়াইফারিতে ডিপ্লোমা পড়ছি। বাংলা ও ইংরেজি—দুই ভাষাতেই পড়তে, লিখতে ও কথা বলতে পারি।",
    skillsKicker: "দক্ষতা ও গুণাবলি",
    skillsTitle: "আমি যা নিয়ে আসি",
    experienceKicker: "অভিজ্ঞতা",
    experienceTitle: "ইন্টার্নশিপ ও ক্লিনিক্যাল কাজ",
    educationKicker: "শিক্ষা",
    educationTitle: "একাডেমিক যোগ্যতা",
    contactKicker: "যোগাযোগ",
    contactTitle: "আসুন কথা বলি",
    rights: "সর্বস্বত্ব সংরক্ষিত।",
    cgpaOutOf: "সিজিপিএ — পূর্ণমান",
    gpaOutOf: "জিপিএ /",
    skills: [
      {
        icon: Languages,
        title: "বাংলা ও ইংরেজি",
        desc: "বাংলা ও ইংরেজি—দুই ভাষাতেই পড়া, লেখা ও কথা বলায় স্বাচ্ছন্দ্য।",
      },
      {
        icon: GraduationCap,
        title: "মিডওয়াইফারি শিক্ষা",
        desc: "মানিকগঞ্জ নার্সিং কলেজে মিডওয়াইফারিতে ডিপ্লোমা — তৃতীয় বর্ষ সিজিপিএ ৩.৯৩, লাইসেন্স পাস ২০২৬ খ্রিষ্টাব্দ।",
      },
      {
        icon: HandHeart,
        title: "শিষ্ট ও ধৈর্যশীল",
        desc: "যেকোনো স্থানে টানা ১০–১২ ঘণ্টা কাজ করার সক্ষমতা ও ভদ্র আচরণ।",
      },
      {
        icon: BadgeCheck,
        title: "কঠোর পরিশ্রম",
        desc: "কাজ মনোযোগ দিয়ে সম্পন্ন করতে এবং শেষ পর্যন্ত ধরে রাখতে প্রতিশ্রুতিবদ্ধ।",
      },
      {
        icon: ShieldCheck,
        title: "চ্যালেঞ্জ গ্রহণ",
        desc: "চ্যালেঞ্জিং কাজ নিতে প্রস্তুত এবং শিখে অবদান রাখতে আগ্রহী।",
      },
      {
        icon: Users,
        title: "নেতৃত্ব",
        desc: "ভালো নেতৃত্বের দক্ষতা এবং গতিশীল পরিবেশে মানুষের সাথে কাজ করার আগ্রহ।",
      },
    ],
    experience: [
      {
        period: "১ মাস",
        role: "ক্লিনিক্যাল কাজের অভিজ্ঞতা",
        place: "সাজেদা ক্লিনিক ও আমরিন ডায়াগনস্টিক সেন্টার",
        desc: "এক মাস ক্লিনিক ও ডায়াগনস্টিক সেন্টারে কাজ করে দৈনন্দিন ক্লিনিক্যাল ও রোগীসেবায় সহায়তা করেছি।",
      },
      {
        period: "৬ মাস",
        role: "ইন্টার্নশিপ",
        place: "মানিকগঞ্জ মেডিকেল কলেজ হাসপাতাল, মানিকগঞ্জ",
        desc: "ছয় মাসের ক্লিনিক্যাল ইন্টার্নশিপ সম্পন্ন করে হাসপাতালে রোগীসেবা ও মিডওয়াইফারি অনুশীলনে হাতে-কলমে অভিজ্ঞতা অর্জন করেছি।",
      },
    ],
    education: [
      {
        icon: GraduationCap,
        title: "মিডওয়াইফারিতে ডিপ্লোমা",
        place: "মানিকগঞ্জ নার্সিং কলেজ, মানিকগঞ্জ",
        period: "পরীক্ষার বছর ২০২৫",
        board: "বাংলাদেশ নার্সিং অ্যান্ড মিডওয়াইফারি কাউন্সিল",
        featured: true,
        yearResults: [
          { year: "১ম", label: "প্রথম বর্ষ", gpa: "৩.৭৫", scale: "৪.০০" },
          { year: "২য়", label: "দ্বিতীয় বর্ষ", gpa: "৪.০০", scale: "৪.০০" },
          { year: "৩য়", label: "তৃতীয় বর্ষ", gpa: "৩.৯৩", scale: "৪.০০" },
        ],
        note: "কমপ্রিহেনসিভ / লাইসেন্স — পাস (২০২৬) · বিএনএমসি রেজি. নং ১১৭৩৫",
      },
      {
        icon: BookOpen,
        title: "উচ্চ মাধ্যমিক সার্টিফিকেট (এইচ.এস.সি)",
        place: "সৈয়দপুর আদর্শ গার্লস স্কুল অ্যান্ড কলেজ",
        period: "২০২১",
        board: "দিনাজপুর বোর্ড",
        group: "বিজ্ঞান",
        result: "৪.৮৩",
        scale: "৫.০০",
      },
      {
        icon: BadgeCheck,
        title: "মাধ্যমিক স্কুল সার্টিফিকেট (এস.এস.সি)",
        place: "নওখায়ের আদর্শ উচ্চ বিদ্যালয়",
        period: "২০১৯",
        board: "দিনাজপুর বোর্ড",
        group: "বিজ্ঞান",
        result: "৩.৮৩",
        scale: "৫.০০",
      },
    ],
    stats: [
      { value: "৩.৯৩", label: "তৃতীয় বর্ষ সিজিপিএ" },
      { value: "৪.০০", label: "দ্বিতীয় বর্ষ সিজিপিএ" },
      { value: "৪.৮৩", label: "এইচএসসি জিপিএ" },
    ],
    contact: [
      {
        key: "email",
        label: "ইমেইল",
        value: profile.email,
        href: `mailto:${profile.email}`,
      },
      {
        key: "phone",
        label: "ফোন",
        value: profile.phone,
        href: profile.phoneHref,
      },
      {
        key: "address",
        label: "ঠিকানা",
        value: "বড় হাশিমপুর, হাশিমপুর, চিরিরবন্দর, দিনাজপুর",
      },
    ],
  },
};
