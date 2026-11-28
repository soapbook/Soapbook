import type { Recipe } from "../domain/schema";
import WorkspaceIcon from "./WorkspaceIcon";

export default function MethodLabel({ method }: { method: Recipe["method"] }) {
  return (
    <span className="method-label" data-method={method}>
      <WorkspaceIcon name={method === "hot" ? "heated" : "mix"} size={18} />
      <span>{method === "hot" ? "Hot process" : "Cold process"}</span>
    </span>
  );
}
