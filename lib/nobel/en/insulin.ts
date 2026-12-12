import type { NobelEn } from "./types";

// インスリンの発見（バンティングとマクラウド）の英語版。日本語のページ（laureates/insulin.ts）の訳。新しい事実は足していない。

export const INSULIN_EN: NobelEn = {
  tagline:
    "From the pancreas they extracted “insulin,” the substance that regulates sugar in the blood, and made it usable as a medicine for people with severe diabetes who until then could not be saved.",
  photoAlt:
    "An old photograph of two men in suits sitting on chairs in a room. The man on the right wears glasses",
  photoCaption: "Best (left) and Banting (right), around 1924",
  data: [
    [
      "Frederick Banting",
      "Born 14 November 1891, Alliston, Canada; died 21 February 1941, Newfoundland, Canada. Physician",
    ],
    [
      "John Macleod",
      "Born 6 September 1876, Cluny, Scotland, United Kingdom; died 16 March 1935, Aberdeen. Professor of physiology",
    ],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1923 (shared by the two, one half each)",
    ],
    ["Affiliation at the time", "Both at the University of Toronto, Canada"],
    [
      "Start of the research",
      "May 1921, in Macleod’s laboratory at the University of Toronto",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Diabetes has been known since ancient times; sugar appears in the urine. In 1889 von Mering and Minkowski showed that a dog whose pancreas is removed develops diabetes. Inside the pancreas are small clusters of cells, the “islets of Langerhans,” described by Langerhans in 1869. It was thought that these islets might release a substance that regulates sugar. But liquids made by grinding up the pancreas could not be used: their effect was uneven, or they harmed the body.",
    },
    {
      title: "How they thought about it",
      body: "The pancreas also releases a juice that digests food (trypsin). The problem was that this digestive juice destroys the substance being sought. Banting, a young physician, read a paper and had an idea. If the duct of the pancreas is tied off, the cells that make the digestive juice break down but the islets remain. The substance could be extracted from there. Banting took this idea to Professor Macleod of the University of Toronto. In May 1921 the experiments began in Macleod’s laboratory, with Charles Best, then a medical student, as assistant.",
    },
    {
      title: "How it was confirmed",
      body: "The first experiments, on diabetic dogs, went well. Collip and others improved the method of extraction, and on 23 January 1922, in Toronto, insulin was injected for the first time into a young patient with severe diabetes. After it was announced in February 1922, insulin came into use in countries around the world. The following year, 1923, the Nobel Prize was awarded to Banting and Macleod.",
    },
  ],
  stories: [
    {
      title: "They could not attend the ceremony",
      body: "Banting and Macleod were unable to attend the award ceremony on 10 December 1923. The prize was handed to the British Minister and sent to them. The award ceremony speech praises the work of their colleagues, naming Best and Collip in particular.",
    },
    {
      title: "No money from the patent",
      body: "According to Macleod’s biographical page, the patent for the method of extracting insulin was given to a British body for medical research, and the discoverers received no money at all.",
    },
    {
      title: "Insulin is not a “cure”",
      body: "The award ceremony speech also says that one must not think insulin can cure diabetes. But it makes severe diabetes milder and lets people work again. Above all, it saved many people from diabetic coma (loss of consciousness), which until then could not be survived.",
    },
    {
      title: "The two afterwards",
      body: "Banting took up a new research chair at the University of Toronto named after “Banting and Best,” and was knighted in 1934. In 1941 he died in an aeroplane accident in Newfoundland. Macleod studied for many years how sugar is used in the body, and in 1928 returned to the University of Aberdeen in his native Scotland.",
    },
  ],
  impact: {
    lead: "Insulin greatly changed the lives of people with diabetes. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Used around the world",
        value: "In almost every country",
        note: "The award ceremony speech (1923) says that insulin was already in use in almost every country, with good results.",
      },
      {
        label: "Diabetic coma",
        value: "Became survivable",
        note: "The award ceremony speech says that the effect of insulin shows most clearly in diabetic coma, which until then had always ended in death.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of insulin. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
