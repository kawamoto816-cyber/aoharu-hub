import type { NobelEn } from "./types";

// 大村智の英語版。日本語のページ（laureates/omura.ts）の訳。新しい事実は足していない。

export const OMURA_EN: NobelEn = {
  tagline:
    "He found, in bacteria living in soil, a substance that works against parasites. Ivermectin, the medicine that came from it, protects many people in Africa and elsewhere from a disease that causes blindness.",
  data: [
    ["Born", "12 July 1935, Yamanashi Prefecture (Nirasaki)"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 2015 (shared with Campbell of the United States and Tu Youyou of China; his share was one quarter)",
    ],
    ["Affiliation at the time", "Kitasato University"],
    [
      "Where he studied",
      "Graduated from the University of Yamanashi. Studied at the graduate school of Tokyo University of Science while working as a high-school teacher. Doctorate in pharmaceutical sciences from the University of Tokyo (1968) and in chemistry from Tokyo University of Science (1970)",
    ],
    [
      "Where he worked",
      "Research associate at the University of Yamanashi, then the Kitasato Institute (1965); Wesleyan University, USA (1971); professor at Kitasato University (1975); President of the Kitasato Institute, 1990–2008",
    ],
    [
      "Compounds discovered",
      "Nearly 500, of which 26 became medicines, agricultural chemicals or research reagents",
    ],
    ["Other honours", "Canada Gairdner Global Health Award (2014)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In tropical countries there are serious diseases caused by parasites (roundworms). In onchocerciasis (river blindness), roundworms carried by blackflies get into the eye and can cause blindness. Lymphatic filariasis (elephantiasis) causes severe swelling of the limbs and other parts, and more than 100 million people were said to be infected. Medicines that work well against these diseases were needed.",
    },
    {
      title: "How he thought about it",
      body: "From the 1970s Ōmura collected soil from many places, isolated and cultured the microorganisms living in it, and looked for ones that produce useful substances. In 1974 he found a new kind of actinomycete in soil from near a golf course at Kawana in Ito, Shizuoka Prefecture, and sent it to the American pharmaceutical company Merck. The substance this bacterium produces had the power to reduce parasites dramatically and was named “avermectin.” The Nobel Foundation explains that Ōmura cultured this strain in 1978 and Campbell extracted avermectin from it.",
    },
    {
      title: "How it was confirmed",
      body: "The medicine made by modifying avermectin is ivermectin. It first went on sale in 1981 as a medicine for animals and by 1983 was the top-selling veterinary medicine. It was approved for use in humans in 1987, and from 1988 Merck began supplying it free of charge through the World Health Organization (WHO). By 2012 it was being given to more than 300 million people worldwide.",
    },
  ],
  stories: [
    {
      title: "From soil near a golf course",
      body: "The bacterium that led to the Nobel Prize was found in soil from near a golf course at Kawana in Ito, Shizuoka Prefecture. Ōmura’s laboratory discovered nearly 500 compounds made by microorganisms, 26 of which are used as medicines, agricultural chemicals or research reagents.",
    },
    {
      title: "A way of doing research together with companies",
      body: "Ōmura ran his research under an arrangement in which the Kitasato Institute patented substances and sent them to a pharmaceutical company, and if they were developed into medicines the company paid patent royalties to Kitasato. Research funding in Japan at the time is said to have been about one twentieth of that in the United States.",
    },
    {
      title: "From high-school teacher to researcher",
      body: "After graduating from the University of Yamanashi, Ōmura studied at the graduate school of Tokyo University of Science while teaching at a part-time high school. He was then a research associate at the University of Yamanashi and joined the Kitasato Institute in 1965.",
    },
    {
      title: "A medicine used in Japan, too",
      body: "Ivermectin went on sale in Japan in 2002 and came to be used for an intestinal parasitic disease that has patients in southern Kyushu and Okinawa. In 2006 it also became available for scabies, a skin disease.",
      imageAlt:
        "A model of a large molecule made of grey, white and red balls joined by rods, on a black background",
      imageCaption:
        "A model of the ivermectin molecule (grey: carbon; white: hydrogen; red: oxygen)",
    },
  ],
  impact: {
    lead: "For this research, large figures have been published both for the medicine and for money. The Nobel Foundation described the discovery as an immeasurable contribution to humankind.",
    items: [
      {
        label: "Number of people treated",
        value: "More than 300 million worldwide in 2012",
        note: "By 2012 the medicine was being given to more than 300 million people around the world. Most of this is free supply for eliminating tropical diseases.",
      },
      {
        label: "Patent royalties",
        value: "More than 22 billion yen",
        note: "Patent royalties for ivermectin alone are said to have brought the Kitasato Institute more than 22 billion yen (the period is not stated). Royalties were limited to veterinary medicines and similar uses. The Kitasato Institute opened a hospital in Saitama Prefecture in 1989.",
      },
      {
        label: "As a medicine for animals",
        value: "Top seller in 1983",
        note: "It went on sale as a medicine for animals in 1981 and by 1983 was the top-selling veterinary medicine.",
      },
    ],
    moneyNote:
      "The figure of more than 22 billion yen is income received by the Kitasato Institute as patent royalties, not the economic effect on society as a whole. We did not find any official source that puts a monetary figure on the effect on society as a whole.",
  },
};
