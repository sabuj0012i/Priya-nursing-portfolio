"use client";

import type { MouseEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { isSectionHref, scrollToSection } from "@/lib/scroll-to";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "h-auto gap-2 rounded-full bg-primary px-7 py-3 text-primary-foreground shadow-md hover:bg-primary hover:shadow-lg hover:brightness-105",
  outline:
    "h-auto rounded-full border-primary/40 bg-transparent px-7 py-3 text-primary shadow-none hover:bg-accent hover:text-primary",
  nav: "h-auto rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground shadow-sm hover:bg-primary hover:shadow-md hover:brightness-105 xl:px-5",
} as const;

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  onNavigate?: () => void;
};

export function CtaButton({
  href,
  children,
  variant = "primary",
  className,
  onNavigate,
}: CtaButtonProps) {
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (!isSectionHref(href)) return;
    event.preventDefault();
    scrollToSection(href);
    onNavigate?.();
  };

  return (
    <Button
      nativeButton={false}
      render={<a href={href} onClick={handleClick} />}
      variant={variant === "outline" ? "outline" : "default"}
      className={cn(variants[variant], className)}
    >
      {children}
    </Button>
  );
}
