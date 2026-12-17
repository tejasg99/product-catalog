"use client";

import { useSearchParams } from "next/navigation";
import { buildQueryString, parseFilters } from "@/lib/catalogParams";

// Reads the address bar directly. It changes immediately, while the `filters`
// returned by the hook below wait for the next render, so two quick changes
// in a row could otherwise undo each other.
function readCurrentFilters() {
  return parseFilters(new URLSearchParams(window.location.search));
}

// Changes only the given filters and keeps the rest.
// Example: updateFilters({ search: "phone" })
function updateFilters(changes) {
  const query = buildQueryString({ ...readCurrentFilters(), ...changes });

  // replaceState changes the URL without reloading the page or asking the
  // server for anything. It also adds no history entry, so the Back button
  // leaves the page instead of stepping back through every search.
  window.history.replaceState(
    null,
    "",
    query ? `?${query}` : window.location.pathname,
  );
}

// Selects the category, or removes it if it was already selected.
function toggleCategory(category) {
  const { categories } = readCurrentFilters();

  updateFilters({
    categories: categories.includes(category)
      ? categories.filter((selected) => selected !== category)
      : [...categories, category],
  });
}

// Sorting is kept on purpose: it never hides any products.
function clearFilters() {
  updateFilters({ search: "", categories: [], minPrice: null, maxPrice: null });
}

// The URL is the only place the filters are stored. We read them from it on
// every render and write changes back to it, so there is no second copy in
// React state that could get out of sync.
export function useCatalogParams() {
  // Re-renders the component whenever the query string changes.
  const filters = parseFilters(useSearchParams());

  return { filters, updateFilters, toggleCategory, clearFilters };
}
