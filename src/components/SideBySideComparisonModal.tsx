import React from "react";
import { CoreProduct, AlternativeProduct } from "../types";
import { X, CheckCircle2, ArrowRight, ShieldCheck, Box, Tag, Compass, Palette } from "lucide-react";

interface SideBySideComparisonModalProps {
  coreProduct: CoreProduct;
  alternative: AlternativeProduct | null;
  uploadedImageUrl: string | null;
  onClose: () => void;
}

export const SideBySideComparisonModal: React.FC<SideBySideComparisonModalProps> = ({
  coreProduct,
  alternative,
  uploadedImageUrl,
  onClose,
}) => {
  if (!alternative) return null;

  return (
    <div
      id="side-by-side-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative my-8 w-full max-w-4xl rounded-2xl bg-white p-6 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-stone-900 px-2 py-0.5 text-xs font-bold text-amber-400">
                {alternative.similarityScore}% Match
              </span>
              <h3 className="text-lg font-bold text-stone-900">
                Side-by-Side Product Comparison
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Direct comparison of structural, material, hardware, and pricing traits.
            </p>
          </div>

          <button
            id="close-comparison-modal-btn"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Comparison Columns Container */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-stone-200">
          {/* Target Uploaded Product */}
          <div className="space-y-4 pr-0 md:pr-4">
            <div className="flex items-center gap-3">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                {uploadedImageUrl ? (
                  <img
                    src={uploadedImageUrl}
                    alt={coreProduct.title}
                    className="h-full w-full object-contain p-1"
                  />
                ) : (
                  <div className="h-full w-full bg-stone-100" />
                )}
              </div>
              <div>
                <span className="rounded bg-stone-900 px-1.5 py-0.5 text-[10px] font-bold text-amber-400 uppercase">
                  Target Reference
                </span>
                <h4 className="text-base font-bold text-stone-900 leading-tight mt-1">
                  {coreProduct.title}
                </h4>
                <p className="text-xs font-semibold text-stone-600">
                  Est. {coreProduct.estimatedPriceRange}
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-xl bg-stone-50 p-4 text-xs">
              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <Box className="h-3.5 w-3.5 text-stone-500" /> Silhouette & Structure:
                </strong>
                <span className="text-stone-600">{coreProduct.silhouette}</span>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-stone-500" /> Materials:
                </strong>
                <span className="text-stone-600">{coreProduct.materials.join(", ")}</span>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <Palette className="h-3.5 w-3.5 text-stone-500" /> Color Palette:
                </strong>
                <span className="text-stone-600">{coreProduct.primaryColors.join(", ")}</span>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5 text-stone-500" /> Style Archetype:
                </strong>
                <span className="text-stone-600">{coreProduct.styleArchetype}</span>
              </div>
            </div>
          </div>

          {/* Alternative Match Product */}
          <div className="space-y-4 pt-4 md:pt-0 md:pl-4">
            <div>
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 uppercase">
                Market Alternative ({alternative.brandOrStyleVibe})
              </span>
              <h4 className="text-base font-bold text-stone-900 leading-tight mt-1">
                {alternative.title}
              </h4>
              <p className="text-xs font-semibold text-stone-600">
                Price: {alternative.estimatedPrice} ({alternative.priceTier} tier)
              </p>
            </div>

            <div className="space-y-3 rounded-xl bg-amber-50/40 p-4 text-xs border border-amber-200/50">
              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <Box className="h-3.5 w-3.5 text-amber-700" /> Silhouette Difference:
                </strong>
                <span className="text-stone-700">{alternative.differences.silhouetteAndDimensions}</span>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-700" /> Material & Texture Diff:
                </strong>
                <span className="text-stone-700">{alternative.differences.materials}</span>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5 text-amber-700" /> Hardware & Accents Diff:
                </strong>
                <span className="text-stone-700">{alternative.differences.hardwareAndAccents}</span>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5 flex items-center gap-1">
                  <Compass className="h-3.5 w-3.5 text-amber-700" /> Functional & Utility Diff:
                </strong>
                <span className="text-stone-700">{alternative.differences.functionalAndErgonomics}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Difference Badges Matrix */}
        <div className="mt-6 border-t border-stone-200 pt-4 space-y-2">
          <span className="text-xs font-bold text-stone-900">
            Specific Differential Indicators:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {alternative.keyDifferenceBadges.map((b, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-stone-200 bg-stone-50/80 p-2.5 text-xs"
              >
                <span className="font-bold text-stone-800 capitalize block">
                  {b.label}
                </span>
                <p className="text-stone-500 text-[11px] mt-0.5 leading-snug">
                  {b.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-stone-800 transition-colors"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
