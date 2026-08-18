import React, { useState } from "react";
import { AlternativeProduct } from "../types";
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  Columns,
  Tag,
  Shield,
  Box,
  Compass,
  Palette,
  ExternalLink,
  ShoppingCart,
  Store,
  Maximize2,
  X
} from "lucide-react";

interface AlternativeProductCardProps {
  product: AlternativeProduct;
  onCompare: (product: AlternativeProduct) => void;
  index: number;
}

export const AlternativeProductCard: React.FC<AlternativeProductCardProps> = ({
  product,
  onCompare,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isImgZoomOpen, setIsImgZoomOpen] = useState(false);

  // Badge category color scheme mapping
  const getBadgeStyle = (category: string) => {
    switch (category) {
      case "material":
        return "bg-amber-50 text-amber-900 border-amber-200/90";
      case "hardware":
        return "bg-blue-50 text-blue-900 border-blue-200/90";
      case "silhouette":
        return "bg-indigo-50 text-indigo-900 border-indigo-200/90";
      case "function":
        return "bg-emerald-50 text-emerald-900 border-emerald-200/90";
      case "color":
        return "bg-slate-100 text-slate-800 border-slate-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const getPriceTierBadge = () => {
    switch (product.priceTier) {
      case "budget":
        return {
          label: "Budget Alternative",
          style: "bg-emerald-50 text-emerald-800 border-emerald-200",
        };
      case "premium":
        return {
          label: "Premium Upgrade",
          style: "bg-purple-50 text-purple-800 border-purple-200",
        };
      case "similar":
      default:
        return {
          label: "Similar Price Bracket",
          style: "bg-indigo-50 text-indigo-800 border-indigo-200",
        };
    }
  };

  const priceTierInfo = getPriceTierBadge();

  return (
    <>
      <div
        id={`alternative-card-${product.id}`}
        className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-md"
      >
        <div className="space-y-4">
          {/* Top Header Row: Match score pill & Price badge */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 items-center justify-center rounded-lg bg-slate-900 px-2.5 text-xs font-bold text-amber-400 shadow-2xs">
                {product.similarityScore}% Match
              </span>
              <span
                className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold border ${priceTierInfo.style}`}
              >
                {priceTierInfo.label}
              </span>
            </div>

            <div className="text-right">
              <div className="text-base font-extrabold text-slate-900">
                {product.estimatedPrice}
              </div>
            </div>
          </div>

          {/* Product Image & Title Section */}
          <div className="flex gap-3.5 items-start">
            {/* Product Image Thumbnail */}
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 group/img">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover/img:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400 text-xs">
                  Photo
                </div>
              )}
              {product.imageUrl && (
                <button
                  onClick={() => setIsImgZoomOpen(true)}
                  className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-slate-900/80 text-white opacity-0 transition-opacity group-hover/img:opacity-100 hover:bg-slate-900"
                  title="Inspect photo in full size"
                >
                  <Maximize2 className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Title & Brand/Style Archetype */}
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block truncate">
                {product.brandOrStyleVibe}
              </span>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-snug mt-0.5">
                {product.title}
              </h3>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                {product.matchHighlights[0] || "Contemporary market alternative with visually matching silhouette."}
              </p>
            </div>
          </div>

          {/* Key Difference Badges */}
          <div className="space-y-1.5 pt-1">
            <span className="text-xs font-bold text-slate-700 block">
              Key Differences vs Target:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {product.keyDifferenceBadges.map((badge, i) => (
                <div
                  key={i}
                  title={badge.summary}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium cursor-help shadow-2xs ${getBadgeStyle(
                    badge.category
                  )}`}
                >
                  <span className="font-semibold capitalize text-[10px] text-slate-500">
                    {badge.category}:
                  </span>
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Multiple Purchase Links & Live Store Prices */}
          <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-200/90 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Store className="h-3.5 w-3.5 text-indigo-600" />
                Buy Online ({product.buyLinks?.length || 0} Stores):
              </span>
              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                In Stock & Verified
              </span>
            </div>

            {/* List of Store Links with Prices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {product.buyLinks?.map((store, idx) => (
                <a
                  key={idx}
                  id={`buy-link-${product.id}-${idx}`}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/store flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-600 hover:bg-indigo-50/50 hover:text-indigo-950 transition-all shadow-2xs"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <ShoppingCart className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover/store:text-indigo-600" />
                    <span className="truncate text-xs font-bold">{store.storeName}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 ml-1.5">
                    <span className="text-xs font-extrabold text-indigo-600">
                      {store.price}
                    </span>
                    <ExternalLink className="h-3 w-3 text-slate-400 group-hover/store:text-indigo-600" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Expandable Detailed Comparative Diff Breakdown */}
          {isExpanded && (
            <div className="mt-3 space-y-3 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 text-xs text-slate-700 transition-all">
              <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                Full Comparative Breakdown
              </h4>

              <div className="space-y-2 divide-y divide-slate-200/70">
                <div className="pt-1.5 flex items-start gap-2">
                  <Shield className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">Materials:</strong>{" "}
                    <span className="text-slate-600">{product.differences.materials}</span>
                  </div>
                </div>

                <div className="pt-1.5 flex items-start gap-2">
                  <Tag className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">Hardware & Accents:</strong>{" "}
                    <span className="text-slate-600">{product.differences.hardwareAndAccents}</span>
                  </div>
                </div>

                <div className="pt-1.5 flex items-start gap-2">
                  <Box className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">Silhouette & Geometry:</strong>{" "}
                    <span className="text-slate-600">{product.differences.silhouetteAndDimensions}</span>
                  </div>
                </div>

                <div className="pt-1.5 flex items-start gap-2">
                  <Compass className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">Utility & Ergonomics:</strong>{" "}
                    <span className="text-slate-600">{product.differences.functionalAndErgonomics}</span>
                  </div>
                </div>

                <div className="pt-1.5 flex items-start gap-2">
                  <Palette className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-slate-900">Color & Finish:</strong>{" "}
                    <span className="text-slate-600">{product.differences.colorOrPattern}</span>
                  </div>
                </div>
              </div>

              {/* Pros and Tradeoffs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <div className="rounded-lg bg-emerald-50/80 p-2.5 border border-emerald-200/60">
                  <span className="text-[11px] font-bold text-emerald-900 block mb-1">
                    Advantages:
                  </span>
                  <ul className="space-y-1 text-[11px] text-emerald-800">
                    {product.prosVsUploaded.map((pro, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-emerald-600 font-bold">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-slate-100/90 p-2.5 border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-900 block mb-1">
                    Tradeoffs vs Target:
                  </span>
                  <ul className="space-y-1 text-[11px] text-slate-700">
                    {product.tradeoffsVsUploaded.map((tr, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-slate-500 font-bold">•</span>
                        <span>{tr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            id={`toggle-diff-details-btn-${product.id}`}
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Hide Details</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Detailed Differences</span>
              </>
            )}
          </button>

          <button
            id={`compare-side-by-side-btn-${product.id}`}
            onClick={() => onCompare(product)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-400 active:scale-[0.98] transition-all"
          >
            <Columns className="h-3.5 w-3.5 text-slate-500" />
            <span>Compare Side-by-Side</span>
          </button>
        </div>
      </div>

      {/* Image Inspection Zoom Modal */}
      {isImgZoomOpen && product.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-xs"
          onClick={() => setIsImgZoomOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsImgZoomOpen(false)}
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="max-h-[75vh] overflow-auto rounded-xl bg-slate-100 p-2">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="mx-auto max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{product.title}</h4>
                <p className="text-xs text-slate-500">{product.brandOrStyleVibe} • Est. {product.estimatedPrice}</p>
              </div>
              {product.buyLinks?.[0] && (
                <a
                  href={product.buyLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>Buy on {product.buyLinks[0].storeName}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
