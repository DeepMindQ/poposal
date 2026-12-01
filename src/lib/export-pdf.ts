"use client";

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { useDiscussion, KIND_LABELS, type EntryKind } from "./discussion-store";
import { EXPORT_REFERENCE_FIGURES, BOOK2_REFERENCE_FIGURES } from "@/data/commercial";

const RED: [number, number, number] = [211, 0, 0];
const INK: [number, number, number] = [10, 10, 10];
const GREY: [number, number, number] = [110, 110, 115];
const LINE: [number, number, number] = [228, 228, 231];

/** jspdf-autotable attaches lastAutoTable to the doc instance at runtime. */
function lastY(doc: jsPDF): number {
  const t = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable;
  return t?.finalY ?? 90;
}

let logoDataUrl: string | null = null;
async function loadLogo(): Promise<string | null> {
  if (logoDataUrl !== null) return logoDataUrl;
  try {
    const res = await fetch("/achala-logo.png");
    const blob = await res.blob();
    logoDataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    return logoDataUrl;
  } catch {
    logoDataUrl = "";
    return null;
  }
}

export interface PdfBuildResult {
  fileName: string;
}

/** Builds and downloads the management discussion summary as a formatted PDF. */
export async function exportMeetingSummaryPdf(): Promise<PdfBuildResult> {
  const { entries, meetingDate, attendees } = useDiscussion.getState();
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;

  const kindRows = (k: EntryKind) =>
    entries.filter((e) => e.kind === k).map((e, i) => [String(i + 1), e.text, e.owner || "—", e.when || "—"]);

  const section = (title: string, rows: string[][] | [], headers?: string[]) => {
    if (lastY(doc) > H - 260) doc.addPage();
    let y = Math.max(lastY(doc) + 28, 90);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...INK);
    doc.text(title.toUpperCase(), M, y);
    doc.setDrawColor(...RED);
    doc.setLineWidth(1.4);
    doc.line(M, y + 5, M + 34, y + 5);
    y += 16;
    if (!rows.length) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(10);
      doc.setTextColor(...GREY);
      doc.text("None recorded.", M, y + 4);
      doc.setDrawColor(...LINE);
      doc.setLineWidth(0.5);
      doc.line(M, y + 12, W - M, y + 12);
      return;
    }
    autoTable(doc, {
      startY: y,
      head: [headers ?? ["#", "Item", "Owner", "When"]],
      body: rows,
      margin: { left: M, right: M },
      styles: { font: "helvetica", fontSize: 9.5, textColor: INK, cellPadding: 6, lineWidth: 0.5, lineColor: LINE },
      headStyles: { fillColor: [245, 245, 245], textColor: INK, fontStyle: "bold", lineWidth: 0.5, lineColor: LINE },
      alternateRowStyles: { fillColor: [252, 252, 252] },
      columnStyles: { 0: { cellWidth: 26, textColor: GREY } },
    });
  };

  // ---------- cover header ----------
  const logo = await loadLogo();
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, W, 150, "F");
  if (logo) {
    try {
      const fmt = logo.includes("png") ? "PNG" : "JPEG";
      const ratio = 308 / 120; // logo aspect
      const h = 34;
      const w = h * ratio;
      doc.addImage(logo, fmt, M, 34, w, h);
    } catch {
      /* logo optional */
    }
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.setTextColor(...INK);
  doc.text("Management Discussion Summary", M, 104);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...RED);
  doc.text("UAE GTM, Sales & Revenue Generation — Executive Proposal Walkthrough", M, 122);
  doc.setDrawColor(...LINE);
  doc.setLineWidth(1);
  doc.line(M, 136, W - M, 136);

  doc.setFontSize(9.5);
  doc.setTextColor(...GREY);
  const meta = [
    `Meeting date: ${meetingDate || "—"}`,
    `Attendees: ${attendees || "Mr. Rajesh Raju (Founder & CEO), Mr. Srinivas Adur (Chief Growth Officer)"}`,
    `Generated: ${new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}`,
  ];
  meta.forEach((t, i) => doc.text(t, M, 152 + i * 14));

  // ---------- sections ----------
  section(KIND_LABELS.decision, kindRows("decision"), ["#", "Decision", "Owner", "Notes"]);
  section(KIND_LABELS.unresolved, kindRows("unresolved"), ["#", "Unresolved matter", "Owner", "Notes"]);
  section(KIND_LABELS.action, kindRows("action"), ["#", "Action", "Owner", "Due"]);
  section(KIND_LABELS.nextStep, kindRows("nextStep"), ["#", "Next step", "Owner", "Target"]);

  // reference figures — always included
  if (lastY(doc) > H - 340) doc.addPage();
  autoTable(doc, {
    startY: Math.max(lastY(doc) + 28, 90),
    head: [["Commercial reference (AED-verified)", "Value", "Source"]],
    body: EXPORT_REFERENCE_FIGURES.map((f) => [f.label, f.value, f.source]),
    margin: { left: M, right: M },
    styles: { font: "helvetica", fontSize: 9, textColor: INK, cellPadding: 5, lineWidth: 0.5, lineColor: LINE },
    headStyles: { fillColor: RED, textColor: [255, 255, 255], fontStyle: "bold" },
    columnStyles: { 2: { cellWidth: 120, textColor: GREY } },
  });

  // Book II — financial simulator reference (ICP, timing, settlement)
  if (lastY(doc) > H - 320) doc.addPage();
  autoTable(doc, {
    startY: Math.max(lastY(doc) + 28, 90),
    head: [["Book II — financial simulator reference", "Value", "Source"]],
    body: BOOK2_REFERENCE_FIGURES.map((f) => [f.label, f.value, f.source]),
    margin: { left: M, right: M },
    styles: { font: "helvetica", fontSize: 9, textColor: INK, cellPadding: 5, lineWidth: 0.5, lineColor: LINE },
    headStyles: { fillColor: INK, textColor: [255, 255, 255], fontStyle: "bold" },
    columnStyles: { 2: { cellWidth: 120, textColor: GREY } },
  });

  // ---------- footers ----------
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GREY);
    doc.text("Private & Confidential — prepared for Achala IT Solutions management review", M, H - 24);
    doc.text(`Page ${p} of ${pages}`, W - M, H - 24, { align: "right" });
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.5);
    doc.line(M, H - 36, W - M, H - 36);
  }

  const stamp = new Date().toISOString().slice(0, 10);
  const fileName = `Achala-Management-Discussion-Summary-${stamp}.pdf`;
  doc.save(fileName);
  return { fileName };
}

