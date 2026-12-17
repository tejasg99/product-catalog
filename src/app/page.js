import Catalog from "@/components/catalog/Catalog";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Product Catalog</h1>
      <Catalog />
    </main>
  );
}
