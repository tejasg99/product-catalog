import Image from "next/image";
import { calculateLineTotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import QuantityControl from "./QuantityControl";

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="flex gap-4 p-4">
      <Image
        src={item.thumbnail}
        alt="" // Empty on purpose: the title is right next to it.
        width={80}
        height={80}
        className="size-20 shrink-0 rounded-md bg-gray-50 object-contain"
      />

      {/* min-w-0 lets long titles wrap instead of widening the page. */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-medium text-gray-900">{item.title}</h2>
            <p className="text-sm text-gray-600">
              {formatPrice(item.price)} each
            </p>
          </div>
          <p className="font-semibold text-gray-900">
            {formatPrice(calculateLineTotal(item))}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <QuantityControl
            title={item.title}
            quantity={item.quantity}
            stock={item.stock}
            onQuantityChange={onQuantityChange}
          />
          <button
            type="button"
            aria-label={`Remove ${item.title}`}
            onClick={onRemove}
            className="h-11 cursor-pointer text-sm font-medium text-gray-700 underline hover:text-gray-900"
          >
            Remove
          </button>
        </div>

        {/* Explains why the + button stops working. */}
        {item.quantity >= item.stock && (
          <p className="mt-2 text-sm text-gray-600">
            Only {item.stock} in stock.
          </p>
        )}
      </div>
    </article>
  );
}
