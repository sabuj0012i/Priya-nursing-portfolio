import { profile } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: [profile.fullNameBn, "Priya Rejowna Alam", "প্রিয়া রেজওয়ানা আলম"],
    url: SITE_URL,
    image: `${SITE_URL}/priya-cartoon-portrait.jpg`,
    email: profile.email,
    telephone: profile.phone,
    jobTitle: "Diploma in Midwifery Student",
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "BD",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Manikganj Nursing College",
    },
    sameAs: [SITE_URL],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
