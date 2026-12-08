import type { NobelEn } from "./types";

// 坂口志文の英語版。日本語のページ（laureates/sakaguchi.ts）の訳。新しい事実は足していない。

export const SAKAGUCHI_EN: NobelEn = {
  tagline:
    "Why doesn’t the immune system, which protects the body, attack the body itself by mistake? He discovered “regulatory T cells,” the cells that keep the immune system from going too far.",
  data: [
    ["Born", "19 January 1951, Nagahama, Shiga Prefecture"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 2025 (shared with Brunkow and Ramsdell, one third each)",
    ],
    ["Affiliation at the time", "Osaka University"],
    [
      "Education",
      "Graduated from Shiga Prefectural Nagahama Kita High School in 1969 and from the Faculty of Medicine, Kyoto University, in 1976. Doctor of Medicine from Kyoto University, 1983",
    ],
    [
      "Where he worked",
      "Research student at the Aichi Cancer Center (1977). Johns Hopkins University, USA, from 1983; Stanford University from 1987; Scripps Research Institute from 1989. Head of department at the Tokyo Metropolitan Institute of Gerontology (1995); professor at Kyoto University (1999); Immunology Frontier Research Center, Osaka University, from 2011",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The immune system protects the body from viruses and bacteria. But if immune cells attack the body itself by mistake, the result is disease (autoimmune disease). Why does that not normally happen? What caught Sakaguchi’s interest was a report from the Aichi Cancer Center. When the thymus, the place where immune cells (T cells) mature, was removed from mice, their immunity was not weakened; instead, inflammation that attacked their own tissues broke out.",
    },
    {
      title: "How he thought about it",
      body: "Removing the thymus causes inflammation that attacks the self. In that case, among the cells made in the thymus there may be cells whose role is to “hold back” the attack, and these had been lost. According to Osaka University’s account, when T cells from normal mice were given to mice whose thymus had been removed, the inflammation subsided. The result showed that cells with the holding-back role exist. Sakaguchi continued research on these cells from 1979.",
    },
    {
      title: "How it was confirmed",
      body: "In 1995 Sakaguchi used a marker molecule to identify these “holding-back” cells for the first time in the world. These are the “regulatory T cells.” Later, Brunkow and Ramsdell, who shared the prize, found that a change in a certain gene causes autoimmune disease. In 2003 Sakaguchi showed that this gene, Foxp3, governs the development of regulatory T cells. Here the cells and the gene came together.",
    },
  ],
  stories: [
    {
      title: "The days when people said “there are no such cells”",
      body: "According to Science Japan (JST), when Sakaguchi began his research the prevailing view in immunology was that cells that suppress immunity do not exist, and his papers were sometimes rejected. After the prize was announced, Sakaguchi said, in substance, that stubbornly keeping at it had led to this day.",
      imageAlt:
        "Two round cells coloured red, attached to a flat cell coloured blue, on a grey background",
      imageCaption:
        "Regulatory T cells (red) seen with an electron microscope. The blue cell is an antigen-presenting cell. The colours were added afterwards",
    },
    {
      title: "A fellowship that supported eight years of research",
      body: "According to Osaka University’s account, while in the United States Sakaguchi was chosen for a fellowship from the Lucille P. Markey Charitable Trust. The reviewers rated his research as very interesting, and it provided research funds and a salary for eight years.",
    },
    {
      title: "“Convincing yourself”",
      body: "Osaka University’s article quotes, as words of Hideki Yukawa, a sentence to the effect that the essence of scholarship is convincing yourself.",
    },
    {
      title: "A co-author of the same paper",
      body: "Science Japan (JST) notes that one of the co-authors of the 1995 paper is Noriko Sakaguchi.",
    },
  ],
  impact: {
    lead: "The discovery of regulatory T cells has led to research on a number of diseases. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "Applications named by the Nobel Foundation",
        value: "Cancer, autoimmune disease, transplantation",
        note: "The Nobel Foundation writes that the discovery may lead to the development of treatments for cancer and autoimmune diseases and to more successful transplantation.",
      },
      {
        label: "Diseases under study",
        value:
          "Type 1 diabetes, inflammatory bowel disease, allergies and more",
        note: "Osaka University’s article lists applications to autoimmune diseases (type 1 diabetes, inflammatory bowel disease), allergies and cancer, and says clinical trials to check safety and effectiveness are under way.",
      },
      {
        label: "A start-up mentioned in the article",
        value: "RegCell (founded 2016)",
        note: "Science Japan (JST) notes that the start-up company RegCell was founded in 2016.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published. The “weight of the prize money” is also not shown, because the Nobel Foundation’s table of prize amounts (converted to 2021 value) does not include 2025. This page is an explanation for learning, not guidance about treatment.",
  },
};
