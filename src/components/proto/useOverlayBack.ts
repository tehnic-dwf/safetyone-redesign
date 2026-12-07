import { useEffect, useRef } from "react";

/**
 * While an overlay is open, the phone's Back closes it instead of leaving the page.
 * Opening adds one history entry; closing with × removes it again. If the overlay
 * closes because the user navigated (the hash changed), the entry is left alone.
 */
export function useOverlayBack(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open) return;
    const marker = Math.random().toString(36).slice(2);
    window.history.pushState({ ...(window.history.state ?? {}), overlay: marker }, "");
    let popped = false;
    const onPop = () => {
      popped = true;
      closeRef.current();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (!popped && window.history.state?.overlay === marker) window.history.back();
    };
  }, [open]);
}
