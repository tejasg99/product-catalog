// The API returns plain numbers and gives no currency, so we assume US dollars.
// Created once here because building a formatter for every card is wasteful.
const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// 1999.9 -> "$1,999.90"
export function formatPrice(price) {
  return priceFormatter.format(price);
}

// "mens-shirts" -> "Mens shirts"
export function formatCategory(category) {
  const words = category.replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
