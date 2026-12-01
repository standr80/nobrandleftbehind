import type { LangCode, UiLangCode } from "./langs";
import type { AiErrorKind } from "./providers";

// Localised name of each LangCode, as it should read in each UI language — used to
// interpolate into phrases like "Your turn — say it in {language}".
/** Name of `lang` as it should read in `uiLang`. Use this rather than indexing
 *  LANG_NAMES directly — the UI language may be one the interface isn't translated
 *  into, in which case the English names are the sensible fallback. */
export function langName(uiLang: LangCode, lang: LangCode): string {
  return (LANG_NAMES[uiLang as UiLangCode] ?? LANG_NAMES.en)[lang];
}

export const LANG_NAMES: Record<UiLangCode, Record<LangCode, string>> = {
  en: { en: "English", fr: "French", es: "Spanish", it: "Italian" },
  fr: { en: "anglais", fr: "français", es: "espagnol", it: "italien" },
  es: { en: "inglés", fr: "francés", es: "español", it: "italiano" },
  it: { en: "inglese", fr: "francese", es: "spagnolo", it: "italiano" },
};

export interface UiStrings {
  // phase / transport state (engine-generated)
  phaseReady: string;
  promptPressPlay: string;
  phaseListen: string;
  phaseYourTurn: (langName: string) => string;
  phaseAnswer: string;
  phaseDidYouGetIt: string;
  phasePaused: string;
  phaseTestComplete: string;
  phaseDeckComplete: string;
  phaseTestReady: string;
  phaseReadyNextCard: string;
  correctOutOf: (correct: number, total: number) => string;

  // header / deck label
  starterDeck: (n: number) => string;
  deckPhrases: (label: string, n: number) => string;

  // settings panel
  nativeLanguage: string;
  language: string;
  mode: string;
  modeHint: string;
  drill: string;
  test: string;
  autoplay: string;
  autoplayHint: string;
  thinkingTime: string;
  thinkingTimeHint: string;
  speechSpeed: string;
  direction: string;
  dirTo: (short: string) => string;
  shuffle: string;
  loopDeck: string;
  showText: string;
  showTextHint: string;
  peekAria: string;

  // deck section
  myDecksHeading: string;
  activeDeckLabel: string;
  uploadCsv: string;
  pastePhrases: string;
  aiSettingsBtn: string;
  generateWithAi: string;
  generateDisabledTitle: string;
  downloadDeck: string;
  saveCurrentDeck: string;
  pasteBoxPlaceholder: string;
  loadPhrases: string;
  cancel: string;
  saveDeckNamePlaceholder: string;
  save: string;
  forgetKey: string;
  aiKeyPlaceholder: string;
  noGrammarFocus: string;
  topicPlaceholder: string;
  phrasesOption: string;
  singleWordsOption: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  countOption: (n: number) => string;
  generate: string;
  generating: string;
  yourDecks: string;
  load: string;
  delete: string;

  // test mode
  knewIt: string;
  missedIt: string;
  newTest: string;
  practiseMisses: (n: number) => string;

  // spaced repetition
  dueToday: (n: number) => string;
  dueQueueLabel: (n: number) => string;

  // save & sync
  saveAndSync: string;
  storageLabel: string;
  storagePersisted: string;
  storageAtRisk: string;
  syncIntro: string;
  syncGenerateKey: string;
  syncYourKey: string;
  syncKeyHint: string;
  syncReveal: string;
  syncHide: string;
  syncCopy: string;
  statusSyncCopied: string;
  syncNow: string;
  syncStop: string;
  syncRestoreLabel: string;
  syncRestorePlaceholder: string;
  syncRestoreBtn: string;

  // reset this device (destructive — lives at the bottom of Save & Sync)
  resetLabel: string;
  resetHint: string;
  resetBtn: string;
  resetConfirmBtn: string;
  resetBusy: string;

  // primary navigation (the Répétez / Écoutez / Library tab bar)
  navLabel: string;
  repetezNavLink: string;
  repetezNavHint: string;
  ecoutezNavHint: string;
  libraryNavHint: string;
  repetezIntro: string;
  introHide: string;
  introShow: string;

  // section + sub-group headings on the drill page
  settingsHeading: string;
  groupLanguages: string;
  groupPractice: string;
  groupPlayback: string;
  sessionHeading: string;
  deckGetPhrases: string;

  // Écoutez (listening mode)
  ecoutezNavLink: string;
  ecoutezSourceLabel: string;
  ecoutezIntro: string;
  ecoutezModeTopic: string;
  ecoutezModePaste: string;
  ecoutezTopicPlaceholder: string;
  ecoutezPastePlaceholder: string;
  ecoutezLevelLabel: string;
  ecoutezGenerate: string;
  ecoutezGenerating: string;
  ecoutezVocabHeading: string;
  ecoutezPreviewVocab: string;
  ecoutezStartListening: string;
  ecoutezPass1: string;
  ecoutezPass2: string;
  ecoutezSummaryHeading: string;
  ecoutezQuestionsHeading: string;
  ecoutezKeyPhrasesHeading: string;
  ecoutezExportDeck: string;
  ecoutezGoToDrill: string;
  ecoutezNewEpisode: string;

  // Deck Library (pre-built decks)
  libraryNavLink: string;
  libraryIntro: string;
  libraryLanguageLabel: string;
  libraryBrowseBtn: string;
  libraryWordCount: (n: number) => string;
  libraryDeckCount: (n: number) => string;
  libraryLoading: string;
  libraryLoadFailed: string;
  libraryAddBtn: string;
  libraryAddedBtn: string;
  libraryMixedGroup: string;

  // podcasts (library section + the "listen again" link on a loaded episode deck)
  podcastsHeading: string;
  podcastsIntro: string;
  podcastListen: string;
  podcastEpisodeCount: (n: number) => string;

  // session stats
  statsStreak: (n: number) => string;
  statsMinutesToday: (n: number) => string;

  // go-to-card + bookmark (Drill mode only)
  goToCard: string;
  goToCardPlaceholder: string;
  goToBtn: string;
  bookmarkSet: string;
  bookmarkGo: (n: number) => string;
  statusBookmarkSet: (n: number) => string;

  footer: string;

  // status messages
  statusLoadedPhrases: (n: number) => string;
  statusNoPhrasesFound: string;
  statusSwitchedTarget: (targetName: string) => string;
  statusSavedDeck: (name: string) => string;
  statusGenerating: (deckName: string) => string;
  statusGenerationFailed: (msg: string) => string;

