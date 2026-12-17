"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { countItems } from "@/lib/cart";

// Shown at the top of every page.
export default function SiteHeader() {
  const { items } = useCart();
  const itemCount = countItems(items);

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4"
      >
        <Link
          href="/"
          className="py-4 font-medium text-gray-900 hover:underline"
        >
          Products
        </Link>
        <Link
          href="/cart"
          className="py-4 font-medium text-gray-900 hover:underline"
        >
          Cart{itemCount > 0 && ` (${itemCount})`}
        </Link>
      </nav>
    </header>
  );
}
