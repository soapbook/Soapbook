import { glossary } from "../data/glossary";

export function browseGlossary(query: string, linkedId = "") {
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  return glossary
    .filter((term) => {
      const text =
        `${term.label} ${term.aliases} ${term.definition}`.toLocaleLowerCase();
      return term.id === linkedId || words.every((word) => text.includes(word));
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}
