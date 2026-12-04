import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bug,
  CheckCircle2,
  Database,
  ShieldAlert,
} from "lucide-react";

import { ActionButton, DemoNotice, PageHeader, Panel, RiskTag, StatCard } from "@/components/defect-ai/ui";
import { DefectTrendChart, DistributionChart } from "@/components/defect-ai/charts";
import { DEMO_DASHBOARD, DEMO_HISTORY } from "@/lib/defectai";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DefectAI Dashboard | Software Quality Overview" },
      { name: "description", content: "Review the DefectAI software module defect overview, risk distribution, and recent preview activity." },
      { property: "og:title", content: "DefectAI Dashboard | Software Quality Overview" },
      { property: "og:description", content: "Review software module defect distribution and recent preview activity in DefectAI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering intelligence / overview"
        title="Quality overview"
        description="A clear view of module risk, defect patterns, and recent analysis activity."
        action={<ActionButton asChild variant="outline"><Link to="/datasets"><Database /> Upload dataset</Link></ActionButton>}
      />
      <DemoNotice className="mb-6">
        <strong className="font-medium text-foreground">Preview data.</strong> Dashboard totals and history below are illustrative examples, not live model results.
      </DemoNotice>

      <section aria-label="Preview dashboard metrics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Modules analyzed" value={DEMO_DASHBOARD.analyzed.toLocaleString()} note="Illustrative preview total" icon={<Activity className="size-4" />} trend="up" />
        <StatCard label="Defective modules" value={DEMO_DASHBOARD.defective.toLocaleString()} note="Demo classification sample" icon={<Bug className="size-4" />} accent />
        <StatCard label="Non-defective" value={DEMO_DASHBOARD.nonDefective.toLocaleString()} note="Demo classification sample" icon={<CheckCircle2 className="size-4" />} trend="down" />
        <StatCard label="High risk" value={DEMO_DASHBOARD.highRisk.toLocaleString()} note="Illustrative risk grouping" icon={<ShieldAlert className="size-4" />} accent />
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel title="Defect distribution" description="Illustrative class balance · preview mode">
          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_0.8fr] xl:grid-cols-1 2xl:grid-cols-[1fr_0.8fr]">
            <DistributionChart />
            <div className="space-y-4 sm:pr-2 xl:mx-auto xl:w-full xl:max-w-xs 2xl:mx-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="size-2 bg-chart-1" />Defective</div>
                <span className="font-mono text-sm tabular-nums text-foreground">207 <span className="text-[10px] text-muted-foreground">(16.1%)</span></span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="size-2 bg-chart-2" />Non-defective</div>
                <span className="font-mono text-sm tabular-nums text-foreground">1,077 <span className="text-[10px] text-muted-foreground">(83.9%)</span></span>
              </div>
              <div className="border-t border-border pt-3 text-[10px] leading-4 text-muted-foreground">Figures are sample values for preview only; no uploaded data is included.</div>
            </div>
          </div>
        </Panel>
        <Panel title="Analysis activity" description="Recent six-month sample · preview mode" action={<span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">6 months</span>}>
          <div className="mb-4 flex flex-wrap gap-4 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-2"><span className="size-2 bg-chart-1" />Defective</span>
            <span className="inline-flex items-center gap-2"><span className="size-2 bg-chart-2" />Non-defective</span>
          </div>
          <DefectTrendChart />
        </Panel>
      </section>

      <Panel
        title="Recent prediction history"
        description="Illustrative entries · no model is connected"
        className="mt-5"
        action={<ActionButton asChild size="sm" variant="ghost"><Link to="/predictions">View results <ArrowUpRight /></Link></ActionButton>}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <tr className="border-b border-border"><th className="pb-3 font-medium">Module</th><th className="pb-3 font-medium">Dataset</th><th className="pb-3 font-medium">Preview label</th><th className="pb-3 font-medium">Risk</th><th className="pb-3 text-right font-medium">When</th></tr>
            </thead>
            <tbody>
              {DEMO_HISTORY.map((item) => (
                <tr key={item.module} className="border-b border-border last:border-0">
                  <td className="py-3 font-mono text-foreground">{item.module}</td>
                  <td className="py-3 text-muted-foreground">{item.dataset}</td>
                  <td className="py-3"><span className="inline-flex items-center gap-2 text-muted-foreground"><span className="size-1.5 bg-chart-2" />{item.prediction}</span></td>
                  <td className="py-3"><RiskTag risk={item.risk} /></td>
                  <td className="py-3 text-right text-muted-foreground">{item.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground"><AlertTriangle className="size-3.5 text-chart-3" />No real predictions are available until a model service is connected.</div>
    </>
  );
}