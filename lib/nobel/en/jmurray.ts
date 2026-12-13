import type { NobelEn } from "./types";

// ジョセフ・マレーの英語版。日本語のページ（laureates/jmurray.ts）の訳。新しい事実は足していない。

export const JMURRAY_EN: NobelEn = {
  tagline:
    "A surgeon who in 1954 first succeeded in transplanting a kidney between twins, opening the way to organ transplants.",
  data: [
    ["Born", "1 April 1919, Milford, Massachusetts, United States"],
    ["Died", "26 November 2012, Boston, Massachusetts, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1990 (one half each with Thomas)"],
    ["Affiliation at the time", "Brigham and Women’s Hospital (Boston, United States)"],
    ["Education", "College of the Holy Cross (Latin, Greek, philosophy, English); Harvard Medical School"],
    ["Career", "Surgeon at the Peter Bent Brigham Hospital, Boston"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "If an organ such as a kidney stops working, a person cannot live normally. But even if another person’s organ is transplanted, the body’s immune system drives it out as “foreign,” so transplants were thought to be very difficult.",
    },
    {
      title: "How he thought about it",
      body: "In 1954 Murray succeeded for the first time in transplanting a kidney between identical twins, whose genes are exactly the same. After that he advanced ways to prevent rejection using medicines that suppress the immune system, and opened the way to transplanting kidneys from people who had died.",
    },
    {
      title: "How it was confirmed",
      body: "The Nobel Foundation’s announcement says that by the time of the prize about 80 percent of kidney transplants were successful, and that bone marrow transplants could cure diseases such as leukemia.",
    },
  ],
  stories: [
    {
      title: "Always wanting to be a surgeon",
      body: "For as long as he could remember, he wanted to be a surgeon.",
    },
    {
      title: "Thrilled by the periodic table",
      body: "In his second-year high school chemistry class he was excited by the periodic table and wanted to study the natural sciences.",
    },
    {
      title: "A college with literature too",
      body: "At college he mainly studied Latin, Greek, philosophy and English.",
    },
  ],
  impact: {
    lead: "Organ and bone marrow transplants became treatments that save many lives. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A kidney transplant between twins",
        value: "1954",
        note: "He first succeeded in transplanting a kidney between genetically identical twins.",
      },
      {
        label: "Kidney transplant success",
        value: "About 80%",
        note: "The Nobel Foundation’s announcement says about 80 percent of kidney transplants were successful by the time of the prize.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
