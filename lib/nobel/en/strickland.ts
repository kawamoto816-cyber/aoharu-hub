import type { NobelEn } from "./types";

// ドナ・ストリックランドの英語版。日本語のページ（laureates/strickland.ts）の訳。新しい事実は足していない。

export const STRICKLAND_EN: NobelEn = {
  tagline:
    "A Canadian physicist who, as a graduate student with Mourou, published a way to make intense short laser pulses. The work became her doctoral thesis.",
  data: [
    ["Born", "27 May 1959, Guelph, Ontario, Canada"],
    ["Prize", "Nobel Prize in Physics 2018 (one quarter each with Mourou)"],
    ["Affiliation at the time", "University of Waterloo (Canada)"],
    ["Education", "1981 McMaster University (engineering physics); 1989 doctorate in optics, University of Rochester"],
    ["Career", "From 1988 National Research Council of Canada; Lawrence Livermore National Laboratory; Princeton University; from 1997 University of Waterloo"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Laser light can move tiny objects and create very intense light. But grabbing living cells without harming them, and making intense pulses without destroying the equipment, was difficult.",
    },
    {
      title: "How she thought about it",
      body: "Ashkin developed “optical tweezers,” which use laser light to pull tiny particles to the beam’s center and hold them; in 1987 he captured living bacteria without harming them. Mourou and Strickland devised chirped pulse amplification, which stretches a light pulse in time to weaken it, amplifies it, then compresses it again, and published it in 1985.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says optical tweezers are widely used to study the machinery of life, and chirped pulse amplification is used in millions of corrective eye operations each year.",
    },
  ],
  stories: [
    {
      title: "Like a Christmas tree",
      body: "The first lab laser she saw in graduate school looked to her like a Christmas tree.",
    },
    {
      title: "A search on the floor",
      body: "When a tiny sample flew from her tweezers onto the floor, graduate students got down and searched until they found it.",
    },
    {
      title: "Like magic",
      body: "In her postdoc, seeing colors appear seemingly from nothing felt “like magic.”",
    },
  ],
  impact: {
    lead: "Inventions in laser physics brought new tools to life science and medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Chirped pulse amplification",
        value: "1985",
        note: "They published a method to stretch, amplify and recompress light pulses.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
