import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { items, addItem } = useCart();

  const quantity = items.find((item) => item.id === product.id)?.quantity ?? 0;
  const isOutOfStock = product.stock < 1;
  const isLimitReached = quantity >= product.stock;

  let label = "Add to cart";
  if (isOutOfStock) label = "Out of stock";
  else if (isLimitReached) label = `Max in cart (${quantity})`;
  else if (quantity > 0) label = `Add to cart (${quantity})`;

  return (
    <button
      type="button"
      // Every card has this button, so screen readers also get the title.
      aria-label={`${label}: ${product.title}`}
      // Not `disabled`: that would drop keyboard focus the moment the last one
      // is added. Pressing it does nothing, because the reducer checks stock.
      aria-disabled={isLimitReached} // also true when the stock is 0
      onClick={() => addItem(product)}
      className="mt-3 min-h-11 w-full cursor-pointer rounded-md bg-gray-900 px-2 py-2 text-sm font-medium text-white hover:bg-gray-700 aria-disabled:cursor-not-allowed aria-disabled:bg-gray-200 aria-disabled:text-gray-600"
    >
      {label}
    </button>
  );
}
