import type { NobelEn } from "./types";

// ヴァルター・ボーテの英語版。日本語のページ（laureates/bothe.ts）の訳。新しい事実は足していない。

export const BOTHE_EN: NobelEn = {
  tagline:
    "He devised the “coincidence method,” which counts only when two counter tubes respond at the same time. It became a foundation for cosmic-ray research and for the study of atomic nuclei.",
  photoAlt:
    "Black-and-white portrait photograph of a man in a white shirt and black tie",
  photoCaption: "Walther Bothe (1954)",
  data: [
    ["Born", "8 January 1891, Oranienburg (near Berlin), Germany"],
    ["Died", "8 February 1957"],
    ["Prize", "Nobel Prize in Physics 1954 (with Born; one half)"],
    [
      "Affiliation at the time",
      "University of Heidelberg; Max Planck Institute for Medical Research (Germany)",
    ],
    [
      "Education",
      "Physics at the University of Berlin (1908–1912); a pupil of Planck",
    ],
    [
      "Career",
      "1913: Physikalisch-Technische Reichsanstalt, Berlin; 1930: Professor, University of Giessen; 1932: Director of the Institute of Physics, University of Heidelberg; 1934: Director of the Institute of Physics at the Kaiser Wilhelm Institute for Medical Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "A counter tube is a device that gives out an electrical signal (a pulse) when a particle passes through it. But with a single tube, you cannot tell where the particle came from or in which direction it travelled.",
    },
    {
      title: "How he thought about it",
      body: "He connected two counter tubes so that a record was made only when both responded at the same time. They respond together when the particles come from the same event, or when a particle is fast enough to pass between the two in an instant. The Nobel Prize “Facts” page gives 1925 and the biographical page gives 1924 for his publication with Geiger.",
    },
    {
      title: "How it was confirmed",
      body: "By lining up counter tubes, only particles travelling in a given direction can be selected and counted. With this method Bothe studied cosmic rays and showed that energy is conserved when a particle collides with a particle of light. This discovery became a foundation of the study of atomic nuclei (nuclear spectroscopy).",
    },
  ],
  stories: [
    {
      title: "An experiment that led to the discovery of the neutron",
      body: "In 1930, together with Becker, he found that when beryllium and other elements are bombarded with alpha rays, a very penetrating radiation is given off. This led to Chadwick’s discovery of the neutron in 1932.",
    },
    {
      title: "Piano and oil painting",
      body: "He loved music and painting. He played the piano and was especially fond of Bach and Beethoven. On holidays he went to the mountains and painted in oils and watercolours.",
    },
    {
      title: "Strict in the laboratory, warm at home",
      body: "In the laboratory he was a strict and demanding teacher. At home in the evenings, on the other hand, he and his wife welcomed guests warmly.",
    },
  ],
  impact: {
    lead: "With a method of counting only what happens at the same time, he opened a way to study the movement of invisible particles. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "The coincidence method",
        value: "1924–1925",
        note: "A method that records only when two counter tubes respond at the same time (the year differs between sources).",
      },
      {
        label: "Cosmic-ray research",
        value: "1929",
        note: "Together with Kolhörster, he showed that cosmic rays contain electrically charged particles that pass through matter.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
