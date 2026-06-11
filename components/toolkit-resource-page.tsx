"use client";

import { Copy, Download, Printer } from "lucide-react";
import { useState } from "react";
import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import jsPDF from "jspdf";
import { exportPdf, exportWord } from "@/lib/exporters";
import { PrivacyWarning } from "@/components/privacy-warning";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

type TemplateSection = {
  heading: string;
  prompts?: string[];
  checklist?: string[];
  notesLabel?: string;
};

type Item = {
  title: string;
  category: string;
  description: string;
  details: string[];
  templateIntro?: string;
  templateSections?: TemplateSection[];
};

export function ToolkitResourcePage({
  items,
  title,
  disclaimer
}: {
  items: Item[];
  title: string;
  disclaimer?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(items.map((item) => item.category)))];
  const filtered = items.filter((item) => {
    const text = `${item.title} ${item.category} ${item.description} ${item.details.join(" ")}`.toLowerCase();
    return (category === "All" || item.category === category) && (!query.trim() || text.includes(query.toLowerCase()));
  });

  function itemText(item: Item) {
    if (!item.templateSections) {
      return `${item.title}\n\nCategory: ${item.category}\n\n${item.description}\n\n${item.details.map((detail) => `- ${detail}`).join("\n")}`;
    }

    return [
      item.title,
      "",
      `Category: ${item.category}`,
      "",
      item.templateIntro ?? item.description,
      "",
      ...item.templateSections.flatMap((section) => [
        section.heading,
        ...(section.prompts ?? []).map((prompt) => `- ${prompt}`),
        ...(section.checklist ?? []).map((prompt) => `[ ] ${prompt}`),
        section.notesLabel ? `${section.notesLabel}: ________________________________` : "",
        ""
      ])
    ].filter(Boolean).join("\n");
  }

  async function copyItem(item: Item) {
    await navigator.clipboard.writeText(itemText(item));
  }

  function printItem(item: Item) {
    const win = window.open("", "_blank", "width=800,height=900");
    if (!win) return;
    win.document.write(item.templateSections ? templateHtml(item) : `<html><head><title>${escapeHtml(item.title)}</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#172033;line-height:1.5}h1{color:#0f2a4a}.box{border:1px solid #d9e2ef;border-radius:8px;padding:16px;margin-top:16px}</style></head><body><h1>${escapeHtml(item.title)}</h1><p><strong>${escapeHtml(item.category)}</strong></p><p>${escapeHtml(item.description)}</p><div class="box">${item.details.map((detail) => `<p>${escapeHtml(detail)}</p>`).join("")}</div></body></html>`);
    win.document.close();
    win.focus();
    win.print();
  }

  async function downloadWord(item: Item) {
    if (!item.templateSections) {
      await exportWord(item.title, itemText(item));
      return;
    }

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({ children: [new TextRun({ text: item.title, bold: true, size: 34, color: "0F2A4A" })] }),
            new Paragraph({ children: [new TextRun({ text: item.category.toUpperCase(), bold: true, size: 18, color: "6D4CC2" })] }),
            new Paragraph({ children: [new TextRun({ text: item.templateIntro ?? item.description })] }),
            new Paragraph({ text: "" }),
            ...item.templateSections.flatMap((section) => [
              new Paragraph({ children: [new TextRun({ text: section.heading, bold: true, size: 24, color: "0F2A4A" })] }),
              new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                rows: [
                  ...((section.prompts ?? []).map((prompt) => templateRow(prompt))),
                  ...((section.checklist ?? []).map((prompt) => templateRow(`[ ] ${prompt}`))),
                  ...(section.notesLabel ? [templateRow(`${section.notesLabel}:\n\n\n`)] : [])
                ]
              }),
              new Paragraph({ text: "" })
            ])
          ]
        }
      ]
    });

    const blob = await Packer.toBlob(doc);
    downloadBlob(blob, `${slug(item.title)}.docx`);
  }

  function downloadPdf(item: Item) {
    if (!item.templateSections) {
      exportPdf(item.title, itemText(item));
      return;
    }

    const pdf = new jsPDF();
    let y = 18;
    pdf.setFillColor(15, 42, 74);
    pdf.roundedRect(12, 10, 186, 22, 3, 3, "F");
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(17);
    pdf.text(item.title, 18, 24);
    pdf.setFontSize(9);
    pdf.text(item.category.toUpperCase(), 18, 31);
    y = 44;
    pdf.setTextColor(23, 32, 51);
    pdf.setFontSize(10);
    pdf.text(pdf.splitTextToSize(item.templateIntro ?? item.description, 176), 16, y);
    y += 16;

    item.templateSections.forEach((section) => {
      if (y > 238) {
        pdf.addPage();
        y = 18;
      }
      pdf.setFillColor(244, 247, 251);
      pdf.setDrawColor(217, 226, 239);
      pdf.roundedRect(14, y, 182, 12, 2, 2, "FD");
      pdf.setTextColor(15, 42, 74);
      pdf.setFontSize(12);
      pdf.text(section.heading, 18, y + 8);
      y += 18;

      [...(section.prompts ?? []), ...(section.checklist ?? []).map((item) => `[ ] ${item}`)].forEach((line) => {
        if (y > 260) {
          pdf.addPage();
          y = 18;
        }
        pdf.setTextColor(23, 32, 51);
        pdf.setFontSize(10);
        pdf.text(pdf.splitTextToSize(line, 166), 20, y);
        y += 9;
      });

      if (section.notesLabel) {
        pdf.setDrawColor(196, 207, 222);
        pdf.setTextColor(15, 42, 74);
        pdf.text(section.notesLabel, 20, y + 2);
        pdf.line(20, y + 10, 190, y + 10);
        pdf.line(20, y + 20, 190, y + 20);
        y += 28;
      } else {
        y += 5;
      }
    });

    pdf.save(`${slug(item.title)}.pdf`);
  }

  return (
    <div>
      <PrivacyWarning extra={disclaimer} />
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-3 md:grid-cols-[1fr_260px]">
          <input
            className="focus-ring rounded-md border border-clinical-line px-3 py-2.5"
            placeholder={`Search ${title.toLowerCase()}`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </section>
      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.title} className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{item.category}</p>
            <h2 className="mt-2 text-lg font-semibold text-navy-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{item.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-clinical-ink/75">
              {item.details.map((detail) => <li key={detail}>- {detail}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => copyItem(item)}>
                <Copy className="h-4 w-4" />
                Copy
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => downloadPdf(item)}>
                <Download className="h-4 w-4" />
                PDF
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => downloadWord(item)}>
                <Download className="h-4 w-4" />
                Word
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => printItem(item)}>
                <Printer className="h-4 w-4" />
                Print
              </button>
              <SaveToLibraryButton resource={{ title: item.title, type: item.templateSections ? "Printable Template" : "Resource Guide", category: libraryCategory(title, item.category), tags: [item.category, title], content: itemText(item), sourceTool: title }} />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function libraryCategory(pageTitle: string, itemCategory: string) {
  const value = `${pageTitle} ${itemCategory}`.toLowerCase();
  if (value.includes("crisis")) return "Crisis Tools";
  if (value.includes("group")) return "Group Curriculum";
  if (value.includes("parent")) return "Parent Handouts";
  if (value.includes("teacher")) return "Teacher Handouts";
  if (value.includes("clinical") || value.includes("iic")) return "Clinical Resources";
  return "School Resources";
}

