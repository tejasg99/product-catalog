// A generic error box with a retry button. It knows nothing about products,
// which is why it lives in ui/ and not in catalog/.
export default function ErrorMessage({ title, message, onRetry }) {
  return (
    // role="alert" makes screen readers announce this as soon as it appears.
    <div
      role="alert"
      className="mx-auto max-w-md rounded-lg border border-gray-200 bg-white p-6 text-center"
    >
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <p className="mt-1 text-gray-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 cursor-pointer rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-700"
      >
        Try again
      </button>
    </div>
  );
}
