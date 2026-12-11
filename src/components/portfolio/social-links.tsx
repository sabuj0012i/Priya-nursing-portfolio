import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </Icon>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </Icon>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </Icon>
  );
}

const socials = [
  { icon: LinkedinIcon, label: "LinkedIn" },
  { icon: InstagramIcon, label: "Instagram" },
  { icon: FacebookIcon, label: "Facebook" },
];

type SocialLinksProps = {
  variant?: "plain" | "card";
  className?: string;
};

export function SocialLinks({ variant = "plain", className }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {socials.map(({ icon: Icon, label }) => (
        <a
          key={label}
          href="#"
          aria-label={label}
          className={cn(
            "flex items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary",
            variant === "plain" ? "h-10 w-10" : "h-11 w-11 bg-card",
          )}
        >
          <Icon className={variant === "plain" ? "size-[17px]" : "size-[18px]"} />
        </a>
      ))}
    </div>
  );
}
