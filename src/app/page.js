import { Suspense } from "react";
import Catalog from "@/components/catalog/Catalog";
import CatalogSkeleton from "@/components/catalog/CatalogSkeleton";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Product Catalog</h1>
      {/* Catalog reads the URL's query string, which isn't known when Next.js
          builds this page ahead of time. Suspense lets it build everything
          else and show the skeleton until the browser takes over. The build
          fails without it. */}
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog />
      </Suspense>
    </main>
  );
}
