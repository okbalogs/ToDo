"use client";

import { useRef, useEffect } from "react";
import { TimestampSettings } from "./Controls";

interface Props {
  image: HTMLImageElement | null;
  settings: TimestampSettings;
}

function formatDatetime(iso: string): { dateLine: string; timeLine: string } {
  const d = new Date(iso);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const day = String(d.getDate()).padStart(2, "0");
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return {
    dateLine: `${day} ${month} ${year}, ${hh}:${mm}:${ss}`,
    timeLine: "",
  };
}

function drawTimestamp(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  settings: TimestampSettings
) {
  const W = img.naturalWidth;
  const H = img.naturalHeight;

  ctx.canvas.width = W;
  ctx.canvas.height = H;
  ctx.drawImage(img, 0, 0, W, H);

  const scale = Math.max(W, H) / 1000;
  const fontSize = Math.round(28 * scale);
  const lineHeight = fontSize * 1.4;
  const pad = Math.round(20 * scale);

  ctx.font = `bold ${fontSize}px "Helvetica Neue", Arial, sans-serif`;
  ctx.fillStyle = settings.color;
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = Math.round(4 * scale);
  ctx.textBaseline = "top";

  const { dateLine } = formatDatetime(settings.datetime);
  const locationLines = [
    settings.location1,
    settings.location2,
    settings.location3,
    settings.location4,
  ].filter(Boolean);

  const lines = [dateLine, ...locationLines];

  const isRight = settings.position.includes("right");
  const isBottom = settings.position.includes("bottom");

  ctx.textAlign = isRight ? "right" : "left";

  const x = isRight ? W - pad : pad;
  const totalHeight = lines.length * lineHeight;
  const startY = isBottom ? H - pad - totalHeight : pad;

  lines.forEach((line, i) => {
    ctx.fillText(line, x, startY + i * lineHeight);
  });
}

export default function TimestampCanvas({ image, settings }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawTimestamp(ctx, image, settings);
  }, [image, settings]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "timestamped.jpg";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/jpeg", 0.95);
  }

  if (!image) {
    return (
      <div className="flex items-center justify-center bg-gray-100 rounded-xl h-64 text-gray-400 text-sm">
        Preview will appear here
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="overflow-auto rounded-xl border border-gray-200">
        <canvas ref={canvasRef} className="max-w-full block" />
      </div>
      <button
        onClick={handleDownload}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        Download JPEG
      </button>
    </div>
  );
}
