import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, BrainCircuit, Info } from "lucide-react";

import { FeatureImportanceChart } from "@/components/defect-ai/charts";
import { DemoNotice, PageHeader, Panel } from "@/components/defect-ai/ui";
import { useDefectAI } from "@/lib/defectai-state";
import { DEMO_FEATURE_IMPORTANCE } from "@/lib/defectai";

export const Route = createFileRoute("/explainability")({
  head: () => ({
    meta: [
      { title: "Explainability | DefectAI" },
      { name: "description", content: "Review an illustrative software metric contribution view while SHAP output is unavailable in preview mode." },
      { property: "og:title", content: "Explainability | DefectAI" },
      { property: "og:description", content: "Explore the DefectAI explainability view and learn which software metrics could influence a defect result." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ExplainabilityPage,
});

function ExplainabilityPage() {
  const { predictions } = useDefectAI();
  const moduleName = predictions[0]?.module ?? "parser_core.c";

  return (
    <>
      <PageHeader eyebrow="Model insight / feature view" title="Explainability" description="Understand how the SHAP explanation view will surface influential software metrics for a module." />
      <DemoNotice className="mb-6"><strong className="font-medium text-foreground">Illustrative feature ranking.</strong> This preview is not calculated by SHAP and does not explain an actual prediction.</DemoNotice>
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <Panel title="Influential software metrics" description="Example importance ranking · illustrative only" action={<span className="border border-chart-3/30 bg-chart-3/10 px-2 py-1 font-mono text-[9px] uppercase text-chart-3">Demo fixture</span>}>
          <FeatureImportanceChart />
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-[10px] text-muted-foreground"><span className="size-2 bg-chart-1" />Relative fixture weight · not a SHAP value</div>
        </Panel>
        <div className="space-y-5">
          <Panel title="Module walkthrough" description="Current preview selection">
            <div className="flex items-center gap-3 border border-border bg-background p-3">
              <span className="grid size-10 place-items-center border border-primary/25 bg-primary/10 text-primary"><BrainCircuit className="size-4" /></span>
              <div className="min-w-0"><p className="truncate font-mono text-sm text-foreground">{moduleName}</p><p className="mt-1 text-[10px] text-muted-foreground">{predictions.length ? "Selected from preview results" : "Illustrative module"}</p></div>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 border-l-2 border-chart-1 pl-3"><ArrowUp className="mt-0.5 size-3.5 shrink-0 text-chart-1" /><p className="text-xs leading-5 text-muted-foreground"><span className="font-medium text-foreground">Cyclomatic complexity</span> can indicate more independent execution paths to maintain and test.</p></div>
              <div className="flex items-start gap-3 border-l-2 border-chart-3 pl-3"><ArrowUp className="mt-0.5 size-3.5 shrink-0 text-chart-3" /><p className="text-xs leading-5 text-muted-foreground"><span className="font-medium text-foreground">Module size</span> may be associated with larger review surfaces in some datasets.</p></div>
              <div className="flex items-start gap-3 border-l-2 border-chart-2 pl-3"><ArrowDown className="mt-0.5 size-3.5 shrink-0 text-chart-2" /><p className="text-xs leading-5 text-muted-foreground"><span className="font-medium text-foreground">Design complexity</span> is shown here as an example metric, not a measured contribution.</p></div>
            </div>
          </Panel>
          <div className="flex items-start gap-3 border border-border bg-card px-4 py-4 text-xs leading-5 text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0 text-primary" /><p>Actual SHAP values and per-module explanations will appear after a compatible model API is connected.</p></div>
        </div>
      </div>
      <Panel title="Example metric values" description="Illustrative ranking only" className="mt-5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
          {DEMO_FEATURE_IMPORTANCE.map((item, index) => <div key={item.feature} className="border border-border bg-background p-3"><p className="text-[10px] text-muted-foreground">Metric {String(index + 1).padStart(2, "0")}</p><p className="mt-2 text-xs font-medium leading-5 text-foreground">{item.feature}</p><p className="mt-3 font-mono text-lg tabular-nums text-primary">{item.value}<span className="ml-1 text-[10px] text-muted-foreground">demo pts</span></p></div>)}
        </div>
      </Panel>
    </>
  );
}