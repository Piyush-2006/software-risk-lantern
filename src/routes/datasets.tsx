import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, CloudUpload, FileSpreadsheet, RefreshCw, Trash2 } from "lucide-react";

import { ActionButton, DemoNotice, PageHeader, Panel, RiskTag } from "@/components/defect-ai/ui";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDefectAI } from "@/lib/defectai-state";
import { formatFileSize, parseCsvPreview, validateDatasetColumns } from "@/lib/defectai";

export const Route = createFileRoute("/datasets")({
  head: () => ({
    meta: [
      { title: "Dataset Upload | DefectAI" },
      { name: "description", content: "Upload a NASA or PROMISE CM1/JM1 CSV, inspect its columns, and review missing-value checks locally." },
      { property: "og:title", content: "Dataset Upload | DefectAI" },
      { property: "og:description", content: "Inspect CM1 and JM1 software metrics CSV files in the DefectAI dataset workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DatasetUploadPage,
});

const previewCsv = `loc,v(g),ev(g),iv(g),n,v,l,d,i,e,b,t,uniq_Op,uniq_Opnd,total_Op,total_Opnd,branchCount,defects\n54,8,2,6,104,391.42,0.12,8.33,46.97,21405,0.13,18,24,53,51,28,12,1\n31,4,1,3,62,218.76,0.14,7.14,30.63,9365,0.07,13,16,31,31,14,9,0\n76,12,5,8,148,540.18,0.1,10,54.02,38962,0.18,22,32,79,69,39,42,1\n22,3,1,2,41,134.56,0.17,5.88,22.88,5172,0.04,11,13,22,19,9,7,0`;

function DatasetUploadPage() {
  const { dataset, setDataset, setPredictions } = useDefectAI();
  const [selectedDataset, setSelectedDataset] = useState("Auto");
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const validation = dataset ? validateDatasetColumns(dataset.columns) : null;

  async function inspectFile(file: File | undefined) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setErrorMessage("Choose a CSV file to continue.");
      return;
    }
    try {
      const parsed = parseCsvPreview(await file.text(), file.name, file.size);
      if (parsed.columns.length === 0) {
        setErrorMessage("This file is empty or does not contain a readable header row.");
        return;
      }
      setDataset(parsed);
      setPredictions([]);
      setErrorMessage("");
      setSelectedDataset(parsed.detectedDataset === "Unknown" ? "Auto" : parsed.detectedDataset);
    } catch {
      setErrorMessage("The CSV could not be read. Check the file format and try again.");
    }
  }

  function loadPreviewDataset() {
    const parsed = parseCsvPreview(previewCsv, "CM1_preview_demo.csv", new TextEncoder().encode(previewCsv).length);
    setDataset(parsed);
    setPredictions([]);
    setSelectedDataset("CM1");
    setErrorMessage("");
  }

  function clearDataset() {
    setDataset(null);
    setPredictions([]);
    setSelectedDataset("Auto");
    setErrorMessage("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <>
      <PageHeader eyebrow="Data workspace / local inspection" title="Dataset upload" description="Bring in a NASA or PROMISE software metrics CSV and validate it before analysis." />
      <DemoNotice className="mb-6">
        <strong className="font-medium text-foreground">Files stay in this browser.</strong> This frontend preview does not upload data to a server or run a real model.
      </DemoNotice>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
        <div className="space-y-5">
          <Panel title="Choose a dataset" description="CSV format · comma-separated values">
            <div className="mb-4 space-y-2">
              <label className="text-xs font-medium text-foreground" htmlFor="dataset-family">Dataset family</label>
              <Select value={selectedDataset} onValueChange={setSelectedDataset}>
                <SelectTrigger id="dataset-family" aria-label="Dataset family"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Auto">Auto-detect from columns</SelectItem>
                  <SelectItem value="CM1">NASA / PROMISE CM1</SelectItem>
                  <SelectItem value="JM1">NASA / PROMISE JM1</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Input ref={inputRef} id="csv-file" type="file" accept=".csv,text/csv" className="sr-only" aria-label="Choose a CSV file" onChange={(event) => void inspectFile(event.target.files?.[0])} />
            <label
              htmlFor="csv-file"
              onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => { event.preventDefault(); setIsDragging(false); void inspectFile(event.dataTransfer.files.item(0) ?? undefined); }}
              className={`flex min-h-[188px] cursor-pointer flex-col items-center justify-center border border-dashed px-5 py-6 text-center transition-colors ${isDragging ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/60 hover:bg-accent/40"}`}
            >
              <span className="mb-3 grid size-11 place-items-center border border-primary/30 bg-primary/10 text-primary"><CloudUpload className="size-5" /></span>
              <span className="text-sm font-medium text-foreground">Drop a CSV file here</span>
              <span className="mt-1 text-xs text-muted-foreground">or browse files · CM1 and JM1 supported</span>
              <span className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">CSV · maximum preview is 8 rows</span>
            </label>
            {errorMessage ? <p role="alert" className="mt-3 border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">{errorMessage}</p> : null}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] text-muted-foreground">Need a sample file?</span>
              <ActionButton variant="outline" size="sm" onClick={loadPreviewDataset}><FileSpreadsheet /> Load CM1 preview</ActionButton>
            </div>
          </Panel>

          {dataset ? (
            <Panel title="File information" description="Loaded locally for this browser session" action={<ActionButton aria-label="Remove dataset" title="Remove dataset" size="icon" variant="ghost" onClick={clearDataset}><Trash2 /></ActionButton>}>
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center border border-primary/25 bg-primary/10 text-primary"><FileSpreadsheet className="size-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="break-all text-sm font-medium text-foreground">{dataset.fileName}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{formatFileSize(dataset.sizeBytes)} <span className="px-1 text-border">·</span> {dataset.rowCount.toLocaleString()} rows <span className="px-1 text-border">·</span> {dataset.columns.length} columns</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4 text-[10px]">
                <span className="border border-border px-2 py-1 text-muted-foreground">Selected: {selectedDataset === "Auto" ? "Auto-detect" : selectedDataset}</span>
                <span className="border border-border px-2 py-1 text-muted-foreground">Detected: {dataset.detectedDataset}</span>
                <span className="border border-border px-2 py-1 text-muted-foreground">{dataset.missingCells} missing cells</span>
              </div>
            </Panel>
          ) : null}
        </div>

        <div className="space-y-5">
          <Panel title="Validation" description="Column coverage and missing-value checks" action={validation ? <span className={`border px-2 py-1 font-mono text-[9px] uppercase ${validation.status === "valid" ? "border-primary/30 bg-primary/10 text-primary" : validation.status === "warning" ? "border-chart-3/30 bg-chart-3/10 text-chart-3" : "border-destructive/30 bg-destructive/10 text-destructive"}`}>{validation.status}</span> : null}>
            {dataset && validation ? (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="border border-border bg-background p-3"><p className="text-[10px] text-muted-foreground">Rows detected</p><p className="mt-2 font-mono text-xl tabular-nums text-foreground">{dataset.rowCount.toLocaleString()}</p></div>
                  <div className="border border-border bg-background p-3"><p className="text-[10px] text-muted-foreground">Recognized metrics</p><p className="mt-2 font-mono text-xl tabular-nums text-foreground">{validation.recognizedMetrics.length}</p></div>
                  <div className="col-span-2 border border-border bg-background p-3 sm:col-span-1"><p className="text-[10px] text-muted-foreground">Missing values</p><p className="mt-2 font-mono text-xl tabular-nums text-foreground">{dataset.missingCells}</p></div>
                </div>
                <div className="mt-4 space-y-2">
                  {validation.messages.map((message) => <p key={message} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><CheckCircle2 className={`mt-0.5 size-3.5 shrink-0 ${validation.status === "valid" ? "text-primary" : "text-chart-3"}`} />{message}</p>)}
                  {dataset.missingByColumn.map((item) => <p key={item.column} className="flex items-center gap-2 text-xs text-chart-3"><span className="size-1.5 bg-chart-3" />{item.column}: {item.count} missing</p>)}
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">Recognized headers</p>
                  <div className="flex flex-wrap gap-1.5">{validation.recognizedMetrics.map((metric, index) => <span key={`${metric}-${index}`} className="border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground">{metric}</span>)}</div>
                </div>
              </>
            ) : <div className="flex min-h-44 flex-col items-center justify-center text-center"><RefreshCw className="mb-3 size-5 text-muted-foreground" /><p className="text-sm font-medium text-foreground">Waiting for a CSV file</p><p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">Column checks and missing-value counts appear after you choose a file.</p></div>}
          </Panel>

          <Panel title="Dataset preview" description={dataset ? `Showing ${dataset.rows.length} of ${dataset.rowCount} rows` : "A sample of the first eight records will appear here"}>
            {dataset ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-[11px]">
                  <thead><tr className="border-b border-border">{dataset.columns.map((column, index) => <th key={`${column}-${index}`} className="px-2 py-2 font-mono font-medium text-muted-foreground">{column || `column_${index + 1}`}</th>)}</tr></thead>
                  <tbody>{dataset.rows.map((row, rowIndex) => <tr key={rowIndex} className="border-b border-border last:border-0">{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`} className="px-2 py-2 font-mono text-foreground">{cell || <span className="text-chart-3">missing</span>}</td>)}</tr>)}</tbody>
                </table>
              </div>
            ) : <p className="py-8 text-center text-xs text-muted-foreground">No file selected.</p>}
          </Panel>
        </div>
      </div>
    </>
  );
}