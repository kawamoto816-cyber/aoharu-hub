// 沼るシリーズ「ノーベル賞（理科）」のデータの形。設計は作業メモ numaru-plan.md の「ノーベル賞（理科）の設計」。
// 事実は nobelprize.org と大学・研究所の公式ページで確かめたものだけ。存命の人は公表された業績だけを書く。

export type NobelField = "physics" | "chemistry" | "medicine";

export const FIELD_LABEL: Record<NobelField, string> = {
  physics: "物理学賞",
  chemistry: "化学賞",
  medicine: "生理学・医学賞",
};

export interface NobelImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit: {
    via: string;
    author: string;
    license: string;
    licenseUrl?: string;
    source: string;
  };
}

/** 自作の図解（components/nobel/figures.tsx の名前） */
export type NobelFigKey =
  | "yukawa-question"
  | "yukawa-meson"
  | "yukawa-cosmic"
  | "tomonaga-infinity"
  | "tomonaga-renorm"
  | "tomonaga-three"
  | "fukui-question"
  | "fukui-frontier"
  | "fukui-timeline"
  | "tonegawa-question"
  | "tonegawa-parts"
  | "tonegawa-compare"
  | "tanaka-problem"
  | "tanaka-matrix"
  | "tanaka-timeline"
  | "shirakawa-common"
  | "shirakawa-chain"
  | "shirakawa-move"
  | "koshiba-neutrino"
  | "koshiba-tank"
  | "koshiba-sn"
  | "esaki-wall"
  | "esaki-diode"
  | "esaki-three"
  | "shimomura-jelly"
  | "shimomura-tag"
  | "nambu-pencil"
  | "nambu-super"
  | "nambu-share"
  | "maskawa-balance"
  | "maskawa-six"
  | "maskawa-check"
  | "noyori-mirror"
  | "noyori-catalyst"
  | "noyori-share"
  | "yamanaka-clock"
  | "yamanaka-four"
  | "yamanaka-use"
  | "coupling-meet"
  | "coupling-three"
  | "coupling-use"
  | "ohsumi-recycle"
  | "ohsumi-vacuole"
  | "ohsumi-genes"
  | "omura-soil"
  | "omura-worm"
  | "omura-timeline"
  | "kajita-three"
  | "kajita-earth"
  | "kajita-mass"
  | "led-rgb"
  | "led-layers"
  | "led-compare"
  | "honjo-brake"
  | "honjo-release"
  | "honjo-timeline"
  | "yoshino-relay"
  | "yoshino-cell"
  | "yoshino-use"
  | "manabe-co2"
  | "manabe-column"
  | "manabe-share"
  | "sakaguchi-puzzle"
  | "sakaguchi-treg"
  | "sakaguchi-timeline"
  | "kitagawa-frame"
  | "kitagawa-gas"
  | "kitagawa-area"
  | "soai-mirror"
  | "soai-auto"
  | "soai-amplify"
  | "curie-rays"
  | "curie-ore"
  | "curie-timeline"
  | "einstein-puzzle"
  | "einstein-quanta"
  | "einstein-timeline"
  | "rontgen-setup"
  | "rontgen-through"
  | "rontgen-spread"
  | "fleming-plate"
  | "fleming-dilute"
  | "fleming-timeline"
  | "dna-parts"
  | "dna-helix"
  | "dna-copy"
  | "bohr-collapse"
  | "bohr-orbits"
  | "bohr-lines"
  | "pavlov-question"
  | "pavlov-nerve"
  | "pavlov-foods"
  | "rutherford-rays"
  | "rutherford-change"
  | "rutherford-chain"
  | "morgan-fly"
  | "morgan-white"
  | "morgan-map"
  | "insulin-sugar"
  | "insulin-duct"
  | "insulin-timeline"
  | "landsteiner-clump"
  | "landsteiner-groups"
  | "landsteiner-timeline"
  | "raman-scatter"
  | "raman-lines"
  | "raman-energy"
  | "planck-curve"
  | "planck-steps"
  | "planck-timeline"
  | "koch-culture"
  | "koch-steps"
  | "koch-timeline"
  | "becquerel-question"
  | "becquerel-plate"
  | "becquerel-timeline"
  | "jjthomson-tube"
  | "jjthomson-mass"
  | "jjthomson-timeline"
  | "marconi-wire"
  | "marconi-distance"
  | "marconi-braun"
  | "ehrlich-stain"
  | "ehrlich-unit"
  | "ehrlich-two"
  | "behring-toxin"
  | "behring-serum"
  | "behring-timeline"
  | "ross-question"
  | "ross-cycle"
  | "ross-timeline"
  | "zeeman-question"
  | "zeeman-split"
  | "zeeman-pair"
  | "ramsay-question"
  | "ramsay-gases"
  | "ramsay-table"
  | "ostwald-question"
  | "ostwald-speed"
  | "ostwald-catalyst"
  | "rayleigh-weigh"
  | "rayleigh-mix"
  | "rayleigh-timeline"
  | "arrhenius-question"
  | "arrhenius-ions"
  | "arrhenius-timeline"
  | "cajal-question"
  | "cajal-stain"
  | "cajal-two"
  | "vanthoff-flat"
  | "vanthoff-3d"
  | "vanthoff-osmotic"
  | "efischer-sugars"
  | "efischer-make"
  | "efischer-purine"
  | "michelson-interfere"
  | "michelson-device"
  | "michelson-meter"
  | "laveran-blood"
  | "laveran-protozoa"
  | "laveran-mosquito"
  | "buchner-before"
  | "buchner-juice"
  | "buchner-enzyme"
  | "moissan-hard"
  | "moissan-electrolysis"
  | "moissan-gas"
  | "lippmann-wave"
  | "lippmann-plate"
  | "lippmann-color"
  | "kocher-neck"
  | "kocher-total"
  | "kocher-keep"
  | "waals-gap"
  | "waals-molecule"
  | "waals-critical"
  | "wien-glow"
  | "wien-shift"
  | "wien-planck"
  | "grignard-carbon"
  | "grignard-reagent"
  | "grignard-join"
  | "onnes-cold"
  | "onnes-helium"
  | "onnes-super"
  | "carrel-vessel"
  | "carrel-triangle"
  | "carrel-cold"
  | "richet-question"
  | "richet-second"
  | "richet-allergy"
  | "werner-puzzle"
  | "werner-octahedron"
  | "werner-mirror"
  | "laue-unknown"
  | "laue-grating"
  | "laue-pattern"
  | "bragg-question"
  | "bragg-layers"
  | "bragg-structure"
  | "richards-scale"
  | "richards-water"
  | "richards-elements"
  | "willstatter-leaf"
  | "willstatter-two"
  | "willstatter-mg"
  | "barkla-secondary"
  | "barkla-two"
  | "barkla-elements"
  | "bordet-blood"
  | "bordet-two"
  | "bordet-test"
  | "krogh-muscle"
  | "krogh-capillary"
  | "krogh-open"
  | "guillaume-expand"
  | "guillaume-series"
  | "guillaume-invar"
  | "nernst-equilibrium"
  | "nernst-cold"
  | "nernst-third"
  | "soddy-puzzle"
  | "soddy-shift"
  | "soddy-isotope"
  | "aston-question"
  | "aston-spectrograph"
  | "aston-whole"
  | "einthoven-weak"
  | "einthoven-string"
  | "einthoven-ecg"
  | "hill-question"
  | "hill-heat"
  | "hill-phases"
  | "meyerhof-question"
  | "meyerhof-measure"
  | "meyerhof-cycle"
  | "pregl-little"
  | "pregl-balance"
  | "pregl-mg"
  | "siegbahn-question"
  | "siegbahn-spectrograph"
  | "siegbahn-levels"
  | "zsigmondy-colloid"
  | "zsigmondy-ultra"
  | "zsigmondy-particles"
  | "franck-bohr"
  | "franck-tube"
  | "franck-drop"
  | "perrin-question"
  | "perrin-brown"
  | "perrin-sediment"
  | "svedberg-question"
  | "svedberg-spin"
  | "svedberg-sediment"
  | "wieland-bile"
  | "wieland-study"
  | "wieland-steroid"
  | "compton-question"
  | "compton-hit"
  | "compton-wave"
  | "ctrwilson-question"
  | "ctrwilson-drop"
  | "ctrwilson-track"
  | "windaus-sterol"
  | "windaus-family"
  | "windaus-uv"
  | "richardson-glow"
  | "richardson-out"
  | "richardson-law"
  | "nicolle-question"
  | "nicolle-clean"
  | "nicolle-louse"
  | "broglie-question"
  | "broglie-wave"
  | "broglie-crystal"
  | "eijkman-question"
  | "eijkman-hen"
  | "eijkman-husk"
  | "hopkins-question"
  | "hopkins-rats"
  | "hopkins-milk"
  | "harden-question"
  | "harden-filter"
  | "harden-phosphate"
  | "hfischer-question"
  | "hfischer-map"
  | "hfischer-synth"
  | "bosch-question"
  | "bosch-pressure"
  | "bosch-factory"
  | "bergius-question"
  | "bergius-hydrogen"
  | "bergius-fuel"
  | "warburg-question"
  | "warburg-oxygen"
  | "warburg-iron"
  | "heisenberg-question"
  | "heisenberg-matrix"
  | "heisenberg-uncertainty"
  | "langmuir-question"
  | "langmuir-layer"
  | "langmuir-chess"
  | "sherrington-question"
  | "sherrington-pair"
  | "sherrington-integrate"
  | "adrian-question"
  | "adrian-amp"
  | "adrian-count"
  | "schrodinger-question"
  | "schrodinger-wave"
  | "schrodinger-levels"
  | "dirac-question"
  | "dirac-merge"
  | "dirac-positron"
  | "urey-question"
  | "urey-distill"
  | "urey-deuterium"
  | "whipple-question"
  | "whipple-food"
  | "whipple-liver";

