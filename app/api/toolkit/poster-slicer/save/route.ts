import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type CropPayload = {
  filename?: string;
  dataUrl?: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json() as { crops?: CropPayload[] };
    const crops = Array.isArray(body.crops) ? body.crops : [];

    if (!crops.length) {
      return NextResponse.json({ error: "No crops were provided." }, { status: 400 });
    }

    const outputDir = join(process.cwd(), "public", "toolkit", "posters");
    await mkdir(outputDir, { recursive: true });

    const saved: string[] = [];
    for (const crop of crops) {
      if (!crop.dataUrl?.startsWith("data:image/png;base64,")) {
        return NextResponse.json({ error: "Only PNG crop data is supported." }, { status: 400 });
      }

      const filename = sanitizeFilename(crop.filename ?? "poster.png");
      const base64 = crop.dataUrl.replace(/^data:image\/png;base64,/, "");
      const filePath = join(outputDir, filename);
      await writeFile(filePath, Buffer.from(base64, "base64"));
      saved.push(`/toolkit/posters/${filename}`);
    }

    return NextResponse.json({ saved });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save poster crops.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function sanitizeFilename(value: string) {
  const base = value
    .replace(/\.png$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 90);

  return `${base || "poster"}.png`;
}
