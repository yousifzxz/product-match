import React from "react";
import { Sparkles, RefreshCw, Layers } from "lucide-react";

interface NavbarProps {
  hasResult: boolean;
  onReset: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ hasResult, onReset }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-stone-50 shadow-sm">
            <Layers className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-stone-900">
                Visual Product Matcher
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200/60">
                <Sparkles className="h-3 w-3" />
                AI Visual Diff
              </span>
            </div>
            <p className="text-xs text-stone-500">
              Discover visually similar market alternatives with granular difference analysis
            </p>
          </div>
        </div>

        {hasResult && (
          <button
            id="reset-analysis-btn"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 shadow-xs hover:bg-stone-50 hover:text-stone-900 active:scale-[0.98] transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Upload New Image</span>
          </button>
        )}
      </div>
    </header>
  );
};
