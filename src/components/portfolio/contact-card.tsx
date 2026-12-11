"use client";

import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { cn } from "@/lib/utils";

const icons: Record<"email" | "phone" | "address", LucideIcon> = {
  email: Mail,
  phone: Phone,
  address: MapPin,
};

type ContactCardProps = {
  contactKey: "email" | "phone" | "address";
  label: string;
  value: string;
  href?: string;
};

export function ContactCard({ contactKey, label, value, href }: ContactCardProps) {
  const Icon = icons[contactKey];
  const { locale } = useLanguage();

  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm sm:p-6">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
        <Icon size={19} />
      </div>
      <p
        className={cn(
          "mt-4 text-xs font-semibold text-muted-foreground",
          locale === "en" && "tracking-widest uppercase",
        )}
      >
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className={cn(
            "mt-1 block text-sm font-medium text-foreground transition-colors hover:text-primary",
            contactKey === "email" ? "break-all" : "break-words",
          )}
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-sm font-medium break-words">{value}</p>
      )}
    </div>
  );
}
