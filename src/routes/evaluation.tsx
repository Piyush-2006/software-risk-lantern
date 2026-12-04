import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, CircleHelp, DatabaseZap, FileSearch } from "lucide-react";

import { ActionButton, DemoNotice, PageHeader, Panel } from "@/components/defect-ai/ui";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/evaluation")({
  head: () => ({
    meta: [
      { title: "Model Evaluation | DefectAI" },
      { name: "description", content: "Review the evaluation workspace for accuracy, precision, recall, F1-score, confusion matrices, and comparisons." },
      { property: "og:title", content: "Model Evaluation | DefectAI" },
      { property: "og:description", content: "DefectAI evaluation results are withheld until verified metrics arrive from a connected model service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ModelEvaluationPage,
});

const metricLabels = ["Accuracy", "Precision", "Recall", "F1-score"];

function ModelEvaluationPage() {
  return (
    <>
      <PageHeader eyebrow="Model quality / evaluation" title="Model evaluation" description="Compare verified model performance once an evaluation run is available." />
      <DemoNotice className="mb-6"><strong className="font-medium text-foreground">No performance values are shown.</strong> Metrics and confusion matrix counts require real evaluation output; none is connected in this preview.</DemoNotice>
      <section aria-label="Evaluation metrics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metricLabels.map((label) => <article key={label} className="border border-border bg-card p-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-4 font-mono text-2xl text-muted-foreground">—</p><p className="mt-2 text-[10px] text-muted-foreground">Awaiting verified evaluation</p></article>)}
      </section>
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Panel title="Confusion matrix" description="Counts from a held-out evaluation set">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[430px] text-center text-xs">
              <thead><tr><th className="border-b border-border p-3 text-left font-medium text-muted-foreground">Actual ↓ / Predicted →</th><th className="border-b border-border p-3 font-medium text-muted-foreground">Defective</th><th className="border-b border-border p-3 font-medium text-muted-foreground">Non-defective</th></tr></thead>
              <tbody><tr><th className="border-b border-border p-4 text-left font-medium text-foreground">Defective</th><td className="border-b border-border p-4 font-mono text-muted-foreground">—</td><td className="border-b border-border p-4 font-mono text-muted-foreground">—</td></tr><tr><th className="p-4 text-left font-medium text-foreground">Non-defective</th><td className="p-4 font-mono text-muted-foreground">—</td><td className="p-4 font-mono text-muted-foreground">—</td></tr></tbody>
            </table>
          </div>
          <p className="mt-3 text-[10px] text-muted-foreground">True/false positive and negative counts are unavailable.</p>
        </Panel>
        <Panel title="Model comparison" description="Evaluation history will be listed here">
          <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
            <span className="grid size-12 place-items-center border border-border bg-background text-muted-foreground"><BarChart3 className="size-5" /></span>
            <h2 className="mt-4 text-sm font-medium text-foreground">No verified runs to compare</h2>
            <p className="mt-2 max-w-xs text-xs leading-5 text-muted-foreground">Comparison charts are intentionally blank until models are evaluated on a labeled dataset.</p>
            <div className="mt-5"><ActionButton asChild variant="outline" size="sm"><Link to="/datasets">Review a dataset <FileSearch /></Link></ActionButton></div>
          </div>
        </Panel>
      </div>
      <div className="mt-5 flex items-start gap-3 border border-border bg-card px-4 py-4 text-xs leading-5 text-muted-foreground"><DatabaseZap className="mt-0.5 size-4 shrink-0 text-chart-3" /><p>Evaluation metrics must come from a completed run with known labels. Demo dashboard totals are not evaluation results.</p><CircleHelp className="mt-0.5 size-4 shrink-0" /></div>
    </>
  );
}