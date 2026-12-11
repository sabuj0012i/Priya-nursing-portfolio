export const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "education",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function sectionIdFromHref(href: string): SectionId {
  const cleaned = href.replace(/^[#/]+/, "").split(/[?#]/)[0] ?? "";
  if (!cleaned || cleaned === "home") return "home";
  if ((SECTION_IDS as readonly string[]).includes(cleaned)) {
    return cleaned as SectionId;
  }
  return "home";
}

export function pathForSection(id: SectionId): string {
  return id === "home" ? "/" : `/${id}`;
}

export function isSectionHref(href: string): boolean {
  if (href.startsWith("#")) {
    const id = href.slice(1);
    return !id || (SECTION_IDS as readonly string[]).includes(id);
  }
  if (href === "/") return true;
  const match = href.match(/^\/([a-z]+)\/?$/i);
  return Boolean(match && (SECTION_IDS as readonly string[]).includes(match[1]));
}

export function scrollToSection(href: string, { replace = false }: { replace?: boolean } = {}) {
  const id = sectionIdFromHref(href);
  const path = pathForSection(id);

  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const nextUrl = `${path}${window.location.search}`;
  if (replace) {
    window.history.replaceState(null, "", nextUrl);
  } else if (window.location.pathname !== path) {
    window.history.pushState(null, "", nextUrl);
  } else if (window.location.hash) {
    window.history.replaceState(null, "", nextUrl);
  }
}
