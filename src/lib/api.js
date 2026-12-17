const PRODUCTS_URL = "https://dummyjson.com/products?limit=100";

// Fetches the product list. Throws if anything goes wrong, so the caller
// decides how to show the error. `signal` lets the caller cancel the request.
export async function fetchProducts(signal) {
  const response = await fetch(PRODUCTS_URL, { signal });

  // fetch() only rejects on network failures. A 404 or 500 still counts as a
  // successful fetch, so we have to check the status ourselves.
  if (!response.ok) {
    throw new Error(`Products request failed with status ${response.status}`);
  }

  // The API wraps the list: { products: [...], total, skip, limit }
  const data = await response.json();
  return data.products;
}
