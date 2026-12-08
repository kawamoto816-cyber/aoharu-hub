import type { NobelEn } from "./types";

// ロスの英語版。日本語のページ（laureates/ross.ts）の訳。新しい事実は足していない。

export const ROSS_EN: NobelEn = {
  tagline:
    "Through experiments in India he confirmed that the malaria parasite develops inside the body of the mosquito. This showed how mosquitoes carry the disease and opened the way to fighting malaria.",
  photoAlt:
    "Black-and-white portrait of a man with a moustache, in an oval frame",
  photoCaption: "Ross",
  data: [
    ["Born", "13 May 1857, Almora, India"],
    ["Died", "16 September 1932"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1902 (sole laureate)"],
    ["Affiliation at the time", "University College, Liverpool"],
    [
      "Education",
      "1875: began studying medicine at St Bartholomew’s Hospital in London",
    ],
    [
      "Career",
      "1881: Indian Medical Service; 1899: Liverpool School of Tropical Medicine; 1926: director of the Ross Institute for Tropical Diseases",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "The French army doctor Laveran had found that there are parasites in the blood of malaria patients. But how the parasites get into the human body was not known. Manson, in Britain, thought that mosquitoes might carry them.",
    },
    {
      title: "How he thought about it",
      body: "In 1894 Ross began experiments in India to test this idea. In August 1897 he found, in the stomach wall of a rather uncommon kind of mosquito, what appeared to be a stage of the human malaria parasite. Because research on humans was limited, he continued with malaria in birds and made clear the stages by which the parasite develops inside the mosquito.",
    },
    {
      title: "How it was confirmed",
      body: "After that, Grassi and others in Italy showed that the human malaria parasite also develops inside the mosquito in the same way that Ross had shown in birds, and identified the kind of mosquito that carries human malaria. Ross went on to promote work to prevent malaria in many places, including West Africa, the Suez Canal and Greece.",
    },
  ],
  stories: [
    {
      title: "The spread of disease, in mathematics",
      body: "Ross expressed how disease spreads in mathematical models. It began with his report on Mauritius in 1908 and was developed in his 1911 book The Prevention of Malaria and in papers of 1915 and 1916.",
    },
    {
      title: "Also a poet and playwright",
      body: "According to the Nobel Foundation’s biography, Ross was also active as a poet, playwright, writer and painter. His poetry in particular was widely appreciated, apart from his medicine and mathematics.",
    },
    {
      title: "An army doctor born in India",
      body: "Ross was born in India, the son of a general in the British Army. He joined the Indian Medical Service in 1881 and carried on his research while working as an army doctor.",
    },
  ],
  impact: {
    lead: "The award ceremony speech shows in figures how great a disease malaria was at the time. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Malaria in Italy",
        value: "About 2 million patients a year",
        note: "The award ceremony speech says that in Italy about 15,000 people a year die of malaria and that the number of patients is calculated at about 2 million a year.",
      },
      {
        label: "The British Army",
        value: "About 76,000 of about 178,000",
        note: "According to the speech, in 1897, of about 178,000 men in the British Army, about 76,000 were admitted to hospital with malarial fever.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of malaria control. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