export interface NobelLaureate {
  id: string;
  /** 一覧での分け方。"world"＝世界の受賞者。書かなければ日本出身 */
  group?: "world";
  name: string;
  /** よみ */
  reading: string;
  /** 英語の表記（nobelprize.org のとおり） */
  nameEn: string;
  year: number;
  field: NobelField;
  /** 受賞の割合（1＝単独、1/2 なら 0.5） */
  share: number;
  /** 受賞理由（nobelprize.org の英文） */
  motivationEn: string;
  /** 受賞理由のアオハル訳 */
  motivationJa: string;
  /** 存命か（存命の人は収入・私生活を書かない） */
  living: boolean;
  hitokoto: string;
  /** 基本データ（ラベル、値）。出典で確かめたものだけ */
  data: [string, string][];
  /** 発見を3段で：何がわからなかったか → どう考えたか → どう確かめられたか */
  steps: { title: string; body: string; fig?: NobelFigKey }[];
  /** 語りたくなる話 */
  stories: { title: string; body: string; image?: NobelImage }[];
  /** 本人の写真（PD/CC、クレジットつき） */
  photo?: NobelImage;
  /**
   * 世の中へのひろがり（12/4 じゅんさん「経済効果も」）。
   * 数字は公的機関・大学・企業が公表したものだけ。自分で金額を作らない。
   * 金額の公表値がないときは moneyNote にそう書く。
   */
  impact?: {
    lead: string;
    items: {
      label: string;
      value: string;
      note: string;
      source: { label: string; url: string };
    }[];
    moneyNote: string;
    image?: NobelImage;
  };
  /** 学校の単元・関連ページ */
  related: { label: string; href: string }[];
  sources: { label: string; url: string }[];
  checkedAt: string;
}
