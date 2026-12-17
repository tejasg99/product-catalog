// All the rules for changing the cart. A reducer takes the current state and
// an action that says what happened, and returns the new state. It never
// changes the old state: React compares the two to know if it must re-render.

import { calculateSubtotal } from "./cart";
import { findCoupon } from "./coupons";
import { formatPrice } from "./format";

export const initialCart = {
  items: [], // { id, title, price, thumbnail, stock, quantity }
  couponCode: null, // the applied coupon, e.g. "SAVE10"
  couponMessage: "", // why a coupon was refused or removed
  isLoaded: false, // true once the saved cart has been read
};

// Keeps a quantity between 1 and the stock.
function clampQuantity(quantity, stock) {
  return Math.min(Math.max(quantity, 1), stock);
}

function addItem(items, product) {
  if (product.stock < 1) return items;

  const existingItem = items.find((item) => item.id === product.id);

  // Copy only what the cart needs. The stock is kept so the cart page can
  // limit the quantity without loading the products again.
  const newItem = {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    stock: product.stock,
    quantity: clampQuantity((existingItem?.quantity ?? 0) + 1, product.stock),
  };

  return existingItem
    ? items.map((item) => (item.id === product.id ? newItem : item))
    : [...items, newItem];
}

function setQuantity(items, id, quantity) {
  return items.map((item) =>
    item.id === id
      ? { ...item, quantity: clampQuantity(quantity, item.stock) }
      : item,
  );
}

// Must run after every change to the items, because a smaller cart may no
// longer qualify for the coupon that was applied earlier.
function recheckCoupon(state) {
  // Nothing left to discount, so start fresh.
  if (state.items.length === 0) {
    return { ...state, couponCode: null, couponMessage: "" };
  }

  if (state.couponCode === null) return state;

  const { code, minSubtotal } = findCoupon(state.couponCode);
  if (calculateSubtotal(state.items) >= minSubtotal) return state;

  return {
    ...state,
    couponCode: null,
    couponMessage: `${code} was removed because your subtotal dropped below ${formatPrice(minSubtotal)}.`,
  };
}

function applyCoupon(state, typedCode) {
  if (typedCode.trim() === "") {
    return { ...state, couponMessage: "Enter a coupon code." };
  }

  const coupon = findCoupon(typedCode);
  if (!coupon) {
    return { ...state, couponMessage: "This coupon code isn't valid." };
  }

  // Exactly the minimum is enough, so this is < and not <=.
  if (calculateSubtotal(state.items) < coupon.minSubtotal) {
    return {
      ...state,
      couponMessage: `${coupon.code} needs a subtotal of at least ${formatPrice(coupon.minSubtotal)}.`,
    };
  }

  return { ...state, couponCode: coupon.code, couponMessage: "" };
}

export function cartReducer(state, action) {
  switch (action.type) {
    // The cart saved by an earlier visit has been read.
    case "load":
      return recheckCoupon({
        ...state,
        items: action.items,
        couponCode: action.couponCode,
        isLoaded: true,
      });

    case "addItem":
      return recheckCoupon({
        ...state,
        items: addItem(state.items, action.product),
      });

    case "setQuantity":
      return recheckCoupon({
        ...state,
        items: setQuantity(state.items, action.id, action.quantity),
      });

    case "removeItem":
      return recheckCoupon({
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      });

    case "applyCoupon":
      return applyCoupon(state, action.code);

    case "removeCoupon":
      return { ...state, couponCode: null, couponMessage: "" };

    // Only reachable through a typo in our own code, so fail loudly.
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}
