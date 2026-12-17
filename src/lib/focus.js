// The id of every page's <h1>. The "Skip to content" link jumps to it too.
export const PAGE_TITLE_ID = "page-title";

// Call this when the button that was just pressed is about to disappear.
// Otherwise the browser loses its place, and keyboard users have to start
// again from the top of the page.
export function focusPageTitle() {
  document.getElementById(PAGE_TITLE_ID)?.focus();
}