  // AI failures, by kind — see AiErrorKind in providers.ts. These replace dumping the
  // vendor's raw JSON at the user.
  aiErrNoKey: string;
  aiErrAuth: string;
  aiErrRateLimit: string;
  aiErrQuota: string;
  aiErrProvider: string;
  aiErrNetwork: string;
  statusAiSettingsSaved: string;
  statusAiSettingsSavedNoKey: string;
  statusKeyForgotten: string;
  statusGenerationEmptyResponse: string;
  statusNothingDue: string;
  statusSyncSaved: string;
  statusSyncRestored: string;
  statusSyncFailed: (msg: string) => string;
  statusSyncStopped: string;
  statusSyncNeedsKey: string;
  statusEcoutezGenerationFailed: (msg: string) => string;
  statusEcoutezExported: (name: string) => string;
  statusEcoutezNeedsKey: string;
  statusLibraryDeckAdded: (label: string) => string;
}

const en: UiStrings = {
  phaseReady: "Ready",
  promptPressPlay: "Press play to begin",
  phaseListen: "Listen",
  phaseYourTurn: (lang) => `Your turn — say it in ${lang}`,
  phaseAnswer: "Answer",
  phaseDidYouGetIt: "Did you get it?",
  phasePaused: "Paused",
  phaseTestComplete: "Test complete",
  phaseDeckComplete: "Deck complete",
  phaseTestReady: "Test ready — press play",
  phaseReadyNextCard: "Ready for next card — press play",
  correctOutOf: (c, t) => `${c} / ${t} correct`,

  starterDeck: (n) => `Starter deck · ${n} phrases`,
  deckPhrases: (label, n) => `${label} · ${n} phrases`,

  nativeLanguage: "Native language",
  language: "Study Language",
  mode: "Mode",
  modeHint: "Test = mark yourself, get a score",
  drill: "Drill",
  test: "Test",
  autoplay: "Autoplay",
  autoplayHint: "Off = pause after each card, press play for the next",
  thinkingTime: "Thinking time",
  thinkingTimeHint: "Pause before the answer",
  speechSpeed: "Speech speed",
  direction: "Direction",
  dirTo: (short) => `→ ${short}`,
  shuffle: "Shuffle",
  loopDeck: "Loop deck",
  showText: "Show text",
  showTextHint: "Off = audio only",
  peekAria: "Show both sides of this card",

  myDecksHeading: "My Decks",
  activeDeckLabel: "Active deck",
  uploadCsv: "Upload CSV",
  pastePhrases: "Paste phrases",
  aiSettingsBtn: "AI Settings",
  generateWithAi: "✦ Generate with AI",
  generateDisabledTitle: "Add an API key in AI Settings first",
  downloadDeck: "Download deck",
  saveCurrentDeck: "Save current deck",
  pasteBoxPlaceholder: "One phrase per line:\nWhere is the station?, Où est la gare ?\nI would like a coffee, Je voudrais un café",
  loadPhrases: "Load phrases",
  cancel: "Cancel",
  saveDeckNamePlaceholder: "Deck name",
  save: "Save",
  forgetKey: "Forget key",
  aiKeyPlaceholder: "Your API key — stored only in this browser",
  noGrammarFocus: "No grammar focus — topic only",
  topicPlaceholder: "Topic (optional), e.g. ordering wine, cycling, at the pottery studio",
  phrasesOption: "Phrases",
  singleWordsOption: "Single words",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  countOption: (n) => `${n} phrases`,
  generate: "Generate",
  generating: "Generating…",
  yourDecks: "Your decks",
  load: "Load",
  delete: "Delete",

  knewIt: "✓ Knew it",
  missedIt: "✗ Missed it",
  newTest: "New test",
  practiseMisses: (n) => `Practise ${n} ${n === 1 ? "miss" : "misses"}`,

  dueToday: (n) => `Due today (${n})`,
  dueQueueLabel: (n) => `Due today · ${n} ${n === 1 ? "phrase" : "phrases"}`,

  saveAndSync: "Save & Sync",
  storageLabel: "This browser's storage",
  storagePersisted: "Protected. This browser has agreed to keep your decks, progress and key until you delete them yourself.",
  storageAtRisk: "At risk. This browser can clear your decks and your key at any time, without warning — it happens when the disk gets full, or after a week of not visiting. Install Répétez (Add to Dock, or Add to Home Screen) and that stops.",
  syncIntro: "Get your decks and progress on another device. Generates a key on this device — no account, no email.",
  syncGenerateKey: "Generate a key",
  syncYourKey: "Your key",
  syncKeyHint: "Write this down — there's no password reset. Anyone with this key can read and overwrite this data.",
  syncReveal: "Show",
  syncHide: "Hide",
  syncCopy: "Copy",
  statusSyncCopied: "Key copied to clipboard.",
  syncNow: "Sync now",
  syncStop: "Stop syncing on this device",
  syncRestoreLabel: "Already have a key from another device?",
  syncRestorePlaceholder: "XXXX-XXXX-XXXX-XXXX-XXXX",
  syncRestoreBtn: "Restore",

  resetLabel: "Reset this device",
  resetHint: "Wipes the saved decks, settings, scores, review schedule, API key and this key from this browser, so the app comes back as a first-time visitor sees it. Your synced copy is not deleted — restore it with the key above. Write the key down first: without it, the synced copy can never be recovered.",
  resetBtn: "Reset…",
  resetConfirmBtn: "Yes, wipe this device",
  resetBusy: "Wiping…",

  navLabel: "Main sections",
  repetezNavLink: "Répétez",
  repetezNavHint: "Speak along",
  ecoutezNavHint: "Listen",
  libraryNavHint: "Ready-made",
  repetezIntro: "Hear the prompt, say it aloud in your study language, then hear the answer. Load a deck below — or switch to Test mode to mark yourself.",
  introHide: "Hide this note",
  introShow: "Show the note about this page",

  settingsHeading: "Settings",
  groupLanguages: "Languages",
  groupPractice: "Practice",
  groupPlayback: "Playback",
  sessionHeading: "This session",
  deckGetPhrases: "Add phrases",

  ecoutezNavLink: "Écoutez",
  ecoutezSourceLabel: "Source",
  ecoutezIntro: "Listen to a short passage at your level, twice — slow, then natural — with vocab before and a recap after.",
  ecoutezModeTopic: "Topic",
  ecoutezModePaste: "Paste text to simplify",
  ecoutezTopicPlaceholder: "Topic (optional), e.g. a trip to the market, weekend plans",
  ecoutezPastePlaceholder: "Paste authentic text and it'll be simplified to your level",
  ecoutezLevelLabel: "Level",
  ecoutezGenerate: "Generate episode",
  ecoutezGenerating: "Writing your episode…",
  ecoutezVocabHeading: "Vocab preview",
  ecoutezPreviewVocab: "Play vocab preview",
  ecoutezStartListening: "Start listening",
  ecoutezPass1: "Listening — slow pass",
  ecoutezPass2: "Listening — natural pass",
  ecoutezSummaryHeading: "Summary",
  ecoutezQuestionsHeading: "Comprehension questions",
  ecoutezKeyPhrasesHeading: "Key phrases",
  ecoutezExportDeck: "Export vocab as a deck",
  ecoutezGoToDrill: "Go practise this deck",
  ecoutezNewEpisode: "New episode",

  libraryNavLink: "Library",
  libraryIntro: "Browse pre-built decks by language and topic, and add any of them straight to your own deck list — no typing or uploading required.",
  libraryLanguageLabel: "Language",
  libraryBrowseBtn: "Browse",
  libraryWordCount: (n) => `${n} words`,
  libraryDeckCount: (n) => `${n} decks`,
  libraryLoading: "Loading library…",
  libraryLoadFailed: "Couldn't load this library — try again in a moment.",
  libraryAddBtn: "Add to my decks",
  libraryAddedBtn: "✓ Added",
  libraryMixedGroup: "Mixed (smaller categories combined)",

  podcastsHeading: "Podcasts",
  podcastsIntro: "Listen to an episode, add its vocabulary as a deck, then drill it and listen again — the link stays with the deck.",
  podcastListen: "Listen",
  podcastEpisodeCount: (n) => `${n} ${n === 1 ? "episode" : "episodes"}`,

  statsStreak: (n) => `🔥 ${n}-day streak`,
  statsMinutesToday: (n) => `${n} min today`,

  goToCard: "Go to card",
  goToCardPlaceholder: "#",
  goToBtn: "Go",
  bookmarkSet: "🔖 Bookmark here",
  bookmarkGo: (n) => `↩ Go to bookmark (${n})`,
  statusBookmarkSet: (n) => `Bookmarked card ${n}.`,

  footer: "Connect a Bluetooth speaker and press play. Keep the screen awake while practising.",

  statusLoadedPhrases: (n) => `Loaded ${n} phrases.`,
  statusNoPhrasesFound: "No phrases found — expected two columns, one pair per line.",
  statusSwitchedTarget: (name) => `Switched to ${name} — starter deck loaded. Upload or generate a deck to replace it.`,
  statusSavedDeck: (name) => `Saved "${name}" to your decks.`,
  statusGenerating: (deckName) => `Generating: ${deckName}…`,
  statusGenerationFailed: (msg) => `Generation failed: ${msg}`,

  aiErrNoKey: "No API key yet — add one in AI Settings and try again.",
  aiErrAuth: "Your API key was rejected. It may have expired, been revoked, or been pasted incompletely — add a fresh one in AI Settings.",
  aiErrRateLimit: "Your AI provider is rate-limiting you. Wait a moment, then try again.",
  aiErrQuota: "Your AI account is out of credit. Top it up with your provider, then try again.",
  aiErrProvider: "Your AI provider had a problem at their end. Try again in a minute.",
  aiErrNetwork: "Couldn't reach your AI provider. Check your connection and try again.",
  statusAiSettingsSaved: "AI settings saved.",
  statusAiSettingsSavedNoKey: "AI settings saved — no key set, Generate stays off until you add one.",
  statusKeyForgotten: "API key forgotten.",
  statusGenerationEmptyResponse: "couldn't read the response format",
  statusNothingDue: "Nothing due right now — nice work.",
  statusSyncSaved: "Synced.",
  statusSyncRestored: "Restored from sync.",
  statusSyncFailed: (msg) => `Sync failed: ${msg}`,
  statusSyncStopped: "Sync stopped on this device — your data stays here, nothing was deleted.",
  statusSyncNeedsKey: "Enter a key first.",
  statusEcoutezGenerationFailed: (msg) => `Couldn't generate that episode: ${msg}`,
  statusEcoutezExported: (name) => `Exported as "${name}" — find it in Your decks.`,
  statusEcoutezNeedsKey: "Add an API key in AI Settings on the main page first.",
  statusLibraryDeckAdded: (label) => `Added "${label}" to your decks.`,
};

