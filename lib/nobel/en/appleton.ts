import type { NobelEn } from "./types";

// エドワード・アップルトンの英語版。日本語のページ（laureates/appleton.ts）の訳。新しい事実は足していない。

export const APPLETON_EN: NobelEn = {
  tagline:
    "He confirmed that high in the sky there is a layer that reflects radio waves (the ionosphere). A layer still higher up is called the “Appleton layer.”",
  photoAlt:
    "Black-and-white photograph of a man in glasses speaking at a lectern",
  photoCaption: "Edward Appleton (1962)",
  data: [
    ["Born", "6 September 1892, Bradford, United Kingdom"],
    ["Died", "21 April 1965"],
    ["Prize", "Nobel Prize in Physics 1947 (sole laureate)"],
    [
      "Affiliation at the time",
      "Department of Scientific and Industrial Research (London, United Kingdom)",
    ],
    [
      "Education",
      "University of Cambridge (natural sciences; research under J. J. Thomson and Rutherford)",
    ],
    [
      "Career",
      "1924: Professor of Physics, University of London; 1936: Professor, University of Cambridge; 1939: Secretary of the Department of Scientific and Industrial Research",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "At the beginning of the 20th century, when radio waves were sent across the Atlantic, they seemed to follow the curve of the Earth. Radio waves should travel in straight lines, so why do they reach so far?",
    },
    {
      title: "How he thought about it",
      body: "It was thought that high in the sky there is a layer where electrons have been freed by the Sun’s ultraviolet light, and that radio waves are reflected there. Appleton studied how radio waves that had travelled by different paths combine (interference).",
    },
    {
      title: "How it was confirmed",
      body: "In 1924 he confirmed that this layer (the ionosphere) exists and found its height to be 60 miles (about 97 km) above the ground. He also showed that there is another layer further out. That layer is 150 miles (about 241 km) above the ground and is called the “Appleton layer.”",
    },
  ],
  stories: [
    {
      title: "Experiments at a BBC station",
      body: "From the end of 1924 he carried out experiments sending radio waves towards the layer in the sky, using the BBC’s transmitter at Bournemouth.",
    },
    {
      title: "North to study the aurora",
      body: "He travelled as far as northern Norway to study the aurora.",
    },
    {
      title: "Sunspots and radio waves",
      body: "He found that the strength with which the ionosphere reflects radio waves varies with sunspot activity. He also set up a system for forecasting radio conditions, in which more than 40 observing stations around the world took part.",
    },
  ],
  impact: {
    lead: "Understanding the ionosphere made clear why radio waves reach far, and advanced research on long-distance radio communication. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Year he confirmed the ionosphere",
        value: "1924",
        note: "By studying the interference of radio waves, he confirmed that there is a layer that reflects them.",
      },
      {
        label: "Height of the Appleton layer",
        value: "150 miles (about 241 km) above the ground",
        note: "The year of its discovery is given as 1927 on the facts page and as 1926 on the biographical page.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
