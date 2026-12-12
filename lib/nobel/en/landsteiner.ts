import type { NobelEn } from "./types";

// カール・ラントシュタイナーの英語版。日本語のページ（laureates/landsteiner.ts）の訳。新しい事実は足していない。

export const LANDSTEINER_EN: NobelEn = {
  tagline:
    "He discovered that human blood has “groups.” Between people whose groups match, blood can be transfused safely. The blood groups A, B, AB and O began here.",
  photoAlt:
    "Black-and-white portrait photograph of an elderly man with a moustache",
  photoCaption: "Karl Landsteiner (around 1930)",
  data: [
    ["Born", "14 June 1868, Vienna, Austria"],
    ["Died", "26 June 1943, New York, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1930 (sole laureate)"],
    [
      "Affiliation at the time",
      "Rockefeller Institute for Medical Research (New York)",
    ],
    [
      "Education",
      "Studied medicine at the University of Vienna, graduating in 1891. He then also studied chemistry in laboratories in Zurich and Germany",
    ],
    [
      "Career",
      "Assistant in pathological anatomy at the University of Vienna; pathologist at a hospital in Vienna; 1911: Professor, University of Vienna. 1919: a hospital in The Hague, the Netherlands; later the Rockefeller Institute for Medical Research in New York",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "“Transfusion,” giving another person’s blood to someone who has lost blood through injury or surgery, had been tried since early times. But it went well for some people while others suddenly became very ill, and nobody knew why. By around 1900, transfusion was hardly used as a treatment any more.",
    },
    {
      title: "How he thought about it",
      body: "In 1900, while examining blood in Vienna, Landsteiner noticed that when one person’s serum (the liquid part of blood) is mixed with another person’s red blood cells, the red cells sometimes clump together. Whether they clump was decided by the combination. In 1901 he divided human blood into three groups on the basis of two kinds of “markers” on the red blood cells.",
    },
    {
      title: "How it was confirmed",
      body: "The following year, Decastello and Sturli found one more group (today’s group AB). At first the discovery attracted little attention, but in 1909 a way of dividing blood into four groups, A, B, AB and O, was set out. O means having neither the A nor the B marker. If blood is transfused between people whose groups match, the red cells do not clump. In this way transfusion became a safe treatment.",
    },
  ],
  stories: [
    {
      title: "Chemistry first",
      body: "After medical school, Landsteiner studied for about five years in chemistry laboratories in Zurich and Germany. He then returned to Vienna and became an assistant at the Institute of Hygiene.",
    },
    {
      title: "The Rh factor too",
      body: "Later, in New York, Landsteiner together with Wiener also found the “Rh factor” of blood. The name Rh comes from its connection with the blood of the rhesus monkey.",
    },
    {
      title: "Much other research",
      body: "Besides blood groups, Landsteiner left much research on disease and immunity, including the cause of polio and research on syphilis. The Nobel Foundation’s biographical page says he laid the foundations for knowledge of the cause and immunology of polio.",
    },
    {
      title: "In the laboratory to the end",
      body: "Landsteiner went on with his research even after becoming Emeritus Professor in 1939. On 24 June 1943 he had a heart attack in his laboratory, and he died two days later.",
    },
  ],
  impact: {
    lead: "The discovery of blood groups is useful in many parts of medicine. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Safe transfusion",
        value: "Between matching groups",
        note: "The Nobel Foundation’s page says that this discovery made safe blood transfusion possible between people whose blood groups match.",
      },
      {
        label: "In criminal investigations too",
        value: "Examining bloodstains",
        note: "The award ceremony speech says that testing blood groups can in some cases show that a bloodstain does not come from a certain person (it cannot determine whose it is).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
