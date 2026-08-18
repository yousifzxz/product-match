import React, { useEffect, useState } from "react";
import { Sparkles, Scan, Search, GitCompare, CheckCircle2 } from "lucide-react";

interface AnalysisLoadingProps {
  previewUrl: string | null;
}

const STEPS = [
  {
    icon: Scan,
    title: "Deconstructing Visual Attributes",
    detail: "Analyzing silhouette geometry, material textures, edge stitching, and colorways...",
  },
  {
    icon: Search,
    title: "Querying Product Catalog",
    detail: "Scanning contemporary market catalogs for matching silhouettes and aesthetic archetypes...",
  },
  {
    icon: GitCompare,
    title: "Synthesizing Granular Differences",
    detail: "Evaluating hardware finishes, dimensional variations, functional utility, and pricing tiers...",
  },
  {
    icon: Sparkles,
    title: "Compiling Comparative Match Cards",
    detail: "Formatting difference badges, pros/tradeoffs, and side-by-side matrices...",
  },
];

export const AnalysisLoading: React.FC<AnalysisLoadingProps> = ({ previewUrl }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm text-center space-y-6">
        {/* Animated Scanner Preview */}
        <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-2xl border border-stone-300 bg-stone-50 shadow-inner flex items-center justify-center">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Analyzing item"
              className="h-full w-full object-contain p-2 filter blur-[0.5px]"
            />
          ) : (
            <div className="h-full w-full bg-stone-100" />
          )}

          {/* Laser scanning bar animation */}
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent shadow-[0_0_12px_rgba(245,158,11,0.8)] animate-[scan_2s_ease-in-out_infinite]" />

          <div className="absolute bottom-2 inset-x-2 rounded-md bg-stone-900/80 px-2 py-1 text-[10px] font-mono text-white backdrop-blur-xs">
            GEMINI 3.7 MULTIMODAL
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-bold text-stone-900 tracking-tight">
            Analyzing visual features & finding alternatives
          </h2>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Extracting precise product characteristics to compute authentic retail alternatives and difference breakdowns.
          </p>
        </div>

        {/* Multi-step progress list */}
        <div className="space-y-3 text-left max-w-lg mx-auto pt-2">
          {STEPS.map((step, idx) => {
            const IconComponent = step.icon;
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div
                key={step.title}
                className={`flex items-start gap-3.5 p-3 rounded-xl border transition-all duration-300 ${
                  isCurrent
                    ? "border-amber-300 bg-amber-50/50 shadow-xs"
                    : isCompleted
                    ? "border-stone-200 bg-stone-50/60 opacity-80"
                    : "border-transparent text-stone-400 opacity-40"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isCurrent
                      ? "bg-amber-500 text-white animate-pulse"
                      : isCompleted
                      ? "bg-stone-900 text-emerald-400"
                      : "bg-stone-200 text-stone-400"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <IconComponent className="h-4 w-4" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-xs font-semibold ${
                        isCurrent ? "text-stone-900" : isCompleted ? "text-stone-700" : "text-stone-400"
                      }`}
                    >
                      {step.title}
                    </p>
                    {isCurrent && (
                      <span className="text-[10px] font-mono text-amber-700 font-medium animate-pulse">
                        PROCESSING
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                    {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
