"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { calculateTotals, countItems } from "@/lib/cart";
import { PAGE_TITLE_ID } from "@/lib/focus";
import { formatPrice } from "@/lib/format";

function NavLink({ href, children }) {
  const isCurrentPage = usePathname() === href;

  return (
    <Link
      href={href}
      // Screen readers say "current page". The underline shows the same thing.
      aria-current={isCurrentPage ? "page" : undefined}
      className="py-4 font-medium text-gray-900 underline-offset-4 hover:underline aria-[current=page]:underline"
    >
      {children}
    </Link>
  );
}

// Shown at the top of every page.
export default function SiteHeader() {
  const { items, couponCode, isLoaded } = useCart();
  const itemCount = countItems(items);
  const { total } = calculateTotals(items, couponCode);

  return (
    <header className="border-b border-gray-200 bg-white">
      {/* Invisible until it gets focus, which is on the first press of Tab. */}
      <a
        href={`#${PAGE_TITLE_ID}`}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-gray-900"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4"
      >
        <NavLink href="/">Products</NavLink>
        <NavLink href="/cart">
          Cart{itemCount > 0 && ` (${itemCount})`}
        </NavLink>
      </nav>

      {/* Tells screen readers about every cart change: adding, removing, new
          quantities and coupons. Others can see the numbers change. */}
      <p role="status" className="sr-only">
        {isLoaded &&
          `Cart: ${itemCount} ${itemCount === 1 ? "item" : "items"}, total ${formatPrice(total)}`}
      </p>
    </header>
  );
}
