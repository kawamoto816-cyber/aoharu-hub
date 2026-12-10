import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { jstNow } from "@/lib/social/queue";
import { getSetting, setSetting } from "@/lib/social/store";
import { upsertDriveDoc, SALES_FOLDER_ID } from "./outreach";
import { placeDetails, textSearchPage } from "./places";
import { PLACES_DETAILS_CAP, PLACES_SEARCH_CAP, PLACES_SEARCH_ENT_CAP, PLACES_SEARCH_WITH_WEBSITE, getPlacesUsage, pacedCap, savePlacesUsage } from "./places-usage";
import { ACTIVE_PATTERNS, CAMPAIGN_ONLY_PATTERNS, buildProposal, type LeadForProposal, type PatternKey, type ProposalPattern } from "./patterns";
import { formKey, isUsableEmail, isUsableFormUrl } from "./contact";
import { addRevived } from "./volume";
import { emailDomainAcceptsMail } from "./mx";
import { comboCoverage, comboKey, keywordYield, loadComboLog, pickNextCombo, saveComboLog } from "./combo-log";

// 法人営業の見込み先を、Google Places API で機械的に大量発見するパイプライン。
//   1. harvestNext()  — 都道府県×業態の組み合わせを少しずつ回し、sales_leads に候補を積む
//   2. generateCandidateDoc() — 未着手ぶんをテンプレートで提案文まで組み立て、Driveに書き出す
//      (法人営業エージェントが、この提案候補に自分のWebSearch分を合わせてじゅんさんに報告する)
//      サービスアカウントは Drive の保存容量を持たず新規ファイルを作れないため
//      (lib/metrics/publish.ts と同じ制約)、日付入りの新規ドキュメントではなく、
//      固定名 TEMPLATE_DOC_NAME の中身を毎回上書きする。中身の1行目 (更新日 (JST)) で鮮度を判断する。

export const TEMPLATE_DOC_NAME = "テンプレート提案（最新）";

const PREFECTURES = [
  "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
  "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県",
  "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県",
  "岐阜県", "静岡県", "愛知県", "三重県",
  "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県",
  "鳥取県", "島根県", "岡山県", "広島県", "山口県",
  "徳島県", "香川県", "愛媛県", "高知県",
  "福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県",
] as const;

interface CategoryQuery {
  pattern: PatternKey;
  keyword: string;
  activityLabel: string | null;
}

// 法人営業エージェントの指示書にある「狙う相手（優先順）」と同じ狙い方をコードで再現する
const CATEGORY_QUERIES: CategoryQuery[] = [
  { pattern: "club", keyword: "サッカースクール", activityLabel: "サッカー" },
  { pattern: "club", keyword: "少年野球チーム", activityLabel: "野球" },
  { pattern: "club", keyword: "バスケットボールスクール", activityLabel: "バスケットボール" },
  { pattern: "club", keyword: "ダンススタジオ 子供", activityLabel: "ダンス" },
  { pattern: "club", keyword: "音楽教室", activityLabel: "音楽" },
  { pattern: "club", keyword: "書道教室", activityLabel: "書道" },
  { pattern: "club", keyword: "そろばん教室", activityLabel: "そろばん" },
  { pattern: "club", keyword: "空手道場 子供", activityLabel: "空手" },
  { pattern: "juku", keyword: "個別指導塾", activityLabel: null },
  { pattern: "juku", keyword: "学習塾", activityLabel: null },
  // 2026-12-10 じゅんさん「量で圧倒する営業」：1つの検索は60件までしか返らないので、塾の言い方を増やして取りこぼしを減らす（業種は増やさない）
  { pattern: "juku", keyword: "進学塾", activityLabel: null },
  { pattern: "juku", keyword: "補習塾", activityLabel: null },
  { pattern: "juku", keyword: "学習教室 小学生", activityLabel: null },
  { pattern: "juku", keyword: "塾 中学生", activityLabel: null },
  { pattern: "juku", keyword: "予備校 大学受験", activityLabel: null },
  // 2026-12-11 S34：塾むけの取りこぼしをへらす（探した組み合わせは combo-log.ts で覚えるので、同じところは何度も探さない）
  { pattern: "juku", keyword: "中学受験 塾", activityLabel: null },
  { pattern: "juku", keyword: "高校受験 塾", activityLabel: null },
  { pattern: "juku", keyword: "家庭教師", activityLabel: null },
  { pattern: "juku", keyword: "オンライン塾", activityLabel: null },
  { pattern: "school_support", keyword: "通信制高校 サポート校", activityLabel: null },
  { pattern: "school_support", keyword: "フリースクール", activityLabel: null },
  { pattern: "high_school", keyword: "私立高等学校", activityLabel: null },
  { pattern: "gakudo", keyword: "民間学童", activityLabel: null },
  { pattern: "gakudo", keyword: "アフタースクール 小学生", activityLabel: null },
  // 2026-12-11 S39：学童むけの取りこぼしをへらす（SALES_HARVEST_GAKUDO=1 のときだけ探す。公立らしい学童は looksPublicGakudo で外す）
  { pattern: "gakudo", keyword: "民間学童保育", activityLabel: null },
  { pattern: "gakudo", keyword: "放課後 学習 教室", activityLabel: null },
];

// 民間の学童を拾うのは、環境変数 SALES_HARVEST_GAKUDO=1 のときだけ。
// 先に docs/sales-leads-gakudo.sql を実行して、sales_leads.pattern_key に 'gakudo' を入れられるようにしておく（まだだと、行を足すところで失敗して何も入らない）。
const harvestGakudo = () => process.env.SALES_HARVEST_GAKUDO === "1";

// 公立（自治体が運営）の学童には営業のメールを送らない。名前・住所・メールから公立らしいものは、拾った時点で除外する。
// 民間の教室を取りこぼすより、公立へ送ってしまうほうをさける（まよったら除外）。
const PUBLIC_GAKUDO_NAME = /市立|町立|村立|区立|県立|公立|市営|児童館|児童センター|児童クラブ|学童クラブ|学童保育所|学童保育クラブ|育成室|育成クラブ|留守家庭|子どもクラブ|こどもクラブ|小学校|公民館|社会福祉協議会/;
const PUBLIC_MAIL = /\.lg\.jp$|\.ed\.jp$|(^|[.@])(city|town|vill|pref)\./;
export function looksPublicGakudo(name: string, email: string | null): boolean {
  if (PUBLIC_GAKUDO_NAME.test(name.normalize("NFKC"))) return true;
  return !!email && PUBLIC_MAIL.test(email.trim().toLowerCase());
}

// 「私立高校」で探しても、県立・市立などの公立校がまじる（例：沖縄県立開邦高等学校。2026-12-10）。
// 私立高校へのご案内なので、名前やメールから公立らしいものは除外する（まよったら除外）。
// ※ .ed.jp は私立校も使うので、それだけでは決めない。
const PUBLIC_SCHOOL_NAME = /(都立|道立|府立|県立|市立|町立|村立|区立|組合立|公立|国立)/;
const PUBLIC_SCHOOL_MAIL = /\.lg\.jp$|(^|[.@])(pref|city|town|vill)\.|\.open\.ed\.jp$/;
export function looksPublicHighSchool(name: string, email: string | null): boolean {
  if (PUBLIC_SCHOOL_NAME.test(name.normalize("NFKC"))) return true;
  return !!email && PUBLIC_SCHOOL_MAIL.test(email.trim().toLowerCase());
}

// 塾や学校の多い大きな市（政令指定都市）。県の名前で探すと60件で切れるので、市の名前でも探す（2026-12-10）
const BIG_CITIES: [string, string][] = [
  ["北海道", "札幌市"], ["宮城県", "仙台市"], ["埼玉県", "さいたま市"], ["千葉県", "千葉市"], ["神奈川県", "横浜市"],
  ["神奈川県", "川崎市"], ["神奈川県", "相模原市"], ["新潟県", "新潟市"], ["静岡県", "静岡市"], ["静岡県", "浜松市"],
  ["愛知県", "名古屋市"], ["京都府", "京都市"], ["大阪府", "大阪市"], ["大阪府", "堺市"], ["兵庫県", "神戸市"],
  ["岡山県", "岡山市"], ["広島県", "広島市"], ["福岡県", "北九州市"], ["福岡県", "福岡市"], ["熊本県", "熊本市"],
];
// 2026-12-10：通信制サポート校・フリースクール・私立高校も、市の名前で探す（業種は増やさない）
const CITY_KEYWORDS = ["学習塾", "個別指導塾", "進学塾", "中学受験 塾", "高校受験 塾", "通信制高校 サポート校", "フリースクール", "私立高等学校"];

