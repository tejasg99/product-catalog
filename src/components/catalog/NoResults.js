export default function NoResults({ onClear }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
      <h2 className="text-lg font-semibold text-gray-900">No results found</h2>
      <p className="mt-1 text-gray-600">
        No products match your search and filters.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 cursor-pointer rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-700"
      >
        Clear search and filters
      </button>
    </div>
  );
}
