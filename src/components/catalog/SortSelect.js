// The values match the names in SORT_COMPARATORS (lib/catalog.js). "" means
// no sorting, which keeps the order the API sent.
const SORT_OPTIONS = [
  { value: "", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Highest rated" },
];

export default function SortSelect({ sort, onSortChange }) {
  return (
    <div>
      <label
        htmlFor="product-sort"
        className="mb-1 block text-sm font-medium text-gray-900"
      >
        Sort by
      </label>
      <select
        id="product-sort"
        value={sort}
        onChange={(event) => onSortChange(event.target.value)}
        className="h-11 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
