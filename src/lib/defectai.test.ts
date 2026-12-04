import { describe, expect, it } from "vitest";

import { createIllustrativePreview, parseCsvPreview, validateDatasetColumns } from "@/lib/defectai";

describe("DefectAI CSV preview", () => {
  it("recognizes NASA/PROMISE CM1 columns", () => {
    const parsed = parseCsvPreview("loc,v(g),ev(g),iv(g),branchCount,defects\n10,2,1,1,3,0", "cm1.csv");
    expect(parsed.detectedDataset).toBe("CM1");
    expect(validateDatasetColumns(parsed.columns).status).toBe("valid");
  });

  it("recognizes NASA/PROMISE JM1 columns", () => {
    const parsed = parseCsvPreview("loc,v(g),ev(g),iv(g),defects\n10,2,1,1,0", "jm1.csv");
    expect(parsed.detectedDataset).toBe("JM1");
    expect(validateDatasetColumns(parsed.columns).status).toBe("valid");
  });

  it("counts missing cells while preserving quoted commas", () => {
    const parsed = parseCsvPreview('loc,v(g),ev(g),iv(g),defects,note\n10,2,1,1,0,"needs, review"\n11,,1,1,1,ok', "metrics.csv");
    expect(parsed.missingCells).toBe(1);
    expect(parsed.rows[0]?.[5]).toBe("needs, review");
  });

  it("marks preview labels as illustrative and omits confidence", () => {
    const [preview] = createIllustrativePreview([["module-a"]]);
    expect(preview?.source).toBe("illustrative-demo");
    expect(preview && "confidence" in preview).toBe(false);
  });
});