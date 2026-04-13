import { useEffect, useRef } from "react";
import type { HeatmapPrediction } from "@forma/shared";

export function HeatmapCanvas({ prediction }: { prediction: HeatmapPrediction }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const width = canvas.width;
    const height = canvas.height;
    context.clearRect(0, 0, width, height);

    prediction.points.forEach((point) => {
      const gradient = context.createRadialGradient(
        (point.x / 100) * width,
        (point.y / 100) * height,
        0,
        (point.x / 100) * width,
        (point.y / 100) * height,
        150
      );
      gradient.addColorStop(0, `rgba(244,132,95,${point.intensity})`);
      gradient.addColorStop(0.45, `rgba(232,165,152,${point.intensity * 0.6})`);
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = gradient;
      context.filter = "blur(18px)";
      context.fillRect(0, 0, width, height);
    });
    context.filter = "none";
  }, [prediction]);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={640}
      className="absolute inset-0 h-full w-full animate-heatmap rounded-[2rem] mix-blend-screen opacity-90"
    />
  );
}
