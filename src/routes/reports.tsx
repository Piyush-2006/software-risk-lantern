import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, FileDown, FileText } from "lucide-react";

import { ActionButton, DemoNotice, PageHeader, Panel } from "@/components/defect-ai/ui";
import { useDefectAI } from "@/lib/defectai-state";
import { createPdfSummary } from "@/lib/pdf-report";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports and Downloads | DefectAI" },
      { name: "description", content: "Export available prediction preview rows as CSV or create a PDF summary with transparent demo labels." },
      { property: "og:title", content: "Reports and Downloads | DefectAI" },
      { property: "og:description", content: "Create a local DefectAI PDF summary and export available prediction result rows." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReportsPage,
});

function csvCell(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

function ReportsPage() {
  const { dataset, predictions } = useDefectAI();

  function downloadCsv() {
    const header = ["module", "preview_class", "risk", "source"];
    const content = [header, ...predictions.map((item) => [item.module, item.prediction, item.risk, "illustrative demo; not model output"])].map((row) => row.map(csvCell).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
    link.download = "defectai-preview-results.csv";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }

  function downloadPdf() {
    const lines = [
      "DEFECTAI - SOFTWARE DEFECT PREDICTION SUMMARY",
      "Local preview report | illustrative data only",
      "",
      `Dataset: ${dataset?.fileName ?? "No dataset loaded"}`,
      `Dataset rows: ${dataset ? String(dataset.rowCount) : "Not available"}`,
      `Prediction preview rows: ${predictions.length}`,
      `Model API: ${"Not connected"}`,
      "",
      "Evaluation metrics: Not available - no verified run is connected.",
      "Confusion matrix: Not available - no verified run is connected.",
      "",
      "IMPORTANT: Preview labels are illustrative fixtures, not machine-learning predictions.",
      "No confidence values or model performance scores are included.",
      "Uploaded CSV files are processed locally in the browser in this preview.",
    ];
    const blob = createPdfSummary(lines);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "defectai-summary.pdf";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }

  return (
    <>
      <PageHeader eyebrow="Analysis workspace / exports" title="Reports" description="Create a portable summary of the current preview session or export its available result rows." />
      <DemoNotice className="mb-6"><strong className="font-medium text-foreground">Report transparency.</strong> Exports clearly label demo rows as illustrative and do not invent evaluation scores.</DemoNotice>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Panel title="Prediction results CSV" description="Comma-separated result rows with source labels">
          <div className="flex min-h-[190px] flex-col items-start justify-center">
            <span className="grid size-11 place-items-center border border-border bg-background text-primary"><FileDown className="size-5" /></span>
            <p className="mt-4 text-sm font-medium text-foreground">{predictions.length ? `${predictions.length} preview rows available` : "No result rows available yet"}</p>
            <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">{predictions.length ? "The CSV includes module, illustrative class, risk, and a clear demo-source note." : "Run a prediction preview first to enable this export."}</p>
            <div className="mt-5"><ActionButton onClick={downloadCsv} disabled={predictions.length === 0}><Download /> Download CSV</ActionButton></div>
          </div>
        </Panel>
        <Panel title="PDF summary" description="A concise, portable record of this workspace">
          <div className="flex min-h-[190px] flex-col items-start justify-center">
            <span className="grid size-11 place-items-center border border-border bg-background text-primary"><FileText className="size-5" /></span>
            <p className="mt-4 text-sm font-medium text-foreground">Summary ready to create</p>
            <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">Includes dataset status, available preview row count, and explicit notes about unavailable model evaluation.</p>
            <div className="mt-5"><ActionButton onClick={downloadPdf}><Download /> Create PDF summary</ActionButton></div>
          </div>
        </Panel>
      </div>
      <Panel title="Current report contents" description="Details from this browser session" className="mt-5">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div><dt className="text-[10px] text-muted-foreground">Dataset</dt><dd className="mt-1 break-all text-xs text-foreground">{dataset?.fileName ?? "None loaded"}</dd></div>
          <div><dt className="text-[10px] text-muted-foreground">Prediction rows</dt><dd className="mt-1 font-mono text-xs text-foreground">{predictions.length}</dd></div>
          <div><dt className="text-[10px] text-muted-foreground">Evaluation metrics</dt><dd className="mt-1 text-xs text-muted-foreground">Not available</dd></div>
          <div><dt className="text-[10px] text-muted-foreground">Model service</dt><dd className="mt-1 text-xs text-muted-foreground">Not connected</dd></div>
        </dl>
        <div className="mt-5 border-t border-border pt-4"><ActionButton asChild size="sm" variant="outline"><Link to="/predictions">Open prediction results</Link></ActionButton></div>
      </Panel>
    </>
  );
}