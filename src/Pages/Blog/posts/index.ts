import type { ComponentType } from "react";

import { ChangeHymnalLanguage } from "./ChangeHymnalLanguage";
import { FromShonaAndNdebele } from "./FromShonaAndNdebele";
import { NewChristInSongApp } from "./NewChristInSongApp";
import { WhereIsTheEditButton } from "./WhereIsTheEditButton";

/** The text of each post in `src/data/posts.ts`, by its slug. */
export const POST_TEXTS: Record<string, ComponentType> = {
  "new-christinsong-app": NewChristInSongApp,
  "change-hymnal-language": ChangeHymnalLanguage,
  "where-is-the-edit-button": WhereIsTheEditButton,
  "from-shona-and-ndebele": FromShonaAndNdebele,
};
