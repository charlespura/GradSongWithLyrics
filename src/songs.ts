export interface Song {
  id: string;
  title: string;
  artist: string;
  media: { label: string; src: string; local: boolean }[];
}

export const songs: Song[] = [
  {
    id: "you-are-mine",
    title: "You Are Mine",
    artist: "David Haas",
    media: [
      {
        label: "Performance",
        src: "https://www.youtube.com/embed/Sgm9lkTNQmc?si=mimEZIqy6ZICdhwn",
        local: false,
      },
      {
        label: "Minus One",
        src: "https://www.youtube.com/embed/5B0KVQpCgPQ?si=ZTSd2PCHESwTLJ45",
        local: false,
      },
    ],
  },
  {
    id: "saranggola",
    title: "Saranggola",
    artist: "Ben&Ben",
    media: [
      {
        label: "Performance",
        src: "https://www.youtube.com/embed/eTQS39ufnCM?si=gqBj__lGq3maTOYt",
        local: false,
      },
      {
        label: "Minus One",
        src: "https://www.youtube.com/embed/vwRipEXb86k?si=pMc5lXHl6jmMuDvR",
        local: false,
      },
    ],
  },
  {
    id: "kaibigan-ko-paaralan-ko",
    title: "Kaibigan Ko, Paaralan Ko",
    artist:
      "Sir. Rommel Constantino & Ms. Rodessa Impas (sung) | Sir. Ronnie N. Velez (composed)",
    media: [
      {
        label: "Video",
        src: "https://www.youtube.com/embed/MT5y58Ngk5A?si=PF2cGFKDWdwbHKCX",
        local: false,
      },
    ],
  },
  {
    id: "bcp-hymn",
    title: "BCP Hymn",
    artist: "Bestlink College of the Philippines",
    media: [
      {
        label: "Video",
        src: "https://www.youtube.com/embed/NuEYO11Wb4E?si=4VIXPow2obxmuR0b",
        local: false,
      },
    ],
  },
  {
    id: "liwanag-sa-dilim",
    title: "Liwanag sa Dilim",
    artist: "PABLO of SB19 | From Incognito | Dance music",
    media: [
      {
        label: "Video",
        src: "https://www.youtube.com/embed/U6Mv9ZVcMcI?si=Pd7gQixODdf-hrdL",
        local: false,
      },
      {
        label: "Local Video",
        src: "video/LiwanagsaDilim.mp4",
        local: true,
      },
    ],
  },
];
