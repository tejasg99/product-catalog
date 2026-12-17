import { useState } from "react";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";

// A sidebar on desktop. On smaller screens it is folded behind a "Filters"
// button, so it doesn't push the products down the page.
export default function FilterPanel({
  categories,
  filters,
  onFiltersChange,
  onToggleCategory,
  onClear,
}) {
  // Only matters on small screens. It isn't in the URL because it is about
  // this visitor's screen, not about which products are shown.
  const [isOpen, setIsOpen] = useState(false);

  // Shown on the button, so hidden filters aren't forgotten. `true` counts as
  // 1 and `false` as 0 when added to a number.
  const activeCount =
    filters.categories.length +
    (filters.minPrice !== null) +
    (filters.maxPrice !== null);

  return (
    <div className="mb-6 lg:mb-0 lg:w-56 lg:shrink-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="filter-panel"
        onClick={() => setIsOpen(!isOpen)}
        className="h-11 w-full cursor-pointer rounded-md border border-gray-400 bg-white px-4 font-medium text-gray-900 hover:bg-gray-100 lg:hidden"
      >
        {isOpen ? "Hide filters" : "Show filters"}
        {activeCount > 0 && ` (${activeCount} active)`}
      </button>

      {/* lg:block wins on desktop, so the panel is always visible there. */}
      <div
        id="filter-panel"
        className={`${isOpen ? "block" : "hidden"} mt-4 space-y-6 lg:mt-0 lg:block`}
      >
        <PriceFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onFiltersChange={onFiltersChange}
        />
        <CategoryFilter
          categories={categories}
          selectedCategories={filters.categories}
          onToggleCategory={onToggleCategory}
        />
        <button
          type="button"
          onClick={onClear}
          className="h-11 w-full cursor-pointer rounded-md border border-gray-400 bg-white px-4 font-medium text-gray-900 hover:bg-gray-100"
        >
          Clear search and filters
        </button>
      </div>
    </div>
  );
}
