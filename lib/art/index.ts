import { estimatePrice } from "./price";
import type { ArtGroup, ArtWork } from "./types";
import { ASHURA } from "./works/ashura";
import { BANDAINAGON } from "./works/bandainagon";
import { BYODOIN } from "./works/byodoin";
import { CHOJUGIGA } from "./works/chojugiga";
import { DAIBUTSU } from "./works/daibutsu";
import { DOSHOKU } from "./works/doshoku";
import { EKA } from "./works/eka";
import { FUNABASHI } from "./works/funabashi";
import { FUSHIN } from "./works/fushin";
import { FUGEN } from "./works/fugen";
import { FUJIN } from "./works/fujin";
import { GANJIN } from "./works/ganjin";
import { GENJI } from "./works/genji";
import { HABOKU } from "./works/haboku";
import { FUSENRYO } from "./works/fusenryo";
import { UNOHANA } from "./works/unohana";
import { HEKIJA } from "./works/hekija";
import { JIGOKU } from "./works/jigoku";
import { KIJI } from "./works/kiji";
import { SEKIYA } from "./works/sekiya";
import { FUNAKI } from "./works/funaki";
import { JINGOJI } from "./works/jingoji";
import { TAMAMUSHI } from "./works/tamamushi";
import { SENMEN } from "./works/senmen";
import { MYOE } from "./works/myoe";
import { HEIKE } from "./works/heike";
import { MIKAZUKI } from "./works/mikazuki";
import { TOJI } from "./works/toji";
import { SHOJOJI } from "./works/shojoji";
import { USUKI } from "./works/usuki";
import { HANIWA } from "./works/haniwa";
import { KANPU } from "./works/kanpu";
import { KAKA } from "./works/kaka";
import { KOKUZO } from "./works/kokuzo";
import { ROUKAKU } from "./works/roukaku";
import { JUICHIMEN } from "./works/juichimen";
import { YAMAI } from "./works/yamai";
import { SHUMOSHUKU } from "./works/shumoshuku";
import { FUJIHANA } from "./works/fujihana";
import { KITANO } from "./works/kitano";
import { KASUGA } from "./works/kasuga";
import { TENTO } from "./works/tento";
import { SHORINJI } from "./works/shorinji";
import { FUKUKEN } from "./works/fukuken";
import { SHUKONGO } from "./works/shukongo";
import { SHINYAKUSHI } from "./works/shinyakushi";
import { TANJO } from "./works/tanjo";
import { NIKKO } from "./works/nikko";
import { MUROJI } from "./works/muroji";
import { KANIMANJI } from "./works/kanimanji";
import { UNCHU } from "./works/unchu";
import { CHUGUJI } from "./works/chuguji";
import { MUCHAKU } from "./works/muchaku";
import { ENJOJI } from "./works/enjoji";
import { KANSHINJI } from "./works/kanshinji";
import { CHOGEN } from "./works/chogen";
import { JUNI } from "./works/juni";
import { SENJU } from "./works/senju";
import { SHOKANNON } from "./works/shokannon";
import { KOGENJI } from "./works/kogenji";
import { HACHIMAN } from "./works/hachiman";
import { SESHIN } from "./works/seshin";
import { DODAI } from "./works/dodai";
import { FUJINZO } from "./works/fujinzo";
import { JATTE } from "./works/jatte";
import { IMPRESSION } from "./works/impression";
import { ARISTOTLE } from "./works/aristotle";
import { RAINYDAY } from "./works/rainyday";
import { SISTERS } from "./works/sisters";
import { CYPRESSES } from "./works/cypresses";
import { BEDROOM } from "./works/bedroom";
import { STACKS } from "./works/stacks";
import { CARDS } from "./works/cards";
import { PITCHER } from "./works/pitcher";
import { REMBRANDTSELF } from "./works/rembrandtself";
import { PARADE } from "./works/parade";
import { ADRESSE } from "./works/adresse";
import { TRONIE } from "./works/tronie";
import { MADAMEX } from "./works/madamex";
import { MOULINROUGE } from "./works/moulinrouge";
import { FAITH } from "./works/faith";
import { MAID } from "./works/maid";
import { FLORA } from "./works/flora";
import { LILIES } from "./works/lilies";
import { STRAWHAT } from "./works/strawhat";
import { CHARPENTIER } from "./works/charpentier";
import { VIADUCT } from "./works/viaduct";
import { JEROME } from "./works/jerome";
import { TOLEDO } from "./works/toledo";
import { PAREJA } from "./works/pareja";
import { RUBENSFAMILY } from "./works/rubensfamily";
import { ADONIS } from "./works/adonis";
import { REDBOY } from "./works/redboy";
import { BOATING } from "./works/boating";
import { DANCECLASS } from "./works/danceclass";
import { IAORANA } from "./works/iaorana";
import { WHALERS } from "./works/whalers";
import { SANMARCO } from "./works/sanmarco";
import { MONTMARTRE } from "./works/montmartre";
import { LOVELETTER } from "./works/loveletter";
import { FERNANDO } from "./works/fernando";
import { COLONNA } from "./works/colonna";
import { CHILDSBATH } from "./works/childsbath";
import { JAMESSTUART } from "./works/jamesstuart";
import { MEZZETIN } from "./works/mezzetin";
import { SOAPBUBBLES } from "./works/soapbubbles";
import { MADAMEGRAND } from "./works/madamegrand";
import { SANMARCOGUARDI } from "./works/sanmarcoguardi";
import { MERRYCOMPANY } from "./works/merrycompany";
import { HORSEFAIR } from "./works/horsefair";
import { BASHIBAZOUK } from "./works/bashibazouk";
import { SALISBURY } from "./works/salisbury";
import { WOODGATHERERS } from "./works/woodgatherers";
import { MARIUS } from "./works/marius";
import { GRANDTOUR } from "./works/grandtour";
import { OLDMAN } from "./works/oldman";
import { PIRNA } from "./works/pirna";
import { LUTHER } from "./works/luther";
import { MAGDALEN } from "./works/magdalen";
import { VILLENEUVE } from "./works/villeneuve";
import { KNITTING } from "./works/knitting";
import { HAYSTACKS } from "./works/haystacks";
import { BRONZINOYOUTH } from "./works/bronzinoyouth";
import { SHEPHERDS } from "./works/shepherds";
import { CONCH } from "./works/conch";
import { BERNARDINO } from "./works/bernardino";
import { LIOTARD } from "./works/liotard";
import { VASEOFFLOWERS } from "./works/vaseofflowers";
import { SPANISHSINGER } from "./works/spanishsinger";
import { TIBURCIO } from "./works/tiburcio";
import { JALAIS } from "./works/jalais";
import { TAHITIANLANDSCAPE } from "./works/tahitianlandscape";
import { EMMAUS } from "./works/emmaus";
import { CARDINAL } from "./works/cardinal";
import { TUREEN } from "./works/tureen";
import { DEERHUNT } from "./works/deerhunt";
import { CHATRE } from "./works/chatre";
import { VANUFFEL } from "./works/vanuffel";
import { ARCHINTO } from "./works/archinto";
import { TWOSISTERS } from "./works/twosisters";
import { COMEDIANS } from "./works/comedians";
import { CALVES } from "./works/calves";
import { WARWICK } from "./works/warwick";
import { CAPRICCIO } from "./works/capriccio";
import { PORTINARI } from "./works/portinari";
import { DUYST } from "./works/duyst";
import { HOOCHCOUPLE } from "./works/hoochcouple";
import { AGONY } from "./works/agony";
import { COWS } from "./works/cows";
import { STOKE } from "./works/stoke";
import { BURNEY } from "./works/burney";
import { SCRIVERIUS } from "./works/scriverius";
import { DIANACUPID } from "./works/dianacupid";
import { LOUVECIENNES } from "./works/louveciennes";
import { MAGI } from "./works/magi";
import { SERAPHIM } from "./works/seraphim";
import { PALMS } from "./works/palms";
import { VAPRIO } from "./works/vaprio";
import { ANTHONY } from "./works/anthony";
import { TURKISHDRESS } from "./works/turkishdress";
import { HOOCHPITCHER } from "./works/hoochpitcher";
import { ROSARY } from "./works/rosary";
import { HASHIDATE } from "./works/hashidate";
import { HAYARAIGO } from "./works/hayaraigo";
import { HEIJI } from "./works/heiji";
import { HIKONE } from "./works/hikone";
import { HINOKI } from "./works/hinoki";
import { HYONEN } from "./works/hyonen";
import { IPPEN } from "./works/ippen";
import { JUBEN } from "./works/juben";
import { KAEDE } from "./works/kaede";
import { KAEN } from "./works/kaen";
import { KAKITSUBATA } from "./works/kakitsubata";
import { KEGON } from "./works/kegon";
import { KATAWA } from "./works/katawa";
import { KININ } from "./works/kinin";
import { KARAJISHI } from "./works/karajishi";
import { KOHAKUBAI } from "./works/kohakubai";
import { MOKO } from "./works/moko";
import { KUJAKU } from "./works/kujaku";
import { MONALISA } from "./works/monalisa";
import { NIOU } from "./works/niou";
import { NACHI } from "./works/nachi";
import { NORYO } from "./works/noryo";
import { PEARL } from "./works/pearl";
import { RAKUCHU } from "./works/rakuchu";
import { SAKURA } from "./works/sakura";
import { SANJUSAN } from "./works/sanjusan";
import { SENSEKI } from "./works/senseki";
import { SHAKA } from "./works/shaka";
import { SHIGISAN } from "./works/shigisan";
import { SHORIN } from "./works/shorin";
import { SHUTO } from "./works/shuto";
import { SOSHUN } from "./works/soshun";
import { SHOYAHAKU } from "./works/shoyahaku";
import { IDIA } from "./works/idia";
import { WILLIAM } from "./works/william";
import { DENDUR } from "./works/dendur";
import { SPHINX } from "./works/sphinx";
import { JUSHOKU } from "./works/jushoku";
import { MATHURABUDDHA } from "./works/mathurabuddha";
import { NATARAJA } from "./works/nataraja";
import { BLUEQURAN } from "./works/bluequran";
import { MOONJAR } from "./works/moonjar";
import { MIHRAB } from "./works/mihrab";
import { SUIGETSU } from "./works/suigetsu";
import { TUGHRA } from "./works/tughra";
import { GACHOU } from "./works/gachou";
import { LAMASSU } from "./works/lamassu";
import { ISHTARLION } from "./works/ishtarlion";
import { SHAHJAHAN } from "./works/shahjahan";
import { QUEENFACE } from "./works/queenface";
import { DJENNE } from "./works/djenne";
import { MIROKU } from "./works/miroku";
import { BULL } from "./works/bull";
import { MELON } from "./works/melon";
import { KRISHNA } from "./works/krishna";
import { TANGHORSE } from "./works/tanghorse";
import { DRAGONJAR } from "./works/dragonjar";
import { HANUMAN } from "./works/hanuman";
import { OLMEC } from "./works/olmec";
import { GANESHA } from "./works/ganesha";
import { BENINPLAQUE } from "./works/beninplaque";
import { SADA } from "./works/sada";
import { IZNIK } from "./works/iznik";
import { MAYARELIEF } from "./works/mayarelief";
import { MANDALA } from "./works/mandala";
import { BRAHMA } from "./works/brahma";
import { AMO } from "./works/amo";
import { ANGLER } from "./works/angler";
import { ELEPHANTDISH } from "./works/elephantdish";
import { JIA } from "./works/jia";
import { MOSQUELAMP } from "./works/mosquelamp";
import { RHYTON } from "./works/rhyton";
import { JAVATRIAD } from "./works/javatriad";
import { MIFU } from "./works/mifu";
import { HUANG } from "./works/huang";
import { SANKOFA } from "./works/sankofa";
import { AMOGHA } from "./works/amogha";
import { CLOISONNE } from "./works/cloisonne";
import { LLAMA } from "./works/llama";
import { LACQUERBOX } from "./works/lacquerbox";
import { STARRY } from "./works/starry";
import { TAKAMATSU } from "./works/takamatsu";
import { VENUS } from "./works/venus";
import { WAVE } from "./works/wave";
import { YAKUSHI } from "./works/yakushi";
import { YASHOKU } from "./works/yashoku";
import { YATSUHASHI } from "./works/yatsuhashi";
import { YOHEN } from "./works/yohen";
import { YORITOMO } from "./works/yoritomo";
import { YUKIMATSU } from "./works/yukimatsu";

