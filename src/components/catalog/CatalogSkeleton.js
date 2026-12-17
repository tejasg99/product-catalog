import { GRID_CLASSES } from "./ProductGrid";

const PLACEHOLDER_COUNT = 8;

// Grey placeholders shown while the products load. They follow the layout in
// Catalog.js, so little moves when the real content appears.
export default function CatalogSkeleton() {
  return (
    // role="status" makes screen readers announce the text inside.
    <div role="status">
      <span className="sr-only">Loading products…</span>

      {/* motion-safe: no pulsing for people who turned animations off. */}
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        {/* Search and sort */}
        <div className="mb-4 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:pt-6">
          <div className="mt-6 h-11 rounded-md bg-gray-200 sm:mt-0 sm:flex-1" />
          <div className="mt-6 h-11 rounded-md bg-gray-200 sm:mt-0 sm:w-56" />
        </div>

        <div className="lg:flex lg:items-start lg:gap-8">
          {/* Filters: a button on small screens, a sidebar on desktop */}
          <div className="mb-6 h-11 rounded-md bg-gray-200 lg:mb-0 lg:h-96 lg:w-56 lg:shrink-0" />

          {/* pt-10 leaves room for the line with the number of products. */}
          <div className={`${GRID_CLASSES} pt-10 lg:flex-1`}>
            {/* Creates 8 empty slots. Using the index as the key is fine here
                because the placeholders never change order. */}
            {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white"
              >
                <div className="aspect-square bg-gray-100" />
                <div className="space-y-3 p-3 sm:p-4">
                  <div className="h-3 w-1/2 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="h-5 w-1/3 rounded bg-gray-200" />
                  <div className="h-11 w-full rounded-md bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
