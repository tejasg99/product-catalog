const BUTTON_CLASSES =
  "size-11 cursor-pointer text-lg text-gray-900 hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-400 disabled:hover:bg-transparent";

// The − and + buttons. The reducer enforces the same limits. Disabling the
// buttons here only makes the limits visible.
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
        disabled={quantity <= 1}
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
        disabled={quantity >= stock}
        onClick={() => onQuantityChange(quantity + 1)}
        className={BUTTON_CLASSES}
      >
        +
      </button>
    </div>
  );
}