// アート鑑賞の技法：作品ページの一覧（T1。まず試作10点を本番の型で。2026-12-01）。
// 計画：/mnt/attach/outputs/_jugyo-tools/art-plan.md（国宝100・西洋100・世界50＝250点）。

export const ART_HOME = "/learn/art";
export const artWorkHref = (id: string) => `/learn/art/works/${id}`;

export const ART_WORKS: ArtWork[] = [
  FUJIN,
  KAKITSUBATA,
  SHORIN,
  CHOJUGIGA,
  GENJI,
  SHUTO,
  SHIGISAN,
  BANDAINAGON,
  KOHAKUBAI,
  RAKUCHU,
  DOSHOKU,
  KARAJISHI,
  MOKO,
  FUGEN,
  HIKONE,
  YUKIMATSU,
  ASHURA,
  EKA,
  KAEDE,
  NIOU,
  KAEN,
  YATSUHASHI,
  YOHEN,
  BYODOIN,
  TAKAMATSU,
  DAIBUTSU,
  HINOKI,
  NACHI,
  KININ,
  SHAKA,
  GANJIN,
  YAKUSHI,
  SANJUSAN,
  SENSEKI,
  FUSHIN,
  FUNABASHI,
  JUBEN,
  YASHOKU,
  HEIJI,
  IPPEN,
  KUJAKU,
  HASHIDATE,
  SAKURA,
  YORITOMO,
  HAYARAIGO,
  KEGON,
  HYONEN,
  NORYO,
  KATAWA,
  HABOKU,
  FUSENRYO,
  UNOHANA,
  HEKIJA,
  JIGOKU,
  KIJI,
  SEKIYA,
  FUNAKI,
  JINGOJI,
  TAMAMUSHI,
  SENMEN,
  MYOE,
  HEIKE,
  MIKAZUKI,
  TOJI,
  SHOJOJI,
  USUKI,
  HANIWA,
  KANPU,
  KAKA,
  KOKUZO,
  ROUKAKU,
  JUICHIMEN,
  YAMAI,
  SHUMOSHUKU,
  FUJIHANA,
  KITANO,
  KASUGA,
  TENTO,
  SHORINJI,
  FUKUKEN,
  SHUKONGO,
  SHINYAKUSHI,
  TANJO,
  NIKKO,
  MUROJI,
  KANIMANJI,
  UNCHU,
  CHUGUJI,
  MUCHAKU,
  ENJOJI,
  KANSHINJI,
  CHOGEN,
  JUNI,
  SENJU,
  SHOKANNON,
  KOGENJI,
  HACHIMAN,
  SESHIN,
  DODAI,
  FUJINZO,
  MONALISA,
  VENUS,
  PEARL,
  STARRY,
  JATTE,
  IMPRESSION,
  ARISTOTLE,
  RAINYDAY,
  SISTERS,
  CYPRESSES,
  BEDROOM,
  STACKS,
  CARDS,
  PITCHER,
  REMBRANDTSELF,
  PARADE,
  ADRESSE,
  TRONIE,
  MADAMEX,
  MOULINROUGE,
  FAITH,
  MAID,
  FLORA,
  LILIES,
  STRAWHAT,
  CHARPENTIER,
  VIADUCT,
  JEROME,
  TOLEDO,
  PAREJA,
  RUBENSFAMILY,
  ADONIS,
  REDBOY,
  BOATING,
  DANCECLASS,
  IAORANA,
  WHALERS,
  SANMARCO,
  MONTMARTRE,
  LOVELETTER,
  FERNANDO,
  COLONNA,
  CHILDSBATH,
  JAMESSTUART,
  MEZZETIN,
  SOAPBUBBLES,
  MADAMEGRAND,
  SANMARCOGUARDI,
  MERRYCOMPANY,
  HORSEFAIR,
  BASHIBAZOUK,
  SALISBURY,
  WOODGATHERERS,
  MARIUS,
  GRANDTOUR,
  OLDMAN,
  PIRNA,
  LUTHER,
  MAGDALEN,
  VILLENEUVE,
  KNITTING,
  HAYSTACKS,
  BRONZINOYOUTH,
  SHEPHERDS,
  CONCH,
  BERNARDINO,
  LIOTARD,
  VASEOFFLOWERS,
  SPANISHSINGER,
  TIBURCIO,
  JALAIS,
  TAHITIANLANDSCAPE,
  EMMAUS,
  CARDINAL,
  TUREEN,
  DEERHUNT,
  CHATRE,
  VANUFFEL,
  ARCHINTO,
  TWOSISTERS,
  COMEDIANS,
  CALVES,
  WARWICK,
  CAPRICCIO,
  PORTINARI,
  DUYST,
  HOOCHCOUPLE,
  AGONY,
  COWS,
  STOKE,
  BURNEY,
  SCRIVERIUS,
  DIANACUPID,
  LOUVECIENNES,
  MAGI,
  SERAPHIM,
  PALMS,
  VAPRIO,
  ANTHONY,
  TURKISHDRESS,
  HOOCHPITCHER,
  ROSARY,
  WAVE,
  SOSHUN,
  SHOYAHAKU,
  IDIA,
  WILLIAM,
  DENDUR,
  SPHINX,
  JUSHOKU,
  MATHURABUDDHA,
  NATARAJA,
  BLUEQURAN,
  MOONJAR,
  MIHRAB,
  SUIGETSU,
  TUGHRA,
  GACHOU,
  LAMASSU,
  ISHTARLION,
  SHAHJAHAN,
  QUEENFACE,
  DJENNE,
  MIROKU,
  BULL,
  MELON,
  KRISHNA,
  TANGHORSE,
  DRAGONJAR,
  HANUMAN,
  OLMEC,
  GANESHA,
  BENINPLAQUE,
  SADA,
  IZNIK,
  MAYARELIEF,
  MANDALA,
  BRAHMA,
  AMO,
  ANGLER,
  ELEPHANTDISH,
  JIA,
  MOSQUELAMP,
  RHYTON,
  JAVATRIAD,
  MIFU,
  HUANG,
  SANKOFA,
  AMOGHA,
  CLOISONNE,
  LLAMA,
  LACQUERBOX,
];

export const ART_GROUP_ORDER: ArtGroup[] = ["kokuho", "seiyo", "sekai"];

export function getArtWork(id: string): ArtWork | undefined {
  return ART_WORKS.find((w) => w.id === id);
}

export function valueTotal(w: ArtWork): number {
  return w.values.reduce((s, v) => s + v.score, 0);
}

export const ART_RANKING = `${ART_HOME}/ranking`;

/** アオハル推定価格ランキングの一覧（推定価格を計算できた作品を高い順に） */
export function priceRanking(): {
  work: ArtWork;
  yen: number;
  low: number;
  high: number;
}[] {
  return ART_WORKS.filter((w) => w.price)
    .map((w) => {
      const r = estimatePrice(w.price!, valueTotal(w));
      return { work: w, yen: r.yen, low: r.low, high: r.high };
    })
    .sort((a, b) => b.yen - a.yen);
}

/** アオハル推定価格ランキング（推定価格を計算できた作品の中での順位） */
export function priceRank(id: string): { rank: number; of: number } | null {
  const list = priceRanking().map((x) => ({ id: x.work.id }));
  const i = list.findIndex((x) => x.id === id);
  return i < 0 ? null : { rank: i + 1, of: list.length };
}
