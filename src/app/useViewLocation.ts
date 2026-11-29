import { useEffect, useState } from "react";
import { fragmentAnchor, readViewLocation, viewHref } from "./navigation";
import type { Page } from "./navigation";

export default function useViewLocation() {
  const [location, setLocation] = useState(() =>
    readViewLocation(window.location.search),
  );
  const [fragment, setFragment] = useState(window.location.hash);
  useEffect(() => {
    const restore = () => {
      setLocation(readViewLocation(window.location.search));
      setFragment(window.location.hash);
    };
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);
  const navigate = (
    page: Page,
    projectId?: string,
    anchor?: string,
    studyId?: string,
  ) => {
    const nextFragment = anchor ? `#${encodeURIComponent(anchor)}` : "";
    const href =
      viewHref(window.location.search, page, projectId, studyId) + nextFragment;
    if (`${window.location.search}${window.location.hash}` !== href)
      window.history.pushState(null, "", href);
    setLocation(readViewLocation(window.location.search));
    setFragment(window.location.hash);
    if (location.page !== page) {
      if (!fragmentAnchor(page, nextFragment)) window.scrollTo(0, 0);
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  };
  const updateScope = (projectId?: string, studyId = location.studyId) => {
    window.history.replaceState(
      null,
      "",
      viewHref(window.location.search, location.page, projectId, studyId),
    );
    setLocation(readViewLocation(window.location.search));
    setFragment("");
  };
  const clearFragment = () => {
    if (window.location.hash)
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
    setFragment("");
  };
  return [location, navigate, updateScope, fragment, clearFragment] as const;
}
