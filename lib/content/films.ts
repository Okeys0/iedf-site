export type FilmKey = "president" | "projects" | "appeal" | "rise";

export type Film = {
  key: FilmKey;
  id: string;
};

/** YouTube Shorts supplied by IEDF. Playback stays on the site; nothing starts on its own. */
export const films: Record<FilmKey, Film> = {
  president: { key: "president", id: "hhLbDTXfj3Q" },
  projects: { key: "projects", id: "2vBinUEgN5s" },
  appeal: { key: "appeal", id: "u3Fq4-h7NgM" },
  rise: { key: "rise", id: "a6ueX9PJ6DI" },
};
