import { useContext } from "react";
import type { ReactNode } from "react";
import { NavigationContext } from "../app/NavigationContext";
import { referenceHref } from "../app/navigation";
import type { Page } from "../app/navigation";
import { glossary } from "../data/glossary";
import type { GlossaryId } from "../data/glossary";

export default function ReferenceLink({
  page,
  fragment,
  children,
  className,
  label,
  current,
}: {
  page: Page;
  fragment?: string;
  children: ReactNode;
  className?: string;
  label?: string;
  current?: boolean;
}) {
  const navigate = useContext(NavigationContext);
  return (
    <a
      className={className}
      aria-label={label}
      aria-current={current ? "location" : undefined}
      href={referenceHref(window.location.search, page, fragment)}
      onClick={(event) => {
        if (
          !navigate ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        navigate(page, undefined, fragment);
      }}
    >
      {children}
    </a>
  );
}

export function Term({
  id,
  children,
}: {
  id: GlossaryId;
  children?: ReactNode;
}) {
  return (
    <ReferenceLink page="glossary" fragment={id} className="glossary-term">
      {children ?? glossary.find((term) => term.id === id)!.label}
    </ReferenceLink>
  );
}
