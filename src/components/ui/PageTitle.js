import { PAGE_TITLE_ID } from "@/lib/focus";

export default function PageTitle({ children }) {
  return (
    // tabIndex={-1} lets code and the skip link move focus here, without
    // making the title a stop when pressing Tab.
    <h1
      id={PAGE_TITLE_ID}
      tabIndex={-1}
      className="mb-6 text-2xl font-bold text-gray-900"
    >
      {children}
    </h1>
  );
}
