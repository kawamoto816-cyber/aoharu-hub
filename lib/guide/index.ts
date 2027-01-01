import type { GuideArticle } from "./types";
import { article as shiboRiyushoKakikata } from "./articles/shibo-riyusho-kakikata";
import { article as shiboRiyushoNazeKonoDaigaku } from "./articles/shibo-riyusho-naze-kono-daigaku";
import { article as sogoGataSuisenChigai } from "./articles/sogo-gata-suisen-chigai";
import { article as sogoGataMensetsuShitsumon } from "./articles/sogo-gata-mensetsu-shitsumon";
import { article as shoronbunKakikata } from "./articles/shoronbun-kakikata";
import { article as toyoKisoGakuryokuTest } from "./articles/toyo-kiso-gakuryoku-test";
import { article as kobeGakuinKoboSuisen } from "./articles/kobe-gakuin-kobo-suisen";
import { article as chugakuseiGakkougaiHiyou } from "./articles/chugakusei-gakkougai-hiyou";
import { article as jukuMaeIeDekiru } from "./articles/juku-mae-ie-dekiru";
import { article as teikiTestKeikaku } from "./articles/teiki-test-keikaku";
import { article as naishinShikumi } from "./articles/naishin-shikumi";
import { article as kateigakushuTsuzukanai } from "./articles/kateigakushu-tsuzukanai";
import { article as onlineJishushitsu } from "./articles/online-jishushitsu";
import { article as sansuMachigaiWariai } from "./articles/sansu-machigai-wariai";
import { article as sansuMachigaiShosuBunsu } from "./articles/sansu-machigai-shosu-bunsu";
import { article as kokugoMachigaiHyoki } from "./articles/kokugo-machigai-hyoki";
import { article as rikaMachigaiOmoikomi } from "./articles/rika-machigai-omoikomi";
import { article as shakaiMachigaiOmoikomi } from "./articles/shakai-machigai-omoikomi";
import { article as eigoMachigaiShogakko } from "./articles/eigo-machigai-shogakko";
import { article as sugakuMachigaiChugaku } from "./articles/sugaku-machigai-chugaku";
import { article as eigoMachigaiChugaku } from "./articles/eigo-machigai-chugaku";
import { article as rikaMachigaiChugaku } from "./articles/rika-machigai-chugaku";
import { article as shakaiMachigaiChugaku } from "./articles/shakai-machigai-chugaku";
import { article as kokugoMachigaiChugaku } from "./articles/kokugo-machigai-chugaku";
import { article as kyotsuMochimono2027 } from "./articles/kyotsu-mochimono-jikanwari-2027";
import { article as kyotsuJukenhyo2027 } from "./articles/kyotsu-jukenhyo-2027";
import { article as fuyuyasumiGakushuKeikaku } from "./articles/fuyuyasumi-gakushu-keikaku";
import { article as kokoNyushiShiboRiyu } from "./articles/koko-nyushi-shibo-riyu";
import { article as sangakkiMeate } from "./articles/shinnen-mokuhyo-3gakki-meate";
import { article as fuyuyasumiAkeTest } from "./articles/fuyuyasumi-ake-test";
import { article as kyotsuChokuzen4shukan } from "./articles/kyotsu-chokuzen-4shukan";
import { article as kokoNyushiChokuzen } from "./articles/koko-nyushi-chokuzen";
import { article as nijiShoronbunMensetsuMenu } from "./articles/niji-shoronbun-mensetsu-menu";
import { article as gakkoZukaiKyozai } from "./articles/gakko-zukai-kyozai-tsukaikata";
import { article as futokoKateigakushuSensei } from "./articles/futoko-kateigakushu-sensei";
import { article as kateigakushuKiroku } from "./articles/kateigakushu-kiroku-tsuzukeru";
import { article as kateigakushuKyoYaru4 } from "./articles/kateigakushu-kyo-yaru-4tsu";
import { article as fukushuItsu } from "./articles/fukushu-itsu-hi-o-akete";
import { article as tanmatsuMochikaeriKadai } from "./articles/tanmatsu-mochikaeri-kadai";
import { article as gakushuShienGakunenChigau } from "./articles/gakushu-shien-gakunen-chigau";

export type { GuideArticle, GuideBlock, GuideSection } from "./types";

