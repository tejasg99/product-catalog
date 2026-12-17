"use client";

import { useCart } from "@/context/CartContext";
import { calculateTotals } from "@/lib/cart";
import { focusPageTitle } from "@/lib/focus";
import CartItem from "./CartItem";
import CouponForm from "./CouponForm";
import EmptyCart from "./EmptyCart";
import OrderSummary from "./OrderSummary";

// Connects the cart to the UI. The components below it only display what they
// are given.
export default function Cart() {
  const {
    items,
    couponCode,
    couponMessage,
    isLoaded,
    setQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useCart();

  // The saved cart hasn't been read yet. Without this, a refresh would flash
  // "Your cart is empty" for a moment.
  if (!isLoaded) {
    return (
      <p role="status" className="text-gray-600">
        Loading your cart…
      </p>
    );
  }

  if (items.length === 0) {
    return <EmptyCart />;
  }

  // Calculated on every render instead of being stored, so the totals always
  // match the items.
  const totals = calculateTotals(items, couponCode);

  return (
    <div className="lg:flex lg:items-start lg:gap-8">
      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white lg:min-w-0 lg:flex-1">
        {items.map((item) => (
          <li key={item.id}>
            <CartItem
              item={item}
              onQuantityChange={(quantity) => setQuantity(item.id, quantity)}
              onRemove={() => {
                removeItem(item.id);
                focusPageTitle(); // this item's button is about to disappear
              }}
            />
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-6 rounded-lg border border-gray-200 bg-white p-4 sm:p-6 lg:mt-0 lg:w-96 lg:shrink-0">
        <CouponForm
          couponCode={couponCode}
          message={couponMessage}
          onApply={applyCoupon}
          onRemove={removeCoupon}
        />
        <OrderSummary totals={totals} couponCode={couponCode} />
      </div>
    </div>
  );
}
