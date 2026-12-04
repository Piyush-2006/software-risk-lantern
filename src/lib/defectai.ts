export type DatasetKind = "CM1" | "JM1" | "Unknown";
export type RiskLevel = "High" | "Medium" | "Low";
export type PredictionClass = "Defective" | "Non-defective";

export interface DatasetPreview {
  fileName: string;
  sizeBytes: number;
  rowCount: number;
  columns: string[];
  rows: string[][];
  missingCells: number;
  missingByColumn: Array<{ column: string; count: number }>;
  detectedDataset: DatasetKind;
  uploadedAt: string;
}

export interface DatasetValidation {
  status: "valid" | "warning" | "invalid";
  recognizedMetrics: string[];
  missingRequiredColumns: string[];
  messages: string[];
}

export interface PreviewPrediction {
  module: string;
  prediction: PredictionClass;
  risk: RiskLevel;
  source: "illustrative-demo";
}

const metricAliases: Record<string, string> = {
  loc: "loc",
  vg: "v(g)",
  evg: "ev(g)",
  ivg: "iv(g)",
  n: "n",
  v: "v",
  l: "l",
  d: "d",
  i: "i",
  e: "e",
  b: "b",
  t: "t",
  uniqop: "uniq_Op",
  uniqopnd: "uniq_Opnd",
  totalop: "total_Op",
  totalopnd: "total_Opnd",
  branchcount: "branchCount",
  defects: "defects",
};

const requiredColumns = ["loc", "v(g)", "ev(g)", "iv(g)", "defects"];

function normalizedColumn(value: string) {
  return value.replace(/^\uFEFF/, "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function splitCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let insideQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (insideQuotes && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (character === "," && !insideQuotes) {
      row.push(field);
      field = "";
    } else if ((character === "\n" || character === "\r") && !insideQuotes) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }

  row.push(field);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  return rows;
}

export function validateDatasetColumns(columns: string[]): DatasetValidation {
  const canonicalByNormalized = new Map<string, string>();
  for (const [normalized, canonical] of Object.entries(metricAliases)) {
    canonicalByNormalized.set(normalized, canonical);
  }

  const recognizedMetrics = columns.flatMap((column) => {
    const canonical = canonicalByNormalized.get(normalizedColumn(column));
    return canonical ? [canonical] : [];
  });
  const normalizedHeaders = new Set(columns.map(normalizedColumn));
  const missingRequiredColumns = requiredColumns.filter(
    (column) => !normalizedHeaders.has(normalizedColumn(column)),
  );
  const hasDefectLabel = normalizedHeaders.has("defects");
  const featureCount = recognizedMetrics.filter((metric) => metric !== "defects").length;
  const messages: string[] = [];

  if (!hasDefectLabel) messages.push("A defects label column was not found.");
  if (featureCount < 3) messages.push("At least three recognized software metric columns are recommended.");
  if (missingRequiredColumns.length > 0) {
    messages.push(`Missing recommended columns: ${missingRequiredColumns.join(", ")}.`);
  }

  const status = !hasDefectLabel || featureCount < 3 ? "invalid" : missingRequiredColumns.length > 0 ? "warning" : "valid";
  if (status === "valid") messages.push("Required defect label and core software metrics are present.");

  return { status, recognizedMetrics, missingRequiredColumns, messages };
}

export function parseCsvPreview(text: string, fileName: string, sizeBytes = 0): DatasetPreview {
  const parsedRows = splitCsv(text);
  const columns = (parsedRows[0] ?? []).map((column) => column.trim().replace(/^\uFEFF/, ""));
  const sourceRows = parsedRows.slice(1);
  const missingCounts = columns.map((column, columnIndex) => ({
    column,
    count: sourceRows.filter((row) => (row[columnIndex] ?? "").trim() === "").length,
  }));
  const normalizedHeaders = new Set(columns.map(normalizedColumn));
  const detectedDataset: DatasetKind = normalizedHeaders.has("branchcount") || normalizedHeaders.has("uniqop")
    ? "CM1"
    : normalizedHeaders.has("defects") && normalizedHeaders.has("loc")
      ? "JM1"
      : "Unknown";

  return {
    fileName,
    sizeBytes,
    rowCount: sourceRows.length,
    columns,
    rows: sourceRows.slice(0, 8).map((row) => columns.map((_, columnIndex) => row[columnIndex] ?? "")),
    missingCells: missingCounts.reduce((total, item) => total + item.count, 0),
    missingByColumn: missingCounts.filter((item) => item.count > 0),
    detectedDataset,
    uploadedAt: new Date().toISOString(),
  };
}

export function formatFileSize(sizeBytes: number) {
  if (sizeBytes < 1024) return `${sizeBytes} B`;
  if (sizeBytes < 1024 * 1024) return `${(sizeBytes / 1024).toFixed(1)} KB`;
  return `${(sizeBytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function createIllustrativePreview(rows: string[][]): PreviewPrediction[] {
  return rows.slice(0, 6).map((row, index) => ({
    module: row[0]?.trim() || `module-${String(index + 1).padStart(3, "0")}`,
    prediction: index % 3 === 1 ? "Non-defective" : "Defective",
    risk: index % 3 === 0 ? "High" : index % 3 === 1 ? "Low" : "Medium",
    source: "illustrative-demo",
  }));
}

export const DEMO_DASHBOARD = {
  analyzed: 1284,
  defective: 207,
  nonDefective: 1077,
  highRisk: 74,
};

export const DEMO_DISTRIBUTION = [
  { name: "Defective", value: 207 },
  { name: "Non-defective", value: 1077 },
];

export const DEMO_TREND = [
  { month: "Jan", defective: 31, clear: 132 },
  { month: "Feb", defective: 24, clear: 118 },
  { month: "Mar", defective: 38, clear: 151 },
  { month: "Apr", defective: 27, clear: 124 },
  { month: "May", defective: 42, clear: 166 },
  { month: "Jun", defective: 45, clear: 186 },
];

export const DEMO_HISTORY = [
  { module: "parser_core.c", dataset: "CM1 · Preview", prediction: "Defective", risk: "High" as const, when: "2 min ago" },
  { module: "cache_store.c", dataset: "JM1 · Preview", prediction: "Non-defective", risk: "Low" as const, when: "18 min ago" },
  { module: "query_plan.c", dataset: "CM1 · Preview", prediction: "Defective", risk: "Medium" as const, when: "43 min ago" },
  { module: "auth_flow.c", dataset: "JM1 · Preview", prediction: "Non-defective", risk: "Low" as const, when: "1 hr ago" },
];

export const DEMO_FEATURE_IMPORTANCE = [
  { feature: "Cyclomatic complexity · v(g)", value: 88 },
  { feature: "Lines of code · loc", value: 72 },
  { feature: "Essential complexity · ev(g)", value: 61 },
  { feature: "Halstead effort · e", value: 48 },
  { feature: "Design complexity · iv(g)", value: 34 },
];

export const DEMO_MODELS = [
  { name: "Random Forest", detail: "Preview fixture · confidence unavailable" },
  { name: "Gradient Boosting", detail: "Preview fixture · confidence unavailable" },
  { name: "Logistic Regression", detail: "Preview fixture · confidence unavailable" },
];