import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
      <h2 className="text-lg font-semibold text-gray-900">
        Your cart is empty
      </h2>
      <p className="mt-1 text-gray-600">Products you add will show up here.</p>
      <Link
        href="/"
        className="mt-4 inline-block rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-700"
      >
        Browse products
      </Link>
    </div>
  );
}
