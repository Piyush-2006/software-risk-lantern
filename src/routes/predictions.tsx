import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Beaker, CircleHelp, Play, Sparkles } from "lucide-react";

import { ActionButton, DemoNotice, PageHeader, Panel, RiskTag } from "@/components/defect-ai/ui";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDefectAI } from "@/lib/defectai-state";
import { createIllustrativePreview, DEMO_MODELS } from "@/lib/defectai";

export const Route = createFileRoute("/predictions")({
  head: () => ({
    meta: [
      { title: "Defect Prediction | DefectAI" },
      { name: "description", content: "Select a preview model and inspect explicitly illustrative software defect results in DefectAI." },
      { property: "og:title", content: "Defect Prediction | DefectAI" },
      { property: "og:description", content: "Explore a local preview of the defect prediction workflow without presenting demo output as a real model result." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PredictionsPage,
});

function PredictionsPage() {
  const { dataset, predictions, setPredictions } = useDefectAI();
  const [modelName, setModelName] = useState(DEMO_MODELS[0]?.name ?? "Random Forest");
  const [notice, setNotice] = useState("");

  function runPreview() {
    if (!dataset || dataset.rows.length === 0) {
      setNotice("Upload a CSV with at least one data row before generating a preview.");
      return;
    }
    setPredictions(createIllustrativePreview(dataset.rows));
    setNotice("Illustrative preview generated. These labels are not model output.");
  }

  return (
    <>
      <PageHeader eyebrow="Analysis workspace / preview" title="Defect prediction" description="Prepare a prediction request and inspect the results format before connecting your model service." />
      <DemoNotice className="mb-6">
        <strong className="font-medium text-foreground">Preview only.</strong> There is no ML backend connected. The preview labels below are illustrative fixtures and are not predictions for your data.
      </DemoNotice>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
        <Panel title="Prediction request" description="Choose a model interface and dataset">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground" htmlFor="model-choice">Available model</label>
              <Select value={modelName} onValueChange={setModelName}>
                <SelectTrigger id="model-choice" aria-label="Available model"><SelectValue /></SelectTrigger>
                <SelectContent>{DEMO_MODELS.map((model) => <SelectItem key={model.name} value={model.name}>{model.name} · Preview</SelectItem>)}</SelectContent>
              </Select>
              <p className="text-[10px] text-muted-foreground">{DEMO_MODELS.find((model) => model.name === modelName)?.detail ?? "Preview fixture"}</p>
            </div>
            <div className="border border-border bg-background p-3">
              <p className="mb-2 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">Input dataset</p>
              {dataset ? (
                <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="break-all text-xs font-medium text-foreground">{dataset.fileName}</p><p className="mt-1 text-[10px] text-muted-foreground">{dataset.rowCount} rows · {dataset.columns.length} columns</p></div><span className="shrink-0 border border-primary/30 px-2 py-1 font-mono text-[9px] text-primary">LOCAL</span></div>
              ) : <div className="flex items-center justify-between gap-2"><p className="text-xs text-muted-foreground">No dataset loaded</p><ActionButton asChild size="sm" variant="outline"><Link to="/datasets">Upload <ArrowRight /></Link></ActionButton></div>}
            </div>
            <ActionButton className="w-full" onClick={runPreview} disabled={!dataset || dataset.rows.length === 0}><Play /> Run prediction preview</ActionButton>
            {notice ? <p role="status" className="border border-border bg-background px-3 py-2 text-xs leading-5 text-muted-foreground">{notice}</p> : null}
            <div className="flex items-start gap-2 border-t border-border pt-4 text-[10px] leading-4 text-muted-foreground"><CircleHelp className="mt-0.5 size-3.5 shrink-0 text-chart-3" /><span>Confidence is not displayed. No connected model provides calibrated probabilities.</span></div>
          </div>
        </Panel>

        <Panel title="Prediction results" description={predictions.length ? `${predictions.length} illustrative rows · not model output` : "Results will appear after you run a preview"} action={predictions.length ? <span className="inline-flex items-center gap-1 border border-chart-3/30 bg-chart-3/10 px-2 py-1 font-mono text-[9px] uppercase text-chart-3"><Beaker className="size-3" />Demo</span> : null}>
          {predictions.length ? (
            <>
              <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="border border-border bg-background p-3"><p className="text-[10px] text-muted-foreground">Rows previewed</p><p className="mt-2 font-mono text-2xl tabular-nums text-foreground">{predictions.length}</p></div>
                <div className="border border-border bg-background p-3"><p className="text-[10px] text-muted-foreground">Risk categories</p><p className="mt-2 font-mono text-sm text-foreground">High · Medium · Low</p></div>
                <div className="border border-border bg-background p-3"><p className="text-[10px] text-muted-foreground">Confidence</p><p className="mt-2 font-mono text-sm text-muted-foreground">Not available</p></div>
              </div>
              <div className="mb-4 flex items-center gap-2 border border-chart-3/25 bg-chart-3/5 px-3 py-2 text-[10px] leading-4 text-muted-foreground"><Sparkles className="size-3.5 shrink-0 text-chart-3" />Illustrative fixture labels; do not use for engineering decisions.</div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground"><tr className="border-b border-border"><th className="pb-3 font-medium">Module</th><th className="pb-3 font-medium">Preview class</th><th className="pb-3 font-medium">Risk</th><th className="pb-3 text-right font-medium">Confidence</th></tr></thead>
                  <tbody>{predictions.map((item, index) => <tr key={`${item.module}-${index}`} className="border-b border-border last:border-0"><td className="py-3 font-mono text-foreground">{item.module}</td><td className="py-3"><span className="inline-flex items-center gap-2 text-muted-foreground"><span className="size-1.5 bg-chart-2" />{item.prediction}</span></td><td className="py-3"><RiskTag risk={item.risk} /></td><td className="py-3 text-right text-muted-foreground">—</td></tr>)}</tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
              <span className="grid size-12 place-items-center border border-border bg-background text-muted-foreground"><Play className="size-5" /></span>
              <h2 className="mt-4 text-sm font-medium text-foreground">No preview results yet</h2>
              <p className="mt-2 max-w-xs text-xs leading-5 text-muted-foreground">Load a CSV and run the preview to see the result layout. Real predictions require a connected model service.</p>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}