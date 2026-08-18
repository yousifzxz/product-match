import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, Image as ImageIcon, Sparkles, ArrowRight, X, AlertCircle } from "lucide-react";
import { SAMPLE_PRODUCTS } from "../data/sampleProducts";
import { SampleProductItem } from "../types";

interface UploadSectionProps {
  onAnalyze: (base64Data: string, mimeType: string) => void;
  isLoading: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onAnalyze, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFileMime, setSelectedFileMime] = useState<string>("image/jpeg");
  const [selectedBase64, setSelectedBase64] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clipboard paste listener
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          if (file) processFile(file);
          break;
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  const processFile = (file: File) => {
    setErrorMessage(null);
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPEG, PNG, WEBP, HEIC).");
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setErrorMessage("Image file is too large (max 25MB).");
      return;
    }

    setSelectedFileMime(file.type);
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setPreviewUrl(result);
      setSelectedBase64(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleSelectSample = async (sample: SampleProductItem) => {
    setErrorMessage(null);
    try {
      // Fetch image and convert to base64
      const response = await fetch(sample.imageUrl);
      const blob = await response.blob();
      setSelectedFileMime(blob.type || "image/jpeg");

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreviewUrl(base64);
        setSelectedBase64(base64);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error("Error loading sample image:", err);
      // Fallback
      setPreviewUrl(sample.imageUrl);
      setSelectedBase64(sample.imageUrl);
    }
  };

  const handleClearPreview = () => {
    setPreviewUrl(null);
    setSelectedBase64(null);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStartAnalysis = () => {
    if (!selectedBase64) return;
    onAnalyze(selectedBase64, selectedFileMime);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Introduction text */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
          Find visually similar products & difference breakdowns
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto">
          Upload any product photo — from luxury bags and watches to footwear and designer goods.
          Gemini extracts the exact silhouette, hardware, and materials to compare 3 to 5 realistic market alternatives.
        </p>
      </div>

      {/* Main Upload Dropzone */}
      <div className="relative">
        <input
          ref={fileInputRef}
          type="file"
          id="product-image-upload-input"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={isLoading}
        />

        {!previewUrl ? (
          <div
            id="upload-dropzone"
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all duration-200 cursor-pointer bg-white ${
              dragActive
                ? "border-stone-900 bg-stone-50/80 scale-[1.005]"
                : "border-stone-300/90 hover:border-stone-400 hover:bg-stone-50/50"
            }`}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-100 text-stone-700 transition-transform group-hover:scale-105 group-hover:bg-stone-200/80">
              <UploadCloud className="h-8 w-8 text-stone-700" />
            </div>

            <div className="mt-4 space-y-1.5">
              <p className="text-base font-semibold text-stone-800">
                Click to browse or drag and drop your product photo
              </p>
              <p className="text-xs text-stone-500">
                Supports JPG, PNG, WEBP, HEIC up to 25MB • You can also press <kbd className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[11px] text-stone-600 border border-stone-200">Ctrl+V</kbd> to paste
              </p>
            </div>

            <div className="mt-6">
              <span className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all group-hover:bg-stone-800">
                <ImageIcon className="h-4 w-4" />
                Select Photo from Device
              </span>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Preview Thumbnail */}
              <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                <img
                  src={previewUrl}
                  alt="Selected product preview"
                  className="h-full w-full object-contain p-2"
                />
                <button
                  id="clear-selected-image-btn"
                  onClick={handleClearPreview}
                  disabled={isLoading}
                  className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-stone-900/80 text-white hover:bg-stone-900 transition-all shadow-md"
                  title="Remove image"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Ready to Analyze Details */}
              <div className="flex-1 text-center sm:text-left space-y-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                    Photo Loaded & Ready
                  </div>
                  <h3 className="text-lg font-bold text-stone-900">
                    Ready to scan visual features
                  </h3>
                  <p className="text-xs text-stone-600">
                    Gemini will extract silhouettes, materials, hardware, and identify 3-5 visually similar market products with side-by-side differences.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <button
                    id="trigger-analyze-btn"
                    onClick={handleStartAnalysis}
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-stone-800 active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    <span>Find Visually Similar Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    id="choose-different-image-btn"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-all"
                  >
                    Choose Different Image
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-xs font-medium text-red-800 border border-red-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Quick Try Sample Presets */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Or test instantly with curated sample products
          </h2>
          <span className="text-xs text-stone-400">1-click demo</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {SAMPLE_PRODUCTS.map((sample) => (
            <button
              key={sample.id}
              id={`sample-btn-${sample.id}`}
              onClick={() => handleSelectSample(sample)}
              disabled={isLoading}
              className="group relative flex flex-col items-center rounded-xl border border-stone-200/90 bg-white p-3 text-left transition-all hover:border-stone-400 hover:shadow-md active:scale-[0.98] disabled:opacity-50"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-stone-100 mb-2.5">
                <img
                  src={sample.thumbnailUrl}
                  alt={sample.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="w-full">
                <p className="text-[11px] font-semibold text-stone-900 truncate">
                  {sample.title}
                </p>
                <p className="text-[10px] text-stone-500 truncate">
                  {sample.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
