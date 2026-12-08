import type { NobelEn } from "./types";

// マリー・キュリーの英語版。日本語のページ（laureates/curie.ts）の訳。新しい事実は足していない。

export const CURIE_EN: NobelEn = {
  tagline:
    "She patiently measured and studied the power to give off invisible “radiation,” and found the new elements polonium and radium. She received Nobel Prizes in two fields, physics and chemistry.",
  photoAlt:
    "Black-and-white photograph of Marie Curie seated in front of measuring apparatus in a laboratory, with Pierre Curie standing beside her",
  photoCaption:
    "Pierre and Marie Curie in the laboratory, in front of apparatus for measuring radiation",
  data: [
    [
      "Born",
      "7 November 1867, Warsaw (then in the Russian Empire, now Poland)",
    ],
    ["Died", "4 July 1934, Sallanches, France"],
    [
      "Prizes",
      "Nobel Prize in Physics 1903 (one quarter); Nobel Prize in Chemistry 1911 (sole laureate)",
    ],
    ["Affiliation at the time of the 1911 prize", "Sorbonne University, Paris"],
    [
      "Education",
      "Entered the Sorbonne in Paris in the autumn of 1891. Degree in physics in 1893 and in mathematics in 1894. Doctorate in 1903",
    ],
    [
      "After that",
      "1895: married Pierre Curie. 1906: Pierre died, and she took over his lectures. 1908: the first woman professor at the Sorbonne",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1896 Becquerel, in France, found that uranium salts give off invisible rays of their own accord. Merely kept in a drawer, they left a mark on a photographic plate. Why do rays come out when no light has been shone on them? Do other substances give them off too? What decides their strength? Nobody yet knew.",
    },
    {
      title: "How she thought about it",
      body: "Marie measured a great many substances and ores one by one and compared the strength of the rays. Then she noticed something odd. Pitchblende, an ore containing uranium, was giving off far stronger rays than uranium itself. In that case, might there be hidden in this ore an element, still unknown, that gives off stronger rays? Her husband Pierre put aside his own research on crystals and joined Marie’s research. Marie called this property of giving off rays “radioactivity.” The Nobel Foundation explains that the important idea was that the rays come not from the arrangement of molecules but from within the atom itself.",
    },
    {
      title: "How it was confirmed",
      body: "The two separated the ore again and again and, with the “Curie electrometer,” looked for the part where the rays were strongest. In July 1898 they announced that they had found a new element and named it “polonium,” after Poland, the country of Marie’s birth. In December of the same year they announced a second element, “radium.” But to have an element recognized as existing, one must actually extract it and show it. Marie struggled with a vast quantity of ore for more than three years and extracted one tenth of a gram of pure radium chloride. In 1910 she made metallic radium and put the existence of the new element beyond doubt.",
    },
  ],
  stories: [
    {
      title: "In a shed with a leaking roof",
      body: "According to the exhibit of the American Institute of Physics, the couple’s laboratory was a disused shed across the school courtyard. It was poorly equipped and poorly ventilated, and did not keep out the rain. Marie called this shed a “miserable old shed.”",
    },
    {
      title: "A tonne of ore",
      body: "Radium is contained in the ore only in the tiniest amounts. To extract it, a very large quantity of pitchblende was needed. According to the exhibit of the American Institute of Physics, one tonne of it was sent to the couple by the Austrian government.",
      imageAlt:
        "The surface of an ore in which small dark grains are packed together like a bunch of grapes",
      imageCaption:
        "Pitchblende (an ore containing uranium), from Saxony in Germany",
    },
    {
      title: "At first her name was not there",
      body: "According to the Nobel Foundation, for the 1903 Physics Prize the French scientists at first nominated only two people, Becquerel and Pierre. Pierre insisted strongly that Marie should receive it with them. In this way Marie became the first woman to receive a Nobel Prize.",
    },
    {
      title: "Nobel Prizes in two fields",
      body: "In 1911 Marie received the Chemistry Prize, this time alone, for the discovery of radium and polonium and more. The Nobel Foundation writes that Marie is still the only person to have received Nobel Prizes in two fields of science.",
    },
    {
      title: "X-ray cars that ran to the battlefield",
      body: "During the First World War, Marie prepared cars carrying X-ray equipment so that fragments inside the bodies of the wounded could be located near the front. The cars were called “petites Curies” (little Curies). Their number is given as about twenty in the PSL University exhibit and as eighteen on the Institut Curie’s page.",
    },
  ],
  impact: {
    lead: "Research on radioactivity changed the way atoms are understood and also came to be used in medicine. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "Into medicine",
        value: "Treatment of tumours",
        note: "The Nobel Foundation writes that radioactive compounds became important sources of radiation both for scientific experiments and for medicine, where they are used in the treatment of tumours.",
      },
      {
        label: "X-rays on the battlefield",
        value: "One million wounded",
        note: "The PSL University exhibit writes that the radiological diagnosis work of Marie and her colleagues made it possible to treat one million wounded soldiers near the front.",
      },
      {
        label: "The radium “yardstick”",
        value: "1913: a one-gram standard",
        note: "In January 1913 Marie deposited at the International Bureau of Weights and Measures in Sèvres, France, a glass tube containing one gram of radium chloride that she had purified herself. It became the standard for measuring radioactivity.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published. The Nobel Foundation writes that Marie’s death in 1934 from anaemia was probably caused by exposure to radiation. The dangers of radiation were not yet well known at the time.",
  },
};
