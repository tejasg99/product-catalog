import Cart from "@/components/cart/Cart";
import PageTitle from "@/components/ui/PageTitle";

export const metadata = {
  title: "Cart | Product Catalog",
};

export default function CartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <PageTitle>Your cart</PageTitle>
      <Cart />
    </main>
  );
}
