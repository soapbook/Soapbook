import { oils } from "../data/oils";
import OilIcon from "./OilIcon";

export default function IngredientName({ id }: { id: string }) {
  return (
    <span className="ingredient-name">
      <OilIcon id={id} />
      <span>{oils.find((o) => o.id === id)?.name ?? id}</span>
    </span>
  );
}
