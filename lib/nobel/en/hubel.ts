import type { NobelEn } from "./types";

// デビッド・ヒューベルの英語版。日本語のページ（laureates/hubel.ts）の訳。新しい事実は足していない。

export const HUBEL_EN: NobelEn = {
  tagline:
    "Together with Wiesel, he showed that the brain interprets what we see by breaking it into small details and reading them in order.",
  data: [
    ["Born", "27 February 1926, Windsor, Ontario, Canada"],
    ["Died", "22 September 2013, Lincoln, Massachusetts, United States"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1981 (one quarter each with Wiesel)",
    ],
    ["Affiliation at the time", "Harvard Medical School (Boston, United States)"],
    [
      "Education",
      "Grew up in Montreal. 1947: graduated from McGill University (mathematics and physics); then medicine at McGill",
    ],
    [
      "Career",
      "1958: Kuffler’s laboratory at Johns Hopkins (began research with Wiesel); from 1959: Harvard Medical School",
    ],
  ],
  steps: [
    { title: "What was unknown", body: "Light captured by the eye is turned into signals by cells in the retina at the back of the eye and sent to the brain. Until then it was thought that the image in the eye was passed to the brain point by point, just as it is, like a cinema screen." },
    { title: "How they thought about it", body: "In the 1960s Hubel and Wiesel showed that cells on the surface of the brain (the cerebral cortex) analyze the signals step by step. The cells are arranged in columns, and each handles one detail, such as differences in brightness, the direction of lines, or movement." },
    { title: "How it was confirmed", body: "The ability to interpret what we see develops right after birth. Covering one eye for just a few days during this period caused changes that lasted. Light alone was not enough; images with shapes and outlines were needed. What we see when we are small decides how we see as adults." },
  ],
  stories: [
    {
      title: "Chemistry as a hobby",
      body: "As a child his favorite hobby was chemistry. He once released a balloon filled with hydrogen, and it flew all the way to the distant town of Sherbrooke.",
    },
    {
      title: "Solving problems is fun",
      body: "Because solving problems was more fun than memorizing facts, he studied mathematics and physics at university. He went on to medical school without ever having taken a biology class.",
    },
    {
      title: "Music from age five",
      body: "He studied music from age five and played the piano, recorders and flute. He also enjoyed photography, astronomy, woodworking, skiing and tennis.",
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
        label: "Seeing in early childhood",
        value: "Right after birth",
        note: "The Nobel Foundation’s announcement states that the brain right after birth is very changeable and needs rich visual experience.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
