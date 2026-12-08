import type { NobelEn } from "./types";

// アンリ・ベクレルの英語版。日本語のページ（laureates/becquerel.ts）の訳。新しい事実は足していない。

export const BECQUEREL_EN: NobelEn = {
  tagline:
    "He found that uranium gives off invisible radiation by itself, even without light shining on it. From this discovery of “radioactivity,” the Curies’ research began.",
  photoAlt:
    "A whitish photographic plate with two dark stains. Handwritten notes in French in the margin above",
  photoCaption:
    "A photographic plate made by Becquerel. It has darkened where the uranium salts were placed (1896)",
  data: [
    ["Born", "15 December 1852, Paris, France"],
    ["Died", "25 August 1908, Le Croisic, France"],
    [
      "Prize",
      "Nobel Prize in Physics 1903 (one half; the other half to Pierre and Marie Curie)",
    ],
    ["Affiliation at the time", "École Polytechnique, Paris"],
    [
      "Education",
      "1872: entered the École Polytechnique. Doctor of science in 1888",
    ],
    [
      "Career",
      "1874: government department of bridges and highways (engineer); from 1878 assistant at the Museum of Natural History; 1892: professor of applied physics at the museum; 1895: professor at the École Polytechnique",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "At that time the “X-rays” discovered by Röntgen were the talk of the day. When X-rays were given off, the tube glowed faintly. After talking about X-rays with the mathematician Poincaré, Becquerel wondered: might things that glow when light shines on them (phosphorescent substances) also be giving off X-rays?",
    },
    {
      title: "How he thought about it",
      body: "Becquerel used uranium salts that he had inherited from his father. Uranium salts glow when light shines on them. He placed uranium salts on a photographic plate wrapped in paper that lets no light through, and examined it. The plate darkened. Investigating further, he found that the same thing happened even without first exposing the salts to light. Uranium was giving off invisible radiation by itself, regardless of light.",
    },
    {
      title: "How it was confirmed",
      body: "Becquerel showed that this radiation passes through metals and things that do not let light through, and that it makes the surrounding air conduct electricity. It was also found that some of it can be bent by electricity or magnets, and so differs from X-rays. The award ceremony speech says that this discovery revealed “a new property of matter and a new source of energy.”",
    },
  ],
  stories: [
    {
      title: "A family of scientists for four generations",
      body: "Becquerel’s grandfather and father were both physicists, and his father studied sunlight and phosphorescence. Becquerel’s son Jean also became a physicist; the Nobel Foundation’s biography calls him “the fourth generation of scientists in the Becquerel family.”",
    },
    {
      title: "The baton passed to the Curies",
      body: "After Becquerel’s discovery, Pierre and Marie Curie examined various elements and minerals and found polonium and radium. The award ceremony speech says that the prize was divided because the two discoveries are so closely bound together.",
    },
    {
      title: "He could not come to the award ceremony",
      body: "Becquerel and the Curies were unable to attend the award ceremony on 10 December 1903 because of other engagements. The prize was received on their behalf by the French minister.",
    },
  ],
  impact: {
    lead: "The discovery of radioactivity became the gateway to twentieth-century physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "A new era in physics",
        value: "A new property and a new energy",
        note: "The award ceremony speech says that this discovery revealed a new property of matter and a new source of energy, and announced a new era in the history of physics.",
      },
      {
        label: "Radioactivity",
        value: "A new phenomenon, not X-rays",
        note: "The Nobel Foundation’s page says that the radiation from uranium was not X-rays but a new phenomenon, “radioactivity.”",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of the discovery of radioactivity. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
