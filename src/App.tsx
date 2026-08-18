/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { UploadSection } from "./components/UploadSection";
import { AnalysisLoading } from "./components/AnalysisLoading";
import { CoreProductCard } from "./components/CoreProductCard";
import { FiltersAndSort } from "./components/FiltersAndSort";
import { AlternativeProductCard } from "./components/AlternativeProductCard";
import { SideBySideComparisonModal } from "./components/SideBySideComparisonModal";
import { AnalysisResult, FilterTier, SortOption, AlternativeProduct } from "./types";
import { Sparkles, AlertCircle, RefreshCw, Layers, ArrowLeft } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [currentImageBase64, setCurrentImageBase64] = useState<string | null>(null);
  const [currentMimeType, setCurrentMimeType] = useState<string>("image/jpeg");

  // Filters & Sorting state
  const [filterTier, setFilterTier] = useState<FilterTier>("all");
  const [sortOption, setSortOption] = useState<SortOption>("similarity-desc");

  // Side-by-side comparison modal state
  const [comparisonTarget, setComparisonTarget] = useState<AlternativeProduct | null>(null);

  const handleAnalyze = async (base64Data: string, mimeType: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    setCurrentImageBase64(base64Data);
    setCurrentMimeType(mimeType);

    try {
      const response = await fetch("/api/analyze-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: base64Data, mimeType }),
      });

      if (!response.ok) {
        const errorJson = await response.json().catch(() => ({}));
        throw new Error(errorJson.error || `Server responded with status ${response.status}`);
      }

      const data: AnalysisResult = await response.json();
      if (!data.coreProduct || !data.alternatives || data.alternatives.length === 0) {
        throw new Error("Could not identify product or find similar alternatives. Please try another image.");
      }

      setAnalysisResult(data);
      // Reset filter on new analysis
      setFilterTier("all");
      setSortOption("similarity-desc");
    } catch (err: any) {
      console.error("Analysis failure:", err);
      setErrorMessage(err.message || "Failed to analyze image. The AI service is currently busy; please click Retry.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (currentImageBase64) {
      handleAnalyze(currentImageBase64, currentMimeType);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setCurrentImageBase64(null);
    setErrorMessage(null);
    setComparisonTarget(null);
  };

  // Filter and Sort alternatives
  const getProcessedAlternatives = (): AlternativeProduct[] => {
    if (!analysisResult) return [];

    let list = [...analysisResult.alternatives];

    // Filter by tier
    if (filterTier !== "all") {
      list = list.filter((alt) => alt.priceTier === filterTier);
    }

    // Sort
    list.sort((a, b) => {
      if (sortOption === "similarity-desc") {
        return b.similarityScore - a.similarityScore;
      }
      if (sortOption === "price-asc") {
        return (a.estimatedPriceValue || 0) - (b.estimatedPriceValue || 0);
      }
      if (sortOption === "price-desc") {
        return (b.estimatedPriceValue || 0) - (a.estimatedPriceValue || 0);
      }
      return 0;
    });

    return list;
  };

  const processedAlternatives = getProcessedAlternatives();

  return (
    <div className="min-h-screen bg-stone-100/60 text-stone-900 flex flex-col font-sans antialiased selection:bg-stone-900 selection:text-amber-400">
      {/* Sticky Top Navigation */}
      <Navbar hasResult={!!analysisResult} onReset={handleReset} />

      {/* Main Content View */}
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Error Notification */}
        {errorMessage && (
          <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl bg-red-50 p-4 border border-red-200 text-red-900 shadow-xs max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
              <div className="flex-1 text-xs">
                <strong className="font-semibold block text-red-950">Analysis Unavailable</strong>
                <p className="mt-0.5">{errorMessage}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-center">
              {currentImageBase64 && (
                <button
                  id="retry-analysis-btn"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 active:scale-95 transition-all shadow-2xs"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
              )}
              <button
                onClick={() => setErrorMessage(null)}
                className="text-xs font-semibold px-2.5 py-1.5 text-red-700 hover:text-red-900"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* State 1: Upload View */}
        {!analysisResult && !isLoading && (
          <div className="py-4">
            <UploadSection onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
        )}

        {/* State 2: Analysis Loading State */}
        {isLoading && (
          <AnalysisLoading previewUrl={currentImageBase64} />
        )}

        {/* State 3: Results Dashboard */}
        {analysisResult && !isLoading && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Top Bar with Back Button */}
            <div className="flex items-center justify-between">
              <button
                id="back-to-upload-btn"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Upload a different image</span>
              </button>

              <div className="flex items-center gap-2 text-xs text-stone-500">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Visual Analysis Generated by Gemini 3.7</span>
              </div>
            </div>

            {/* Section 1: Identified Target Product Card */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Target Product Identification & Attribute Extraction
                </h2>
              </div>
              <CoreProductCard
                product={analysisResult.coreProduct}
                uploadedImageUrl={currentImageBase64}
              />
            </section>

            {/* Section 2: Filter & Sort Controls */}
            <section className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Visually Similar Market Alternatives & Differential Analysis
                </h2>
              </div>

              <FiltersAndSort
                currentTier={filterTier}
                onSelectTier={setFilterTier}
                currentSort={sortOption}
                onSelectSort={setSortOption}
                totalCount={analysisResult.alternatives.length}
                filteredCount={processedAlternatives.length}
              />

              {/* Alternatives Product Cards Grid */}
              {processedAlternatives.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {processedAlternatives.map((alt, index) => (
                    <AlternativeProductCard
                      key={alt.id || index}
                      product={alt}
                      index={index}
                      onCompare={(item) => setComparisonTarget(item)}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center space-y-3 shadow-xs">
                  <Layers className="h-8 w-8 text-stone-400 mx-auto" />
                  <h3 className="text-base font-semibold text-stone-800">
                    No alternatives in this price bracket
                  </h3>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto">
                    Try selecting "All Matches" to see all 3 to 5 visually similar products identified by Gemini.
                  </p>
                  <button
                    onClick={() => setFilterTier("all")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800"
                  >
                    Show All Matches
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Side-by-Side Comparative Modal */}
      {analysisResult && (
        <SideBySideComparisonModal
          coreProduct={analysisResult.coreProduct}
          alternative={comparisonTarget}
          uploadedImageUrl={currentImageBase64}
          onClose={() => setComparisonTarget(null)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200/80 bg-white py-6 mt-12 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Visual Product Matcher • Intelligent Catalog & Attribute Diff Engine</span>
          <span className="text-stone-400">Powered by Gemini Multimodal Vision API</span>
        </div>
      </footer>
    </div>
  );
}
