import type { NobelEn } from "./types";

// リータ・レーヴィ＝モンタルチーニの英語版。日本語のページ（laureates/levimontalcini.ts）の訳。新しい事実は足していない。

export const LEVIMONTALCINI_EN: NobelEn = {
  tagline:
    "An Italian neurologist who found a substance that makes nerves grow (nerve growth factor). She also once thought of becoming a writer.",
  data: [
    ["Born", "22 April 1909, Turin, Italy"],
    ["Died", "30 December 2012, Rome, Italy"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1986 (one half each with Cohen)"],
    ["Affiliation at the time", "Institute of Cell Biology, Italian National Research Council (Rome)"],
    ["Education", "1936: graduated from the medical school of the University of Turin"],
    ["Career", "From 1947: Washington University in St. Louis, United States (professor 1958); 1969–78: director of the Institute of Cell Biology in Rome"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The human body develops as one cell divides and multiplies, gradually becoming different kinds of cells. What decides when cells grow, how much, and what they become?",
    },
    {
      title: "How she thought about it",
      body: "In 1952 Levi-Montalcini found that mouse tumor cells made the nerves of chicken embryos (before hatching) grow vigorously. This was the work of a substance that makes nerves grow, “nerve growth factor (NGF).”",
    },
    {
      title: "How it was confirmed",
      body: "Learning about “growth factors,” substances that decide how cells grow, advanced understanding of birth defects, dementia, slow wound healing, cancer and more. The Nobel Foundation’s announcement says they may also help heal nerve damage and wounds of the skin.",
    },
  ],
  stories: [
    {
      title: "Dreaming of being a writer",
      body: "When she was young she admired the Swedish writer Selma Lagerlöf and thought about becoming a writer.",
    },
    {
      title: "High school in eight months",
      body: "At about 20 she relearned Latin, Greek, mathematics and more in eight months, passed the high school exams and entered the medical school of the University of Turin.",
    },
    {
      title: "One year became thirty",
      body: "In 1947 she was invited to St. Louis in the United States. She planned to stay 10–12 months, but her research went so well that she stayed about 30 years.",
    },
  ],
  impact: {
    lead: "The discovery of growth factors greatly advanced understanding of how cells grow. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Nerve growth factor (NGF)",
        value: "1952",
        note: "From mouse tumor cells she found a substance that makes the nerves of chicken embryos grow.",
      },
      {
        label: "Institute of Cell Biology, Rome",
        value: "1969–1978",
        note: "She served as director of the institute.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
