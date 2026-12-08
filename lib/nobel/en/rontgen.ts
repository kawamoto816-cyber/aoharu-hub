import type { NobelEn } from "./types";

// レントゲンの英語版。日本語のページ（laureates/rontgen.ts）の訳。新しい事実は足していない。

export const RONTGEN_EN: NobelEn = {
  tagline:
    "From a tube wrapped in black paper, invisible rays were coming out and making a screen some distance away glow. He named these rays of unknown nature “X,” and used them to show the bones inside the body.",
  photoAlt: "Black-and-white portrait photograph of Röntgen with a full beard",
  photoCaption: "Röntgen (around 1900)",
  data: [
    ["Born", "27 March 1845, Lennep, Prussia (now Remscheid, Germany)"],
    ["Died", "10 February 1923, Munich, Germany"],
    [
      "Prize",
      "Nobel Prize in Physics 1901 (sole laureate). The first Nobel Prize in Physics",
    ],
    ["Affiliation at the time", "Munich University"],
    [
      "Education",
      "Moved to Apeldoorn in the Netherlands at the age of three. After a school in Utrecht and Utrecht University, studied mechanical engineering at the Polytechnic in Zurich, Switzerland. 1869: doctorate from the University of Zurich",
    ],
    [
      "Career",
      "Went to Würzburg and Strasbourg as Kundt’s assistant. Professor at the University of Giessen (1879), the University of Würzburg (1888) and Munich University (1900)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "When a high voltage is applied to a glass tube from which almost all the air has been removed, a stream called “cathode rays” forms inside the tube. Through the research of Plücker, Hittorf, Crookes, Hertz, Lenard and others, the properties of cathode rays had become well known. Röntgen, too, was doing this experiment at the University of Würzburg. Cathode rays reach only a very short distance from the tube. Or so it was supposed to be.",
    },
    {
      title: "How he thought about it",
      body: "The evening of 8 November 1895. Röntgen had covered the tube with thick black paper so that no light could escape, and was experimenting in a darkened room. Then a paper screen coated with a fluorescent substance (barium platinocyanide), placed as much as two metres from the tube, was glowing. Cathode rays do not reach that far. No light was leaking either. In that case, might some other, still unknown rays be coming from the tube? Because their nature was unknown, he called them “X-rays,” after the letter used in mathematics for an unknown.",
    },
    {
      title: "How it was confirmed",
      body: "Röntgen placed various things in the path of the rays and recorded them on photographic plates. Cardboard, wood, copper, aluminium. How easily the rays pass differs from one material to another. When he placed his wife’s hand on a plate and exposed it, the bones and her ring showed clearly, and the flesh as a faint shadow. This is the world’s first “Röntgen photograph.” Over Christmas he finished writing a ten-page paper, “On a New Kind of Rays,” and on 28 December it was accepted by the journal of the Würzburg society.",
    },
  ],
  stories: [
    {
      title: "Ninety letters",
      body: "On 1 January 1896 Röntgen sent out ninety envelopes containing offprints of his paper, addressed to physicists all over Europe. In twelve of them he also enclosed nine photographs. On 6 January the main German newspapers, and then the British newspapers, carried the story. Within a few days the news had spread around the world.",
      imageAlt:
        "An X-ray photograph in which the bones of a hand show dark. The shadow of a large ring is visible on the ring finger",
      imageCaption:
        "One of the early X-ray photographs of his wife’s hand, sent on 1 January 1896 to Professor Zehnder of the University of Freiburg",
    },
    {
      title: "His name was got wrong",
      body: "The first to report it was the newspaper Die Presse, in Vienna, Austria. It came about because a physicist who had seen the photographs at a dinner told his father, who was the paper’s editor. But in the article, rushed into print, the name was written wrongly as “Professor Routgen.”",
    },
    {
      title: "He took out no patent",
      body: "According to the Nobel Foundation’s account, Röntgen deliberately did not patent this discovery. He himself always preferred the name “X-rays,” but other researchers insisted on calling them “Röntgen rays.”",
    },
    {
      title: "The tube that gave off X-rays",
      body: "In Röntgen’s experiments, a high voltage was applied to a glass tube from which almost all the air had been removed. The photograph shows an early X-ray tube at the Röntgen memorial in Würzburg.",
      imageAlt:
        "A glass tube that bulges round in the middle, with black caps at both ends and a metal plate visible inside",
      imageCaption:
        "An early X-ray tube (Crookes tube), at the Röntgen memorial in Würzburg",
    },
    {
      title: "Expelled on a false charge",
      body: "In 1862 Röntgen, then at a school in Utrecht in the Netherlands, was suspected of having drawn a caricature of a teacher and was expelled. In fact it had been drawn by another pupil.",
    },
    {
      title: "The laureate who gave no lecture",
      body: "Röntgen is said to have been a very modest man of few words. After the discovery he gave just one public lecture, in Würzburg. He did not give a lecture after receiving the Nobel Prize either. Of the commotion, he left words to the effect that things had become quite an uproar.",
    },
  ],
  impact: {
    lead: "X-rays began to be used in medicine less than a year after their discovery. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "Books and papers in 1896",
        value: "More than 1,000",
        note: "According to the Nobel Foundation’s account, more than 1,000 books and papers on X-rays had appeared by the end of 1896. Röntgen himself published only two more papers after that.",
      },
      {
        label: "Finding things inside the body",
        value: "Needles and bullets",
        note: "Doctors flocked to a laboratory in Manchester, England, where it took a week to find a needle stuck in a ballet dancer’s foot. In Montreal, Canada, the position of a bullet inside the body was located. In the spring of 1896 the British army’s Nile expedition took two X-ray machines with it.",
      },
      {
        label: "Words at the award ceremony (1901)",
        value: "Diagnosis and treatment",
        note: "The award ceremony speech says that X-rays are used in medicine to locate bullets and needles inside the body, and are also producing results in the treatment of severe skin diseases.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this discovery. Aoharu Learn does not invent figures; it lists only what has been published. This page is an explanation for learning, not guidance about examinations or treatment.",
  },
};
