// Saves the cart in the browser's localStorage and reads it back. Everything
// read is checked first: users can edit localStorage, and an older version of
// this app may have saved something different.

import { findCoupon } from "./coupons";

const STORAGE_KEY = "cart";

// next/image throws an error for any address that next.config.mjs doesn't
// allow, which would break the whole cart page.
const IMAGE_URL_START = "https://cdn.dummyjson.com/product-images/";

function isValidItem(item) {
  return (
    Number.isInteger(item?.id) &&
    typeof item.title === "string" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.thumbnail === "string" &&
    item.thumbnail.startsWith(IMAGE_URL_START) &&
    Number.isInteger(item.stock) &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 1 &&
    item.quantity <= item.stock
  );
}

// Returns { items, couponCode }. Bad items are skipped and the rest are kept.
export function loadCart() {
  try {
    // getItem() returns null on the first visit, and JSON.parse(null) is null.
    const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const savedItems = Array.isArray(savedCart?.items) ? savedCart.items : [];

    // Every product may appear only once, so the id is used as the Map's key.
    const itemsById = new Map(
      savedItems.filter(isValidItem).map((item) => [item.id, item]),
    );

    return {
      items: [...itemsById.values()],
      // String() because the saved value could be anything, even a number.
      couponCode: findCoupon(String(savedCart?.couponCode))?.code ?? null,
    };
  } catch (error) {
    // The text wasn't valid JSON, or the browser blocks localStorage.
    console.error("Could not load the saved cart", error);
    return { items: [], couponCode: null };
  }
}

export function saveCart({ items, couponCode }) {
  try {
    // Totals aren't saved: they are calculated from the items when needed.
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, couponCode }));
  } catch (error) {
    // Storage is full or blocked. The cart still works until the page closes.
    console.error("Could not save the cart", error);
  }
}
