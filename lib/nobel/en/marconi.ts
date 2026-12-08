import type { NobelEn } from "./types";

// マルコーニの英語版。日本語のページ（laureates/marconi.ts）の訳。新しい事実は足していない。

export const MARCONI_EN: NobelEn = {
  tagline:
    "He turned “wireless telegraphy,” which sends text far away by radio waves without wires, into a system that could actually be used. The experiments he began in 1895 crossed the Atlantic six years later.",
  photoAlt:
    "Black-and-white portrait of a man in a high-collared shirt and a necktie",
  photoCaption: "Marconi (portrait, about 1908)",
  data: [
    ["Born", "25 April 1874, Bologna, Italy"],
    ["Died", "20 July 1937, Rome"],
    ["Prize", "Nobel Prize in Physics 1909 (shared with Braun)"],
    [
      "Affiliation at the time",
      "Marconi Wireless Telegraph Company (London)",
    ],
    [
      "Education",
      "Educated privately in Bologna, Florence and Livorno. From boyhood he learned about electricity from the books of Maxwell, Hertz and others",
    ],
    [
      "Career",
      "1897: founded a wireless company; 1914: senator of Italy; 1919: Italian plenipotentiary delegate to the Paris Peace Conference",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "In 1888 Hertz discovered radio waves. But it was not yet known whether messages could be sent far away by radio waves, or how this could be made into communication that could actually be used. Long-distance communication at the time was “wired” telegraphy, with wires strung between places.",
    },
    {
      title: "How he thought about it",
      body: "In 1895 Marconi began experiments at his father’s country house and succeeded in sending a signal by radio waves to a point about 2.4 km away. In 1896 he went to Britain and was granted the world’s first patent for wireless telegraphy. In 1897, at Spezia in Italy, he sent signals about 12 miles (about 19 km). In this way he extended the reach little by little.",
    },
    {
      title: "How it was confirmed",
      body: "In 1899 he linked France and Britain across the English Channel, and in December 1901 a signal crossed the Atlantic, about 2,100 miles (about 3,400 km), from Cornwall in Britain to Newfoundland in North America. The award ceremony speech states that all the large ocean-going ships had come to carry wireless equipment.",
    },
  ],
  stories: [
    {
      title: "Braun, who shared the prize",
      body: "Karl Ferdinand Braun of Germany (University of Strasbourg) improved the circuit of the transmitter, reducing the tendency of the waves to weaken and the mixing of signals with those of other stations. The award ceremony speech explains that Braun’s improvements overcame the weak points of Marconi’s first system. In 1897 Braun also made the “cathode-ray oscillograph,” which lets changes in electricity be seen with the eye.",
    },
    {
      title: "Braun did not take out patents",
      body: "According to the Nobel Foundation’s page, Braun, like many researchers of the time, did not patent his inventions. This is in contrast to Marconi, who took out patents and founded a company.",
    },
    {
      title: "Commercial service across the Atlantic",
      body: "In 1907 Marconi began commercial wireless communication across the Atlantic between Glace Bay in Canada and Clifden in Ireland.",
    },
    {
      title: "He also foresaw radar",
      body: "In 1922, in a lecture in New York, Marconi foresaw the coming of radar, and in 1935 he demonstrated the principle of radar in Italy. In 1932 he set up the world’s first microwave radiotelephone link, between the Vatican and the Pope’s summer residence.",
    },
  ],
  impact: {
    lead: "Communication that needs no wires connected ships at sea and places far apart. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Distance reached",
        value: "About 2.4 km → about 3,400 km",
        note: "The first experiment in 1895 covered about 1.5 miles (about 2.4 km); the Atlantic crossing in December 1901 covered about 2,100 miles.",
      },
      {
        label: "Communication at sea",
        value: "All large ships carry wireless",
        note: "The award ceremony speech states that all large ocean-going ships carry wireless equipment and that all the major naval powers use wireless telegraphy.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of wireless communication. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
