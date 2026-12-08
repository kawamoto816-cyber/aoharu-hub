import type { NobelEn } from "./types";

// 北川進の英語版。日本語のページ（laureates/kitagawa.ts）の訳。新しい事実は足していない。

export const KITAGAWA_EN: NobelEn = {
  tagline:
    "He combined metal ions and organic molecules to make crystals riddled with countless holes too small to see, and showed that gases can flow in and out of the holes.",
  data: [
    ["Born", "4 July 1951, Kyoto"],
    [
      "Prize",
      "Nobel Prize in Chemistry 2025 (shared with Robson and Yaghi, one third each)",
    ],
    ["Affiliation at the time", "Kyoto University"],
    [
      "University",
      "Graduated from the Faculty of Engineering, Kyoto University (Department of Petroleum Chemistry) in 1974. Completed the doctoral programme at Kyoto University in 1979; Doctor of Engineering",
    ],
    [
      "Where he worked",
      "Kindai University and Tokyo Metropolitan University, then Kyoto University. Institute for Integrated Cell-Material Sciences (iCeMS) from 2007; distinguished professor at the Institute for Advanced Study from 2017; executive vice-president from 2024",
    ],
    [
      "Other honours",
      "Chemical Society of Japan Award (2009); Medal with Purple Ribbon (2011); Leo Esaki Prize (2013); Japan Academy Prize (2016)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "If metal ions are used as “joints” and long carbon-based molecules as “rods,” a framework with spaces inside can be built. In 1989 Robson in Australia made such a crystal from copper ions and a four-armed molecule. But Robson’s framework was rickety and collapsed easily. Many chemists thought it was useless. Materials with spaces in them already existed, such as zeolites and activated carbon. Why, people asked, was a new material needed?",
    },
    {
      title: "How he thought about it",
      body: "Kitagawa had been trying to make densely packed materials. But when he examined the structure of a crystal he had made, there were small molecules (acetone) inside its holes. Might these “holes” be the interesting part? From there Kitagawa changed direction, towards research on frameworks with holes. According to the Nobel Foundation’s explanation, his early materials were unstable and had no use, and his applications for research funding were turned down many times.",
    },
    {
      title: "How it was confirmed",
      body: "In 1997 Kitagawa and his colleagues made a three-dimensional framework with channels through it, from ions of cobalt, nickel and zinc and a molecule called 4,4′-bipyridine. The framework did not collapse when the water was removed and it was dried, and it could take in methane, nitrogen and oxygen and release them again. Its shape did not change. In 1998 he wrote in a journal of the Chemical Society of Japan that it should also be possible to make soft frameworks that change shape, and he later achieved this. In 1999 Yaghi in the United States made MOF-5, which does not collapse up to 300 °C even when empty.",
    },
  ],
  stories: [
    {
      title: "“The usefulness of the useless”",
      body: "Kitagawa’s motto is “the usefulness of the useless,” from the Chinese classic Zhuangzi: the idea that things that look useless in fact have a role. According to a lecture, Kitagawa read the phrase in a book by Hideki Yukawa. It fits research that makes use of holes, places where there is nothing.",
    },
    {
      title: "Like the stage of Kiyomizu-dera",
      body: "In a lecture Kitagawa compared these frameworks to the stage of Kiyomizu-dera temple, built from 139 zelkova pillars joined without nails. How metal ions and organic molecules connect is decided in advance, and when they are mixed they assemble by themselves.",
      imageAlt:
        "A main hall with a large roof and a stage jutting out above the trees, with the latticed pillars visible beneath it",
      imageCaption:
        "The main hall and stage of Kiyomizu-dera. The pillars are joined without nails",
    },
    {
      title: "A million holes in a one-micron crystal",
      body: "An article on Science Portal describes “a million holes in a one-micron crystal.” One micron is a thousandth of a millimetre. Inside a grain too small to see, there are that many rooms.",
    },
    {
      title: "The roles of the three",
      body: "The Nobel Foundation’s explanation says that Robson provided the first idea and crystal (1989), Kitagawa advanced the flow of gases in and out and soft frameworks, and Yaghi advanced sturdy frameworks and ways of designing them. The name “metal–organic framework (MOF)” was given by Yaghi in a 1995 paper.",
    },
  ],
  impact: {
    lead: "These materials are beginning to be used to store, separate and remove gases. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "Kinds made so far",
        value: "Tens of thousands",
        note: "The Nobel Foundation’s explanation says chemists have so far designed tens of thousands of different metal–organic frameworks.",
      },
      {
        label: "Surface area",
        value: "More than a football pitch in one gram",
        note: "According to the record of Kitagawa’s lecture, the surface area per gram is about half a football pitch for activated carbon, about one basketball court for zeolite, and more than a whole football pitch for the materials made by Kitagawa and his colleagues.",
      },
      {
        label: "Examples of uses",
        value: "Water, carbon dioxide, gases for semiconductors, fruit",
        note: "The Nobel Foundation’s explanation gives examples such as collecting water from desert air, capturing carbon dioxide (tested at a factory in Canada), containing toxic gases used in making semiconductors, and trapping the ethylene that fruit gives off so that it ripens more slowly.",
      },
    ],
    moneyNote:
      "We did not find any source that puts a monetary figure on the economic effect or market size of this research. Aoharu Learn does not invent figures; it lists only what has been published. The “weight of the prize money” is also not shown, because the Nobel Foundation’s table of prize amounts (converted to 2021 value) does not include 2025.",
  },
};
