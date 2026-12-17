// Runs in the browser because the hooks below need state and effects.
"use client";

import ErrorMessage from "@/components/ui/ErrorMessage";
import { useCatalogParams } from "@/hooks/useCatalogParams";
import { useProducts } from "@/hooks/useProducts";
import { filterAndSort, getCategories } from "@/lib/catalog";
import { focusPageTitle } from "@/lib/focus";
import CatalogSkeleton from "./CatalogSkeleton";
import FilterPanel from "./FilterPanel";
import NoResults from "./NoResults";
import ProductGrid from "./ProductGrid";
import SearchInput from "./SearchInput";
import SortSelect from "./SortSelect";

// Connects the data (products from the API, filters from the URL) to the UI.
// The components below it only display what they are given.
export default function Catalog() {
  const { products, status, retry } = useProducts();
  const { filters, updateFilters, toggleCategory, clearFilters } =
    useCatalogParams();

  if (status === "loading") {
    return <CatalogSkeleton />;
  }

  if (status === "error") {
    return (
      <ErrorMessage
        title="We couldn't load the products"
        message="Check your internet connection and try again."
        onRetry={() => {
          retry();
          focusPageTitle(); // the retry button is about to disappear
        }}
      />
    );
  }

  const categories = getCategories(products);

  // Ignore categories from the URL that don't exist. They have no checkbox,
  // so the user would see no products and have no way to tell why.
  const validFilters = {
    ...filters,
    categories: filters.categories.filter((category) =>
      categories.includes(category),
    ),
  };

  // Calculated on every render instead of being stored in state, so it always
  // matches the URL. With 100 products this is fast enough not to need useMemo.
  const visibleProducts = filterAndSort(products, validFilters);

  return (
    <>
      <div className="mb-4 flex flex-col gap-4 sm:mb-6 sm:flex-row">
        <div className="sm:flex-1">
          <SearchInput
            search={filters.search}
            onSearchChange={(search) => updateFilters({ search })}
          />
        </div>
        <div className="sm:w-56">
          <SortSelect
            sort={filters.sort}
            onSortChange={(sort) => updateFilters({ sort })}
          />
        </div>
      </div>

      <div className="lg:flex lg:items-start lg:gap-8">
        <FilterPanel
          categories={categories}
          filters={validFilters}
          onFiltersChange={updateFilters}
          onToggleCategory={toggleCategory}
          onClear={clearFilters}
        />

        <div className="lg:min-w-0 lg:flex-1">
          {/* role="status" makes screen readers announce the new number
              whenever the filters change. */}
          <p role="status" className="mb-4 text-gray-700">
            {visibleProducts.length}{" "}
            {visibleProducts.length === 1 ? "product" : "products"}
          </p>

          {visibleProducts.length > 0 ? (
            <ProductGrid products={visibleProducts} />
          ) : (
            <NoResults
              onClear={() => {
                clearFilters();
                focusPageTitle(); // the clear button is about to disappear
              }}
            />
          )}
        </div>
      </div>
    </>
  );
}
