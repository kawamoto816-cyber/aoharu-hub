import type { NobelEn } from "./types";

// アレクサンダー・フレミングの英語版。日本語のページ（laureates/fleming.ts）の訳。新しい事実は足していない。
// しごとの欄と4つ目の話は、戦争にかかわる部分を訳していない（ノーベル賞ページの決まり）。

export const FLEMING_EN: NobelEn = {
  tagline:
    "A mould happened to grow on a dish in which he was growing bacteria. He did not miss the fact that the bacteria had vanished only around it, and so discovered “penicillin,” the world’s first antibiotic.",
  photoAlt:
    "Fleming in a white coat at a laboratory bench, holding a round culture dish in his hand",
  photoCaption:
    "Fleming in his laboratory at St Mary’s Hospital, London, in 1943",
  data: [
    ["Born", "6 August 1881, Lochfield (a farm), Scotland"],
    ["Died", "11 March 1955, London"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 1945 (shared by three, one third each, with Florey and Chain)",
    ],
    ["Affiliation at the time", "London University"],
    [
      "Education",
      "After four years working in a shipping office, he entered St Mary’s Hospital Medical School, London, in 1901. Qualified as a doctor in 1906; degree in 1908",
    ],
    [
      "Career",
      "Joined Almroth Wright’s laboratory at St Mary’s Hospital. 1928: Professor of Bacteriology. 1944: knighted",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Infectious diseases, caused by bacteria entering the body, were among the most feared of human illnesses. After Pasteur and Koch, treatment by vaccines and serums advanced. Could one micro-organism be used to defeat another? Such attempts had been made since around 1899, but without good results. Fleming too was looking for substances that prevent bacteria from multiplying, and in 1922 he had found “lysozyme,” which is present in tears and saliva.",
    },
    {
      title: "How he thought about it",
      body: "September 1928. Fleming was growing bacteria called staphylococci on dishes. On one of them a mould happened to grow. Normally such a dish would be thrown away as a failure. But Fleming noticed that only around the mould the colonies of bacteria had become transparent and were dissolving away. Might the mould be giving off something that defeats the bacteria? He grew this mould, multiplied it in a liquid, filtered it after a week and tested the liquid.",
    },
    {
      title: "How it was confirmed",
      body: "Even diluted 500 to 800 times, the liquid in which the mould had been grown completely stopped staphylococci from multiplying. It did not harm white blood cells and did almost no harm when injected into mice. Because the mould belonged to the Penicillium family, Fleming named the substance “penicillin” and published a paper in 1929. But penicillin breaks down easily and could not be obtained pure. That was achieved by Florey and Chain at the University of Oxford. In 1938 the two decided to begin this research, and they used the penicillin they obtained on mice infected with bacteria. More than 90% of the treated mice recovered, and all the untreated mice died. The results of the first use in humans were published in August 1941.",
    },
  ],
  stories: [
    {
      title: "A mould that grew during a holiday",
      body: "According to MIT’s profile, in 1928 Fleming went away on a two-week holiday without clearing his laboratory bench. When he came back, a mould had grown on a dish of staphylococci. The biography by the Royal College of Physicians says he noticed it while examining dishes in order to write a book chapter on staphylococci.",
      imageAlt:
        "A small case with gold-coloured fittings. A specimen with mould can be seen in a round window. It is engraved “PENICILLIUM MOULD FROM PROFESSOR ALEXANDER FLEMING 1935”",
      imageCaption:
        "A specimen of the penicillin mould that Fleming gave as a present in 1935 (Science Museum, London)",
    },
    {
      title: "“We were not chemists”",
      body: "Fleming and his colleagues tried to concentrate penicillin, but without success. The biography by the Royal College of Physicians quotes Fleming’s Nobel lecture, in which he said that they were bacteriologists, not chemists, and that their simple procedures had been of no avail. It took a little over ten years from the discovery until it could be used as a medicine.",
    },
    {
      title: "From a farm to a shipping office, then medicine",
      body: "Fleming was born on a farm in Scotland. He went to London, worked for four years in a shipping office, and entered medical school in 1901.",
    },
    {
      title: "A prize shared by three",
      body: "The 1945 Nobel Prize was shared, one third each, by Fleming, who noticed the mould, and by Florey (born in Australia) and Chain (born in Germany) of the University of Oxford, who turned it into a medicine. Florey approached the United States, and penicillin came to be produced there in large quantities.",
    },
    {
      title: "Some diseases it does not cure",
      body: "The 1945 award ceremony speech says that penicillin is of very great value in certain diseases, but also states clearly that it has no effect on tuberculosis, typhoid fever, polio and others. It also said that four years is a short time in which to judge the power of a medicine.",
    },
  ],
  impact: {
    lead: "Penicillin greatly changed the treatment of bacterial diseases. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "Experiments on animals",
        value: "More than 90% recovered",
        note: "Of the mice infected with bacteria, more than 90% of those given penicillin recovered, and all of those not given it died.",
      },
      {
        label: "Pure penicillin",
        value: "Acts against bacteria even diluted a million times",
        note: "The penicillin obtained at Oxford acted against staphylococci even when diluted more than a million times. Even so, the penicillin it contained was still only a small proportion.",
      },
      {
        label: "Lives saved",
        value: "Described as “millions”",
        note: "An article in the Singapore Medical Journal and MIT’s profile say that penicillin has saved millions of lives (the source of the detailed figures is not given).",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published. This page is an explanation for learning, not guidance on medicines or treatment.",
  },
};