const fr: UiStrings = {
  phaseReady: "Prêt",
  promptPressPlay: "Appuyez sur lecture pour commencer",
  phaseListen: "Écoutez",
  phaseYourTurn: (lang) => `À vous — dites-le en ${lang}`,
  phaseAnswer: "Réponse",
  phaseDidYouGetIt: "Vous l'aviez ?",
  phasePaused: "En pause",
  phaseTestComplete: "Test terminé",
  phaseDeckComplete: "Paquet terminé",
  phaseTestReady: "Test prêt — appuyez sur lecture",
  phaseReadyNextCard: "Prêt pour la carte suivante — appuyez sur lecture",
  correctOutOf: (c, t) => `${c} / ${t} correctes`,

  starterDeck: (n) => `Paquet de départ · ${n} phrases`,
  deckPhrases: (label, n) => `${label} · ${n} phrases`,

  nativeLanguage: "Langue maternelle",
  language: "Langue étudiée",
  mode: "Mode",
  modeHint: "Test = notez-vous et obtenez un score",
  drill: "Entraînement",
  test: "Test",
  autoplay: "Lecture automatique",
  autoplayHint: "Désactivé = pause après chaque carte, appuyez sur lecture pour continuer",
  thinkingTime: "Temps de réflexion",
  thinkingTimeHint: "Pause avant la réponse",
  speechSpeed: "Vitesse de parole",
  direction: "Sens",
  dirTo: (short) => `→ ${short}`,
  shuffle: "Mélanger",
  loopDeck: "Boucler le paquet",
  showText: "Afficher le texte",
  showTextHint: "Désactivé = audio seul",
  peekAria: "Afficher les deux faces de cette carte",

  myDecksHeading: "Mes paquets",
  activeDeckLabel: "Paquet actif",
  uploadCsv: "Importer un CSV",
  pastePhrases: "Coller des phrases",
  aiSettingsBtn: "Réglages IA",
  generateWithAi: "✦ Générer avec l'IA",
  generateDisabledTitle: "Ajoutez d'abord une clé API dans Réglages IA",
  downloadDeck: "Télécharger le paquet",
  saveCurrentDeck: "Enregistrer ce paquet",
  pasteBoxPlaceholder: "Une phrase par ligne :\nOù est la gare ?, Where is the station?\nJe voudrais un café, I would like a coffee",
  loadPhrases: "Charger les phrases",
  cancel: "Annuler",
  saveDeckNamePlaceholder: "Nom du paquet",
  save: "Enregistrer",
  forgetKey: "Oublier la clé",
  aiKeyPlaceholder: "Votre clé API — conservée uniquement dans ce navigateur",
  noGrammarFocus: "Aucun point de grammaire — sujet seul",
  topicPlaceholder: "Sujet (facultatif), ex. commander du vin, le vélo, à l'atelier de poterie",
  phrasesOption: "Phrases",
  singleWordsOption: "Mots isolés",
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  advanced: "Avancé",
  countOption: (n) => `${n} phrases`,
  generate: "Générer",
  generating: "Génération…",
  yourDecks: "Vos paquets",
  load: "Charger",
  delete: "Supprimer",

  knewIt: "✓ Je savais",
  missedIt: "✗ Raté",
  newTest: "Nouveau test",
  practiseMisses: (n) => `Réviser ${n} ${n === 1 ? "erreur" : "erreurs"}`,

  dueToday: (n) => `À réviser (${n})`,
  dueQueueLabel: (n) => `À réviser · ${n} phrases`,

  saveAndSync: "Enregistrer et synchroniser",
  storageLabel: "Le stockage de ce navigateur",
  storagePersisted: "Protégé. Ce navigateur s'est engagé à conserver vos paquets, votre progression et votre clé jusqu'à ce que vous les supprimiez vous-même.",
  storageAtRisk: "À risque. Ce navigateur peut effacer vos paquets et votre clé à tout moment, sans avertissement — cela arrive quand le disque se remplit, ou après une semaine sans visite. Installez Répétez (Ajouter au Dock ou à l'écran d'accueil) et cela cesse.",
  syncIntro: "Retrouvez vos paquets et votre progression sur un autre appareil. Génère une clé sur cet appareil — pas de compte, pas d'e-mail.",
  syncGenerateKey: "Générer une clé",
  syncYourKey: "Votre clé",
  syncKeyHint: "Notez-la — il n'y a pas de récupération de mot de passe. Toute personne avec cette clé peut lire et écraser ces données.",
  syncReveal: "Afficher",
  syncHide: "Masquer",
  syncCopy: "Copier",
  statusSyncCopied: "Clé copiée dans le presse-papiers.",
  syncNow: "Synchroniser",
  syncStop: "Arrêter la synchronisation sur cet appareil",
  syncRestoreLabel: "Vous avez déjà une clé d'un autre appareil ?",
  syncRestorePlaceholder: "XXXX-XXXX-XXXX-XXXX-XXXX",
  syncRestoreBtn: "Restaurer",

  resetLabel: "Réinitialiser cet appareil",
  resetHint: "Efface les paquets enregistrés, les réglages, les scores, le planning de révision, la clé API et cette clé de ce navigateur : l'app revient telle qu'un nouveau visiteur la découvre. Votre copie synchronisée n'est pas supprimée — restaurez-la avec la clé ci-dessus. Notez-la d'abord : sans elle, cette copie est définitivement irrécupérable.",
  resetBtn: "Réinitialiser…",
  resetConfirmBtn: "Oui, tout effacer",
  resetBusy: "Effacement…",

  navLabel: "Sections principales",
  repetezNavLink: "Répétez",
  repetezNavHint: "À voix haute",
  ecoutezNavHint: "Écouter",
  libraryNavHint: "Paquets prêts",
  repetezIntro: "Écoutez la consigne, dites-la à voix haute dans votre langue d'étude, puis écoutez la réponse. Chargez un paquet ci-dessous — ou passez en mode Test pour vous noter.",
  introHide: "Masquer cette note",
  introShow: "Afficher la note sur cette page",

  settingsHeading: "Réglages",
  groupLanguages: "Langues",
  groupPractice: "Entraînement",
  groupPlayback: "Lecture",
  sessionHeading: "Cette séance",
  deckGetPhrases: "Ajouter des phrases",

  ecoutezNavLink: "Écoutez",
  ecoutezSourceLabel: "Source",
  ecoutezIntro: "Écoutez un court passage à votre niveau, deux fois — lentement, puis normalement — avec le vocabulaire avant et un résumé après.",
  ecoutezModeTopic: "Sujet",
  ecoutezModePaste: "Coller un texte à simplifier",
  ecoutezTopicPlaceholder: "Sujet (facultatif), ex. une sortie au marché, les projets du week-end",
  ecoutezPastePlaceholder: "Collez un texte authentique, il sera simplifié à votre niveau",
  ecoutezLevelLabel: "Niveau",
  ecoutezGenerate: "Générer l'épisode",
  ecoutezGenerating: "Rédaction de votre épisode…",
  ecoutezVocabHeading: "Aperçu du vocabulaire",
  ecoutezPreviewVocab: "Écouter l'aperçu du vocabulaire",
  ecoutezStartListening: "Commencer l'écoute",
  ecoutezPass1: "Écoute — passage lent",
  ecoutezPass2: "Écoute — passage normal",
  ecoutezSummaryHeading: "Résumé",
  ecoutezQuestionsHeading: "Questions de compréhension",
  ecoutezKeyPhrasesHeading: "Phrases clés",
  ecoutezExportDeck: "Exporter le vocabulaire en paquet",
  ecoutezGoToDrill: "Aller pratiquer ce paquet",
  ecoutezNewEpisode: "Nouvel épisode",

  libraryNavLink: "Bibliothèque",
  libraryIntro: "Parcourez des paquets prêts à l'emploi par langue et par thème, et ajoutez-les directement à vos paquets — sans rien taper ni importer.",
  libraryLanguageLabel: "Langue",
  libraryBrowseBtn: "Parcourir",
  libraryWordCount: (n) => `${n} mots`,
  libraryDeckCount: (n) => `${n} paquets`,
  libraryLoading: "Chargement de la bibliothèque…",
  libraryLoadFailed: "Impossible de charger cette bibliothèque — réessayez dans un instant.",
  libraryAddBtn: "Ajouter à mes paquets",
  libraryAddedBtn: "✓ Ajouté",
  libraryMixedGroup: "Mixte (petites catégories regroupées)",

  podcastsHeading: "Podcasts",
  podcastsIntro: "Écoutez un épisode, ajoutez son vocabulaire comme paquet, travaillez-le puis réécoutez — le lien reste attaché au paquet.",
  podcastListen: "Écouter",
  podcastEpisodeCount: (n) => `${n} ${n === 1 ? "épisode" : "épisodes"}`,

  statsStreak: (n) => `🔥 Série de ${n} jour${n === 1 ? "" : "s"}`,
  statsMinutesToday: (n) => `${n} min aujourd'hui`,

  goToCard: "Aller à la carte",
  goToCardPlaceholder: "#",
  goToBtn: "Aller",
  bookmarkSet: "🔖 Marquer cet endroit",
  bookmarkGo: (n) => `↩ Aller au signet (${n})`,
  statusBookmarkSet: (n) => `Carte ${n} marquée.`,

  footer: "Connectez une enceinte Bluetooth et appuyez sur lecture. Gardez l'écran allumé pendant l'entraînement.",

  statusLoadedPhrases: (n) => `${n} phrases chargées.`,
  statusNoPhrasesFound: "Aucune phrase trouvée — deux colonnes attendues, une paire par ligne.",
  statusSwitchedTarget: (name) => `Changé pour ${name} — paquet de départ chargé. Importez ou générez un paquet pour le remplacer.`,
  statusSavedDeck: (name) => `« ${name} » enregistré dans vos paquets.`,
  statusGenerating: (deckName) => `Génération : ${deckName}…`,
  statusGenerationFailed: (msg) => `Échec de la génération : ${msg}`,

  aiErrNoKey: "Aucune clé API — ajoutez-en une dans Réglages IA, puis réessayez.",
  aiErrAuth: "Votre clé API a été refusée. Elle a peut-être expiré, été révoquée, ou été collée de façon incomplète — ajoutez-en une nouvelle dans Réglages IA.",
  aiErrRateLimit: "Votre fournisseur d'IA limite vos requêtes. Patientez un instant, puis réessayez.",
  aiErrQuota: "Votre compte IA n'a plus de crédit. Rechargez-le chez votre fournisseur, puis réessayez.",
  aiErrProvider: "Votre fournisseur d'IA rencontre un problème de son côté. Réessayez dans une minute.",
  aiErrNetwork: "Impossible de joindre votre fournisseur d'IA. Vérifiez votre connexion et réessayez.",
  statusAiSettingsSaved: "Réglages IA enregistrés.",
  statusAiSettingsSavedNoKey: "Réglages IA enregistrés — aucune clé définie, Générer reste désactivé tant que vous n'en ajoutez pas une.",
  statusKeyForgotten: "Clé API oubliée.",
  statusGenerationEmptyResponse: "format de réponse illisible",
  statusNothingDue: "Rien à réviser pour l'instant — bravo.",
  statusSyncSaved: "Synchronisé.",
  statusSyncRestored: "Restauré depuis la synchronisation.",
  statusSyncFailed: (msg) => `Échec de la synchronisation : ${msg}`,
  statusSyncStopped: "Synchronisation arrêtée sur cet appareil — vos données restent ici, rien n'a été supprimé.",
  statusSyncNeedsKey: "Entrez d'abord une clé.",
  statusEcoutezGenerationFailed: (msg) => `Impossible de générer cet épisode : ${msg}`,
  statusEcoutezExported: (name) => `Exporté sous « ${name} » — retrouvez-le dans Vos paquets.`,
  statusEcoutezNeedsKey: "Ajoutez d'abord une clé API dans Réglages IA sur la page principale.",
  statusLibraryDeckAdded: (label) => `« ${label} » ajouté à vos paquets.`,
};

