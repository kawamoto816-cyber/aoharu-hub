import type { NobelEn } from "./types";

// ロビン・ウォレンの英語版。日本語のページ（laureates/rwarren.ts）の訳。新しい事実は足していない。

export const RWARREN_EN: NobelEn = {
  tagline:
    "An Australian pathologist who noticed spiral bacteria in stomach tissue under the microscope. A camera at age ten made photography his hobby.",
  data: [
    ["Born", "11 June 1937, Adelaide, Australia"],
    ["Died", "23 July 2024, Perth, Australia"],
    ["Prize", "Nobel Prize in Physiology or Medicine 2005 (one half each with Marshall)"],
    ["Affiliation at the time", "Pathologist in Perth"],
    ["Education", "From 1955 University of Adelaide medical school; 1961 bachelor’s degree"],
    ["Career", "Pathology in Adelaide and Melbourne; from 1968 pathologist at Royal Perth Hospital; retired 1999"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Stomach ulcers were thought to be caused by stress and lifestyle, and often came back after healing. Because the stomach is strongly acidic, bacteria were thought unable to live there.",
    },
    {
      title: "How he thought about it",
      body: "From about 1979 Warren noticed spiral-shaped bacteria in stomach tissue. In 1982 Marshall and Warren succeeded in growing this bacterium (Helicobacter pylori) and showed it was present in patients with stomach inflammation and ulcers.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says ulcers that used to keep returning can now be cured with a short course of antibiotics and acid-reducing medicine. It also warns that overuse of antibiotics can lead to resistant bacteria.",
    },
  ],
  stories: [
    {
      title: "Radio in bed",
      body: "He built a crystal radio so he could listen in bed.",
    },
    {
      title: "A camera at ten",
      body: "He got a box camera for his tenth birthday, and photography became his hobby.",
    },
    {
      title: "Frog bones",
      body: "In a first-year dissection class he glued frog bones to cardboard, joking it showed “a marked absence of any imagination.”",
    },
  ],
  impact: {
    lead: "With the discovery of H. pylori, stomach ulcers became curable. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Spiral bacteria",
        value: "Around 1979",
        note: "He noticed spiral bacteria in stomach tissue.",
      },
      {
        label: "H. pylori",
        value: "1982",
        note: "They grew the spiral stomach bacterium and showed its link to gastritis and ulcers.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
