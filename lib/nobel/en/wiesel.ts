import type { NobelEn } from "./types";

// トルステン・ウィーセルの英語版。日本語のページ（laureates/wiesel.ts）の訳。新しい事実は足していない。

export const WIESEL_EN: NobelEn = {
  tagline:
    "Together with Hubel, he revealed how the brain interprets what we see, and how important what we see in early childhood is.",
  data: [
    ["Born", "3 June 1924, Uppsala, Sweden"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1981 (one quarter each with Hubel)",
    ],
    ["Affiliation at the time", "Harvard Medical School (Boston, United States)"],
    ["Education", "School in Stockholm; medicine at the Karolinska Institute"],
    [
      "Career",
      "From 1955: Kuffler’s laboratory at Johns Hopkins; from 1959: Harvard Medical School (head of the Department of Neurobiology, 1973); from 1983: Rockefeller University (president, 1991–98)",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Light captured by the eye is turned into signals by cells in the retina at the back of the eye and sent to the brain. Until then it was thought that the image in the eye was passed to the brain point by point, just as it is, like a cinema screen." },
    { title: "How they thought about it", body: "In the 1960s Hubel and Wiesel showed that cells on the surface of the brain (the cerebral cortex) analyze the signals step by step. The cells are arranged in columns, and each handles one detail, such as differences in brightness, the direction of lines, or movement." },
    { title: "How it was confirmed", body: "The ability to interpret what we see develops right after birth. Covering one eye for just a few days during this period caused changes that lasted. Light alone was not enough; images with shapes and outlines were needed. What we see when we are small decides how we see as adults." },
  ],
  stories: [
    {
      title: "In love with sports",
      body: "At school he was more absorbed in sports than in study. He was elected president of his high school’s athletic association.",
    },
    {
      title: "Waking up to study at 17",
      body: "At 17 he suddenly became a serious student, and he studied well as a medical student too.",
    },
    {
      title: "Sparked by lectures on the nerves",
      body: "Lectures on how the nervous system works made him interested in nerves. In 1955 he was invited to Kuffler’s laboratory in the United States.",
    },
  ],
  impact: {
    lead: "How the brain interprets what we see, and the importance of what we see when we are small, became clear. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Cells that read what we see in order",
        value: "1960s",
        note: "He showed that brain cells analyze differences in brightness, shapes and movement step by step.",
      },
      {
        label: "Rockefeller University",
        value: "President, 1991–1998",
        note: "From 1983 he did research at Rockefeller University and served as its president.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
