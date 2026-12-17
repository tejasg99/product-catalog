import ProductCard from "./ProductCard";

// 2 columns on phones, 3 on tablets, 4 on desktops.
// Exported so the loading skeleton uses exactly the same layout.
export const GRID_CLASSES =
  "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6";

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
