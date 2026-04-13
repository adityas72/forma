import { useEffect, useState } from "react";
import { sampleHeatmap, type HeatmapPrediction } from "@forma/shared";
import { HeatmapCanvas } from "../features/heatmap-canvas";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SurfaceCard } from "../components/ui/SurfaceCard";
import { fetchJson } from "../lib/api";

export function HeatmapPage() {
  const [prediction, setPrediction] = useState<HeatmapPrediction>(sampleHeatmap);

  useEffect(() => {
    fetchJson<HeatmapPrediction>("/heatmap/sample", sampleHeatmap).then(setPrediction);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <SectionHeading
        eyebrow="AI Heatmap Predictor"
        title="See your design through fresh eyes before anyone else does."
        description="The frontend overlays predicted visual attention as a blurred, animated canvas map so hierarchy can be evaluated in a way that feels immediate and demo-worthy."
      />

      <div className="mt-12 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <SurfaceCard className="relative overflow-hidden p-3">
          <div className="relative overflow-hidden rounded-[1.8rem]">
            <img
              src={prediction.imageUrl}
              alt="Heatmap preview"
              className="h-[640px] w-full rounded-[1.8rem] object-cover"
            />
            <HeatmapCanvas prediction={prediction} />
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <p className="text-sm uppercase tracking-[0.28em] text-coral">Prediction summary</p>
          <h2 className="mt-4 font-display text-4xl">Attention distribution, rendered live.</h2>
          <p className="mt-5 text-sm leading-8 text-charcoal/72 dark:text-white/72">
            {prediction.summary}
          </p>
          <div className="mt-8 space-y-3">
            {prediction.points.map((point, index) => (
              <div
                key={`${point.x}-${point.y}`}
                className="rounded-[1.4rem] border border-black/5 bg-mist px-4 py-4 text-sm dark:border-white/10 dark:bg-white/5"
              >
                Focus cluster {index + 1}: x {point.x} / y {point.y} / intensity {point.intensity}
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}
