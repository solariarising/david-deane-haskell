import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useFragmentScroll() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;

    // Let the layout's scroll reset complete before following the fragment.
    const timer = window.setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 100);
    return () => window.clearTimeout(timer);
  }, [hash]);
}