/**
 * Places の住所から都道府県を読む（2026-12-11 S64）。検索した県のとなりの県の結果がまじることがあるため、
 * 住所に都道府県名があればそれを、なければ検索した県（fallback）を使う。
 */
export function prefFromAddress(address: string | null | undefined, fallback: string): string {
  if (!address) return fallback;
  const a = address.normalize("NFKC").replace(/〒?\d{3}-?\d{4}/, "");
  let best: { pref: string; at: number } | null = null;
  for (const pref of PREFECTURES) {
    const at = a.indexOf(pref);
    if (at >= 0 && (!best || at < best.at)) best = { pref, at };
  }
  return best ? best.pref : fallback;
}

/** 探す組み合わせ。area は検索に使う地名（県か市）、pref は記録する都道府県 */
function allCombos(): { pref: string; area: string; query: CategoryQuery }[] {
  const out: { pref: string; area: string; query: CategoryQuery }[] = [];
  // 止めているパターン (習い事教室) は、もう探さない
  const active = CATEGORY_QUERIES.filter((q) => ACTIVE_PATTERNS.includes(q.pattern) || (q.pattern === "gakudo" && harvestGakudo()));
  for (const pref of PREFECTURES) for (const query of active) out.push({ pref, area: pref, query });
  const cityQueries = CATEGORY_QUERIES.filter((q) => CITY_KEYWORDS.includes(q.keyword) && ACTIVE_PATTERNS.includes(q.pattern));
  for (const [pref, city] of BIG_CITIES) for (const query of cityQueries) out.push({ pref, area: `${pref}${city}`, query });
  return out;
}

const OPT_OUT_PATTERNS = /営業(のご連絡|目的|のお電話|お断り|に関するご連絡)?は?お断り|勧誘.{0,4}お断り|セールスお断り|飛び込み営業/;
const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
// 2026-12-10：「問い合わせ」「問合せ」「inquiry」も拾う（「お」が付かない書き方のサイトがあるため）
const CONTACT_LINK_PATTERN = /href="([^"]+)"[^>]*>(?:\s|<[^>]+>)*[^<]{0,20}(お問い合わせ|お問合せ|問い合わせ|問合せ|contact|inquiry)/i;

// ------------------------------------------------------------------
// 法人名NGリスト (じゅんさんが「ここには送らないで」と指定した先。
// sales_name_suppression テーブル (docs/sales-name-suppression.sql) に入れて記憶する。
// メール/ドメイン単位の sales_suppression とは別で、法人名の部分一致で判定する
// (連絡先が変わって再発見されても、法人名が同じなら再度NGになる)。
// ------------------------------------------------------------------
function normalizeOrgName(s: string): string {
  return s.replace(/\s+/g, "").normalize("NFKC");
}

export function nameMatchesSuppression(name: string, patterns: string[]): boolean {
  const target = normalizeOrgName(name);
  if (!target) return false;
  return patterns.some((p) => {
    const np = normalizeOrgName(p);
    return Boolean(np) && (target.includes(np) || np.includes(target));
  });
}

/** テーブル未作成でも harvest/提案作成を止めないよう、失敗時は空配列を返す */
export async function nameSuppressionPatterns(): Promise<string[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.from("sales_name_suppression").select("pattern");
    if (error) return [];
    return (data ?? []).map((r) => (r as { pattern: string }).pattern);
  } catch {
    return [];
  }
}

// 連絡先がのっていそうな下のページ（お問い合わせ・会社概要・特定商取引法など）へのリンク
const SUBPAGE_LINK_PATTERN =
  /href="([^"#]+)"[^>]*>(?:\s|<[^>]+>)*[^<]{0,20}(お問い合わせ|お問合せ|問い合わせ|会社概要|運営会社|運営者|特定商取引|教室案内|アクセス|contact|about|company)/gi;
const SUBPAGE_MAX = 2;
/** 下のページを見る順番（小さいほど先） */
function subpageRank(label: string): number {
  if (/問い?合わ?せ|contact/i.test(label)) return 0;
  if (/会社概要|運営会社|運営者|特定商取引|about|company/i.test(label)) return 1;
  return 2;
}
// 教室一覧・校舎一覧へのリンク（チェーンの塾。見直しのときだけ使う。2026-12-11 S33）
const CLASSROOM_LINK_PATTERN =
  /href="([^"#]+)"[^>]*>(?:\s|<[^>]+>)*[^<]{0,20}(教室一覧|校舎一覧|教室案内|校舎案内|教室紹介|校舎紹介|スクール一覧|教室を探す|校舎を探す|教室のご案内|校舎のご案内)/i;
// 一覧ページがないチェーン塾は、フッターなどに「〇〇校」「〇〇教室」へのリンクだけがある（2026-12-11 S85）。リンクの文字が「校」「教室」で終わるもの
const SINGLE_CLASSROOM_LINK_PATTERN = /href="([^"#]+)"[^>]*>(?:\s|<[^>]+>)*([^<]{1,15}(?:校|教室))\s*</;
// 「連絡先なし」の見直し（reinspect）では、もう少し奥まで見る（2026-12-10 じゅんさん「量で圧倒する営業」）
const SUBPAGE_MAX_DEEP = 4;
// リンクが見つからないときに試す、よくある場所
const COMMON_CONTACT_PATHS = ["/contact/", "/contact.html", "/inquiry/", "/company/", "/about/"];
// 問い合わせへのリンクがないサイトで、フォームがありそうな URL を直接ためす（2026-12-11 S54）。
//   1サイト FORM_GUESS_MAX 回まで。開いたページが本当に問い合わせフォーム（form と textarea）のときだけ使う。
const FORM_GUESS_PATHS = ["/contact/", "/inquiry/", "/otoiawase/", "/toiawase/", "/contact.html", "/inquiry.html", "/otoiawase.html", "/form/"];
const FORM_GUESS_MAX = 3;

/** そのページ自体が問い合わせフォームか（form と、本文を書く欄 textarea がある） */
function looksLikeContactForm(html: string): boolean {
  return /<form[\s>]/i.test(html) && /<textarea[\s>]/i.test(html) && /(問い合わせ|問合せ|contact|inquiry)/i.test(html);
}

/** Cloudflare の「メールアドレスの保護」（data-cfemail="..."）を、サイトにのっている元のアドレスにもどす */
function decodeCfEmail(hex: string): string | null {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length < 4 || hex.length % 2) return null;
  const key = parseInt(hex.slice(0, 2), 16);
  let out = "";
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return out;
}

