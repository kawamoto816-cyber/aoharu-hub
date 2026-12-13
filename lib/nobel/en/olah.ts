import type { NobelEn } from "./types";

// ジョージ・オラーの英語版。日本語のページ（laureates/olah.ts）の訳。新しい事実は足していない。

export const OLAH_EN: NobelEn = {
  tagline:
    "A chemist who used extremely strong acids to make carbocations, positively charged carbon molecules that vanish in an instant, last long enough to study.",
  data: [
    ["Born", "22 May 1927, Budapest, Hungary"],
    ["Died", "8 March 2017, Los Angeles, California, United States"],
    ["Prize", "Nobel Prize in Chemistry 1994 (sole laureate)"],
    ["Affiliation at the time", "University of Southern California (Los Angeles, United States)"],
    ["Education", "Gymnasium in Budapest; Technical University of Budapest (chemistry)"],
    ["Career", "From 1954: a research institute of the Hungarian Academy of Sciences; from 1957: a chemical company in Canada; from 1965: Western Reserve University; from 1977: University of Southern California"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Positively charged carbon molecules (carbocations) were thought to form partway through chemical reactions. But they vanish in less than a millionth of a second, so studying them directly was difficult.",
    },
    {
      title: "How he thought about it",
      body: "In the early 1960s Olah showed that using acids far stronger than ordinary concentrated sulfuric acid (superacids) makes carbocations last long enough to be studied carefully.",
    },
    {
      title: "How it was confirmed",
      body: "This revealed how carbocations behave in detail. The Nobel Foundation’s announcement says it also helps in making fuels suited to engines (high-octane gasoline) and more.",
    },
  ],
  stories: [
    {
      title: "In love with books and history",
      body: "At school he loved history and literature and read many books. As an adult, too, he read a lot.",
    },
    {
      title: "Eight years of Latin",
      body: "At a gymnasium in Budapest he studied Latin for eight years, as well as German and French. He said he had no special interest in chemistry at school.",
    },
    {
      title: "A hydrocarbon institute",
      body: "In 1977 he moved to the University of Southern California and set up an institute for research on hydrocarbons (compounds of carbon and hydrogen).",
    },
  ],
  impact: {
    lead: "Research on carbocations became important knowledge found in organic chemistry textbooks. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Long-lasting carbocations",
        value: "Early 1960s",
        note: "Using very strong acids, he made carbocations possible to study.",
      },
      {
        label: "Toward fuels",
        value: "High-octane fuels",
        note: "The Nobel Foundation’s announcement says it helps in making fuels suited to engines.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
