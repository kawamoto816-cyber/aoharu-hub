import type { NobelEn } from "./types";

// トマス・リンダールの英語版。日本語のページ（laureates/lindahl.ts）の訳。新しい事実は足していない。

export const LINDAHL_EN: NobelEn = {
  tagline:
    "A Swedish-born scientist who showed DNA is far more fragile than thought and that cells have ways to repair it. As a teen he cycled around searching for wild orchids.",
  data: [
    ["Born", "28 January 1938, Stockholm, Sweden"],
    ["Prize", "Nobel Prize in Chemistry 2015 (one third each with Modrich and Sancar)"],
    ["Affiliation at the time", "Francis Crick Institute and Clare Hall Laboratory (United Kingdom)"],
    ["Education", "1967 doctorate, Karolinska Institutet"],
    ["Career", "Princeton; Rockefeller University; 1978–82 professor, University of Gothenburg; from 1981 Clare Hall Laboratory, UK"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Our DNA is damaged every day by ultraviolet light and chemical reactions in the body. In the early 1970s Lindahl showed DNA decays far faster than thought, so fast that life could not exist without repair.",
    },
    {
      title: "How he thought about it",
      body: "The three revealed, at the molecular level, how cells monitor and repair DNA damage. Lindahl studied how damaged bases are replaced, Sancar how ultraviolet damage is repaired, and Modrich how copying errors are corrected.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says the copy-error repair system reduces mistakes about a thousandfold, and this knowledge can be used, for example, to develop new cancer treatments.",
    },
  ],
  stories: [
    {
      title: "Hunting wild orchids",
      body: "As a teenager he spent summers cycling around Gotland searching for rare wild orchids.",
    },
    {
      title: "Piano and clarinet",
      body: "He played jazz and classical music on piano and clarinet; though he did not practice enough, he could get through most Beethoven sonatas.",
    },
    {
      title: "Long-distance running",
      body: "Not especially talented at sports, he enjoyed long-distance running.",
    },
  ],
  impact: {
    lead: "Revealing how DNA is repaired deepened understanding of how life protects itself. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Fragile DNA",
        value: "Early 1970s",
        note: "He showed DNA decays far faster than thought.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