const es: UiStrings = {
  phaseReady: "Listo",
  promptPressPlay: "Pulsa reproducir para empezar",
  phaseListen: "Escucha",
  phaseYourTurn: (lang) => `Tu turno — dilo en ${lang}`,
  phaseAnswer: "Respuesta",
  phaseDidYouGetIt: "¿Lo sabías?",
  phasePaused: "En pausa",
  phaseTestComplete: "Test completado",
  phaseDeckComplete: "Mazo completado",
  phaseTestReady: "Test listo — pulsa reproducir",
  phaseReadyNextCard: "Listo para la siguiente tarjeta — pulsa reproducir",
  correctOutOf: (c, t) => `${c} / ${t} correctas`,

  starterDeck: (n) => `Mazo inicial · ${n} frases`,
  deckPhrases: (label, n) => `${label} · ${n} frases`,

  nativeLanguage: "Idioma nativo",
  language: "Idioma de estudio",
  mode: "Modo",
  modeHint: "Test = evalúate y obtén una puntuación",
  drill: "Práctica",
  test: "Test",
  autoplay: "Reproducción automática",
  autoplayHint: "Desactivado = pausa tras cada tarjeta, pulsa reproducir para continuar",
  thinkingTime: "Tiempo de reflexión",
  thinkingTimeHint: "Pausa antes de la respuesta",
  speechSpeed: "Velocidad de voz",
  direction: "Dirección",
  dirTo: (short) => `→ ${short}`,
  shuffle: "Aleatorio",
  loopDeck: "Repetir mazo",
  showText: "Mostrar texto",
  showTextHint: "Desactivado = solo audio",
  peekAria: "Mostrar las dos caras de esta tarjeta",

  myDecksHeading: "Mis mazos",
  activeDeckLabel: "Mazo activo",
  uploadCsv: "Subir CSV",
  pastePhrases: "Pegar frases",
  aiSettingsBtn: "Ajustes de IA",
  generateWithAi: "✦ Generar con IA",
  generateDisabledTitle: "Añade primero una clave API en Ajustes de IA",
  downloadDeck: "Descargar mazo",
  saveCurrentDeck: "Guardar mazo actual",
  pasteBoxPlaceholder: "Una frase por línea:\n¿Dónde está la estación?, Where is the station?\nQuisiera un café, I would like a coffee",
  loadPhrases: "Cargar frases",
  cancel: "Cancelar",
  saveDeckNamePlaceholder: "Nombre del mazo",
  save: "Guardar",
  forgetKey: "Olvidar clave",
  aiKeyPlaceholder: "Tu clave API — guardada solo en este navegador",
  noGrammarFocus: "Sin enfoque gramatical — solo tema",
  topicPlaceholder: "Tema (opcional), p. ej. pedir vino, ciclismo, en el taller de cerámica",
  phrasesOption: "Frases",
  singleWordsOption: "Palabras sueltas",
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado",
  countOption: (n) => `${n} frases`,
  generate: "Generar",
  generating: "Generando…",
  yourDecks: "Tus mazos",
  load: "Cargar",
  delete: "Eliminar",

  knewIt: "✓ Lo sabía",
  missedIt: "✗ Fallé",
  newTest: "Nuevo test",
  practiseMisses: (n) => `Practicar ${n} ${n === 1 ? "fallo" : "fallos"}`,

  dueToday: (n) => `Para repasar (${n})`,
  dueQueueLabel: (n) => `Para repasar · ${n} frases`,

  saveAndSync: "Guardar y sincronizar",
  storageLabel: "El almacenamiento de este navegador",
  storagePersisted: "Protegido. Este navegador se ha comprometido a conservar tus mazos, tu progreso y tu clave hasta que los borres tú.",
  storageAtRisk: "En riesgo. Este navegador puede borrar tus mazos y tu clave en cualquier momento, sin avisar — ocurre cuando el disco se llena, o tras una semana sin visitarlo. Instala Répétez (Añadir al Dock o a la pantalla de inicio) y eso se acaba.",
  syncIntro: "Accede a tus mazos y tu progreso en otro dispositivo. Genera una clave en este dispositivo — sin cuenta, sin correo.",
  syncGenerateKey: "Generar una clave",
  syncYourKey: "Tu clave",
  syncKeyHint: "Anótala — no hay recuperación de contraseña. Cualquiera con esta clave puede leer y sobrescribir estos datos.",
  syncReveal: "Mostrar",
  syncHide: "Ocultar",
  syncCopy: "Copiar",
  statusSyncCopied: "Clave copiada al portapapeles.",
  syncNow: "Sincronizar",
  syncStop: "Dejar de sincronizar en este dispositivo",
  syncRestoreLabel: "¿Ya tienes una clave de otro dispositivo?",
  syncRestorePlaceholder: "XXXX-XXXX-XXXX-XXXX-XXXX",
  syncRestoreBtn: "Restaurar",

  resetLabel: "Restablecer este dispositivo",
  resetHint: "Borra los mazos guardados, los ajustes, las puntuaciones, el calendario de repaso, la clave API y esta clave de este navegador: la app vuelve a como la ve quien entra por primera vez. Tu copia sincronizada no se borra — restáurala con la clave de arriba. Anótala antes: sin ella, esa copia no se puede recuperar nunca.",
  resetBtn: "Restablecer…",
  resetConfirmBtn: "Sí, borrar este dispositivo",
  resetBusy: "Borrando…",

  navLabel: "Secciones principales",
  repetezNavLink: "Répétez",
  repetezNavHint: "En voz alta",
  ecoutezNavHint: "Escuchar",
  libraryNavHint: "Mazos listos",
  repetezIntro: "Escucha la frase, dila en voz alta en tu idioma de estudio y luego escucha la respuesta. Carga un mazo abajo — o cambia al modo Test para puntuarte.",
  introHide: "Ocultar esta nota",
  introShow: "Mostrar la nota de esta página",

  settingsHeading: "Ajustes",
  groupLanguages: "Idiomas",
  groupPractice: "Práctica",
  groupPlayback: "Reproducción",
  sessionHeading: "Esta sesión",
  deckGetPhrases: "Añadir frases",

  ecoutezNavLink: "Écoutez",
  ecoutezSourceLabel: "Fuente",
  ecoutezIntro: "Escucha un texto breve a tu nivel, dos veces — lento y luego natural — con vocabulario antes y un resumen después.",
  ecoutezModeTopic: "Tema",
  ecoutezModePaste: "Pegar texto para simplificar",
  ecoutezTopicPlaceholder: "Tema (opcional), p. ej. una salida al mercado, planes de fin de semana",
  ecoutezPastePlaceholder: "Pega un texto auténtico y se simplificará a tu nivel",
  ecoutezLevelLabel: "Nivel",
  ecoutezGenerate: "Generar episodio",
  ecoutezGenerating: "Redactando tu episodio…",
  ecoutezVocabHeading: "Vista previa del vocabulario",
  ecoutezPreviewVocab: "Escuchar vista previa del vocabulario",
  ecoutezStartListening: "Empezar a escuchar",
  ecoutezPass1: "Escuchando — pasada lenta",
  ecoutezPass2: "Escuchando — pasada natural",
  ecoutezSummaryHeading: "Resumen",
  ecoutezQuestionsHeading: "Preguntas de comprensión",
  ecoutezKeyPhrasesHeading: "Frases clave",
  ecoutezExportDeck: "Exportar vocabulario como mazo",
  ecoutezGoToDrill: "Ir a practicar este mazo",
  ecoutezNewEpisode: "Nuevo episodio",

  libraryNavLink: "Biblioteca",
  libraryIntro: "Explora mazos ya preparados por idioma y tema, y añádelos directamente a tus propios mazos — sin escribir ni importar nada.",
  libraryLanguageLabel: "Idioma",
  libraryBrowseBtn: "Explorar",
  libraryWordCount: (n) => `${n} palabras`,
  libraryDeckCount: (n) => `${n} mazos`,
  libraryLoading: "Cargando biblioteca…",
  libraryLoadFailed: "No se pudo cargar esta biblioteca — inténtalo de nuevo en un momento.",
  libraryAddBtn: "Añadir a mis mazos",
  libraryAddedBtn: "✓ Añadido",
  libraryMixedGroup: "Mixto (categorías pequeñas combinadas)",

  podcastsHeading: "Pódcasts",
  podcastsIntro: "Escucha un episodio, añade su vocabulario como mazo, practícalo y vuelve a escuchar — el enlace se queda con el mazo.",
  podcastListen: "Escuchar",
  podcastEpisodeCount: (n) => `${n} ${n === 1 ? "episodio" : "episodios"}`,

  statsStreak: (n) => `🔥 Racha de ${n} día${n === 1 ? "" : "s"}`,
  statsMinutesToday: (n) => `${n} min hoy`,

  goToCard: "Ir a la tarjeta",
  goToCardPlaceholder: "#",
  goToBtn: "Ir",
  bookmarkSet: "🔖 Marcar este punto",
  bookmarkGo: (n) => `↩ Ir al marcador (${n})`,
  statusBookmarkSet: (n) => `Tarjeta ${n} marcada.`,

  footer: "Conecta un altavoz Bluetooth y pulsa reproducir. Mantén la pantalla encendida mientras practicas.",

  statusLoadedPhrases: (n) => `${n} frases cargadas.`,
  statusNoPhrasesFound: "No se encontraron frases — se esperan dos columnas, un par por línea.",
  statusSwitchedTarget: (name) => `Cambiado a ${name} — mazo inicial cargado. Sube o genera un mazo para reemplazarlo.`,
  statusSavedDeck: (name) => `"${name}" guardado en tus mazos.`,
  statusGenerating: (deckName) => `Generando: ${deckName}…`,
  statusGenerationFailed: (msg) => `Error al generar: ${msg}`,

  aiErrNoKey: "Aún no hay clave API — añade una en Ajustes de IA y vuelve a intentarlo.",
  aiErrAuth: "Tu clave API fue rechazada. Puede haber caducado, haber sido revocada o haberse pegado incompleta — añade una nueva en Ajustes de IA.",
  aiErrRateLimit: "Tu proveedor de IA está limitando tus peticiones. Espera un momento y vuelve a intentarlo.",
  aiErrQuota: "Tu cuenta de IA se ha quedado sin crédito. Recárgala con tu proveedor y vuelve a intentarlo.",
  aiErrProvider: "Tu proveedor de IA tiene un problema por su parte. Inténtalo de nuevo en un minuto.",
  aiErrNetwork: "No se pudo contactar con tu proveedor de IA. Comprueba tu conexión y vuelve a intentarlo.",
  statusAiSettingsSaved: "Ajustes de IA guardados.",
  statusAiSettingsSavedNoKey: "Ajustes de IA guardados — sin clave definida, Generar seguirá desactivado hasta que añadas una.",
  statusKeyForgotten: "Clave API olvidada.",
  statusGenerationEmptyResponse: "no se pudo leer el formato de la respuesta",
  statusNothingDue: "Nada que repasar por ahora — bien hecho.",
  statusSyncSaved: "Sincronizado.",
  statusSyncRestored: "Restaurado desde la sincronización.",
  statusSyncFailed: (msg) => `Error al sincronizar: ${msg}`,
  statusSyncStopped: "Sincronización detenida en este dispositivo — tus datos permanecen aquí, no se ha eliminado nada.",
  statusSyncNeedsKey: "Introduce primero una clave.",
  statusEcoutezGenerationFailed: (msg) => `No se pudo generar el episodio: ${msg}`,
  statusEcoutezExported: (name) => `Exportado como "${name}" — encuéntralo en Tus mazos.`,
  statusEcoutezNeedsKey: "Añade primero una clave API en Ajustes de IA en la página principal.",
  statusLibraryDeckAdded: (label) => `Se añadió «${label}» a tus mazos.`,
};

