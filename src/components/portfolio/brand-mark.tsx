import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span className={cn("font-display font-semibold", className)}>
      {profile.firstName} <span className="text-primary">{profile.highlightName}</span>
    </span>
  );
}
