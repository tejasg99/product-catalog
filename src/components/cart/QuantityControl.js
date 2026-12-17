const BUTTON_CLASSES =
  "size-11 cursor-pointer text-lg text-gray-900 hover:bg-gray-100 aria-disabled:cursor-not-allowed aria-disabled:text-gray-400 aria-disabled:hover:bg-transparent";

// The − and + buttons. They use aria-disabled instead of `disabled`, which
// would drop keyboard focus as soon as a limit is reached. They can still be
// pressed, but the reducer keeps the quantity between 1 and the stock.
export default function QuantityControl({
  title,
  quantity,
  stock,
  onQuantityChange,
}) {
  return (
    <div className="flex items-center rounded-md border border-gray-400">
      <button
        type="button"
        aria-label={`Decrease quantity of ${title}`}
        aria-disabled={quantity <= 1}
        onClick={() => onQuantityChange(quantity - 1)}
        className={BUTTON_CLASSES}
      >
        −
      </button>
      {/* tabular-nums gives every digit the same width, so the buttons don't
          move when the number changes. */}
      <span className="min-w-8 text-center text-gray-900 tabular-nums">
        <span className="sr-only">Quantity: </span>
        {quantity}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${title}`}
        aria-disabled={quantity >= stock}
        onClick={() => onQuantityChange(quantity + 1)}
        className={BUTTON_CLASSES}
      >
        +
      </button>
    </div>
  );
}