/** 「★を@に」「◆を＠に変えて」のような案内があるときだけ、その記号を @ にもどす（案内がない記号はさわらない） */
function replaceMarkerAt(text: string): string {
  const m = text.match(/([★☆◆◇■□●○※＊*#])\s*(?:を|は|→)\s*[@＠]/);
  if (!m) return text;
  const mark = m[1].replace(/[*#]/g, "\\$&");
  return text.replace(new RegExp(`([a-zA-Z0-9._%+-])\\s*${mark}\\s*([a-zA-Z0-9-]+\\.)`, "g"), "$1@$2");
}

/**
 * 「info＠example.jp」「info[at]example.jp」「info&#64;example.jp」「info @ example.jp」のような、ぼかした書き方をふつうの形にもどす。
 * 2026-12-11：全角の英数字、タグで分けた書き方（info<span>@</span>example.jp）、「★を@に」の案内、Cloudflare の保護も読む。
 * サイトにのっているアドレスを読みとるだけで、ないアドレスを作ることはしない。
 */
function unmaskEmails(html: string): string {
  const cf = [...html.matchAll(/data-cfemail="([0-9a-fA-F]+)"/g)]
    .map((m) => decodeCfEmail(m[1]))
    .filter((e): e is string => Boolean(e));
  let h = html
    .replace(/&#0*64;|&#x0*40;|&commat;|\\u0040|\\x40/gi, "@") // \u0040 は JSON-LD・スクリプトの中の書き方（2026-12-11 S103）
    .replace(/&#0*46;|&#x0*2e;|&period;/gi, ".")
    .normalize("NFKC") // 全角の英数字・＠・．を半角に
    .replace(/\s*[\[(（〔【<]\s*(?:at|atmark|アット|アットマーク|あっと|あっとまーく)\s*[\])）〕】>]\s*/gi, "@")
    // 2026-12-11 S78：かっこなしの「info アット juku.jp」「info アットマーク juku.jp」（英語の at はふつうの文とまぎれるので、かっこなしでは使わない）
    .replace(/([a-zA-Z0-9._%+-]+)\s*(?:アットマーク|アット|あっとまーく|あっと)\s*([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+)/g, "$1@$2")
    .replace(/\s*[\[(（〔【<]\s*(?:dot|ドット)\s*[\])）〕】>]\s*/gi, ".")
    .replace(/([a-zA-Z0-9._%+-])\s+@\s+([a-zA-Z0-9-]+\.)/g, "$1@$2");
  // 2026-12-11 S104：スクリプトで文字をつないで作るメール（"info" + "@" + "abc.jp"、'info' + '@abc' + '.jp' など）。
  //   引用符で囲んだ文字と「+」だけでつながり、どこかの切れ目が「@」をふくむときだけ、つないで本文に足す
  const joined: string[] = [];
  for (const m of h.matchAll(/(?:["'][A-Za-z0-9._%+@-]{1,64}["']\s*\+\s*){1,5}["'][A-Za-z0-9._%+@-]{1,64}["']/g)) {
    const parts = [...m[0].matchAll(/["']([^"']*)["']/g)].map((x) => x[1]);
    const e = parts.join("");
    if (parts.length >= 2 && parts.some((x) => x.includes("@")) && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(e)) joined.push(e);
  }
  if (joined.length) h = `${h}\n${joined.join(" ")}`;
  // タグで分けた書き方：タグを消した本文も見る
  const text = h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, "");
  h = `${h}\n${replaceMarkerAt(text)}`;
  return cf.length ? `${cf.map((e) => `mailto:${e}`).join(" ")}\n${h}` : h;
}

function pickEmail(html: string): string | null {
  const h = unmaskEmails(html);
  const mailtos = [...h.matchAll(/mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g)].map((m) => m[1]);
  const plain = [...h.matchAll(new RegExp(EMAIL_PATTERN.source, "g"))].map((m) => m[0]);
  // 最初に見つかったものではなく、「送れる」アドレスを採る (記入例や画像名が先に出てくることがあるため)
  const usable = [...new Set([...mailtos, ...plain])].filter((e) => isUsableEmail(e));
  if (usable.length <= 1) return usable[0] ?? null;
  // 2026-12-11 S63：いくつもあるときは、info@・contact@ など代表のアドレスを先に、採用・求人用（recruit@ など）を後に。同じ順位なら見つかった順
  const rank = (e: string): number => {
    const local = e.split("@")[0].toLowerCase();
    if (EMAIL_RECRUIT_LOCAL.test(local)) return 2;
    if (EMAIL_ROLE_LOCAL.test(local)) return 0;
    return 1;
  };
  return usable.map((e, i) => ({ e, i, r: rank(e) })).sort((a, b) => a.r - b.r || a.i - b.i)[0].e;
}

const EMAIL_ROLE_LOCAL = /^(info|information|contact|inquiry|inquiries|toiawase|otoiawase|office|mail|support|juku|school|kyoshitsu|kyositu|desk|uketsuke|soudan|sodan)([._-]?[a-z0-9]*)?$/;
const EMAIL_RECRUIT_LOCAL = /recruit|saiyo|saiyou|jinji|career|job|kyujin|kyuujin|hr$|^hr[._-]|staff-?boshu|boshu/;

/** テスト用 */
export const __pickEmailForTest = pickEmail;
export const __inspectWebsiteForTest = (url: string, deep = false) => inspectWebsite(url, { deep });

/**
 * 本文を、ページの文字コードで読む（2026-12-11 S75）。Shift_JIS・EUC-JP のサイトを UTF-8 で読むと文字化けして、
 * 「お問い合わせ」のリンクや「営業お断り」の文が見つからないため。文字コードは、ヘッダー → ページの meta の順に見る。
 */
async function decodeBody(res: Response): Promise<string> {
  const buf = new Uint8Array(await res.arrayBuffer());
  const fromHeader = (res.headers.get("content-type") ?? "").match(/charset=["']?([\w-]+)/i)?.[1];
  const head = new TextDecoder("latin1").decode(buf.slice(0, 4096));
  const fromMeta = head.match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1];
  const label = (fromHeader || fromMeta || "utf-8").toLowerCase();
  try {
    return new TextDecoder(label).decode(buf);
  } catch {
    return new TextDecoder("utf-8").decode(buf);
  }
}

/** 中身のない「準備中」「売り出し中のドメイン」のページか（文字が少ないページだけを見る。大きなサイトの「準備中」の一文では判定しない） */
const PARKED_PATTERN = /このドメイン(は|を)?.{0,10}(売却|販売|購入|取得)|ドメイン.{0,6}(売り出し中|販売中|購入できます)|this domain (is|may be) for sale|buy this domain|domain (is )?parked|parked (free|domain)|coming soon|under construction|ただいま(準備中|工事中)|(サイト|ホームページ)は(現在)?(準備中|工事中|リニューアル中)|現在(準備中|工事中)です/i;
const LINE_OR_TEL_ONLY = /LINE.{0,12}(友だち|友達|追加|お問い?合わ?せ|ご相談|ご連絡)|公式LINE|LINE公式|(お電話|電話|TEL|ＴＥＬ).{0,12}(お問い?合わ?せ|ご相談|ご連絡|受付)|(お問い?合わ?せ|ご相談).{0,12}(お電話|電話)/i;
export function looksParkedPage(html: string): boolean {
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length < 1500 && PARKED_PATTERN.test(text);
}

/** fetchHtml と同じだが、転送のあとの最後の URL も返す（2026-12-11 S67） */
async function fetchHtmlFinal(url: string, ms: number): Promise<{ html: string | null; finalUrl: string }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), ms);
    const res = await fetch(url, { signal: controller.signal, redirect: "follow" });
    clearTimeout(timeout);
    if (!res.ok) return { html: null, finalUrl: url };
    return { html: (await decodeBody(res)).slice(0, 200_000), finalUrl: res.url || url };
  } catch {
    return { html: null, finalUrl: url };
  }
}

/** 転送で、ちがうサイト（ドメイン）に引っ越したか。www. のあるなし・http と https のちがいは引っ越しとみなさない */
export function movedToOtherSite(from: string, to: string): boolean {
  try {
    const a = new URL(from).hostname.replace(/^www\./, "").toLowerCase();
    const b = new URL(to).hostname.replace(/^www\./, "").toLowerCase();
    return a !== b && !isSnsOrHubUrl(to);
  } catch {
    return false;
  }
}

async function fetchHtml(url: string, ms: number): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), ms);
    const res = await fetch(url, { signal: controller.signal, redirect: "follow" });
    clearTimeout(timeout);
    if (!res.ok) return null;
    return (await decodeBody(res)).slice(0, 200_000);
  } catch {
    return null;
  }
}

/** robots.txt の「User-agent: *」の Disallow を読む（読めなければ、止められていないものとして扱う） */
async function robotsDisallow(origin: string): Promise<string[]> {
  const txt = await fetchHtml(`${origin}/robots.txt`, 3000);
  if (!txt || /<html/i.test(txt)) return [];
  const out: string[] = [];
  let mine = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, "").trim();
    const ua = line.match(/^user-agent:\s*(.+)$/i);
    if (ua) {
      mine = ua[1].trim() === "*";
      continue;
    }
    const dis = line.match(/^disallow:\s*(\S+)$/i);
    if (mine && dis) out.push(dis[1]);
  }
  return out;
}

/**
 * 公式サイトから、連絡先と「営業お断り」表示を拾う。
 * トップページにメールアドレスがないときは、同じサイトの「お問い合わせ・会社概要・特定商取引法」などのページを
 * 2ページまで見る（2026-12-08：連絡先なしで除外になる見込み先が多いため）。robots.txt で止められているページは見ない。
 * 「営業お断り」は、見たどのページにあっても optedOut にする。
 */
// Places のサイトが SNS やリンク集のとき、そこに書かれた本当のサイトを1つたどる（2026-12-11 S57）
const SNS_OR_HUB_HOST = /(^|\.)(instagram\.com|facebook\.com|fb\.com|twitter\.com|x\.com|tiktok\.com|youtube\.com|youtu\.be|line\.me|lin\.ee|lit\.link|linktr\.ee|linkco\.re|profu\.link|bio\.site|instabio\.cc|potofu\.me|google\.com|goo\.gl|g\.page|apple\.com|w3\.org|schema\.org|gstatic\.com|googleapis\.com|cloudflare\.com|jsdelivr\.net)$/i;

export function isSnsOrHubUrl(url: string): boolean {
  try {
    return SNS_OR_HUB_HOST.test(new URL(url).hostname);
  } catch {
    return false;
  }
}

/** SNS・リンク集のページから、外のサイト（SNS・リンク集以外）への最初のリンクを返す。なければ null */
export function pickRealSiteLink(html: string): string | null {
  for (const m of html.matchAll(/href="(https?:\/\/[^"]+)"/gi)) {
    try {
      const u = new URL(m[1].replace(/&amp;/g, "&"));
      // リンク集の「外へ行く」リンク（?url= / ?u= / ?q=）も中身を見る
      const inner = u.searchParams.get("url") || u.searchParams.get("u") || u.searchParams.get("q");
      const cand = inner && /^https?:\/\//i.test(inner) ? new URL(inner) : u;
      if (SNS_OR_HUB_HOST.test(cand.hostname)) continue;
      if (/\.(png|jpe?g|gif|svg|webp|css|js|ico)(\?|$)/i.test(cand.pathname)) continue;
      cand.hash = "";
      return cand.toString();
    } catch {
      // 壊れたリンクは飛ばす
    }
  }
  return null;
}

