export default function IngredientSearchMatch({
  match,
}: {
  match: { label: string; text: string } | null;
}) {
  if (!match) return null;
  return (
    <span className="ingredient-search-match">
      <strong>Matches in {match.label}</strong>
      <span>{match.text}</span>
    </span>
  );
}
