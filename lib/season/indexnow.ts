import { MATSU_HOME, MATSU_KEYS, matsuHref, matsuPrintHref } from "@/lib/course/matsu";
import { LECTURES } from "@/lib/lecture";
import { MATOME_SETS } from "@/lib/matome/sets";
import { yogoSets } from "@/lib/yogo";
import { JIGAKU_GRADES } from "@/lib/jigaku";
import { GAKUNEN_GRADES } from "@/lib/gakunen";
import { TESTMAKER_KEYS } from "@/lib/testmaker";
import { HT_HOME, HT_RANGES, htRangeHref } from "@/lib/hyakunin/test";
import { NYUSHI_SUBJECTS } from "@/lib/nyushi";
import { KYOTSU_SUBJECTS } from "@/lib/kyotsu-chokuzen";
import { KOKO_GUIDES } from "@/lib/koko/guide";
import { SUGOROKU_KEYS, sugorokuHref } from "@/lib/course/oshogatsu";
import { shukudaiHref, TOKI_HOME, tokiHref } from "@/lib/course/toki";
import { TOKI_GRADES } from "@/lib/course/tokiGrades";
import { GAKUNENMATSU_PUBLIC, KOKO_PUBLIC, SEASON_PUBLIC } from "./flags";

// IndexNow（2026-12-19 流入づくり F9）。新しく作った・直したページの URL を、参加している検索エンジン（Bing・Yandex・Naver など）に知らせるしくみ。
// 仕様は indexnow.org の documentation と FAQ を 12/19 に開いて確かめた：
//   POST https://api.indexnow.org/indexnow（Content-Type: application/json; charset=utf-8）、本文 { host, key, urlList }、1回に10,000 URL まで。
//   キーは 8〜128 文字（英数字とハイフン）。サイトのルートに <キー>.txt を置き、中身はキー。1つに送ると参加している検索エンジンに共有される。
//   同じ URL を、中身が変わっていないのに何度も送らない。Google は参加の記載なし（Google には Search Console のサイトマップで知らせる）。
// キーは公開してよい値（public/<キー>.txt で誰でも見られる）。秘密ではない。
export const INDEXNOW_KEY = "a67cc782cc2c41d79b5c7de82930fe0f";
export const INDEXNOW_HOST = "app.bluespring.co.jp";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const BASE = `https://${INDEXNOW_HOST}`;
/** 12/19 に作った記事 */
const NEW_GUIDES = ["kyotsu-mochimono-jikanwari-2027", "kyotsu-jukenhyo-2027", "fuyuyasumi-gakushu-keikaku", "koko-nyushi-shibo-riyu"];

/** 季節の流入づくりで新しく出したページの URL（スイッチがオンのものだけ） */
export function seasonUrls(): string[] {
  const out: string[] = [`${BASE}/learn`, ...NEW_GUIDES.map((s) => `${BASE}/guide/${s}`)];
  if (GAKUNENMATSU_PUBLIC) out.push(`${BASE}${MATSU_HOME}`, ...MATSU_KEYS.flatMap((k) => [`${BASE}${matsuHref(k)}`, `${BASE}${matsuPrintHref(k)}`]));
  if (SEASON_PUBLIC) {
    out.push(`${BASE}${TOKI_HOME}`, ...TOKI_GRADES.flatMap((g) => [`${BASE}${tokiHref(g.key)}`, `${BASE}${shukudaiHref(g.key)}`]), `${BASE}/learn/oshogatsu`, `${BASE}/learn/hogosha`, ...SUGOROKU_KEYS.map((k) => `${BASE}${sugorokuHref(k)}`));
    out.push(...["/learn/matome", "/learn/worksheet", "/learn/fuyu", "/learn/ato-nannichi", "/learn/eiken-writing", "/learn/hyakunin-isshu", "/learn/hyakunin-isshu/kimariji", "/learn/himekuri", "/learn/sengen"].map((p) => BASE + p));
    for (const s of MATOME_SETS) out.push(`${BASE}/learn/matome/${s.id}`, `${BASE}/learn/matome/${s.id}/test`, `${BASE}/learn/worksheet/set/${s.id}`);
    out.push(`${BASE}/learn/kyotsu-chokuzen`, ...KYOTSU_SUBJECTS.map((s) => `${BASE}/learn/kyotsu-chokuzen/${s.key}`));
    out.push(`${BASE}/learn/nyushi-matome`, ...NYUSHI_SUBJECTS.map((s) => `${BASE}/learn/nyushi-matome/${s.key}`));
    out.push(`${BASE}/learn/jigaku`, ...JIGAKU_GRADES.map((g) => `${BASE}/learn/jigaku/${g.key}`));
    out.push(`${BASE}/learn/gakunen`, ...GAKUNEN_GRADES.flatMap((g) => [`${BASE}/learn/gakunen/${g.key}`, `${BASE}/learn/gakunen/${g.key}/test`]));
    out.push(`${BASE}${HT_HOME}`, ...HT_RANGES.map((r) => `${BASE}${htRangeHref(r.key)}`));
    out.push(`${BASE}/learn/test-maker`, ...TESTMAKER_KEYS.map((key) => `${BASE}/learn/test-maker/${key}`));
    out.push(`${BASE}/learn/yogo`, ...yogoSets().map((s) => `${BASE}/learn/yogo/${s.id}`));
    out.push(...yogoSets().map((s) => `${BASE}/learn/yogo/${s.id}/cards`));
    for (const l of LECTURES) out.push(`${BASE}/learn/worksheet/${l.unit}`);
  }
  if (KOKO_PUBLIC) out.push(`${BASE}/learn/koko-guide`, ...KOKO_GUIDES.map((g) => `${BASE}/learn/koko-guide/${g.id}`));
  return out;
}