async function inspectWebsite(
  url: string,
  opts: { deep?: boolean } = {},
): Promise<{ email: string | null; formUrl: string | null; optedOut: boolean; unreachable?: boolean; movedTo?: string; parked?: boolean; lineOrTelOnly?: boolean }> {
  const subMax = opts.deep ? SUBPAGE_MAX_DEEP : SUBPAGE_MAX;
  try {
    // SNS・リンク集なら、そこに書かれた本当のサイトを1つたどる。見つからなければ、そのページのまま見る（2026-12-11 S57）
    let fromHub: string | undefined;
    if (isSnsOrHubUrl(url)) {
      const hub = await fetchHtml(url, 6000);
      const real = hub ? pickRealSiteLink(hub) : null;
      if (real) {
        url = real;
        fromHub = real; // 見直しのときは、website を本当のサイトに入れなおす（2026-12-11 S76）
      }
    }
    const top = await fetchHtmlFinal(url, 6000);
    const html = top.html;
    if (!html) return { email: null, formUrl: null, optedOut: false, unreachable: true };
    // 別のドメインへ転送された（サイトが引っ越した）ときは、新しいサイトを見て、呼び出し元に知らせる（2026-12-11 S67）
    // 2026-12-11 S81：「準備中」「Coming soon」「このドメインは売り出し中」だけのページは、連絡先なしとしてすぐ返す（下のページは見ない）
    if (looksParkedPage(html)) return { email: null, formUrl: null, optedOut: false, parked: true };
    let movedTo: string | undefined = fromHub;
    if (movedToOtherSite(url, top.finalUrl)) {
      movedTo = top.finalUrl;
      url = top.finalUrl;
    } // トップページが開けなかった（2026-12-11 S47）
    let email = pickEmail(html);
    let formUrl: string | null = null;
    const tried = new Set<string>([url]);
    let topHasContactLink = false;
    for (const m of html.matchAll(new RegExp(CONTACT_LINK_PATTERN.source, "gi"))) {
      topHasContactLink = true;
      try {
        const candidate = new URL(m[1], url).toString();
        if (isUsableFormUrl(candidate)) {
          formUrl = candidate;
          break;
        }
      } catch {
        // 壊れたリンクは飛ばす
      }
    }
    let optedOut = OPT_OUT_PATTERNS.test(html.replace(/<[^>]+>/g, ""));

    if ((!email || (opts.deep && !formUrl)) && !optedOut) {
      const origin = new URL(url).origin;
      // 2026-12-11 S73：見る順番は「お問い合わせ」→「会社概要・運営会社・特定商取引法」→「教室案内・アクセス」。同じ順位ならページに出てくる順
      const found: { s: string; r: number; i: number }[] = [];
      for (const m of html.matchAll(SUBPAGE_LINK_PATTERN)) {
        try {
          const u = new URL(m[1], url);
          if (u.origin !== origin || !/^https?:$/.test(u.protocol)) continue;
          if (/\.(pdf|jpe?g|png|gif|zip|docx?|xlsx?)$/i.test(u.pathname)) continue;
          u.hash = "";
          const s = u.toString();
          if (s !== url && !found.some((x) => x.s === s)) found.push({ s, r: subpageRank(m[2]), i: found.length });
        } catch {
          // 壊れたリンクは飛ばす
        }
        if (found.length >= 20) break;
      }
      const subpages: string[] = found
        .sort((a, b) => a.r - b.r || a.i - b.i)
        .slice(0, subMax)
        .map((x) => x.s);
      // 見直しのときは、リンクが足りなければ、よくある場所も試す（同じサイトの中だけ）
      if (opts.deep) {
        for (const path of COMMON_CONTACT_PATHS) {
          if (subpages.length >= subMax) break;
          const s = new URL(path, origin).toString();
          if (s !== url && !subpages.includes(s)) subpages.push(s);
        }
      }
      if (subpages.length) {
        const disallow = await robotsDisallow(origin);
        for (const sp of subpages) {
          const path = new URL(sp).pathname;
          if (disallow.some((d) => d !== "" && path.startsWith(d))) continue;
          tried.add(sp);
          const sub = await fetchHtml(sp, 5000);
          if (!sub) continue;
          if (OPT_OUT_PATTERNS.test(sub.replace(/<[^>]+>/g, ""))) {
            optedOut = true;
            break;
          }
          if (!email) email = pickEmail(sub);
          // 見直しのときは、下のページそのものが問い合わせフォームなら、そのページをフォームの宛先にする
          if (opts.deep && !formUrl && looksLikeContactForm(sub) && isUsableFormUrl(sp)) formUrl = sp;
          if (email && (formUrl || !opts.deep)) break;
        }
      }
    }
    // トップに問い合わせへのリンクがなく、フォームもまだ見つからないときは、よくある URL を直接ためす（2026-12-11 S54）
    if (!formUrl && !topHasContactLink && !optedOut) {
      try {
        const origin = new URL(url).origin;
        const disallow = await robotsDisallow(origin);
        let tries = 0;
        for (const path of FORM_GUESS_PATHS) {
          if (tries >= FORM_GUESS_MAX) break;
          const s = new URL(path, origin).toString();
          if (tried.has(s) || disallow.some((d) => d !== "" && path.startsWith(d))) continue;
          tried.add(s);
          tries += 1;
          const page = await fetchHtml(s, 4000);
          if (!page) continue;
          if (OPT_OUT_PATTERNS.test(page.replace(/<[^>]+>/g, ""))) {
            optedOut = true;
            break;
          }
          if (!email) email = pickEmail(page);
          if (looksLikeContactForm(page) && isUsableFormUrl(s)) {
            formUrl = s;
            break;
          }
        }
      } catch {
        // ためせなくても、ここまでの結果を返す
      }
    }
    // 見直しのときで、まだ連絡先がないときは、「教室一覧」「校舎一覧」のページも1つだけ見る（2026-12-11 S33）。
    //   チェーンの塾は、トップに連絡先がなく、教室ごとのページにだけメールや問い合わせのリンクがあることがあるため。
    if (opts.deep && !email && !formUrl && !optedOut) {
      try {
        const origin = new URL(url).origin;
        const m = html.match(CLASSROOM_LINK_PATTERN) ?? html.match(SINGLE_CLASSROOM_LINK_PATTERN); // 一覧がなければ「〇〇校」「〇〇教室」のページを1つ（2026-12-11 S85）
        const list = m ? new URL(m[1], url) : null;
        if (list && list.origin === origin) {
          list.hash = "";
          const disallow = await robotsDisallow(origin);
          if (!disallow.some((d) => d !== "" && list.pathname.startsWith(d))) {
            const page = await fetchHtml(list.toString(), 5000);
            if (page) {
              if (OPT_OUT_PATTERNS.test(page.replace(/<[^>]+>/g, ""))) optedOut = true;
              else {
                email = pickEmail(page);
                for (const c of page.matchAll(new RegExp(CONTACT_LINK_PATTERN.source, "gi"))) {
                  try {
                    const candidate = new URL(c[1], list).toString();
                    if (new URL(candidate).origin === origin && isUsableFormUrl(candidate)) {
                      formUrl = candidate;
                      break;
                    }
                  } catch {
                    // 壊れたリンクは飛ばす
                  }
                }
              }
            }
          }
        }
      } catch {
        // 教室一覧が読めなくても、ここまでの結果を返す
      }
    }
    // 2026-12-11 S84：連絡先が見つからず、トップに「LINE で」「お電話で」とだけあるときは、それを知らせる（見直しを後回しにするため）
    const lineOrTelOnly = !email && !formUrl && !optedOut && LINE_OR_TEL_ONLY.test(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
    return { email, formUrl, optedOut, ...(movedTo ? { movedTo } : {}), ...(lineOrTelOnly ? { lineOrTelOnly } : {}) };
  } catch {
    return { email: null, formUrl: null, optedOut: false };
  }
}

/**
 * 「連絡先なし」で除外になっている見込み先のサイトを、もう一度見に行く（下のページも見る）。
 * 連絡先が見つかったら「新規（未着手）」にもどす。営業お断りの表示があれば、その理由で除外のままにする。
 * 見たものは updated_at を今にするので、古い順に少しずつ一巡する。送信はしない（提案・承認の流れは今までどおり）。
 */
const REINSPECT_PARALLEL = 8;

export async function reinspectNoContact(opts: { limit?: number; budgetMs?: number } = {}): Promise<{ checked: number; revived: number; optedOut: number; sameForm: number; unreachable: number; moved: number; parked: number; lineTel: number; sameEmail: number }> {
  const limit = opts.limit ?? 30;
  const budgetMs = opts.budgetMs ?? 90_000;
  const started = Date.now();
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("sales_leads")
    .select("id,name,website")
    .eq("status", "excluded")
    .eq("exclude_reason", "no_contact")
    .not("website", "is", null)
    .order("updated_at", { ascending: true, nullsFirst: true })
    .limit(limit);
  if (error) throw new Error(`sales_leads select (reinspect): ${error.message}`);
  const ngPatterns = await nameSuppressionPatterns();
  let checked = 0;
  let revived = 0;
  let optedOutCount = 0;
  let sameForm = 0;
  let unreachable = 0;
  let moved = 0;
  let parked = 0;
  let lineTel = 0;
  let sameEmail = 0;
  // 2026-12-11 じゅんさん「見込み先探しの有効策を」：サイトを見るところを、REINSPECT_PARALLEL 件ずつ同時にする
  //   （連絡先なしの先が5,000件あまりあり、1件ずつでは1日に見られる数が少なすぎるため。記録の書きこみは1件ずつ）。
  const allRows = (data ?? []) as { id: number; name: string; website: string }[];
  const inspectedById = new Map<number, Awaited<ReturnType<typeof inspectWebsite>>>();
  for (let i = 0; i < allRows.length; i += REINSPECT_PARALLEL) {
    if (Date.now() - started > budgetMs) break;
    const chunk = allRows.slice(i, i + REINSPECT_PARALLEL);
    const res = await Promise.all(chunk.map((r) => inspectWebsite(r.website, { deep: true })));
    chunk.forEach((r, k) => inspectedById.set(r.id, res[k]));
  }
  for (const row of allRows) {
    const inspected = inspectedById.get(row.id);
    if (!inspected) break; // 時間切れで見られなかった分は、次の回に
    let email = isUsableEmail(inspected.email) ? inspected.email : null;
    if (email && !(await emailDomainAcceptsMail(email))) email = null; // 受け口のないドメインは使わない（2026-12-10）
    // 同じメールがほかの見込み先にもうついているなら使わない（同じ宛先に2通送らない。2026-12-11 S95）
    if (email && (await emailTakenByOtherLead(email, row.id))) {
      email = null;
      sameEmail += 1;
    }
    const formUrl = isUsableFormUrl(inspected.formUrl) ? inspected.formUrl : null;
    const now = new Date().toISOString();
    checked += 1;
    if (inspected.movedTo) {
      // サイトが別のドメインに引っ越していた。website を新しい URL に入れなおす（2026-12-11 S67）
      moved += 1;
      await supabase.from("sales_leads").update({ website: inspected.movedTo }).eq("id", row.id);
    }
    if (inspected.optedOut) {
      optedOutCount += 1;
      await supabase.from("sales_leads").update({ opted_out_notice: true, exclude_reason: "opt_out_notice", updated_at: now }).eq("id", row.id);
    } else if (!email && formUrl && (await formTakenByOtherLead(formUrl, row.id))) {
      // フォームだけ見つかったが、ほかの先（同じ塾の別の教室など）がもう同じフォームを持っている（2026-12-11 S43）。
      // 新規にもどさない（同じフォームに2度送らないため）。連絡先なしのまま、次の見直しまで待つ。
      sameForm += 1;
      await supabase.from("sales_leads").update({ updated_at: now }).eq("id", row.id);
    } else if ((email || formUrl) && !nameMatchesSuppression(row.name, ngPatterns)) {
      revived += 1;
      await supabase
        .from("sales_leads")
        .update({ contact_email: email, contact_form_url: formUrl, status: "new", exclude_reason: null, updated_at: now })
        .eq("id", row.id);
    } else if (inspected.parked || inspected.lineOrTelOnly) {
      // 「準備中」「売り出し中のドメイン」だけのページ（2026-12-11 S81）、LINE・電話だけの先（S84）。見直しの列のうしろへ（updated_at を60日先にする）
      if (inspected.parked) parked += 1;
      else lineTel += 1;
      await supabase
        .from("sales_leads")
        .update({ updated_at: new Date(Date.now() + 60 * 86_400_000).toISOString() })
        .eq("id", row.id);
    } else if (inspected.unreachable) {
      // トップページが開けなかった（一時的なことが多い）。ふつうより早く、もう一度見に行く（2026-12-11 S47）。
      //   updated_at を「いまから30日前」にして、古い順の列の中ほどに入れる（先頭にはしないので、ずっと開けない先が列をふさがない）。
      unreachable += 1;
      await supabase
        .from("sales_leads")
        .update({ updated_at: new Date(Date.now() - 30 * 86_400_000).toISOString() })
        .eq("id", row.id);
    } else {
      await supabase.from("sales_leads").update({ updated_at: now }).eq("id", row.id);
    }
  }
  await addRevived(revived).catch(() => undefined);
  return { checked, revived, optedOut: optedOutCount, sameForm, unreachable, moved, parked, lineTel, sameEmail };
}

/** そのフォーム（formKey が同じもの）を、ほかの見込み先がもう持っているか（除外の先はのぞく）。2026-12-11 S43 */
/** 同じメールアドレスが、ほかの見込み先（同じ塾の別の教室など）にもうついているか（2026-12-11 S95） */
async function emailTakenByOtherLead(email: string, selfId: number): Promise<boolean> {
  try {
    const { data } = await getSupabaseAdmin()
      .from("sales_leads")
      .select("id")
      .neq("id", selfId)
      .ilike("contact_email", email.replace(/[%_\\]/g, (c) => `\\${c}`))
      .limit(1);
    return (data ?? []).length > 0;
  } catch {
    return false;
  }
}

async function formTakenByOtherLead(formUrl: string, selfId: number): Promise<boolean> {
  try {
    const key = formKey(formUrl);
    const like = key.split("?")[0].replace(/[%_\\]/g, (c) => `\\${c}`);
    const { data } = await getSupabaseAdmin()
      .from("sales_leads")
      .select("id,contact_form_url")
      .neq("id", selfId)
      .neq("status", "excluded")
      .ilike("contact_form_url", `%${like}%`)
      .limit(20);
    return ((data ?? []) as { id: number; contact_form_url: string | null }[]).some((r) => r.contact_form_url && formKey(r.contact_form_url) === key);
  } catch {
    return false;
  }
}

/**
 * 「連絡先なし」で、サイトの URL がわからなかった先の URL を、地図の情報（Place Details）で取りなおす（2026-12-11）。
 *   - その月のくわしい情報の上限（PLACES_DETAILS_CAP）を日割りにした回数の中だけで使う（無料の回数の中におさめる）。
 *   - URL が見つかったら website に入れる。連絡先の見直しは、次からの reinspectNoContact が行う。
 *   - 見つからなくても updated_at を進めるので、同じ先ばかり取りなおすことはない。
 */
export async function refetchMissingWebsites(opts: { limit?: number; budgetMs?: number } = {}): Promise<{ checked: number; found: number; capped: boolean }> {
  const limit = opts.limit ?? 10;
  const budgetMs = opts.budgetMs ?? 20_000;
  const started = Date.now();
  const supabase = getSupabaseAdmin();
  const usage = await getPlacesUsage();
  const capToday = pacedCap(PLACES_DETAILS_CAP);
  if (usage.details >= capToday) return { checked: 0, found: 0, capped: true };
  const monthAgo = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const { data, error } = await supabase
    .from("sales_leads")
    .select("id,place_id")
    .eq("status", "excluded")
    .eq("exclude_reason", "no_contact")
    .is("website", null)
    .not("place_id", "is", null)
    .or(`updated_at.is.null,updated_at.lt.${monthAgo}`)
    .order("updated_at", { ascending: true, nullsFirst: true })
    .limit(limit);
  if (error) throw new Error(`sales_leads select (refetch website): ${error.message}`);
  let checked = 0;
  let found = 0;
  let capped = false;
  for (const row of (data ?? []) as { id: number; place_id: string }[]) {
    if (Date.now() - started > budgetMs) break;
    if (usage.details >= capToday) {
      capped = true;
      break;
    }
    usage.details += 1;
    checked += 1;
    let website: string | null = null;
    try {
      website = (await placeDetails(row.place_id)).website;
    } catch {
      website = null;
    }
    const now = new Date().toISOString();
    if (website) found += 1;
    // URL が見つかった先は、updated_at を古いままにして、次の見直しで先に見る
    await supabase
      .from("sales_leads")
      .update(website ? { website, updated_at: new Date(0).toISOString() } : { updated_at: now })
      .eq("id", row.id);
  }
  await savePlacesUsage(usage).catch(() => undefined);
  return { checked, found, capped };
}

// ------------------------------------------------------------------
// 発見の手ごたえ（2026-12-11 S38）。発見の1回ごとの結果を app_settings に7日分のこす。
//   無料の回数でどれだけ連絡先のある先が増えたかを見て、有料にする価値があるかを判断する材料にする。
// ------------------------------------------------------------------
export interface HarvestLogEntry {
  at: string;
  combos: number;
  searches: number;
  found: number;
  added: number;
  contact: number;
}
const HARVEST_LOG_KEY = "sales_harvest_log";

async function appendHarvestLog(e: HarvestLogEntry): Promise<void> {
  const raw = await getSetting(HARVEST_LOG_KEY).catch(() => null);
  let list: HarvestLogEntry[] = [];
  try {
    list = raw ? (JSON.parse(raw) as HarvestLogEntry[]) : [];
  } catch {
    list = [];
  }
  const since = Date.now() - 7 * 86_400_000;
  list = [...list.filter((x) => Date.parse(x.at) >= since), e];
  await setSetting(HARVEST_LOG_KEY, JSON.stringify(list));
}

/** 管理画面用：ここ7日の発見の合計（回数・検索・見つけた・足した・連絡先あり） */
export async function harvestYield(): Promise<{ runs: number; searches: number; found: number; added: number; contact: number }> {
  const raw = await getSetting(HARVEST_LOG_KEY).catch(() => null);
  let list: HarvestLogEntry[] = [];
  try {
    list = raw ? (JSON.parse(raw) as HarvestLogEntry[]) : [];
  } catch {
    list = [];
  }
  const since = Date.now() - 7 * 86_400_000;
  const xs = list.filter((x) => Date.parse(x.at) >= since);
  const sum = (k: keyof Omit<HarvestLogEntry, "at">) => xs.reduce((a, x) => a + (Number(x[k]) || 0), 0);
  return { runs: xs.length, searches: sum("searches"), found: sum("found"), added: sum("added"), contact: sum("contact") };
}

/** 管理画面用：発見の最後の1回の結果（発見・見直し・URLの取りなおし）。2026-12-11 S44 */
export async function harvestLast(): Promise<{
  at: string;
  harvest?: { combos: number; searches: number; found: number; added: number; contact: number; parked?: number; capped: string | null };
  reinspect?: { checked?: number; revived?: number; optedOut?: number; sameForm?: number; unreachable?: number; moved?: number; parked?: number; lineTel?: number; sameEmail?: number; error?: string };
  refetch?: { checked?: number; found?: number; capped?: boolean; error?: string };
} | null> {
  try {
    const raw = await getSetting("sales_harvest_last");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** 管理画面用：「地域×キーワード」の組み合わせのうち、まだ探していない数など（combo-log.ts） */
export async function harvestCoverage(): Promise<{
  total: number;
  never: number;
  due: number;
  recent: number;
  byKeyword: { keyword: string; searched: number; found: number; added: number }[];
}> {
  const log = await loadComboLog();
  return { ...comboCoverage(allCombos(), log), byKeyword: keywordYield(log) };
}

export interface HarvestResult {
  combosProcessed: number;
  placesFound: number;
  leadsAdded: number;
  /** 足した先のうち、連絡先があって「新規」になった数（2026-12-11 S38） */
  leadsWithContact: number;
  /** 足した先のうち、サイトが「準備中」「売り出し中のドメイン」だけだった数（連絡先なし。2026-12-11 S82） */
  leadsParked: number;
  /** この回に使った検索の回数（2026-12-11 S38） */
  searches: number;
  nextIndex: number;
  /** その月の無料の回数の上限で止まったとき、どちらの上限か */
  capped: "search" | "details" | "searchEnt" | null;
  usage: { month: string; search: number; details: number; searchEnt: number };
}

/**
 * ハーベストを1回分だけ進める。時間予算 (budgetMs) を超えたら打ち切り、
 * 進んだところまでを sales_harvest_state に保存する (次回はその続きから)。
 */
export async function harvestNext(opts: { combosPerRun?: number; budgetMs?: number } = {}): Promise<HarvestResult> {
  const combosPerRun = opts.combosPerRun ?? 4;
  const budgetMs = opts.budgetMs ?? 90_000;
  const started = Date.now();
  const supabase = getSupabaseAdmin();
  const combos = allCombos();

  const { data: stateRow } = await supabase.from("sales_harvest_state").select("next_index").eq("id", 1).limit(1);
  let index = (stateRow?.[0] as { next_index: number } | undefined)?.next_index ?? 0;
  const ngPatterns = await nameSuppressionPatterns();
  // まだ探していない組み合わせを先に回す（2026-12-11。combo-log.ts）
  const comboLog = await loadComboLog();
  const pickedThisRun = new Set<string>();

  let combosProcessed = 0;
  let placesFound = 0;
  let leadsAdded = 0;
  let leadsWithContact = 0;
  let leadsParked = 0;
  const emailsThisRun = new Set<string>();
  const usage = await getPlacesUsage();
  const searchesBefore = usage.search + usage.searchEnt;
  let capped: HarvestResult["capped"] = null;
  const withWebsite = PLACES_SEARCH_WITH_WEBSITE;
  // サイトの URL もいっしょに取るときは、月の上限を日割りにして、その日までの分だけ使う（月のはじめに使い切らない）
  const entCapToday = pacedCap(PLACES_SEARCH_ENT_CAP);

  for (let i = 0; i < combosPerRun; i++) {
    if (Date.now() - started > budgetMs) break;
    const pickedIndex = pickNextCombo(combos, index, comboLog, pickedThisRun);
    const { pref, area, query } = combos[pickedIndex];
    const thisKey = comboKey(combos[pickedIndex]);
    pickedThisRun.add(thisKey);
    index = (pickedIndex + 1) % combos.length;
    combosProcessed += 1;
    const foundBefore = placesFound;
    const addedBefore = leadsAdded;

    // 1つの組み合わせで3ページ（60件）まで見る。その月の無料の回数（places-usage.ts）をこえそうなら、そこでやめる。
    let pageToken: string | undefined;
    for (let page = 0; page < 3; page++) {
    if (Date.now() - started > budgetMs) break;
    if (withWebsite ? usage.searchEnt >= entCapToday : usage.search >= PLACES_SEARCH_CAP) {
      capped = withWebsite ? "searchEnt" : "search";
      break;
    }
    let places;
    try {
      const r = await textSearchPage(`${area} ${query.keyword}`, pageToken, { withWebsite });
      if (withWebsite) usage.searchEnt += 1;
      else usage.search += 1;
      places = r.places;
      pageToken = r.next ?? undefined;
    } catch {
      break; // API未設定・一時エラーはスキップして次のコンボへ
    }
    placesFound += places.length;

    // まず、まだ登録していない場所と、そのサイトの URL をそろえる（URL は検索の結果、なければ Place Details で1件ずつ）
    const fresh: { place: (typeof places)[number]; website: string | null }[] = [];
    for (const place of places) {
      if (Date.now() - started > budgetMs) break;
      const { data: existing } = await supabase.from("sales_leads").select("id").eq("place_id", place.id).limit(1);
      if (existing?.length) continue;
      let website: string | null = null;
      if (withWebsite) {
        website = place.website ?? null;
      } else {
        // くわしい情報（サイトのアドレス）は、その月の上限まで。こえたら、この先は来月に回す（行を足さないので、来月また拾える）
        if (usage.details >= PLACES_DETAILS_CAP) {
          capped = "details";
          break;
        }
        try {
          usage.details += 1;
          website = (await placeDetails(place.id)).website;
        } catch {
          website = null;
        }
      }
      fresh.push({ place, website });
    }

    // サイトを見る（連絡先と「営業お断り」）。時間がかかるので、6件ずつ同時に見る（2026-12-10 じゅんさん「量で圧倒する営業」）
    const inspectedList: { email: string | null; formUrl: string | null; optedOut: boolean; movedTo?: string; parked?: boolean }[] = [];
    for (let k = 0; k < fresh.length; k += 6) {
      const chunk = fresh.slice(k, k + 6);
      const res = await Promise.all(
        chunk.map((f) => (f.website ? inspectWebsite(f.website) : Promise.resolve({ email: null, formUrl: null, optedOut: false }))),
      );
      inspectedList.push(...res);
    }

    for (let k = 0; k < fresh.length; k++) {
      const { place, website } = fresh[k];
      let email: string | null = inspectedList[k].email;
      let formUrl: string | null = inspectedList[k].formUrl;
      const optedOut = inspectedList[k].optedOut;

      // 記入例のアドレス (xxxx@example.com)、画像名 (logo@2x.png)、javascript:void(0) などは連絡先として扱わない
      if (!isUsableEmail(email)) email = null;
      // ドメインにメールの受け口がないアドレスは使わない（2026-12-10。バウンスをへらす）
      if (email && !(await emailDomainAcceptsMail(email))) email = null;
      // 同じメールがほかの見込み先（同じ塾の別の教室など）にもうついていれば、メールなしで足す（2026-12-11 S96。同じ宛先に2通送らない）
      if (email && (emailsThisRun.has(email.toLowerCase()) || (await emailTakenByOtherLead(email, -1)))) email = null;
      if (email) emailsThisRun.add(email.toLowerCase());
      if (!isUsableFormUrl(formUrl)) formUrl = null;
      const hasContact = Boolean(email || formUrl);
      const nameSuppressed = nameMatchesSuppression(place.name, ngPatterns);
      const publicGakudo = query.pattern === "gakudo" && looksPublicGakudo(place.name, email);
      const publicSchool = query.pattern === "high_school" && looksPublicHighSchool(place.name, email);
      const { error } = await supabase.from("sales_leads").insert({
        place_id: place.id,
        name: place.name,
        pattern_key: query.pattern,
        activity_label: query.activityLabel,
        pref: prefFromAddress(place.address, pref),
        address: place.address,
        website: inspectedList[k].movedTo ?? website, // SNS・リンク集や引っ越しなら、本当のサイト（2026-12-11 S76）
        contact_email: email,
        contact_form_url: formUrl,
        opted_out_notice: optedOut,
        status: nameSuppressed || publicGakudo || publicSchool ? "excluded" : !hasContact ? "excluded" : optedOut ? "excluded" : "new",
        exclude_reason: nameSuppressed
          ? "name_suppressed"
          : publicGakudo
            ? "public_gakudo"
            : publicSchool
              ? "public_school"
              : !hasContact
                ? "no_contact"
                : optedOut
                  ? "opt_out_notice"
                  : null,
      });
      if (!error) {
        leadsAdded += 1;
        if (hasContact && !optedOut && !nameSuppressed && !publicGakudo && !publicSchool) leadsWithContact += 1;
        if (!hasContact && inspectedList[k].parked) leadsParked += 1;
      }
    }
    if (!pageToken || capped) break;
    }
    if (capped) {
      index = pickedIndex; // 上限で止まった組み合わせは、次にもう一度見る（記録もしない）
      break;
    }
    if (Date.now() - started <= budgetMs) {
      // 時間内に最後まで見られた組み合わせだけ「探した」と記録する
      comboLog[thisKey] = { d: new Date().toISOString().slice(0, 10), f: placesFound - foundBefore, a: leadsAdded - addedBefore };
    }
  }
  await savePlacesUsage(usage).catch(() => undefined);
  await saveComboLog(comboLog);

  await supabase.from("sales_harvest_state").upsert({ id: 1, next_index: index, updated_at: new Date().toISOString() }, { onConflict: "id" });
  const searches = usage.search + usage.searchEnt - searchesBefore;
  await appendHarvestLog({ at: new Date().toISOString(), combos: combosProcessed, searches, found: placesFound, added: leadsAdded, contact: leadsWithContact }).catch(() => undefined);
  return { combosProcessed, placesFound, leadsAdded, leadsWithContact, leadsParked, searches, nextIndex: index, capped, usage };
}

interface LeadRow {
  id: number;
  name: string;
  pattern_key: PatternKey;
  activity_label: string | null;
  pref: string | null;
  address: string | null;
  contact_email: string | null;
  contact_form_url: string | null;
}

export interface LeadsPipelineStats {
  total: number;
  byStatus: Record<"new" | "excluded" | "queued" | "contacted", number>;
}

/** 見込み先パイプラインの件数 (法人営業ダッシュボードの集計用) */
export async function leadsPipelineStats(): Promise<LeadsPipelineStats> {
  const supabase = getSupabaseAdmin();
  const { count: total } = await supabase.from("sales_leads").select("id", { count: "exact", head: true });
  const statuses = ["new", "excluded", "queued", "contacted"] as const;
  const byStatus = {} as LeadsPipelineStats["byStatus"];
  for (const s of statuses) {
    const { count } = await supabase.from("sales_leads").select("id", { count: "exact", head: true }).eq("status", s);
    byStatus[s] = count ?? 0;
  }
  return { total: total ?? 0, byStatus };
}

export interface LeadListRow {
  id: number;
  name: string;
  pattern_key: PatternKey;
  activity_label: string | null;
  pref: string | null;
  contact_email: string | null;
  contact_form_url: string | null;
  status: "new" | "excluded" | "queued" | "contacted";
  exclude_reason: string | null;
  discovered_at: string;
}

/** 見込み先の一覧 (新しい順)。法人営業ダッシュボードの「リスト」表示に使う */
export async function listRecentLeads(limit = 50): Promise<LeadListRow[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("sales_leads")
    .select("id,name,pattern_key,activity_label,pref,contact_email,contact_form_url,status,exclude_reason,discovered_at")
    .order("discovered_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(`sales_leads select: ${error.message}`);
  return (data ?? []) as LeadListRow[];
}

/** 未着手 (status='new') のリードを、パターン別テンプレートで提案文まで組み立ててDriveに書き出す */
export async function generateCandidateDoc(limit = 150): Promise<{ count: number; docId: string | null }> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("sales_leads")
    .select("id,name,pattern_key,activity_label,pref,address,contact_email,contact_form_url")
    .eq("status", "new")
    .not("pattern_key", "in", `(${CAMPAIGN_ONLY_PATTERNS.join(",")})`) // ご案内だけで送るパターン（民間の学童）は、ふだんの提案文を作らない
    .order("discovered_at", { ascending: true })
    .limit(limit);
  if (error) throw new Error(`sales_leads select: ${error.message}`);
  const leads = (data ?? []) as LeadRow[];

  // NGリストに該当する法人は、ここで確実に除外する (harvest 後にNG登録された場合の保険)
  const ngPatterns = await nameSuppressionPatterns();
  const ngLeads = leads.filter((l) => nameMatchesSuppression(l.name, ngPatterns));
  if (ngLeads.length > 0) {
    await supabase
      .from("sales_leads")
      .update({ status: "excluded", exclude_reason: "name_suppressed", updated_at: new Date().toISOString() })
      .in("id", ngLeads.map((l) => l.id));
  }
  const ngIds = new Set(ngLeads.map((l) => l.id));

  // 止めているパターン (習い事教室) の見込み先は、提案文を作らずに除外する
  // 「私立高校」の見込み先にまじった公立校は、提案を作らずに除外する（2026-12-10）
  const publicSchools = leads.filter((l) => !ngIds.has(l.id) && l.pattern_key === "high_school" && looksPublicHighSchool(l.name, l.contact_email));
  if (publicSchools.length > 0) {
    await supabase
      .from("sales_leads")
      .update({ status: "excluded", exclude_reason: "public_school", updated_at: new Date().toISOString() })
      .in("id", publicSchools.map((l) => l.id));
    for (const l of publicSchools) ngIds.add(l.id);
  }
  const pausedLeads = leads.filter((l) => !ngIds.has(l.id) && !ACTIVE_PATTERNS.includes(l.pattern_key));
  if (pausedLeads.length > 0) {
    await supabase
      .from("sales_leads")
      .update({ status: "excluded", exclude_reason: "pattern_paused", updated_at: new Date().toISOString() })
      .in("id", pausedLeads.map((l) => l.id));
    for (const l of pausedLeads) ngIds.add(l.id);
  }

  // 送れない連絡先 (記入例・画像名・javascript: など) しか無い見込み先は、ここで除外にする
  const unusable = leads.filter((l) => !ngIds.has(l.id) && !isUsableEmail(l.contact_email) && !isUsableFormUrl(l.contact_form_url));
  if (unusable.length > 0) {
    await supabase
      .from("sales_leads")
      .update({ status: "excluded", exclude_reason: "bad_contact", updated_at: new Date().toISOString() })
      .in("id", unusable.map((l) => l.id));
  }
  const unusableIds = new Set(unusable.map((l) => l.id));
  const usable = leads
    .filter((l) => !ngIds.has(l.id) && !unusableIds.has(l.id))
    .map((l) => ({
      ...l,
      contact_email: isUsableEmail(l.contact_email) ? l.contact_email : null,
      contact_form_url: isUsableFormUrl(l.contact_form_url) ? l.contact_form_url : null,
    }));
  if (usable.length === 0) return { count: 0, docId: null };

  const { date } = jstNow();
  const lines: string[] = [`更新日 (JST): ${date}`, ""];
  usable.forEach((lead, i) => {
    const proposal = buildProposal({
      name: lead.name,
      pref: lead.pref,
      activityLabel: lead.activity_label,
      patternKey: lead.pattern_key as ProposalPattern, // ご案内だけのパターンは上の検索で外してある
    } satisfies LeadForProposal);
    const method = lead.contact_email ? "email" : "form";
    const to = lead.contact_email ?? lead.contact_form_url!;
    lines.push(`■ ${i + 1}. [${method}] 宛先: ${to}`);
    lines.push(`法人名: ${lead.name}`);
    lines.push(`所在地: ${lead.pref ?? "不明"}${lead.address ? `（${lead.address}）` : ""}`);
    lines.push(`パターン: ${lead.pattern_key}`);
    lines.push(`件名: ${proposal.subject}`);
    lines.push(`本文:`);
    lines.push(proposal.body);
    lines.push("----");
  });

  const { id: docId } = await upsertDriveDoc(TEMPLATE_DOC_NAME, SALES_FOLDER_ID, lines.join("\n"));
  const ids = usable.map((l) => l.id);
  await supabase.from("sales_leads").update({ status: "queued", updated_at: new Date().toISOString() }).in("id", ids);
  return { count: usable.length, docId };
}

// ------------------------------------------------------------------
// 一括承認 (ダッシュボードの「承認待ちのメール宛てをまとめて承認」ボタン)
//   status='queued' のうち、送れるメールアドレスがある見込み先に approved_at を付ける。
//   平日09:30の送信ジョブが、承認ドキュメントの分に続けて、approved_at の古い順に
//   1日の上限 (sales_controls.max_per_run) まで送る。フォームしか無い先は手動のため対象外。
//   事前に docs/sales-bulk-approve.sql (approved_at 列の追加) を実行しておくこと。
// ------------------------------------------------------------------
export async function approveQueuedEmailLeads(): Promise<{ approved: number; badContact: number }> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("sales_leads")
    .select("id,contact_email")
    .eq("status", "queued")
    .not("contact_email", "is", null)
    .is("approved_at", null)
    .limit(1000);
  if (error) throw new Error(`sales_leads select: ${error.message}`);
  const rows = (data ?? []) as { id: number; contact_email: string }[];
  const good = rows.filter((r) => isUsableEmail(r.contact_email)).map((r) => r.id);
  const bad = rows.filter((r) => !isUsableEmail(r.contact_email)).map((r) => r.id);
  const now = new Date().toISOString();
  if (good.length) {
    const { error: e } = await supabase.from("sales_leads").update({ approved_at: now, updated_at: now }).in("id", good);
    if (e) throw new Error(`sales_leads update: ${e.message}`);
  }
  if (bad.length) {
    // 記入例アドレスしか無い先 (フォームも無い) は除外。フォームがある先はフォーム宛てとして残す
    await supabase.from("sales_leads").update({ contact_email: null, updated_at: now }).in("id", bad);
    await supabase
      .from("sales_leads")
      .update({ status: "excluded", exclude_reason: "bad_contact", updated_at: now })
      .in("id", bad)
      .is("contact_form_url", null);
  }
  return { approved: good.length, badContact: bad.length };
}

/** 承認済みでまだ送っていないメール宛ての件数 (ダッシュボード表示用。列が無ければ 0) */
export async function countApprovedWaiting(): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { count, error } = await supabase
    .from("sales_leads")
    .select("id", { count: "exact", head: true })
    .eq("status", "queued")
    .not("approved_at", "is", null);
  if (error) return 0;
  return count ?? 0;
}

/** 承認待ちのうち、送れるメールアドレスがある件数 (一括承認ボタンに出す) */
export async function countQueuedWithEmail(): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { data } = await supabase
    .from("sales_leads")
    .select("contact_email")
    .eq("status", "queued")
    .not("contact_email", "is", null)
    .limit(2000);
  return ((data ?? []) as { contact_email: string }[]).filter((r) => isUsableEmail(r.contact_email)).length;
}

