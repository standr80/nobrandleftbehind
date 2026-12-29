import type { LangCode, Pair } from "./langs";

// Pre-built decks bundled with the app (public/repeatafterme/library/*.json) that a
// learner can browse and add to their own deck library without creating or uploading
// anything themselves. Fetched on demand from the Library page — not bundled into the
// JS bundle itself, since most sessions never open it.

export interface LibraryDeckMeta {
  id: string;
  label: string; // hierarchical path, " > "-separated, e.g. "Theme 1: ... > Topic 1: ... > Foundation tier > Adjectives"
  nativeLang: LangCode;
  targetLang: LangCode;
  pairs: Pair[];
  /** Where this deck's content came from, if it has a home worth linking to — a
   *  podcast episode, for now. Carried into the learner's own deck record so the
   *  drill page can offer "listen again" next to the vocabulary. */
  sourceUrl?: string;
}

export interface LibraryManifest {
  id: string;
  title: string;
  nativeLang: LangCode;
  targetLang: LangCode;
  decks: LibraryDeckMeta[];
}

export interface LibraryMeta {
  id: string;
  title: string;
  description: string;
  nativeLang: LangCode;
  targetLang: LangCode;
  manifestUrl: string;
  deckCount: number;
  wordCount: number;
}

export const LIBRARIES: LibraryMeta[] = [
  {
    id: "fr-gcse-aqa",
    title: "GCSE French (AQA)",
    description:
      "The AQA GCSE French (8652) vocabulary list, organised by theme, topic, tier and part of speech — a close community mapping of the spec, re-chunked into decks of 20+ words.",
    nativeLang: "en",
    targetLang: "fr",
    manifestUrl: "/repeatafterme/library/fr-gcse-aqa.json",
    deckCount: 69,
    wordCount: 2820,
  },
  {
    id: "fr-alevel-aqa",
    title: "A-Level French (AQA)",
    description:
      "The AQA A-Level French vocabulary list for Year 12 and Year 13, organised by sub-theme (plus the No et Moi set-text vocabulary).",
    nativeLang: "en",
    targetLang: "fr",
    manifestUrl: "/repeatafterme/library/fr-alevel-aqa.json",
    deckCount: 14,
    wordCount: 2195,
  },
  {
    id: "fr-verbs",
    title: "French verb conjugations",
    description:
      "Fifty essential French verbs in the present, future, perfect and imperfect tenses. Each card asks for the whole conjugation, je to ils.",
    nativeLang: "en",
    targetLang: "fr",
    manifestUrl: "/repeatafterme/library/fr-verbs.json",
    deckCount: 20,
    wordCount: 200,
  },
  {
    id: "it-media-and-arts",
    title: "Media and Arts",
    description:
      "Italian media and arts vocabulary — cinema, television, the press, the internet, music, art, theatre and literature — split into one deck per topic.",
    nativeLang: "en",
    targetLang: "it",
    manifestUrl: "/repeatafterme/library/it-media-and-arts.json",
    deckCount: 12,
    wordCount: 244,
  },
  {
    id: "it-gcse-edexcel",
    title: "GCSE Italian (Edexcel)",
    description:
      "The Pearson Edexcel GCSE Italian (1IN0) vocabulary list — high-frequency language, then topic vocabulary by theme, with Foundation and Higher tiers as separate decks.",
    nativeLang: "en",
    targetLang: "it",
    manifestUrl: "/repeatafterme/library/it-gcse-edexcel.json",
    deckCount: 53,
    wordCount: 2476,
  },
];

// ---------- podcasts ----------
// An episode is a deck with somewhere to listen. Kept separate from LibraryManifest
// rather than folded in as another taxonomy branch: browsing episodes is a flat list
// with a Listen link, not a tree of themes and tiers, and the point of the feature is
// the round trip — listen, drill the vocabulary, listen again.

export interface PodcastEpisodeMeta {
  id: string;
  title: string;
  show?: string;
  url: string;
  nativeLang: LangCode;
  targetLang: LangCode;
  pairs: Pair[];
}

export interface PodcastManifest {
  id: string;
  title: string;
  nativeLang: LangCode;
  targetLang: LangCode;
  episodes: PodcastEpisodeMeta[];
}

export interface PodcastLibraryMeta {
  id: string;
  title: string;
  targetLang: LangCode;
  manifestUrl: string;
}

export const PODCAST_LIBRARIES: PodcastLibraryMeta[] = [
  {
    id: "fr-podcasts",
    title: "French podcasts",
    targetLang: "fr",
    manifestUrl: "/repeatafterme/library/fr-podcasts.json",
  },
];

/** Stable id for a deck copied from a library into the user's own deck library — same
 *  library deck re-added always resolves to the same record (saveDeckToLibrary upserts
 *  on id) rather than piling up duplicates. */
export function libraryStableId(libraryId: string, deckId: string): string {
  return `library:${libraryId}:${deckId}`;
}
