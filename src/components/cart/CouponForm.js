import { useEffect, useRef, useState } from "react";

export default function CouponForm({ couponCode, message, onApply, onRemove }) {
  // Only the text being typed. Whether a coupon is applied is cart state.
  const [code, setCode] = useState("");

  const inputRef = useRef(null);
  const appliedRef = useRef(null);
  // True when the user pressed Apply or Remove here. It stays false when the
  // cart drops the coupon by itself, because focus is somewhere else then.
  const shouldMoveFocus = useRef(false);

  // Applying or removing a coupon swaps the form for the "applied" text or
  // back. The pressed button disappears, so focus moves to what replaced it.
  useEffect(() => {
    if (!shouldMoveFocus.current) return;

    shouldMoveFocus.current = false;
    const target = couponCode === null ? inputRef : appliedRef;
    target.current.focus();
  }, [couponCode]);

  function handleSubmit(event) {
    // Stops the browser from reloading the page, the default for a form.
    event.preventDefault();
    shouldMoveFocus.current = true;
    onApply(code);
  }

  function handleRemove() {
    shouldMoveFocus.current = true;
    onRemove();
  }

  if (couponCode !== null) {
    return (
      <div className="flex items-center justify-between gap-4">
        {/* tabIndex={-1} allows focus() without adding a stop for Tab. */}
        <p
          ref={appliedRef}
          tabIndex={-1}
          className="font-medium text-green-800"
        >
          Coupon {couponCode} applied
        </p>
        <button
          type="button"
          aria-label={`Remove coupon ${couponCode}`}
          onClick={handleRemove}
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
          ref={inputRef}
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