// ------------------------------------------------------------------
// 見込み先の「流れ」の内訳 (法人営業ダッシュボード)。2026-12-08 じゅんさん「圧倒的に多くの営業先を」のための見える化。
//   業種ごとに、発見 → サイトあり → メールあり → フォームだけ → 連絡先なし → 送信済み を数える。
//   どこで件数が減っているか（サイトが取れていないのか、連絡先が拾えていないのか）を見るためのもの。
//   除外の理由ごとの件数も返す。読めなかった数は 0 にする。
// ------------------------------------------------------------------
export interface LeadsBreakdownRow {
  pattern: PatternKey;
  total: number;
  withWebsite: number;
  withEmail: number;
  formOnly: number;
  noContact: number;
  contacted: number;
}

export interface LeadsBreakdown {
  rows: LeadsBreakdownRow[];
  excludedByReason: { reason: string; count: number }[];
}

const BREAKDOWN_PATTERNS: PatternKey[] = ["juku", "school_support", "high_school", "gakudo", "club"];
const EXCLUDE_REASONS = ["no_contact", "opt_out_notice", "name_suppressed", "pattern_paused", "bad_contact", "public_gakudo", "public_school"] as const;

/** 管理画面用：都道府県ごとの見込み先の数（連絡先あり／なし）。どの地域を掘ると効くかを見る（2026-12-11 S40。読むだけ） */
export async function leadsByPref(): Promise<{ pref: string; total: number; email: number; formOnly: number; none: number }[]> {
  const supabase = getSupabaseAdmin();
  const m = new Map<string, { total: number; email: number; formOnly: number; none: number }>();
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await supabase
      .from("sales_leads")
      .select("pref,contact_email,contact_form_url")
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error) throw new Error(`sales_leads select (by pref): ${error.message}`);
    for (const r of (data ?? []) as { pref: string | null; contact_email: string | null; contact_form_url: string | null }[]) {
      const k = r.pref || "（不明）";
      const v = m.get(k) ?? { total: 0, email: 0, formOnly: 0, none: 0 };
      v.total += 1;
      if (r.contact_email) v.email += 1;
      else if (r.contact_form_url) v.formOnly += 1;
      else v.none += 1;
      m.set(k, v);
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  return [...m.entries()].map(([pref, v]) => ({ pref, ...v })).sort((a, b) => b.total - a.total);
}

