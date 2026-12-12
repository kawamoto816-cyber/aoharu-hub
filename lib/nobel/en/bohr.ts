import type { NobelEn } from "./types";

// ニールス・ボーアの英語版。日本語のページ（laureates/bohr.ts）の訳。新しい事実は足していない。

export const BOHR_EN: NobelEn = {
  tagline:
    "The electrons in an atom can move only in certain fixed orbits. When an electron jumps from one orbit to another, the difference in energy becomes light. With this idea he solved the puzzle of the light that atoms give off.",
  photoAlt:
    "Black-and-white portrait photograph of the young Bohr in a suit and tie",
  photoCaption: "Niels Bohr (around 1922)",
  data: [
    ["Born", "7 October 1885, Copenhagen, Denmark"],
    ["Died", "18 November 1962, Copenhagen"],
    ["Prize", "Nobel Prize in Physics 1922 (sole laureate)"],
    ["Affiliation at the time", "University of Copenhagen"],
    [
      "Education",
      "University of Copenhagen: master’s degree in 1909, doctorate in 1911. Autumn 1911: Cambridge, United Kingdom (J. J. Thomson); spring 1912: Manchester (Rutherford)",
    ],
    [
      "Career",
      "1916: Professor of Theoretical Physics, University of Copenhagen. From 1920 until his death: head of the Institute for Theoretical Physics (now the Niels Bohr Institute)",
    ],
  ],
  steps: [
    {
      title: "What was unknown",
      body: "From Rutherford’s experiments, the atom came to be seen as a small, positively charged “nucleus” with negatively charged electrons moving around it. But this picture had a serious problem. According to the theory of electricity and light at the time, an orbiting electron should give off light, lose energy and spiral into the nucleus. The light given off should also be a smooth, continuous band of colours. Real atoms do not collapse, and a glowing gas gives off only lines of certain fixed colours. In 1885 Balmer of Switzerland had found that the colours of the lines of hydrogen follow a simple formula, but nobody knew why.",
    },
    {
      title: "How he thought about it",
      body: "In 1913 Bohr put forward a bold idea for the hydrogen atom. An electron cannot move just anywhere. Only certain orbits (certain separate energies) are allowed, and while the electron stays in one of them it gives off no light. When the electron jumps from an orbit of higher energy to one of lower energy, the difference in energy leaves as light. The energy of the light is Planck’s constant h multiplied by the frequency of the light. He brought the “quantum” idea of Planck and Einstein into the atom.",
    },
    {
      title: "How it was confirmed",
      body: "Calculated with this idea, the colours of the lines of light from hydrogen came out exactly. The radii of the orbits grow in the ratio 1, 4, 9 and so on. Bohr also calculated the constant in Balmer’s formula (the Rydberg constant) from other numbers that were already known. It differed from the measured value by only 1%. The award ceremony speech also notes that the chemical properties of an atom are decided by the orbits of its outermost electrons.",
    },
  ],
  stories: [
    {
      title: "On the same day as Einstein",
      body: "The award ceremony was on 10 December 1922. The speech first said that Einstein, who put forward the idea of particles of light, was “awarded the Nobel Prize today,” and then introduced Bohr’s work. Einstein’s 1921 prize, delayed by a year, and Bohr’s 1922 prize were presented on the same day.",
    },
    {
      title: "An institute that drew people from around the world",
      body: "The Institute for Theoretical Physics in Copenhagen, which Bohr headed from 1920, became, according to the Nobel Foundation, a “legendary” place of research and a centre for the development of quantum physics. It is now called the Niels Bohr Institute.",
      imageAlt:
        "A three-storey building with pale walls and a red roof, standing beside a road",
      imageCaption: "The Niels Bohr Institute, University of Copenhagen (2005)",
    },
    {
      title: "Father and son, both Nobel laureates",
      body: "Bohr married in 1912 and had six sons. One of them, Aage Bohr, also became a theoretical physicist and followed his father as head of the institute. Aage received the Nobel Prize in Physics 1975 for research on the atomic nucleus. 1922, the year of his father Niels’s prize, was also the year Aage was born.",
    },
    {
      title: "The war, and the peaceful use of atomic energy",
      body: "During the Second World War, Bohr escaped from Denmark to Sweden and spent the last two years of the war in Britain and the United States. After the war he worked for the peaceful use of atomic physics, and on 9 June 1950 he wrote an open letter to the United Nations.",
    },
    {
      title: "A family of scholars",
      body: "His father, Christian Bohr, was Professor of Physiology at the University of Copenhagen. His younger brother Harald later became a professor of mathematics.",
    },
  ],
  impact: {
    lead: "Bohr’s idea of the atom became one of the starting points of quantum physics. Only what is stated in the sources is listed here.",
    items: [
      {
        label: "Theory versus experiment",
        value: "Only 1%",
        note: "The Rydberg constant that Bohr calculated from numbers already known differed from the measured value by only 1%.",
      },
      {
        label: "Properties of the elements",
        value: "Linking physics and chemistry",
        note: "The Nobel Foundation’s biographical page says that Bohr’s model of the atom still serves to explain the physical and chemical properties of the elements.",
      },
      {
        label: "Understanding the nucleus",
        value: "How fission works",
        note: "Bohr later developed a theory that likens the atomic nucleus to a drop of liquid. This theory helped in understanding the mechanism of nuclear fission, discovered by Hahn and Strassmann in 1939.",
      },
    ],
    moneyNote:
      "We did not find, in what we read, any official source that puts a monetary figure on the economic effect of this research. Aoharu Learn does not invent figures; it lists only what has been published.",
  },
};
