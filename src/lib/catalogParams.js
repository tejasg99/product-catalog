// Converts between the URL's query string and the filters object used by
// filterAndSort(). Example of a full URL:
// /?q=phone&category=laptops&category=beauty&min=10&max=500&sort=price-asc

// "12.5" -> 12.5. Anything that isn't a usable price -> null (no limit).
export function parsePrice(text) {
  // Number("") is 0, so an empty value has to be handled first.
  if (text === null || text.trim() === "") return null;

  const price = Number(text); // NaN for text like "abc"
  return Number.isFinite(price) && price >= 0 ? price : null;
}

// Query string -> filters. Anyone can edit a URL, so bad values fall back to
// "no filter" instead of causing an error.
export function parseFilters(searchParams) {
  return {
    search: searchParams.get("q") ?? "",
    // getAll() because the same key can appear many times. The Set removes
    // duplicates.
    categories: [...new Set(searchParams.getAll("category"))],
    minPrice: parsePrice(searchParams.get("min")),
    maxPrice: parsePrice(searchParams.get("max")),
    sort: searchParams.get("sort") ?? "",
  };
}

// Filters -> query string. Unused filters are left out to keep links short.
// URLSearchParams also escapes special characters such as & and spaces.
export function buildQueryString(filters) {
  const params = new URLSearchParams();
  const search = filters.search.trim();

  if (search) params.set("q", search);
  filters.categories.forEach((category) => params.append("category", category));
  if (filters.minPrice !== null) params.set("min", filters.minPrice);
  if (filters.maxPrice !== null) params.set("max", filters.maxPrice);
  if (filters.sort) params.set("sort", filters.sort);

  return params.toString();
}
