// Runs in the browser because useProducts needs state and effects.
"use client";

import ErrorMessage from "@/components/ui/ErrorMessage";
import { useProducts } from "@/hooks/useProducts";
import ProductGrid from "./ProductGrid";
import ProductGridSkeleton from "./ProductGridSkeleton";

// Decides which of the three states to show. The components below it only
// display what they are given.
export default function Catalog() {
  const { products, status, retry } = useProducts();

  if (status === "loading") {
    return <ProductGridSkeleton />;
  }

  if (status === "error") {
    return (
      <ErrorMessage
        title="We couldn't load the products"
        message="Check your internet connection and try again."
        onRetry={retry}
      />
    );
  }

  return <ProductGrid products={products} />;
}
