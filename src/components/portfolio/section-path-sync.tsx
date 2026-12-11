"use client";

import { useEffect } from "react";
import { pathForSection, scrollToSection, sectionIdFromHref } from "@/lib/scroll-to";

/** Keep the URL path in sync with sections (e.g. /about) and scroll on load / back-forward. */
export function SectionPathSync() {
  useEffect(() => {
    const { hash, pathname, search } = window.location;

    if (hash && hash !== "#") {
      const id = sectionIdFromHref(hash);
      window.history.replaceState(null, "", `${pathForSection(id)}${search}`);
      scrollToSection(pathForSection(id), { replace: true });
      return;
    }

    if (hash === "#") {
      window.history.replaceState(null, "", `${pathname}${search}` || "/");
    }

    const id = sectionIdFromHref(pathname);
    if (id !== "home") {
      // Wait a tick so layout/fonts settle before scrolling on hard refresh.
      requestAnimationFrame(() => {
        scrollToSection(pathForSection(id), { replace: true });
      });
    }

    const onPopState = () => {
      scrollToSection(window.location.pathname || "/", { replace: true });
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return null;
}
