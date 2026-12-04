import type { ComponentProps, ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, CircleHelp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-primary">{eyebrow}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("min-w-0 border border-border bg-card", className)}>
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          {description ? <p className="mt-1 text-xs text-muted-foreground">{description}</p> : null}
        </div>
        {action}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  note,
  trend,
  icon,
  accent = false,
}: {
  label: string;
  value: string;
  note: string;
  trend?: "up" | "down";
  icon: ReactNode;
  accent?: boolean;
}) {
  return (
    <article className="min-w-0 border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <span className={cn("grid size-9 shrink-0 place-items-center border border-border", accent ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
          {icon}
        </span>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-mono text-3xl font-semibold tabular-nums text-foreground">{value}</span>
        {trend ? (
          <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-primary">
            {trend === "up" ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
            demo
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">{note}</p>
    </article>
  );
}

export function DemoNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start gap-3 border border-primary/25 bg-primary/5 px-4 py-3 text-xs leading-5 text-muted-foreground", className)}>
      <CircleHelp className="mt-0.5 size-4 shrink-0 text-primary" />
      <div>{children}</div>
    </div>
  );
}

export function RiskTag({ risk }: { risk: "High" | "Medium" | "Low" }) {
  const riskClass = {
    High: "border-destructive/35 bg-destructive/10 text-destructive",
    Medium: "border-chart-3/35 bg-chart-3/10 text-chart-3",
    Low: "border-primary/35 bg-primary/10 text-primary",
  }[risk];
  return <span className={cn("inline-flex min-w-16 justify-center border px-2 py-1 font-mono text-[10px] uppercase", riskClass)}>{risk}</span>;
}

export function ActionButton({
  children,
  className,
  ...props
}: ComponentProps<typeof Button>) {
  return <Button className={cn("rounded-sm", className)} {...props}>{children}</Button>;
}