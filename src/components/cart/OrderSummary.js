import { formatPrice } from "@/lib/format";

export default function OrderSummary({ totals, couponCode }) {
  return (
    <section aria-labelledby="summary-heading">
      <h2
        id="summary-heading"
        className="mb-3 text-lg font-semibold text-gray-900"
      >
        Order summary
      </h2>
      {/* dl is HTML's list of names (dt) and their values (dd). */}
      <dl className="space-y-2 text-gray-700">
        <div className="flex justify-between gap-4">
          <dt>Subtotal</dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        {couponCode !== null && (
          <div className="flex justify-between gap-4 text-green-800">
            <dt>Discount ({couponCode})</dt>
            <dd>−{formatPrice(totals.discount)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4 border-t border-gray-200 pt-3 text-lg font-semibold text-gray-900">
          <dt>Total</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
    </section>
  );
}
