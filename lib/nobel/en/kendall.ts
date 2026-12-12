import type { NobelEn } from "./types";

// エドワード・ケンダルの英語版。日本語のページ（laureates/kendall.ts）の訳。新しい事実は足していない。

export const KENDALL_EN: NobelEn = {
  tagline:
    "A chemist who isolated the hormones released from the outer part (the cortex) of the adrenal glands, which sit above the kidneys. One of them, “cortisone,” was used with Hench to treat inflammation of the joints.",
  photoAlt:
    "Black-and-white portrait photograph of a man in glasses and a suit",
  photoCaption: "Edward Kendall (1940s)",
  data: [
    ["Born", "8 March 1886, South Norwalk, Connecticut, United States"],
    ["Died", "4 May 1972"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1950 (one third each with Hench and Reichstein)",
    ],
    ["Affiliation at the time", "Mayo Clinic (United States)"],
    [
      "Education",
      "Columbia University (graduated 1908; doctorate in chemistry 1910)",
    ],
    [
      "Career",
      "1910: research on the thyroid at a pharmaceutical company; 1914: head of the Biochemistry Section, Mayo Foundation; 1951: Visiting Professor, Princeton University",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Above the kidneys there are two small organs called the adrenal glands. For a long time their function was not known. What substances are released from the outer part (the cortex) of the adrenal glands?",
    },
    {
      title: "How he thought about it",
      body: "In Rochester in the United States, Kendall studied the hormones of the adrenal cortex chemically. At the same time, in Zurich in Switzerland, Reichstein was independently pursuing the same research.",
    },
    {
      title: "How it was confirmed",
      body: "In the mid-1930s Kendall and Reichstein isolated several similar hormones from the adrenal cortex and studied their structure. At the end of the 1940s one of them, “cortisone,” was used with Hench to treat inflammation such as rheumatoid arthritis.",
    },
  ],
  stories: [
    {
      title: "From research on the thyroid",
      body: "He first studied the thyroid, and is known for isolating “thyroxine,” the substance behind the action of the thyroid.",
    },
    {
      title: "With Hench at the same institution",
      body: "Hench, at the same Mayo Foundation, had noticed that the symptoms of patients with rheumatoid arthritis sometimes eased when they developed jaundice or became pregnant. When Hench gave a hormone of the adrenal cortex to patients, the power of cortisone to suppress inflammation became known.",
    },
    {
      title: "It suppresses rather than cures",
      body: "Later it was learned that cortisone, like insulin, works only while it is being used and does not cure the disease itself. Even so, it is regarded as a major step forward.",
    },
  ],
  impact: {
    lead: "He made clear the hormones of the adrenal cortex and opened the way to using them in the treatment of inflammation. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Hormones of the adrenal cortex",
        value: "Mid-1930s",
        note: "With Reichstein, he isolated several similar hormones and studied their structure.",
      },
      {
        label: "Treatment with cortisone",
        value: "End of the 1940s",
        note: "With Hench, it was used to treat inflammation such as rheumatoid arthritis.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
