import ProductCard from "./ProductCard";

// 2 columns on phones, 3 on tablets and small laptops (where the filter
// sidebar takes some of the width), 4 on large screens.
// Exported so the loading skeleton uses exactly the same layout.
export const GRID_CLASSES =
  "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 xl:gap-6";

export default function ProductGrid({ products }) {
  return (
    <ul className={GRID_CLASSES}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
