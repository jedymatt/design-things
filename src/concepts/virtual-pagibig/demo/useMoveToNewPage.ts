import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * After the demo changes page without a reload, start at the top and move focus to the new
 * title, so a screen reader announces where you are. The first page load is left alone.
 */
export function useMoveToNewPage() {
  const { pathname } = useLocation();
  // The page we last acted on. Comparing with it, rather than flagging the first run, keeps
  // StrictMode's second run of the effect in dev from counting as a page change.
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    window.scrollTo(0, 0);
    const title = document.querySelector<HTMLElement>("main h1");
    if (!title) return;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }, [pathname]);
}
