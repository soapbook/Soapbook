import type { ReactNode } from "react";
import WorkspaceIcon, { type WorkspaceSymbol } from "./WorkspaceIcon";

export default function SectionTitle({
  icon,
  id,
  children,
}: {
  icon: WorkspaceSymbol;
  id?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      tabIndex={id ? -1 : undefined}
      className="section-title"
      data-icon={icon}
    >
      <WorkspaceIcon name={icon} />
      <span>{children}</span>
    </h2>
  );
}
