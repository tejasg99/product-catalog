// Pure functions that calculate numbers from the cart. The results are never
// stored anywhere, so they can't go out of date.

import { findCoupon } from "./coupons";

// Money is added up in whole cents, because decimals aren't exact in
// JavaScript: 0.1 + 0.2 gives 0.30000000000000004. Math.round is needed
// because the conversion has the same problem: 19.99 * 100 is
// 1998.9999999999998.
function toCents(price) {
  return Math.round(price * 100);
}

function calculateSubtotalCents(items) {
  return items.reduce(
    (sum, item) => sum + toCents(item.price) * item.quantity,
    0,
  );
}

// The price of all items before any discount, in dollars.
export function calculateSubtotal(items) {
  return calculateSubtotalCents(items) / 100;
}

// The price of one cart line, e.g. 3 x $19.99, in dollars.
export function calculateLineTotal(item) {
  return calculateSubtotal([item]);
}

// Everything the order summary shows, in dollars. couponCode is null when no
// coupon is applied. The reducer makes sure an applied coupon is allowed, so
// the minimum isn't checked again here.
export function calculateTotals(items, couponCode) {
  const subtotalCents = calculateSubtotalCents(items);
  const percentOff = couponCode ? findCoupon(couponCode).percentOff : 0;

  // 10% of $500.55 is $50.055, so the discount is rounded to a whole cent.
  const discountCents = Math.round((subtotalCents * percentOff) / 100);

  return {
    subtotal: subtotalCents / 100,
    discount: discountCents / 100,
    total: (subtotalCents - discountCents) / 100,
  };
}

// 2 phones and 1 lamp -> 3
export function countItems(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
