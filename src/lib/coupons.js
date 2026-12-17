// Every coupon the shop accepts, by code. Supporting another one only takes a
// new line here. A Map for the same reason as in catalog.js: the code is typed
// by the user, and a Map returns undefined for anything it doesn't know.
const COUPONS = new Map([
  ["SAVE10", { code: "SAVE10", percentOff: 10, minSubtotal: 500 }],
]);

// Returns the coupon, or undefined if there is none with this code.
// " save10 " works too: spaces around the code and letter case don't matter.
export function findCoupon(code) {
  return COUPONS.get(code.trim().toUpperCase());
}
