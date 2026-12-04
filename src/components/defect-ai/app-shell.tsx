import { Link, useLocation } from "@tanstack/react-router";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  Database,
  FileBarChart2,
  Gauge,
  LayoutDashboard,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const navigation = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Dataset upload", to: "/datasets", icon: Database },
  { label: "Predictions", to: "/predictions", icon: Gauge },
  { label: "Explainability", to: "/explainability", icon: BrainCircuit },
  { label: "Model evaluation", to: "/evaluation", icon: BarChart3 },
  { label: "Reports", to: "/reports", icon: FileBarChart2 },
  { label: "Settings", to: "/settings", icon: Settings2 },
] as const;

const pageNames: Record<string, string> = {
  "/": "Overview",
  "/datasets": "Dataset upload",
  "/predictions": "Defect prediction",
  "/explainability": "Explainability",
  "/evaluation": "Model evaluation",
  "/reports": "Reports",
  "/settings": "Settings",
};

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-10 place-items-center border border-primary/30 bg-primary/10 text-primary">
        <Activity className="size-5" strokeWidth={2.2} />
      </div>
      <div>
        <div className="text-[15px] font-semibold tracking-tight text-foreground">DefectAI</div>
        <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">Software quality intelligence</div>
      </div>
    </div>
  );
}

function NavItems({ compact = false }: { compact?: boolean }) {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Main navigation" className={cn(compact ? "flex min-w-max items-center gap-1" : "space-y-1")}>
      {navigation.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: true }}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 border text-sm transition-colors",
              compact
                ? "min-h-10 shrink-0 px-3"
                : "min-h-11 w-full px-3",
              active
                ? "border-primary/25 bg-primary/10 text-primary"
                : "border-transparent text-muted-foreground hover:border-border hover:bg-accent hover:text-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" strokeWidth={1.8} />
            <span className={compact ? "text-xs" : "text-[13px]"}>{item.label}</span>
            {active && !compact ? <span className="ml-auto size-1.5 bg-primary" /> : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const pageName = pageNames[pathname] ?? "DefectAI";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-border bg-card md:flex">
        <div className="border-b border-border px-5 py-5"><BrandMark /></div>
        <div className="px-3 py-5">
          <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Workspace</p>
          <NavItems />
        </div>
        <div className="mt-auto border-t border-border p-4">
          <div className="flex items-start gap-3 border border-border bg-background px-3 py-3">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-medium text-foreground">Local preview mode</p>
              <p className="mt-1 text-[10px] leading-4 text-muted-foreground">No files leave this browser. Model API is not connected.</p>
            </div>
          </div>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">DefectAI · Frontend preview</p>
        </div>
      </aside>

      <div className="min-h-screen md:pl-[248px]">
        <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex min-h-[62px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 md:hidden"><BrandMark /></div>
            <div className="hidden min-w-0 items-center gap-2 text-sm md:flex">
              <span className="text-muted-foreground">DefectAI</span>
              <span className="text-border">/</span>
              <span className="truncate font-medium text-foreground">{pageName}</span>
            </div>
            <div className="ml-auto flex items-center gap-2 border border-border px-2.5 py-1.5">
              <span className="size-1.5 bg-chart-3" />
              <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground sm:text-[10px]">API disconnected</span>
            </div>
          </div>
          <div className="overflow-x-auto border-t border-border px-2 py-2 md:hidden">
            <NavItems compact />
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
          <footer className="mt-12 flex flex-col gap-2 border-t border-border pt-4 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>DefectAI software defect prediction platform</span>
            <span className="font-mono uppercase tracking-[0.08em]">Demo data is illustrative · No live model connected</span>
          </footer>
        </main>
      </div>
    </div>
  );
}