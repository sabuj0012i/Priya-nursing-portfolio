type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
      <p className="font-display text-3xl font-semibold text-primary md:text-4xl">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase md:text-sm">
        {label}
      </p>
    </div>
  );
}