function templateRow(text: string) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: 100, type: WidthType.PERCENTAGE },
        margins: { top: 160, bottom: 160, left: 160, right: 160 },
        children: [new Paragraph({ children: [new TextRun({ text })] })]
      })
    ]
  });
}

function templateHtml(item: Item) {
  return `<!doctype html>
<html>
<head>
  <title>${escapeHtml(item.title)}</title>
  <style>
    @page{size:letter;margin:.45in}
    body{font-family:Arial,sans-serif;color:#172033;line-height:1.45;margin:0;background:#f4f7fb}
    .sheet{background:#fff;border:1px solid #d9e2ef;border-radius:14px;box-shadow:0 8px 24px rgba(15,42,74,.10);padding:28px;min-height:9.6in}
    .header{background:#0f2a4a;color:#fff;border-radius:12px;padding:18px 22px;position:relative;overflow:hidden}
    .header:after{content:"";position:absolute;right:-24px;top:-26px;width:120px;height:120px;border-radius:50%;background:#7dd3c7;opacity:.35}
    h1{font-size:26px;line-height:1.1;margin:0 0 6px}
    .category{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#d8cdfa}
    .intro{font-size:13px;margin:18px 2px;color:#344154}
    .section{border:1px solid #d9e2ef;border-radius:10px;margin-top:14px;overflow:hidden;break-inside:avoid}
    .section h2{font-size:15px;margin:0;padding:10px 14px;background:#f4f7fb;color:#0f2a4a}
    .body{padding:12px 14px}
    .prompt,.check{font-size:12px;margin:0 0 8px}
    .check:before{content:"[ ] ";font-weight:700;color:#6d4cc2}
    .notes{margin-top:10px;color:#0f2a4a;font-weight:700;font-size:12px}
    .line{border-bottom:1px solid #b9c7d9;height:22px}
    .footer{margin-top:18px;font-size:10px;color:#637083;text-align:center}
    @media print{body{background:white}.sheet{box-shadow:none;border:0;padding:0}}
  </style>
</head>
<body>
  <main class="sheet">
    <section class="header"><h1>${escapeHtml(item.title)}</h1><div class="category">${escapeHtml(item.category)}</div></section>
    <p class="intro">${escapeHtml(item.templateIntro ?? item.description)}</p>
    ${item.templateSections?.map((section) => `
      <section class="section">
        <h2>${escapeHtml(section.heading)}</h2>
        <div class="body">
          ${(section.prompts ?? []).map((prompt) => `<p class="prompt">${escapeHtml(prompt)}</p>`).join("")}
          ${(section.checklist ?? []).map((prompt) => `<p class="check">${escapeHtml(prompt)}</p>`).join("")}
          ${section.notesLabel ? `<p class="notes">${escapeHtml(section.notesLabel)}</p><div class="line"></div><div class="line"></div>` : ""}
        </div>
      </section>
    `).join("")}
    <p class="footer">AdaptSW Teacher Toolkit - de-identified classroom support template</p>
  </main>
</body>
</html>`;
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "adaptsw-template";
}
