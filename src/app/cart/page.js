import Cart from "@/components/cart/Cart";

export const metadata = {
  title: "Cart | Product Catalog",
};

export default function CartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Your cart</h1>
      <Cart />
    </main>
  );
}
