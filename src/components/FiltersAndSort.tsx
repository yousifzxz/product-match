import React from "react";
import { FilterTier, SortOption } from "../types";
import { SlidersHorizontal, ArrowUpDown, Layers } from "lucide-react";

interface FiltersAndSortProps {
  currentTier: FilterTier;
  onSelectTier: (tier: FilterTier) => void;
  currentSort: SortOption;
  onSelectSort: (sort: SortOption) => void;
  totalCount: number;
  filteredCount: number;
}

export const FiltersAndSort: React.FC<FiltersAndSortProps> = ({
  currentTier,
  onSelectTier,
  currentSort,
  onSelectSort,
  totalCount,
  filteredCount,
}) => {
  const tiers: { id: FilterTier; label: string }[] = [
    { id: "all", label: "All Matches" },
    { id: "budget", label: "Budget-Friendly" },
    { id: "similar", label: "Similar Bracket" },
    { id: "premium", label: "Premium Tier" },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-2xs">
      {/* Tier Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-semibold text-stone-500 mr-1 flex items-center gap-1">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filter:
        </span>
        {tiers.map((t) => (
          <button
            key={t.id}
            id={`filter-tier-${t.id}`}
            onClick={() => onSelectTier(t.id)}
            className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
              currentTier === t.id
                ? "bg-stone-900 text-white shadow-xs"
                : "bg-stone-100 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Count & Sort Options */}
      <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
        <span className="text-stone-500">
          Showing <strong className="text-stone-900 font-semibold">{filteredCount}</strong> of {totalCount} alternatives
        </span>

        <div className="flex items-center gap-1.5 border-l border-stone-200 pl-3">
          <ArrowUpDown className="h-3.5 w-3.5 text-stone-500" />
          <select
            id="sort-alternatives-select"
            value={currentSort}
            onChange={(e) => onSelectSort(e.target.value as SortOption)}
            className="rounded-lg border border-stone-200 bg-white py-1 px-2 text-xs font-medium text-stone-800 focus:border-stone-900 focus:outline-hidden"
          >
            <option value="similarity-desc">Highest Match %</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};
