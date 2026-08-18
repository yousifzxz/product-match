import React, { useState } from "react";
import { CoreProduct } from "../types";
import { Sparkles, Palette, Box, Tag, ShieldCheck, Maximize2, X, Check } from "lucide-react";

interface CoreProductCardProps {
  product: CoreProduct;
  uploadedImageUrl: string | null;
}

export const CoreProductCard: React.FC<CoreProductCardProps> = ({ product, uploadedImageUrl }) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  return (
    <>
      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column: Image with Zoom Overlay */}
          <div className="flex flex-col items-center lg:items-start shrink-0">
            <div className="relative h-56 w-56 sm:h-64 sm:w-64 overflow-hidden rounded-xl border border-stone-200 bg-stone-50 group">
              {uploadedImageUrl ? (
                <img
                  src={uploadedImageUrl}
                  alt={product.title}
                  className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-stone-400">
                  No Image
                </div>
              )}
              {uploadedImageUrl && (
                <button
                  id="zoom-uploaded-image-btn"
                  onClick={() => setIsZoomOpen(true)}
                  className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-lg bg-stone-900/80 px-2.5 py-1 text-[11px] font-medium text-white shadow-md backdrop-blur-xs opacity-0 transition-opacity group-hover:opacity-100 hover:bg-stone-900"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>Inspect</span>
                </button>
              )}
              <div className="absolute top-2.5 left-2.5 rounded-md bg-stone-900/90 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-amber-300 uppercase shadow-xs">
                Target Reference
              </div>
            </div>
          </div>

          {/* Right Column: Identified Attributes */}
          <div className="flex-1 space-y-4">
            {/* Header / Category / Price */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700">
                  <Tag className="h-3 w-3" />
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200/70">
                  Est. {product.estimatedPriceRange}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
                  {product.styleArchetype}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                {product.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.shortSummary}
              </p>
            </div>

            {/* Grid of Key Detected Attributes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Silhouette */}
              <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 mb-1">
                  <Box className="h-3.5 w-3.5 text-stone-500" />
                  <span>Silhouette & Structure</span>
                </div>
                <p className="text-xs text-stone-600 leading-snug">
                  {product.silhouette}
                </p>
              </div>

              {/* Materials */}
              <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 mb-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-stone-500" />
                  <span>Identified Materials</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {product.materials.map((m, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-stone-700 border border-stone-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Colors and Distinctive Details */}
            <div className="space-y-2">
              {/* Color swatches */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                  <Palette className="h-3.5 w-3.5 text-stone-500" />
                  Color Palette:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.primaryColors.map((color, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-800 border border-stone-200"
                    >
                      <span className="h-2 w-2 rounded-full bg-stone-600" />
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              {/* Distinctive Features */}
              <div>
                <span className="text-xs font-semibold text-stone-700">Signature Visual Features:</span>
                <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {product.distinctiveFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 text-xs text-stone-600"
                    >
                      <Check className="h-3.5 w-3.5 text-amber-600 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Resolution Zoom Modal */}
      {isZoomOpen && uploadedImageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 p-4 backdrop-blur-xs"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsZoomOpen(false)}
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-white hover:bg-stone-800"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="max-h-[80vh] overflow-auto rounded-xl bg-stone-50 p-4">
              <img
                src={uploadedImageUrl}
                alt="Target product high resolution view"
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-2 text-center text-xs text-stone-500">
              {product.title} • {product.category}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
