import { useDebouncedInput } from "@/hooks/useDebouncedInput";

export default function SearchInput({ search, onSearchChange }) {
  const inputProps = useDebouncedInput(search, onSearchChange);

  return (
    <div>
      {/* htmlFor matches the input's id, so clicking the label focuses the
          input and screen readers read the label out. */}
      <label
        htmlFor="product-search"
        className="mb-1 block text-sm font-medium text-gray-900"
      >
        Search by title
      </label>
      <input
        id="product-search"
        type="search"
        autoComplete="off"
        className="h-11 w-full rounded-md border border-gray-400 bg-white px-3 text-gray-900"
        {...inputProps}
      />
    </div>
  );
}
