import Image from "next/image";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { formatCategory, formatPrice } from "@/lib/format";

export default function ProductCard({ product }) {
  return (
    // h-full makes every card in a row as tall as the tallest one.
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* `fill` stretches the image over this box, so the box needs
          "relative" and a fixed shape. The space is reserved before the image
          loads, which stops the page from jumping. */}
      <div className="relative aspect-square bg-gray-50">
        <Image
          src={product.thumbnail}
          // Empty on purpose: the title is right below, so a screen reader
          // would otherwise read the same name twice.
          alt=""
          fill
          // Tells the browser how wide the image is shown at each screen
          // size, so it downloads a suitable file. Matches GRID_CLASSES.
          sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
          className="object-contain p-4"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-sm text-gray-600">
          {formatCategory(product.category)}
        </p>
        <h2 className="font-medium text-gray-900">{product.title}</h2>

        {/* mt-auto pushes this row to the bottom, so prices line up across a
            row even when some titles wrap onto more lines. */}
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-2 pt-2">
          <p className="text-lg font-semibold text-gray-900">
            {formatPrice(product.price)}
          </p>
          <p className="text-sm text-gray-700">
            {/* The star is decoration. Screen readers get the words instead. */}
            <span aria-hidden="true" className="text-amber-500">
              ★{" "}
            </span>
            <span className="sr-only">Rated </span>
            {product.rating.toFixed(1)}
            <span className="sr-only"> out of 5</span>
          </p>
        </div>

        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
