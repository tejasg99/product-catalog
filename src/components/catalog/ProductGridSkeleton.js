import { GRID_CLASSES } from "./ProductGrid";

const PLACEHOLDER_COUNT = 8;

// Grey placeholder cards shown while the products load.
export default function ProductGridSkeleton() {
  return (
    // role="status" makes screen readers announce the text inside.
    <div role="status">
      <span className="sr-only">Loading products…</span>

      <div aria-hidden="true" className={GRID_CLASSES}>
        {/* Creates 8 empty slots. Using the index as the key is fine here
            because the placeholders never change order. */}
        {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
          <div
            key={index}
            // motion-safe: no pulsing for people who turned animations off.
            className="overflow-hidden rounded-lg border border-gray-200 bg-white motion-safe:animate-pulse"
          >
            <div className="aspect-square bg-gray-100" />
            <div className="space-y-3 p-3 sm:p-4">
              <div className="h-3 w-1/2 rounded bg-gray-200" />
              <div className="h-4 w-full rounded bg-gray-200" />
              <div className="h-5 w-1/3 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
