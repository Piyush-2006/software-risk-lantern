import { createFileRoute } from "@tanstack/react-router";
import { Braces, Cpu, Database, Globe2, ShieldCheck } from "lucide-react";

import { DemoNotice, PageHeader, Panel } from "@/components/defect-ai/ui";
import { DEMO_MODELS } from "@/lib/defectai";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings and Platform Details | DefectAI" },
      { name: "description", content: "Review DefectAI model, supported dataset, application, and API connection details." },
      { property: "og:title", content: "Settings and Platform Details | DefectAI" },
      { property: "og:description", content: "Inspect the current DefectAI preview configuration, supported dataset formats, and model connection status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <>
      <PageHeader eyebrow="Workspace configuration / details" title="Settings" description="Model, dataset, and application details for this frontend preview." />
      <DemoNotice className="mb-6"><strong className="font-medium text-foreground">Preview configuration.</strong> No model endpoint or persistent storage is configured in this frontend.</DemoNotice>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Panel title="Model information" description="Available interfaces in the preview" >
          <div className="space-y-3">
            {DEMO_MODELS.map((model) => <div key={model.name} className="flex items-start gap-3 border border-border bg-background p-3"><span className="grid size-9 shrink-0 place-items-center border border-border bg-card text-primary"><Cpu className="size-4" /></span><div className="min-w-0"><p className="text-xs font-medium text-foreground">{model.name}</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">{model.detail}</p></div><span className="ml-auto border border-chart-3/30 bg-chart-3/10 px-2 py-1 font-mono text-[9px] uppercase text-chart-3">Demo</span></div>)}
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground"><Globe2 className="size-4 text-chart-3" />Python FastAPI endpoint <span className="ml-auto font-mono text-[10px]">Not connected</span></div>
        </Panel>
        <Panel title="Dataset information" description="Accepted input format and inspection behavior">
          <div className="space-y-3">
            <div className="flex items-center gap-3 border border-border bg-background p-3"><span className="grid size-9 place-items-center border border-border bg-card text-primary"><Database className="size-4" /></span><div><p className="text-xs font-medium text-foreground">NASA / PROMISE CM1 and JM1</p><p className="mt-1 text-[10px] text-muted-foreground">Comma-separated CSV files</p></div></div>
            <div className="flex items-start gap-3 border border-border bg-background p-3"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" /><p className="text-[11px] leading-5 text-muted-foreground">CSV parsing, column checks, and preview rows happen locally in your browser. Files are not saved when this tab closes.</p></div>
            <div className="flex items-start gap-3 border border-border bg-background p-3"><Braces className="mt-0.5 size-4 shrink-0 text-primary" /><p className="text-[11px] leading-5 text-muted-foreground">The interface is structured for a future FastAPI integration; no API request is sent today.</p></div>
          </div>
        </Panel>
      </div>
      <Panel title="Application details" description="Current workspace status" className="mt-5">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div><dt className="text-[10px] text-muted-foreground">Product</dt><dd className="mt-1 text-xs text-foreground">DefectAI — Software Defect Prediction Platform</dd></div>
          <div><dt className="text-[10px] text-muted-foreground">Mode</dt><dd className="mt-1 text-xs text-foreground">Frontend preview</dd></div>
          <div><dt className="text-[10px] text-muted-foreground">Model inference</dt><dd className="mt-1 text-xs text-muted-foreground">Unavailable</dd></div>
          <div><dt className="text-[10px] text-muted-foreground">Evaluation results</dt><dd className="mt-1 text-xs text-muted-foreground">Not provided</dd></div>
        </dl>
      </Panel>
    </>
  );
}