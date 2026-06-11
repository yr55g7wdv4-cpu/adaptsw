"use client";

import { Document, Packer, Paragraph, TextRun } from "docx";
import jsPDF from "jspdf";

export async function exportWord(title: string, content: string) {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [new TextRun({ text: title, bold: true, size: 32 })]
          }),
          ...content.split("\n").map((line) => new Paragraph({ children: [new TextRun(line)] }))
        ]
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, `${slug(title)}.docx`);
}

export function exportPdf(title: string, content: string) {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 16;
  let y = 18;

  pdf.setFillColor(15, 42, 74);
  pdf.rect(0, 0, pageWidth, 28, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(16);
  pdf.text("AdaptSW", margin, 12);
  pdf.setFontSize(10);
  pdf.text(new Date().toLocaleDateString(), pageWidth - margin, 12, { align: "right" });
  pdf.setFontSize(13);
  pdf.text(title, margin, 22);

  y = 40;
  pdf.setTextColor(23, 32, 51);
  pdf.setFontSize(11);

  content.split("\n").forEach((rawLine) => {
    const line = rawLine.trimEnd();
    const isHeading = line && line.length < 80 && !line.endsWith(".") && !line.startsWith("-") && !line.startsWith("*");
    const lines = pdf.splitTextToSize(line || " ", 180);

    if (y + lines.length * 6 > pageHeight - 18) {
      pdf.addPage();
      y = 18;
    }

    if (isHeading) {
      pdf.setTextColor(15, 42, 74);
      pdf.setFontSize(12);
      pdf.setFont("helvetica", "bold");
      pdf.text(lines, margin, y);
      y += lines.length * 6 + 2;
      pdf.setDrawColor(217, 226, 239);
      pdf.line(margin, y, pageWidth - margin, y);
      y += 5;
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      pdf.setTextColor(23, 32, 51);
    } else {
      pdf.text(lines, margin, y);
      y += Math.max(lines.length * 6, 6);
    }
  });

  pdf.save(`${slug(title)}.pdf`);
}

export async function exportPrintableResourcePdf({
  title,
  subtitle,
  image
}: {
  title: string;
  subtitle: string;
  image: string;
}) {
  const pdf = new jsPDF({ unit: "pt", format: "letter" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 28;
  const headerHeight = 62;
  const imageData = await imageToDataUrl(image);

  pdf.setFillColor(15, 42, 74);
  pdf.rect(0, 0, pageWidth, headerHeight, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text(title, margin, 26);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(subtitle, margin, 44);
  pdf.text("AdaptSW printable resource", pageWidth - margin, 26, { align: "right" });

  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - headerHeight - margin * 1.5;
  const img = await loadImage(imageData);
  const ratio = Math.min(maxWidth / img.width, maxHeight / img.height);
  const width = img.width * ratio;
  const height = img.height * ratio;
  const x = (pageWidth - width) / 2;
  const y = headerHeight + (maxHeight - height) / 2 + 8;

  pdf.setFillColor(246, 248, 251);
  pdf.rect(0, headerHeight, pageWidth, pageHeight - headerHeight, "F");
  pdf.addImage(imageData, imageData.startsWith("data:image/png") ? "PNG" : "JPEG", x, y, width, height);
  pdf.save(`${slug(title)}.pdf`);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function imageToDataUrl(src: string) {
  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const context = canvas.getContext("2d");
      if (!context) {
        reject(new Error("Unable to prepare printable resource."));
        return;
      }
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("Unable to load printable resource."));
    img.src = src;
  });
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Unable to size printable resource."));
    img.src = src;
  });
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "adaptsw-document";
}
