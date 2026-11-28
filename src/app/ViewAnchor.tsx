import { useEffect } from "react";
import { fragmentAnchor, type Page } from "./navigation";

/** Runs after the lazy view commits so direct chapter links survive reload. */
export default function ViewAnchor({
  page,
  fragment,
}: {
  page: Page;
  fragment: string;
}) {
  useEffect(() => {
    const id = fragmentAnchor(page, fragment);
    if (id) {
      const target = document.getElementById(id);
      target?.scrollIntoView();
      if (target?.hasAttribute("tabindex"))
        target.focus({ preventScroll: true });
    }
  }, [page, fragment]);
  return null;
}
