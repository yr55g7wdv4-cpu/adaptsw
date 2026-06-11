"use client";

import { Download, RefreshCw, Save, Scissors, Upload } from "lucide-react";
import { useMemo, useRef, useState } from "react";

type GridPreset = "2x5" | "4x5" | "5x10";
type DragHandle = "left" | "right" | "top" | "bottom";

type Crop = {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  preview?: string;
};

const presets: Record<GridPreset, { rows: number; cols: number; label: string }> = {
  "2x5": { rows: 2, cols: 5, label: "2 x 5 grid" },
  "4x5": { rows: 4, cols: 5, label: "4 x 5 grid" },
  "5x10": { rows: 5, cols: 10, label: "5 x 10 grid" }
};

export function ResourceBatchSlicer() {
  const [imageUrl, setImageUrl] = useState("");
  const [imageName, setImageName] = useState("poster-batch");
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [preset, setPreset] = useState<GridPreset>("2x5");
  const [manualMode, setManualMode] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [crops, setCrops] = useState<Crop[]>([]);
  const [status, setStatus] = useState("");
  const imageRef = useRef<HTMLImageElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ cropId: string; handle: DragHandle } | null>(null);

  const selectedCrop = useMemo(() => crops.find((crop) => crop.id === selectedId) ?? crops[0], [crops, selectedId]);
  const scale = useMemo(() => {
    const stage = stageRef.current;
    if (!stage || !imageSize.width) return 1;
    return stage.clientWidth / imageSize.width;
  }, [imageSize.width, crops]);

  async function loadFile(file: File) {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setImageName(file.name.replace(/\.[^.]+$/, "") || "poster-batch");
    setCrops([]);
    setSelectedId("");
    setStatus("Batch image loaded. Choose a grid and slice.");
  }

  function onImageLoad() {
    const image = imageRef.current;
    if (!image) return;
    setImageSize({ width: image.naturalWidth, height: image.naturalHeight });
  }

  async function sliceBatch(trim = true) {
    if (!imageRef.current || !imageSize.width || !imageSize.height) {
      setStatus("Upload a batch image first.");
      return;
    }

    const { rows, cols } = presets[preset];
    const cellWidth = imageSize.width / cols;
    const cellHeight = imageSize.height / rows;
    const nextCrops: Crop[] = [];

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const base = {
          x: Math.round(col * cellWidth),
          y: Math.round(row * cellHeight),
          width: Math.round(cellWidth),
          height: Math.round(cellHeight)
        };
        const cropBox = trim ? detectPosterBounds(base) : base;
        nextCrops.push({
          id: `crop-${row + 1}-${col + 1}`,
          name: `${slug(imageName)}-${row + 1}-${col + 1}`,
          ...cropBox,
          preview: renderCrop(cropBox)
        });
      }
    }

    setCrops(nextCrops);
    setSelectedId(nextCrops[0]?.id ?? "");
    setStatus(`${nextCrops.length} poster crops created from ${presets[preset].label}.`);
  }

  function detectPosterBounds(box: Omit<Crop, "id" | "name" | "preview">) {
    const image = imageRef.current;
    if (!image) return box;

    const canvas = document.createElement("canvas");
    canvas.width = box.width;
    canvas.height = box.height;
    const context = canvas.getContext("2d");
    if (!context) return box;

    context.drawImage(image, box.x, box.y, box.width, box.height, 0, 0, box.width, box.height);
    const data = context.getImageData(0, 0, box.width, box.height).data;
    let minX = box.width;
    let minY = box.height;
    let maxX = 0;
    let maxY = 0;

    for (let y = 0; y < box.height; y += 1) {
      for (let x = 0; x < box.width; x += 1) {
        const index = (y * box.width + x) * 4;
        const r = data[index] ?? 255;
        const g = data[index + 1] ?? 255;
        const b = data[index + 2] ?? 255;
        const a = data[index + 3] ?? 255;
        const isPaper = a < 10 || (r > 244 && g > 244 && b > 244);
        if (!isPaper) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    }

    if (maxX <= minX || maxY <= minY) return box;

    const padding = 8;
    return {
      x: clamp(box.x + minX - padding, 0, imageSize.width - 1),
      y: clamp(box.y + minY - padding, 0, imageSize.height - 1),
      width: clamp(maxX - minX + padding * 2, 20, imageSize.width),
      height: clamp(maxY - minY + padding * 2, 20, imageSize.height)
    };
  }

  function renderCrop(crop: Omit<Crop, "id" | "name" | "preview">) {
    const image = imageRef.current;
    if (!image) return "";
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(crop.width));
    canvas.height = Math.max(1, Math.round(crop.height));
    const context = canvas.getContext("2d");
    if (!context) return "";
    context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/png");
  }

  function updateCrop(cropId: string, patch: Partial<Crop>) {
    setCrops((current) => current.map((crop) => {
      if (crop.id !== cropId) return crop;
      const next = normalizeCrop({ ...crop, ...patch });
      return { ...next, preview: renderCrop(next) };
    }));
  }

  function startDrag(cropId: string, handle: DragHandle) {
    dragRef.current = { cropId, handle };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage || !imageSize.width) return;

    const rect = stage.getBoundingClientRect();
    const pointerX = (event.clientX - rect.left) / scale;
    const pointerY = (event.clientY - rect.top) / scale;
    const crop = crops.find((item) => item.id === drag.cropId);
    if (!crop) return;

    if (drag.handle === "left") updateCrop(crop.id, { x: pointerX, width: crop.x + crop.width - pointerX });
    if (drag.handle === "right") updateCrop(crop.id, { width: pointerX - crop.x });
    if (drag.handle === "top") updateCrop(crop.id, { y: pointerY, height: crop.y + crop.height - pointerY });
    if (drag.handle === "bottom") updateCrop(crop.id, { height: pointerY - crop.y });
  }

  function stopDrag() {
    dragRef.current = null;
  }

  async function saveCrops() {
    const ready = crops.filter((crop) => crop.preview && crop.name.trim());
    if (!ready.length) {
      setStatus("Create and name at least one crop before saving.");
      return;
    }

    setStatus("Saving PNG files...");
    const response = await fetch("/api/toolkit/poster-slicer/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        crops: ready.map((crop) => ({
          filename: `${slug(crop.name)}.png`,
          dataUrl: crop.preview
        }))
      })
    });
    const result = await response.json() as { saved?: string[]; error?: string };
    setStatus(response.ok ? `Saved ${result.saved?.length ?? 0} poster PNG files to public/toolkit/posters.` : result.error ?? "Save failed.");
  }

  function downloadCrop(crop: Crop) {
    if (!crop.preview) return;
    const anchor = document.createElement("a");
    anchor.href = crop.preview;
    anchor.download = `${slug(crop.name)}.png`;
    anchor.click();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr_0.8fr_auto_auto] lg:items-end">
          <label className="block">
            <span className="text-sm font-semibold text-clinical-ink">Upload poster batch image</span>
            <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void loadFile(file);
            }} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-clinical-ink">Grid</span>
            <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={preset} onChange={(event) => setPreset(event.target.value as GridPreset)}>
              {Object.entries(presets).map(([value, option]) => <option key={value} value={value}>{option.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-clinical-ink">Batch name</span>
            <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={imageName} onChange={(event) => setImageName(event.target.value)} />
          </label>
          <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800" onClick={() => void sliceBatch(true)}>
            <Scissors className="h-4 w-4" />
            Slice
          </button>
          <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => setManualMode((value) => !value)}>
            <RefreshCw className="h-4 w-4" />
            Manual
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-4 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => void sliceBatch(false)}>
            <Upload className="h-4 w-4" />
            Slice without trim
          </button>
          <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md bg-purple-700 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-800" onClick={() => void saveCrops()} disabled={!crops.length}>
            <Save className="h-4 w-4" />
            Save PNG files
          </button>
        </div>
        {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm font-semibold text-navy-800">{status}</p> : null}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-bold text-navy-900">Batch Boundary Preview</h2>
          <p className="mt-1 text-sm text-clinical-ink/65">Select a crop, then drag its edge handles in manual mode.</p>
          <div className="mt-5 overflow-auto rounded-md bg-slate-100 p-3">
            {imageUrl ? (
              <div ref={stageRef} className="relative mx-auto max-w-full touch-none" style={{ width: imageSize.width ? `${Math.min(980, imageSize.width)}px` : "100%" }} onPointerMove={onPointerMove} onPointerUp={stopDrag} onPointerLeave={stopDrag}>
                <img ref={imageRef} src={imageUrl} alt="Uploaded poster batch" className="block h-auto w-full select-none rounded-md" onLoad={onImageLoad} draggable={false} />
                {crops.map((crop) => {
                  const active = crop.id === selectedCrop?.id;
                  const left = crop.x * scale;
                  const top = crop.y * scale;
                  const width = crop.width * scale;
                  const height = crop.height * scale;
                  return (
                    <button key={crop.id} type="button" className={`absolute border-2 ${active ? "border-purple-500 bg-purple-500/10" : "border-white/85 bg-white/5"} shadow-sm`} style={{ left, top, width, height }} onClick={() => setSelectedId(crop.id)}>
                      <span className="absolute left-1 top-1 rounded bg-navy-900/80 px-1.5 py-0.5 text-[10px] font-bold text-white">{crop.name}</span>
                      {manualMode && active ? (
                        <>
                          <span className="absolute inset-y-0 left-[-5px] w-2 cursor-ew-resize bg-purple-600" onPointerDown={() => startDrag(crop.id, "left")} />
                          <span className="absolute inset-y-0 right-[-5px] w-2 cursor-ew-resize bg-purple-600" onPointerDown={() => startDrag(crop.id, "right")} />
                          <span className="absolute inset-x-0 top-[-5px] h-2 cursor-ns-resize bg-purple-600" onPointerDown={() => startDrag(crop.id, "top")} />
                          <span className="absolute inset-x-0 bottom-[-5px] h-2 cursor-ns-resize bg-purple-600" onPointerDown={() => startDrag(crop.id, "bottom")} />
                        </>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-80 items-center justify-center rounded-md border border-dashed border-clinical-line bg-white text-sm font-semibold text-clinical-ink/60">Upload a batch image to begin.</div>
            )}
          </div>
        </div>

        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-bold text-navy-900">Selected Crop</h2>
          {selectedCrop ? (
            <div className="mt-5 space-y-4">
              <img src={selectedCrop.preview} alt={`${selectedCrop.name} crop preview`} className="max-h-[520px] w-full rounded-md border border-clinical-line object-contain" />
              <label className="block">
                <span className="text-sm font-semibold text-clinical-ink">Poster file name</span>
                <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={selectedCrop.name} onChange={(event) => updateCrop(selectedCrop.id, { name: event.target.value })} />
              </label>
              <div className="grid gap-3 sm:grid-cols-4">
                <NumberField label="X" value={selectedCrop.x} onChange={(value) => updateCrop(selectedCrop.id, { x: value })} />
                <NumberField label="Y" value={selectedCrop.y} onChange={(value) => updateCrop(selectedCrop.id, { y: value })} />
                <NumberField label="W" value={selectedCrop.width} onChange={(value) => updateCrop(selectedCrop.id, { width: value })} />
                <NumberField label="H" value={selectedCrop.height} onChange={(value) => updateCrop(selectedCrop.id, { height: value })} />
              </div>
              <button type="button" className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => downloadCrop(selectedCrop)}>
                <Download className="h-4 w-4" />
                Download selected PNG
              </button>
            </div>
          ) : (
            <p className="mt-5 rounded-md bg-clinical-gray p-4 text-sm text-clinical-ink/70">Crops will appear here after slicing.</p>
          )}
        </div>
      </section>

      {crops.length ? (
        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-bold text-navy-900">Crop Preview Cards</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {crops.map((crop) => (
              <button key={crop.id} type="button" className={`focus-ring rounded-md border bg-white p-3 text-left shadow-sm ${crop.id === selectedCrop?.id ? "border-purple-300" : "border-clinical-line"}`} onClick={() => setSelectedId(crop.id)}>
                <img src={crop.preview} alt={`${crop.name} preview`} className="aspect-[8.5/11] w-full rounded-md bg-slate-100 object-cover" />
                <span className="mt-2 block truncate text-sm font-bold text-navy-900">{crop.name}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="block">
      <span className="text-xs font-bold text-clinical-ink/70">{label}</span>
      <input className="focus-ring mt-1 w-full rounded-md border border-clinical-line px-2 py-2 text-sm" type="number" value={Math.round(value)} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function normalizeCrop(crop: Crop): Crop {
  const x = Math.max(0, crop.x);
  const y = Math.max(0, crop.y);
  const width = Math.max(20, crop.width);
  const height = Math.max(20, crop.height);
  return { ...crop, x, y, width, height };
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "poster";
}
