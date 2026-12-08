import type { NobelEn } from "./types";

// 小柴昌俊の英語版。日本語のページ（laureates/koshiba.ts）の訳。新しい事実は足していない。

export const KOSHIBA_EN: NobelEn = {
  tagline:
    "He caught neutrinos, particles that pass through almost anything, in a huge tank of water inside a mine, and made the first clear detection of neutrinos from an exploding star.",
  photoAlt: "Portrait of Masatoshi Koshiba, with white hair",
  photoCaption:
    "Masatoshi Koshiba (2002, photo: Cabinet Public Affairs Office of Japan)",
  data: [
    ["Born", "19 September 1926, Toyohashi, Aichi Prefecture"],
    ["Died", "12 November 2020, Tokyo"],
    [
      "Prize",
      "Nobel Prize in Physics 2002 (half shared with Davis of the United States; the other half to Giacconi)",
    ],
    ["Affiliation at the time", "University of Tokyo"],
    [
      "University",
      "Graduated from the University of Tokyo in 1951; doctorate from the University of Rochester in 1955",
    ],
    [
      "Where he worked",
      "Research associate at the University of Chicago (1955–1958); University of Tokyo from 1958, professor 1970–1987; professor at Tokai University, 1987–1997",
    ],
    [
      "Kamiokande",
      "A huge tank of water inside a mine; observing since the 1980s",
    ],
    [
      "Other honours",
      "Nishina Memorial Prize (1987); Order of Culture (1988); Wolf Prize (2000)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Neutrinos are particles produced when hydrogen turns into helium (nuclear fusion) inside the Sun and other stars. They hardly react with matter at all, so although trillions of them pass through our bodies every second, we never notice. Catching and studying them was extremely difficult.",
    },
    {
      title: "How he thought about it",
      body: "Koshiba and his colleagues built Kamiokande, a huge tank filled with water, inside a mine in Japan. The inside of the tank is lined with light detectors (photomultiplier tubes). On the rare occasions when a neutrino reacts in the water, a small flash of light is produced. Recording that light shows that a neutrino arrived and which direction it came from.",
    },
    {
      title: "How it was confirmed",
      body: "Kamiokande showed that neutrinos were coming from the direction of the Sun, confirming the discovery by Davis in the United States. Then, on 23 February 1987, it caught neutrinos from supernova SN 1987A, about 170,000 light-years away. Of the roughly 10,000 trillion (10 to the 16th power) that passed through the detector, it caught 12. The Nobel Foundation describes this as the first clear observation of neutrinos born outside our galaxy.",
    },
  ],
  stories: [
    {
      title: "Twelve out of 10,000 trillion",
      body: "About 10,000 trillion neutrinos from the supernova passed through the detector. Only 12 of them were caught. The Nobel Foundation describes this as the first clear observation of neutrinos born outside our galaxy.",
      imageAlt:
        "A glowing pink ring in dark space, with bright stars around it",
      imageCaption:
        "The remnant of supernova SN 1987A (Hubble Space Telescope image, released 2007)",
    },
    {
      title: "The “eyes” that catch the light",
      body: "The inside of the Kamiokande tank was lined with photomultiplier tubes. These “eyes” record the faint light that a neutrino produces in the water.",
      imageAlt:
        "A glass device shaped like a very large light bulb, in a display case",
      imageCaption:
        "A photomultiplier tube (on display at the Gifu-Kakamigahara Air and Space Museum)",
    },
    {
      title: "2,000 in 30 years",
      body: "Davis, who shared the prize, placed a tank holding about 600 tonnes of liquid in a mine and over 30 years caught 2,000 neutrinos from the Sun. The result showed that the Sun’s energy comes from nuclear fusion. Koshiba’s Kamiokande confirmed this by a different method.",
    },
    {
      title: "New windows on the universe",
      body: "The Nobel Foundation introduced the 2002 Physics prize as “two new windows on the universe.” One is neutrinos; the other is Giacconi’s X-rays. They opened ways to study a universe that cannot be seen with light.",
    },
  ],
  impact: {
    lead: "Research on catching neutrinos does not turn straight into products. The Nobel Foundation says that a new field of research, “neutrino astronomy,” grew out of the work of Davis and Koshiba.",
    items: [
      {
        label: "A new field of research",
        value: "Neutrino astronomy",
        note: "This field studies the inside of the Sun and stars with neutrinos instead of light. The Nobel Foundation explains that the two laureates’ work led to unexpected discoveries and became an active new field.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
