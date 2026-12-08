import type { NobelEn } from "./types";

// 本庶佑の英語版。日本語のページ（laureates/honjo.ts）の訳。新しい事実は足していない。

export const HONJO_EN: NobelEn = {
  tagline:
    "The immune cells that protect the body have “brakes.” He discovered one of them, PD-1, and showed that releasing the brake lets the immune system fight cancer.",
  data: [
    ["Born", "27 January 1942, Kyoto"],
    [
      "Prize",
      "Nobel Prize in Physiology or Medicine 2018 (shared with Allison of the United States, one half each)",
    ],
    ["Affiliation at the time", "Kyoto University"],
    [
      "University",
      "Studied medicine at Kyoto University. Doctorate from Kyoto University, 1975",
    ],
    [
      "Where he worked",
      "Carnegie Institution and the National Institutes of Health (NIH), USA, in the 1970s. After the University of Tokyo and Osaka University, professor at Kyoto University from 1984. Distinguished professor at the Kyoto University Institute for Advanced Study from 2017",
    ],
    ["Other honours", "Order of Culture (2013); Kyoto Prize (2016)"],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Our bodies have an immune system that fights off viruses, bacteria and other invaders. Immune cells should be able to attack cancer cells too. Yet cancer does not readily lose to the immune system. Why can’t the immune system attack cancer strongly enough? The “brakes” built into immune cells were part of the answer. The brakes are a mechanism that keeps immune cells from attacking normal cells by mistake.",
    },
    {
      title: "How he thought about it",
      body: "In 1992 Honjo and his colleagues discovered PD-1, a protein on the surface of immune cells (T cells). Later research showed that PD-1 acts as a “brake” on the immune system (this is said to have been shown in experiments with mice in 1998). When PD-1 binds to a particular molecule, the brake is applied. If so, might the immune system attack cancer if PD-1 were covered so that the brake could not be pressed?",
    },
    {
      title: "How it was confirmed",
      body: "In 2002, in joint research with Nagahiro Minato of Kyoto University, Honjo demonstrated that this brake is strongly at work in many immune responses to cancer cells, and that releasing the brake can bring out the immune response. The idea led to the development of nivolumab (brand name Opdivo), an antibody medicine that binds to PD-1. Results of clinical trials of the medicine were published in 2012.",
    },
  ],
  stories: [
    {
      title: "The “fourth pillar” of cancer treatment",
      body: "Kyoto University’s public relations magazine describes the cancer immunotherapy that grew out of Honjo’s research as a “fourth pillar,” joining the three existing forms of treatment.",
    },
    {
      title: "Another brake",
      body: "Allison of the United States, who shared the prize, studied a different brake called CTLA-4. He is said to have carried out his first experiment in mice at the end of 1994 and confirmed that an antibody that releases this brake cured mice with cancer.",
    },
    {
      title: "About 20 years from discovery to medicine",
      body: "PD-1 was discovered in 1992. The results of clinical trials of the medicine were published in 2012. It took about 20 years for a basic discovery to become a medicine.",
      imageAlt: "A magnified image of a round cell with a finely bumpy surface",
      imageCaption:
        "A T cell (an immune cell) seen with an electron microscope. The colour was added afterwards",
    },
    {
      title: "Research that continues today",
      body: "The Japan Agency for Medical Research and Development (AMED) has supported research led by Honjo, including the development of medicines to be used in combination for patients in whom this medicine does not work well (fiscal years 2016–2021). In a three-way conversation in the Kyoto University magazine, it is said that more than 1,000 clinical trials of combination treatments are under way in the United States alone.",
    },
  ],
  impact: {
    lead: "This research led to a new kind of cancer treatment. Only published facts stated in the sources are listed here.",
    items: [
      {
        label: "The medicine that resulted",
        value: "Nivolumab (brand name Opdivo)",
        note: "An antibody medicine that acts on PD-1. Honjo’s discovery led to its development.",
      },
      {
        label: "Clinical trials are spreading",
        value: "More than 1,000 in the United States alone",
        note: "In a conversation in the Kyoto University magazine (recorded in December 2018), it is said that more than 1,000 clinical trials of ways to combine it with other treatments are under way in the United States alone.",
      },
    ],
    moneyNote:
      "We did not find any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published. This page is an explanation for learning, not guidance about treatment.",
  },
};