const it: UiStrings = {
  phaseReady: "Pronto",
  promptPressPlay: "Premi play per iniziare",
  phaseListen: "Ascolta",
  phaseYourTurn: (lang) => `Tocca a te — dillo in ${lang}`,
  phaseAnswer: "Risposta",
  phaseDidYouGetIt: "L'hai indovinato?",
  phasePaused: "In pausa",
  phaseTestComplete: "Test completato",
  phaseDeckComplete: "Mazzo completato",
  phaseTestReady: "Test pronto — premi play",
  phaseReadyNextCard: "Pronto per la prossima carta — premi play",
  correctOutOf: (c, t) => `${c} / ${t} corrette`,

  starterDeck: (n) => `Mazzo iniziale · ${n} frasi`,
  deckPhrases: (label, n) => `${label} · ${n} frasi`,

  nativeLanguage: "Lingua madre",
  language: "Lingua di studio",
  mode: "Modalità",
  modeHint: "Test = valutati da solo e ottieni un punteggio",
  drill: "Esercizio",
  test: "Test",
  autoplay: "Riproduzione automatica",
  autoplayHint: "Disattivata = pausa dopo ogni carta, premi play per la successiva",
  thinkingTime: "Tempo di riflessione",
  thinkingTimeHint: "Pausa prima della risposta",
  speechSpeed: "Velocità della voce",
  direction: "Direzione",
  dirTo: (short) => `→ ${short}`,
  shuffle: "Mescola",
  loopDeck: "Ripeti il mazzo",
  showText: "Mostra il testo",
  showTextHint: "Disattivato = solo audio",
  peekAria: "Mostra entrambi i lati di questa carta",

  myDecksHeading: "I miei mazzi",
  activeDeckLabel: "Mazzo attivo",
  uploadCsv: "Carica CSV",
  pastePhrases: "Incolla frasi",
  aiSettingsBtn: "Impostazioni IA",
  generateWithAi: "✦ Genera con l'IA",
  generateDisabledTitle: "Aggiungi prima una chiave API in Impostazioni IA",
  downloadDeck: "Scarica il mazzo",
  saveCurrentDeck: "Salva il mazzo attuale",
  pasteBoxPlaceholder: "Una frase per riga:\nDov'è la stazione?, Où est la gare ?\nVorrei un caffè, Je voudrais un café",
  loadPhrases: "Carica le frasi",
  cancel: "Annulla",
  saveDeckNamePlaceholder: "Nome del mazzo",
  save: "Salva",
  forgetKey: "Dimentica la chiave",
  aiKeyPlaceholder: "La tua chiave API — salvata solo in questo browser",
  noGrammarFocus: "Nessun focus grammaticale — solo argomento",
  topicPlaceholder: "Argomento (facoltativo), es. ordinare il vino, andare in bici, in ceramica",
  phrasesOption: "Frasi",
  singleWordsOption: "Parole singole",
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzato",
  countOption: (n) => `${n} frasi`,
  generate: "Genera",
  generating: "Generazione…",
  yourDecks: "I tuoi mazzi",
  load: "Carica",
  delete: "Elimina",

  knewIt: "✓ Lo sapevo",
  missedIt: "✗ Sbagliato",
  newTest: "Nuovo test",
  practiseMisses: (n) => `Esercitati su ${n} ${n === 1 ? "errore" : "errori"}`,

  dueToday: (n) => `Da ripassare oggi (${n})`,
  dueQueueLabel: (n) => `Da ripassare oggi · ${n} ${n === 1 ? "frase" : "frasi"}`,

  saveAndSync: "Salva e sincronizza",
  storageLabel: "L'archiviazione di questo browser",
  storagePersisted: "Protetta. Questo browser si è impegnato a conservare i tuoi mazzi, i tuoi progressi e la tua chiave finché non li elimini tu.",
  storageAtRisk: "A rischio. Questo browser può cancellare i tuoi mazzi e la tua chiave in qualsiasi momento, senza preavviso — succede quando il disco si riempie, o dopo una settimana senza visite. Installa Répétez (Aggiungi al Dock o alla schermata Home) e questo non accade più.",
  syncIntro: "Porta i tuoi mazzi e i tuoi progressi su un altro dispositivo. Genera una chiave su questo dispositivo — niente account, niente email.",
  syncGenerateKey: "Genera una chiave",
  syncYourKey: "La tua chiave",
  syncKeyHint: "Annotala — non esiste il recupero della password. Chiunque abbia questa chiave può leggere e sovrascrivere questi dati.",
  syncReveal: "Mostra",
  syncHide: "Nascondi",
  syncCopy: "Copia",
  statusSyncCopied: "Chiave copiata negli appunti.",
  syncNow: "Sincronizza ora",
  syncStop: "Interrompi la sincronizzazione su questo dispositivo",
  syncRestoreLabel: "Hai già una chiave da un altro dispositivo?",
  syncRestorePlaceholder: "XXXX-XXXX-XXXX-XXXX-XXXX",
  syncRestoreBtn: "Ripristina",

  resetLabel: "Reimposta questo dispositivo",
  resetHint: "Cancella da questo browser i mazzi salvati, le impostazioni, i punteggi, il calendario di ripasso, la chiave API e questa chiave: l'app torna come la vede chi entra per la prima volta. La tua copia sincronizzata non viene eliminata — ripristinala con la chiave qui sopra. Annota prima la chiave: senza, quella copia non è più recuperabile.",
  resetBtn: "Reimposta…",
  resetConfirmBtn: "Sì, cancella questo dispositivo",
  resetBusy: "Cancellazione…",

  navLabel: "Sezioni principali",
  repetezNavLink: "Répétez",
  repetezNavHint: "Ad alta voce",
  ecoutezNavHint: "Ascoltare",
  libraryNavHint: "Mazzi pronti",
  repetezIntro: "Ascolta la frase, dilla ad alta voce nella tua lingua di studio, poi ascolta la risposta. Carica un mazzo qui sotto — oppure passa alla modalità Test per valutarti.",
  introHide: "Nascondi questa nota",
  introShow: "Mostra la nota su questa pagina",

  settingsHeading: "Impostazioni",
  groupLanguages: "Lingue",
  groupPractice: "Allenamento",
  groupPlayback: "Riproduzione",
  sessionHeading: "Questa sessione",
  deckGetPhrases: "Aggiungi frasi",

  ecoutezNavLink: "Écoutez",
  ecoutezSourceLabel: "Fonte",
  ecoutezIntro: "Ascolta un breve testo al tuo livello, due volte — prima lento, poi naturale — con il vocabolario prima e un riepilogo dopo.",
  ecoutezModeTopic: "Argomento",
  ecoutezModePaste: "Incolla un testo da semplificare",
  ecoutezTopicPlaceholder: "Argomento (facoltativo), es. una gita al mercato, i piani per il fine settimana",
  ecoutezPastePlaceholder: "Incolla un testo autentico e verrà semplificato al tuo livello",
  ecoutezLevelLabel: "Livello",
  ecoutezGenerate: "Genera episodio",
  ecoutezGenerating: "Sto scrivendo il tuo episodio…",
  ecoutezVocabHeading: "Anteprima del vocabolario",
  ecoutezPreviewVocab: "Ascolta il vocabolario",
  ecoutezStartListening: "Inizia ad ascoltare",
  ecoutezPass1: "Ascolto — passaggio lento",
  ecoutezPass2: "Ascolto — passaggio naturale",
  ecoutezSummaryHeading: "Riepilogo",
  ecoutezQuestionsHeading: "Domande di comprensione",
  ecoutezKeyPhrasesHeading: "Frasi chiave",
  ecoutezExportDeck: "Esporta il vocabolario come mazzo",
  ecoutezGoToDrill: "Vai a esercitarti con questo mazzo",
  ecoutezNewEpisode: "Nuovo episodio",

  libraryNavLink: "Biblioteca",
  libraryIntro: "Esplora mazzi già pronti per lingua e argomento e aggiungili direttamente ai tuoi mazzi — senza scrivere né caricare nulla.",
  libraryLanguageLabel: "Lingua",
  libraryBrowseBtn: "Sfoglia",
  libraryWordCount: (n) => `${n} parole`,
  libraryDeckCount: (n) => `${n} mazzi`,
  libraryLoading: "Caricamento della biblioteca…",
  libraryLoadFailed: "Impossibile caricare questa biblioteca — riprova tra poco.",
  libraryAddBtn: "Aggiungi ai miei mazzi",
  libraryAddedBtn: "✓ Aggiunto",
  libraryMixedGroup: "Varie (categorie più piccole raggruppate)",

  podcastsHeading: "Podcast",
  podcastsIntro: "Ascolta un episodio, aggiungi il suo vocabolario come mazzo, esercitati e riascolta — il link resta con il mazzo.",
  podcastListen: "Ascolta",
  podcastEpisodeCount: (n) => `${n} ${n === 1 ? "episodio" : "episodi"}`,

  statsStreak: (n) => `🔥 ${n} giorni di fila`,
  statsMinutesToday: (n) => `${n} min oggi`,

  goToCard: "Vai alla carta",
  goToCardPlaceholder: "#",
  goToBtn: "Vai",
  bookmarkSet: "🔖 Segna qui",
  bookmarkGo: (n) => `↩ Vai al segnalibro (${n})`,
  statusBookmarkSet: (n) => `Segnalibro sulla carta ${n}.`,

  footer: "Collega un altoparlante Bluetooth e premi play. Tieni lo schermo acceso mentre ti eserciti.",

  statusLoadedPhrases: (n) => `Caricate ${n} frasi.`,
  statusNoPhrasesFound: "Nessuna frase trovata — servono due colonne, una coppia per riga.",
  statusSwitchedTarget: (name) => `Passato a ${name} — mazzo iniziale caricato. Carica o genera un mazzo per sostituirlo.`,
  statusSavedDeck: (name) => `"${name}" salvato nei tuoi mazzi.`,
  statusGenerating: (deckName) => `Generazione: ${deckName}…`,
  statusGenerationFailed: (msg) => `Generazione non riuscita: ${msg}`,

  aiErrNoKey: "Nessuna chiave API — aggiungine una in Impostazioni IA e riprova.",
  aiErrAuth: "La tua chiave API è stata rifiutata. Potrebbe essere scaduta, revocata o incollata in modo incompleto — aggiungine una nuova in Impostazioni IA.",
  aiErrRateLimit: "Il tuo fornitore di IA sta limitando le richieste. Aspetta un momento e riprova.",
  aiErrQuota: "Il tuo account IA ha esaurito il credito. Ricaricalo presso il fornitore e riprova.",
  aiErrProvider: "Il tuo fornitore di IA ha avuto un problema dalla sua parte. Riprova tra un minuto.",
  aiErrNetwork: "Impossibile contattare il tuo fornitore di IA. Controlla la connessione e riprova.",
  statusAiSettingsSaved: "Impostazioni IA salvate.",
  statusAiSettingsSavedNoKey: "Impostazioni IA salvate — nessuna chiave impostata, Genera resta disattivato finché non ne aggiungi una.",
  statusKeyForgotten: "Chiave API dimenticata.",
  statusGenerationEmptyResponse: "non è stato possibile leggere il formato della risposta",
  statusNothingDue: "Niente da ripassare al momento — ottimo lavoro.",
  statusSyncSaved: "Sincronizzato.",
  statusSyncRestored: "Ripristinato dalla sincronizzazione.",
  statusSyncFailed: (msg) => `Sincronizzazione non riuscita: ${msg}`,
  statusSyncStopped: "Sincronizzazione interrotta su questo dispositivo — i tuoi dati restano qui, non è stato eliminato nulla.",
  statusSyncNeedsKey: "Inserisci prima una chiave.",
  statusEcoutezGenerationFailed: (msg) => `Impossibile generare questo episodio: ${msg}`,
  statusEcoutezExported: (name) => `Esportato come "${name}" — lo trovi in I tuoi mazzi.`,
  statusEcoutezNeedsKey: "Aggiungi prima una chiave API in Impostazioni IA nella pagina principale.",
  statusLibraryDeckAdded: (label) => `"${label}" aggiunto ai tuoi mazzi.`,
};

const DICTS: Record<UiLangCode, UiStrings> = { en, fr, es, it };

/** Turns a failure kind from the generate route into something worth reading. Falls
 *  back to the vendor's own message only for "unknown" — everything the app can
 *  recognise gets advice on what to actually do about it. */
export function aiErrorText(t: UiStrings, kind: AiErrorKind | undefined, fallback: string): string {
  switch (kind) {
    case "no_key":
      return t.aiErrNoKey;
    case "auth":
      return t.aiErrAuth;
    case "rate_limit":
      return t.aiErrRateLimit;
    case "quota":
      return t.aiErrQuota;
    case "provider":
      return t.aiErrProvider;
    case "network":
      return t.aiErrNetwork;
    default:
      return fallback;
  }
}

export function getStrings(uiLang: LangCode): UiStrings {
  // Falls back to English for a studiable-but-untranslated language. Shouldn't
  // normally arise — the native-language control only offers UI_LANGS — but it
  // keeps a restored setting or synced payload from blanking the whole interface.
  return DICTS[uiLang as UiLangCode] ?? en;
}