export async function leadsBreakdown(): Promise<LeadsBreakdown> {
  const supabase = getSupabaseAdmin();
  const n = async (q: PromiseLike<{ count: number | null; error: unknown }>): Promise<number> => {
    try {
      const { count, error } = await q;
      return error ? 0 : (count ?? 0);
    } catch {
      return 0;
    }
  };
  const base = (p: PatternKey) => supabase.from("sales_leads").select("id", { count: "exact", head: true }).eq("pattern_key", p);
  const rows = await Promise.all(
    BREAKDOWN_PATTERNS.map(async (pattern): Promise<LeadsBreakdownRow> => {
      const [total, withWebsite, withEmail, formOnly, noContact, contacted] = await Promise.all([
        n(base(pattern)),
        n(base(pattern).not("website", "is", null)),
        n(base(pattern).not("contact_email", "is", null)),
        n(base(pattern).is("contact_email", null).not("contact_form_url", "is", null)),
        n(base(pattern).is("contact_email", null).is("contact_form_url", null)),
        n(base(pattern).eq("status", "contacted")),
      ]);
      return { pattern, total, withWebsite, withEmail, formOnly, noContact, contacted };
    }),
  );
  const excludedByReason = await Promise.all(
    EXCLUDE_REASONS.map(async (reason) => ({
      reason,
      count: await n(supabase.from("sales_leads").select("id", { count: "exact", head: true }).eq("status", "excluded").eq("exclude_reason", reason)),
    })),
  );
  return { rows, excludedByReason };
}
