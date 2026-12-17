import { useDebouncedInput } from "@/hooks/useDebouncedInput";
import { parsePrice } from "@/lib/catalogParams";

// One price box. Debounced like the search, otherwise typing "100" would
// filter by 1, then 10, then 100. `...props` passes any extra props, such as
// aria-invalid, on to the input.
function PriceInput({ id, label, price, onPriceChange, ...props }) {
  // An input can't show null, so "no limit" becomes an empty box.
  const inputProps = useDebouncedInput(price ?? "", (text) =>
    onPriceChange(parsePrice(text)),
  );

  return (
    // min-w-0 lets the two boxes shrink to share the row equally.
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="mb-1 block text-sm text-gray-700">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min="0"
        step="any" // allows decimals such as 9.99
        className="h-11 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900"
        {...props}
        {...inputProps}
      />
    </div>
  );
}

export default function PriceFilter({ minPrice, maxPrice, onFiltersChange }) {
  const isRangeInvalid =
    minPrice !== null && maxPrice !== null && minPrice > maxPrice;

  // Tells screen readers that the boxes are wrong and which text says why.
  const errorProps = isRangeInvalid
    ? { "aria-invalid": true, "aria-describedby": "price-error" }
    : {};

  return (
    <fieldset>
      <legend className="mb-1 font-medium text-gray-900">Price ($)</legend>
      <div className="flex gap-3">
        <PriceInput
          id="min-price"
          label="Min"
          price={minPrice}
          onPriceChange={(price) => onFiltersChange({ minPrice: price })}
          {...errorProps}
        />
        <PriceInput
          id="max-price"
          label="Max"
          price={maxPrice}
          onPriceChange={(price) => onFiltersChange({ maxPrice: price })}
          {...errorProps}
        />
      </div>
      {isRangeInvalid && (
        <p id="price-error" role="alert" className="mt-2 text-sm text-red-700">
          Min price can&apos;t be higher than max price.
        </p>
      )}
    </fieldset>
  );
}
