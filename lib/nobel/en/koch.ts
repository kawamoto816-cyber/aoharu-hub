import type { NobelEn } from "./types";

// ロベルト・コッホの英語版。日本語のページ（laureates/koch.ts）の訳。新しい事実は足していない。

export const KOCH_EN: NobelEn = {
  tagline:
    "He devised ways of staining bacteria so they can be seen and of growing just one kind at a time, and tracked down the bacteria that cause tuberculosis and cholera. He laid the foundations of “bacteriology,” which investigates the causes of disease through bacteria.",
  photoAlt:
    "Black-and-white portrait of a man with glasses and a white beard, resting his chin on his hand",
  photoCaption: "Robert Koch (around 1900)",
  data: [
    ["Born", "11 December 1843, Clausthal, Germany"],
    ["Died", "27 May 1910, Baden-Baden, Germany"],
    ["Prize", "Nobel Prize in Physiology or Medicine 1905 (sole laureate)"],
    ["Affiliation at the time", "Institute for Infectious Diseases, Berlin"],
    [
      "Education",
      "Studied medicine at the University of Göttingen from 1862; doctor of medicine in 1866",
    ],
    [
      "Career",
      "Town doctor; from 1872 district medical officer in Wollstein. 1880: Imperial Health Office in Berlin; 1885: professor of hygiene at Berlin University; 1891: director of the new Institute for Infectious Diseases",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "Professor Henle, who taught Koch anatomy at the University of Göttingen, held that diseases that spread (infectious diseases) are caused by tiny living things that get into the body. But there was as yet no method for showing clearly which disease is due to which living thing.",
    },
    {
      title: "How he thought about it",
      body: "Koch, serving as medical officer in the small German town of Wollstein, began experiments there. In 1876 he showed that the bacterium of anthrax, a disease of livestock, is the cause of the disease, by passing it to mice and growing it outside the body. He also devised ways of staining bacteria with dyes to make them easier to see, and of photographing them. In Berlin he spread the method of growing bacteria one kind at a time on solidified nutrients such as potato and agar (pure culture).",
    },
    {
      title: "How it was confirmed",
      body: "On 24 March 1882 Koch announced to a scientific society in Berlin that he had found the bacterium that causes tuberculosis. He showed the method of staining the bacterium, the method of growing just the one kind, and that passing the cultured bacteria to animals gave them tuberculosis. He considered that tuberculosis is passed on mainly through the sputum of the sick. The award ceremony speech praises Koch for making clear the bacteriology of tuberculosis and writing his name into the history of medicine.",
    },
  ],
  stories: [
    {
      title: "The cholera bacterium, too",
      body: "In 1883 Koch led the German cholera commission to Egypt, found the bacterium that causes cholera, and brought cultures of it back. He also investigated cholera in India. Later, rules for preventing cholera epidemics were accepted by the nations at Dresden in 1893.",
    },
    {
      title: "Hope and disappointment over tuberculin",
      body: "In 1890 Koch announced “tuberculin” as a possible medicine for tuberculosis. But its power to cure was less than had been hoped. Instead, tuberculin proved useful for “diagnosis,” for finding out whether someone has tuberculosis.",
    },
    {
      title: "Kitasato Shibasaburō was at the same institute",
      body: "At the Institute for Infectious Diseases in Berlin, where Koch was director, there were researchers such as Ehrlich, Behring and, from Japan, Kitasato Shibasaburō.",
    },
    {
      title: "He travelled the world investigating disease",
      body: "Into his later years Koch went out to investigate on the spot cattle disease in South Africa, malaria and plague in India and Africa, sleeping sickness in Central Africa and more.",
    },
  ],
  impact: {
    lead: "Koch’s methods became the foundation of research to find the bacteria that cause disease. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "So many, by one person",
        value: "Many fundamental discoveries",
        note: "The award ceremony speech says that it has seldom happened that one person has made so many fundamental and pioneering discoveries.",
      },
      {
        label: "The tuberculosis bacterium",
        value: "Discovered in 1882",
        note: "The Nobel Foundation’s page says that Koch discovered and described the tuberculosis bacterium in 1882.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of Koch’s research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
