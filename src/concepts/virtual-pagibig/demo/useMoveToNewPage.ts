import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * After the demo changes page without a reload, start at the top and move focus to the new
 * title, so a screen reader announces where you are. The first page load is left alone.
 */
export function useMoveToNewPage() {
  const { pathname } = useLocation();
  const firstLoad = useRef(true);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    window.scrollTo(0, 0);
    const title = document.querySelector<HTMLElement>("main h1");
    if (!title) return;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }, [pathname]);
}
