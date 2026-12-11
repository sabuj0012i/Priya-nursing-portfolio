import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const sections = ["", "about", "skills", "experience", "education", "contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return sections.map((section) => ({
    url: section ? `${SITE_URL}/${section}` : SITE_URL,
    lastModified,
    changeFrequency: "monthly",
    priority: section ? 0.8 : 1,
  }));
}
