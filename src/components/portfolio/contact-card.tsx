import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Email: Mail,
  Phone: Phone,
  Address: MapPin,
};

type ContactCardProps = {
  label: string;
  value: string;
  href?: string;
};

export function ContactCard({ label, value, href }: ContactCardProps) {
  const Icon = icons[label];

  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary">
        <Icon size={19} />
      </div>
      <p className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-1 block text-sm font-medium text-foreground transition-colors hover:text-primary"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-sm font-medium">{value}</p>
      )}
    </div>
  );
}
