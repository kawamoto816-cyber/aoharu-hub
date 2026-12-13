import type { NobelEn } from "./types";

// ガートルード・エリオンの英語版。日本語のページ（laureates/elion.ts）の訳。新しい事実は足していない。

export const ELION_EN: NobelEn = {
  tagline:
    "A chemist who, with Hitchings, created medicines for many diseases, including leukemia and herpes. She loved opera and photography.",
  data: [
    ["Born", "23 January 1918, New York, United States"],
    ["Died", "21 February 1999, Chapel Hill, North Carolina, United States"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1988 (one third each with Black and Hitchings)"],
    ["Affiliation at the time", "Wellcome Research Laboratories (North Carolina, United States)"],
    ["Education", "1933: entered Hunter College (chemistry); 1941: master’s in chemistry, New York University"],
    ["Career", "After work as a school science teacher and at a food company, from 1944 assistant to Hitchings at Burroughs Wellcome; 1967–83: head of the Department of Experimental Therapy"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Until then, many medicines were made by slightly changing substances found in nature. Could medicines instead be designed from knowledge of how the body’s cells work and how diseased cells differ from normal ones?",
    },
    {
      title: "How they thought about it",
      body: "From around 1945, Elion and Hitchings focused on how normal cells and cancer cells, bacteria, viruses and others differ in how they make the building blocks of DNA (nucleic acids). Aiming at those differences, they designed medicines that stop only the diseased cells.",
    },
    {
      title: "How it was confirmed",
      body: "This led to medicines for leukemia (1950–51), malaria (1950), suppressing rejection in transplants (1957), gout (1963), bacterial infections (1956), herpes virus infections (1977) and more.",
    },
  ],
  stories: [
    {
      title: "In love with the zoo",
      body: "She grew up in the Bronx, New York, in the 1920s and loved the Bronx Zoo.",
    },
    {
      title: "Wanting to cure cancer",
      body: "In 1933 she decided to study science at Hunter College. Her goal was to cure cancer.",
    },
    {
      title: "Photography, travel and opera",
      body: "She loved taking photographs and traveling, and went to the Metropolitan Opera for more than 40 years.",
    },
  ],
  impact: {
    lead: "Designing medicines from knowledge of how the body works greatly changed the treatment of many diseases. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Medicines aimed at diseased cells",
        value: "From the 1950s",
        note: "She created a way to make medicines based on the differences between normal and diseased cells.",
      },
      {
        label: "Research with Hitchings",
        value: "From 1944",
        note: "She began research as Hitchings’s assistant and later became a department head.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
