// Only ask for the fields we use. Without this the API also sends reviews,
// descriptions and more, and takes about twice as long to answer.
// `id` is always included, so it doesn't need to be listed.
const FIELDS = "title,price,rating,category,stock,thumbnail";
const PRODUCTS_URL = `https://dummyjson.com/products?limit=100&select=${FIELDS}`;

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