export async function exportMeetingSummaryMarkdown(): Promise<string> {
  const { entries, meetingDate, attendees } = useDiscussion.getState();
  const lines: string[] = [];
  lines.push("# Achala IT Solutions — Management Discussion Summary");
  lines.push("");
  lines.push("**Programme:** UAE GTM, Sales & Revenue Generation — Executive Proposal Walkthrough");
  lines.push(`**Meeting date:** ${meetingDate || "—"}`);
  lines.push(`**Attendees:** ${attendees || "Mr. Rajesh Raju (Founder & CEO), Mr. Srinivas Adur (Chief Growth Officer)"}`);
  lines.push(`**Generated:** ${new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}`);
  lines.push("");
  const list = (k: EntryKind, title: string) => {
    const rows = entries.filter((e) => e.kind === k);
    lines.push(`## ${title}`);
    if (!rows.length) lines.push("_None recorded._");
    rows.forEach((e, i) => {
      const extra = [e.owner && `Owner: ${e.owner}`, e.when && `When: ${e.when}`].filter(Boolean).join(" · ");
      lines.push(`${i + 1}. ${e.text}${extra ? ` _(${extra})_` : ""}`);
    });
    lines.push("");
  };
  list("decision", "Decisions recorded");
  list("unresolved", "Unresolved matters");
  list("action", "Actions with owners");
  list("nextStep", "Agreed next steps");
  lines.push("## Commercial reference (AED-verified)");
  lines.push("");
  lines.push("| Reference | Value | Source |");
  lines.push("|---|---|---|");
  EXPORT_REFERENCE_FIGURES.forEach((f) => lines.push(`| ${f.label} | ${f.value} | ${f.source} |`));
  lines.push("");
  lines.push("## Book II — financial simulator reference");
  lines.push("");
  lines.push("| Reference | Value | Source |");
  lines.push("|---|---|---|");
  BOOK2_REFERENCE_FIGURES.forEach((f) => lines.push(`| ${f.label} | ${f.value} | ${f.source} |`));
  lines.push("");
  lines.push("_Private & Confidential — prepared for Achala IT Solutions management review._");
  return lines.join("\n");
}

export function downloadMarkdown(md: string): string {
  const stamp = new Date().toISOString().slice(0, 10);
  const fileName = `Achala-Management-Discussion-Summary-${stamp}.md`;
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return fileName;
}
