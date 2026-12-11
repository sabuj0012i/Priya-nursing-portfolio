import { BrandMark } from "@/components/portfolio/brand-mark";
import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground md:flex-row">
        <BrandMark className="text-lg text-foreground" />
        <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
