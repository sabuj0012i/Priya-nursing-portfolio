import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "h-auto gap-2 rounded-full bg-primary px-7 py-3 text-primary-foreground shadow-md hover:bg-primary hover:shadow-lg hover:brightness-105",
  outline:
    "h-auto rounded-full border-primary/40 bg-transparent px-7 py-3 text-primary shadow-none hover:bg-accent hover:text-primary",
  nav: "hidden h-auto rounded-full bg-primary px-5 py-2 text-primary-foreground shadow-sm hover:bg-primary hover:shadow-md hover:brightness-105 md:inline-flex",
} as const;

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  className,
}: CtaButtonProps) {
  return (
    <Button
      nativeButton={false}
      render={<a href={href} />}
      variant={variant === "outline" ? "outline" : "default"}
      className={cn(variants[variant], className)}
    >
      {children}
    </Button>
  );
}
