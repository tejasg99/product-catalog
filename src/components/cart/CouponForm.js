import { useState } from "react";

export default function CouponForm({ couponCode, message, onApply, onRemove }) {
  // Only the text being typed. Whether a coupon is applied is cart state.
  const [code, setCode] = useState("");

  function handleSubmit(event) {
    // Stops the browser from reloading the page, the default for a form.
    event.preventDefault();
    onApply(code);
  }

  if (couponCode !== null) {
    return (
      <div className="flex items-center justify-between gap-4">
        <p role="status" className="font-medium text-green-800">
          Coupon {couponCode} applied
        </p>
        <button
          type="button"
          aria-label={`Remove coupon ${couponCode}`}
          onClick={onRemove}
          className="h-11 cursor-pointer text-sm font-medium text-gray-700 underline hover:text-gray-900"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    // A real form, so pressing Enter in the text box works too.
    <form onSubmit={handleSubmit}>
      <label
        htmlFor="coupon-code"
        className="mb-1 block text-sm font-medium text-gray-900"
      >
        Coupon code
      </label>
      <div className="flex gap-2">
        <input
          id="coupon-code"
          type="text"
          autoComplete="off"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          // Connects the message below to the input for screen readers.
          aria-describedby={message ? "coupon-message" : undefined}
          className="h-11 w-full min-w-0 rounded-md border border-gray-400 bg-white px-3 text-gray-900"
        />
        <button
          type="submit"
          className="h-11 cursor-pointer rounded-md bg-gray-900 px-4 font-medium text-white hover:bg-gray-700"
        >
          Apply
        </button>
      </div>
      {message && (
        <p
          id="coupon-message"
          role="alert"
          className="mt-2 text-sm text-red-700"
        >
          {message}
        </p>
      )}
    </form>
  );
}
