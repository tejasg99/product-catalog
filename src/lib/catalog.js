// Pure functions for searching, filtering and sorting products.
// "Pure" means they only use their arguments and never change them, so the
// same input always gives the same output.

// How to order two products for each sort option. A negative result puts `a`
// first, a positive one puts `b` first, and 0 keeps their current order.
// This is a Map because the sort value will come from the URL, where anyone
// can type anything: a Map simply returns undefined for a name it doesn't know.
const SORT_COMPARATORS = new Map([
  ["price-asc", (a, b) => a.price - b.price],
  ["price-desc", (a, b) => b.price - a.price],
  ["rating", (a, b) => b.rating - a.rating], // highest rated first
]);

// Each "matches" function answers one question about one product. An unused
// filter always answers true, so it never hides anything.

function matchesSearch(product, search) {
  // Every string includes "", so an empty search matches every product.
  return product.title.toLowerCase().includes(search.trim().toLowerCase());
}

function matchesCategory(product, categories) {
  // Selected categories combine with OR: being in any one of them is enough.
  return categories.length === 0 || categories.includes(product.category);
}

function matchesPrice(product, minPrice, maxPrice) {
  // null means "no limit". We compare with null instead of writing
  // `!minPrice`, because 0 is a real limit and !0 is true.
  const isAboveMin = minPrice === null || product.price >= minPrice;
  const isBelowMax = maxPrice === null || product.price <= maxPrice;
  return isAboveMin && isBelowMax;
}

// Returns a new array with the products that pass every filter, in order.
//
// filters: {
//   search:     string,          "" means no search
//   categories: string[],        [] means all categories
//   minPrice:   number or null,  null means no minimum
//   maxPrice:   number or null,  null means no maximum
//   sort:       string,          a key of SORT_COMPARATORS; anything else
//                                keeps the API's original order
// }
export function filterAndSort(products, filters) {
  const { search, categories, minPrice, maxPrice, sort } = filters;

  // Different filters combine with AND: a product must pass all of them.
  const matchingProducts = products.filter(
    (product) =>
      matchesSearch(product, search) &&
      matchesCategory(product, categories) &&
      matchesPrice(product, minPrice, maxPrice),
  );

  const comparator = SORT_COMPARATORS.get(sort);
  if (!comparator) return matchingProducts;

  // sort() changes the array it is called on. That is safe here because
  // filter() already made a new array, so the original list is untouched.
  return matchingProducts.sort(comparator);
}

// Lists every category once, in alphabetical order, for the filter options.
export function getCategories(products) {
  return [...new Set(products.map((product) => product.category))].sort();
}
