const encoder = new TextEncoder();

function safePdfText(value: string) {
  return value
    .replace(/[–—]/g, "-")
    .replace(/[·•]/g, "|")
    .replace(/[^\x20-\x7E]/g, " ")
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)");
}

export function createPdfSummary(lines: string[]) {
  const visibleLines = lines.slice(0, 34);
  const textCommands = visibleLines
    .map((line, index) => `${index === 0 ? "/F1 16 Tf\n" : index === 1 ? "/F1 10 Tf\n" : ""}${index === 0 ? "48 744 Td" : "0 -18 Td"} (${safePdfText(line).slice(0, 92)}) Tj`)
    .join("\n");
  const stream = `BT\n${textCommands}\nET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${encoder.encode(stream).length} >>\nstream\n${stream}\nendstream`,
  ];

  let document = "%PDF-1.4\n";
  const offsets = [0];
  for (const [index, object] of objects.entries()) {
    offsets.push(encoder.encode(document).length);
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  }
  const xrefOffset = encoder.encode(document).length;
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) document += `${String(offset).padStart(10, "0")} 00000 n \n`;
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([encoder.encode(document)], { type: "application/pdf" });
}