// 記事を追加したらここに1行足す (新しいものを上に)。
export const GUIDE_ARTICLES: GuideArticle[] = [
  // 2027-01-02：保護者むけ1本（復習の間）・先生むけ1本（端末の持ち帰り）・塾や支援の場むけ1本（学年のちがう子が集まる場）
  fukushuItsu,
  tanmatsuMochikaeriKadai,
  gakushuShienGakunenChigau,
  // 2027-01-01：保護者むけ（アオハル プラスルーム）2本・先生むけ2本
  kateigakushuKiroku,
  kateigakushuKyoYaru4,
  gakkoZukaiKyozai,
  futokoKateigakushuSensei,
  sangakkiMeate,
  nijiShoronbunMensetsuMenu,
  kyotsuChokuzen4shukan,
  kokoNyushiChokuzen,
  fuyuyasumiAkeTest,
  kyotsuMochimono2027,
  kyotsuJukenhyo2027,
  fuyuyasumiGakushuKeikaku,
  kokoNyushiShiboRiyu,
  kokugoMachigaiChugaku,
  shakaiMachigaiChugaku,
  rikaMachigaiChugaku,
  eigoMachigaiChugaku,
  sugakuMachigaiChugaku,
  eigoMachigaiShogakko,
  shakaiMachigaiOmoikomi,
  rikaMachigaiOmoikomi,
  kokugoMachigaiHyoki,
  sansuMachigaiShosuBunsu,
  sansuMachigaiWariai,
  onlineJishushitsu,
  kateigakushuTsuzukanai,
  naishinShikumi,
  teikiTestKeikaku,
  jukuMaeIeDekiru,
  chugakuseiGakkougaiHiyou,
  kobeGakuinKoboSuisen,
  toyoKisoGakuryokuTest,
  shiboRiyushoKakikata,
  shiboRiyushoNazeKonoDaigaku,
  sogoGataSuisenChigai,
  sogoGataMensetsuShitsumon,
  shoronbunKakikata,
];

export const TOPIC_LABEL: Record<GuideArticle["topic"], string> = {
  "shibo-riyusho": "志望理由書",
  shoronbun: "小論文",
  mensetsu: "面接",
  "nyushi-seido": "入試制度",
  es: "ES・就活",
  tenshoku: "転職",
  manabinaoshi: "教科の学び直し",
  katei: "家庭学習・塾選び",
  "juku-nashi": "塾なしで学ぶ",
  "manabi-doko": "どこからでも学び直す",
  "ai-manabi": "AIと学ぶ",
  column: "コラム",
};

export function getGuideArticle(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((a) => a.slug === slug);
}

/**
 * 表示に使う記事の全件 (静的記事 + DBの記事)。同じ slug があれば静的記事を優先する。
 * DBが未設定・未作成でも静的記事だけで動く。
 */
export async function loadGuideArticles(): Promise<GuideArticle[]> {
  const { listPublishedArticles } = await import("./store");
  const stored = await listPublishedArticles();
  const staticSlugs = new Set(GUIDE_ARTICLES.map((a) => a.slug));
  return [...GUIDE_ARTICLES, ...stored.filter((a) => !staticSlugs.has(a.slug))];
}

/** 1本ぶん。静的記事になければDBを見る */
export async function loadGuideArticle(slug: string): Promise<GuideArticle | undefined> {
  const found = getGuideArticle(slug);
  if (found) return found;
  const { getStoredArticle } = await import("./store");
  return (await getStoredArticle(slug)) ?? undefined;
}

/** 関連記事 (全件のプールから選ぶ) */
export function pickRelated(article: GuideArticle, pool: GuideArticle[], limit = 3): GuideArticle[] {
  const bySlug = new Map(pool.map((a) => [a.slug, a]));
  const explicit = (article.related ?? [])
    .map((s) => bySlug.get(s))
    .filter((a): a is GuideArticle => Boolean(a) && a!.slug !== article.slug);
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const rest = pool.filter(
    (a) => a.slug !== article.slug && !explicit.some((e) => e.slug === a.slug) && a.segment === article.segment,
  );
  return [...explicit, ...rest].slice(0, limit);
}

export function getRelatedArticles(article: GuideArticle, limit = 3): GuideArticle[] {
  const explicit = (article.related ?? [])
    .map((s) => getGuideArticle(s))
    .filter((a): a is GuideArticle => Boolean(a) && a!.slug !== article.slug);
  if (explicit.length >= limit) return explicit.slice(0, limit);
  const rest = GUIDE_ARTICLES.filter(
    (a) => a.slug !== article.slug && !explicit.some((e) => e.slug === a.slug) && a.segment === article.segment,
  );
  return [...explicit, ...rest].slice(0, limit);
}
