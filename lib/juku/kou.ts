// 教室版：生徒が自分で「先生に見せる」を押した下書きを、教室の先生の画面に出す（2027-01-02 じゅんさん OK：
//   「生徒が自分で押した稿だけを、先生の画面に出すために預かる形を、作ってよいですか？→OK」）。
// ここまでは「生徒が書いた文章は、保存しない・先生の画面に出さない」だった。それを変える、はじめての所なので、小さく・消せる形にしてある。
//   ・預かるのは、生徒が回のページで「先生に見せる」を押した文章だけ（1つの回に1つ・4,000字まで・文字だけ）
//   ・見られるのは、その教室の先生だけ（コースの名簿）。AIには送らない
//   ・見せた日から90日で消える。生徒は、いつでも消せる
//   ・教室が「使う」を入れ、さらに生徒ごとに「保護者の方の同意をいただいた」を入れた生徒にだけ、ボタンが出る
// 全体のスイッチは lib/toc/flags.ts の TOC_LIVE.jukuKou（決まりの文を じゅんさんが見て OK を出すまで false）。
// ここは純粋な関数と値だけ（点検 scripts/check-juku-kou.ts から、そのまま呼ぶ）。DB は lib/team-pass/kou-store.ts。くわしくは docs/juku-kou.md。

import { TOC_LIVE } from "@/lib/toc/flags";

/** 全体のスイッチ（lib/toc/flags.ts）。型を boolean に広げておく（false のあいだも、true のときの道を型で確かめられるように） */
export const KOU_ON: boolean = TOC_LIVE.jukuKou;

/** 1つの下書きの長さの上限（字） */
export const KOU_MAX = 4000;
/** 預かる日数（見せた日から） */
export const KOU_KEEP_DAYS = 90;
/** 受け取る本文の大きさの上限（バイト）。4,000字は、多くても 16,000 バイトほど */
export const KOU_BODY_MAX = 40_000;

const DAY = 86_400_000;
const JST = 9 * 3_600_000;

export type KouProblem = "empty" | "long" | "contact";

export const KOU_PROBLEM_TEXT: Record<KouProblem, string> = {
  empty: "見せる文章を、入れてください。",
  long: `長すぎます。${KOU_MAX.toLocaleString("ja-JP")}字までにしてください。`,
  contact: "電話番号・メールアドレス・郵便番号のように見える文字が入っています。消してから、もう一度おしてください。",
};

/** 見えない文字（ゼロ幅・向きを変える記号など）。先生の画面で、見た目とちがう文にならないように落とす */
const HIDDEN = /[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff\ufff9-\ufffb]/g;
/** 改行とタブのほかの制御文字 */
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g;

/** 連絡先（電話番号・メールアドレス・郵便番号）のように見える文字があるか。全角の数字・記号は、半角にそろえてから見る */
export function hasContact(text: string): boolean {
  const t = text.normalize("NFKC");
  if (/[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(t)) return true;
  if (/〒\s*\d{3}\s*[-‐-―ー]?\s*\d{4}/.test(t)) return true;
  // 0 から始まる、数字10〜11こ（あいだに、ハイフン・空白・かっこが入っていてもよい）。
  // 前の文字の確かめに「後読み」は使わない（この部品は生徒の画面にも入る。古い Safari は、後読みのある正規表現を読めない）
  for (const m of t.matchAll(/(^|[^\d])(0\d{1,4}[\s\-‐-―ー.()]{0,2}\d{1,4}[\s\-‐-―ー.()]{0,2}\d{3,4})(?!\d)/g)) {
    const digits = m[2].replace(/\D/g, "").length;
    if (digits === 10 || digits === 11) return true;
  }
  return false;
}

/** 字数（絵文字なども1字と数える） */
export const kouLength = (text: string) => Array.from(text).length;

/**
 * 受け取った文章を、預かる形にそろえる。
 *   改行は \n に。タブは空白2つに。見えない文字・制御文字は落とす。行の終わりの空白は落とす。空行は2つまで。前後の空白は落とす。
 * 文字のほかは、あつかわない（タグは、先生の画面でも、ただの文字として出る）。
 */
export function cleanKou(raw: unknown): { ok: true; text: string; n: number } | { ok: false; why: KouProblem } {
  if (typeof raw !== "string") return { ok: false, why: "empty" };
  // とても長いものは、そろえる前に止める（そろえる手間をかけない）
  if (raw.length > KOU_MAX * 4) return { ok: false, why: "long" };
  const text = raw
    .replace(/\r\n?/g, "\n")
    .replace(/\t/g, "  ")
    .replace(HIDDEN, "")
    .replace(CONTROL, "")
    .replace(/[ \u3000]+$/gm, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
  const n = kouLength(text);
  if (n === 0) return { ok: false, why: "empty" };
  if (n > KOU_MAX) return { ok: false, why: "long" };
  if (hasContact(text)) return { ok: false, why: "contact" };
  return { ok: true, text, n };
}

/** これより前に見せたものは、消えている（ISO の時刻） */
export const kouCutoff = (now: number) => new Date(now - KOU_KEEP_DAYS * DAY).toISOString();

/** ISO の時刻 → 日本時間の日付（YYYY-MM-DD） */
export const kouDay = (iso: string) => new Date(Date.parse(iso) + JST).toISOString().slice(0, 10);

/** 自動で消える日（日本時間の日付。見せた日から90日め） */
export const kouUntil = (iso: string) => new Date(Date.parse(iso) + KOU_KEEP_DAYS * DAY + JST).toISOString().slice(0, 10);

/** 期限が切れているか */
export const kouExpired = (iso: string, now: number) => !(Date.parse(iso) > now - KOU_KEEP_DAYS * DAY);

// ---- 画面の文（案。じゅんさんが見て OK を出してから、スイッチを入れる） ----

/** 生徒の画面（回のページ）。値段・席の名前は、書かない */
export const KOU_STUDENT = {
  title: "書いたものを、先生に見せる（えらべます）",
  lead: "この回で書いたもの（下書き）をここに貼って「先生に見せる」を押すと、教室の先生が読めるようになります。押さなければ、どこにも送られません。",
  notes: [
    "読めるのは、あなたの教室の先生だけです。AIには送りません。",
    "自分の名前・住所・電話番号・メールアドレスは、書かないでください。自分の学校の名前は「本校」などに書きかえてください。",
    `見せたものは、${KOU_KEEP_DAYS}日たつと自動で消えます。「見せるのをやめる」を押せば、すぐに消えます。`,
  ],
  send: "先生に見せる",
  resend: "書き直して、見せ直す",
  stop: "見せるのをやめる（消す）",
  stopAsk: "消すと、先生の画面からも、すぐに消えます。元にはもどせません。",
} as const;

/** 先生が、教室で「使う」を入れるときに確かめる3つ */
export const KOU_TEACHER_AGREE = [
  "生徒さんが見せた下書きは、指導のためだけに使い、教室の外に出しません（写し・転送・SNSへの投稿をしません）。",
  "下書きに、名前・住所・電話番号・メールアドレスを書かないよう、生徒さんに伝えます。",
  "生徒さんごとに、保護者の方の同意をいただいてから、その生徒さんの「見せる」をオンにします（同意書のひな形を使えます）。",
] as const;

/** 保護者の方へのお知らせと同意書（ひな形。印刷して、教室で保管する。当社には送らない） */
export const KOU_PARENT = {
  title: "保護者の方へ：「下書きを先生に見せる」機能のお知らせと、同意のお願い",
  lead: "当教室では、総合型選抜・学校推薦型選抜の対策に、学習サービス「アオハルOS」（運営：株式会社ブルースプリング）を使っています。このたび、お子さまが書いた志望理由書などの下書きを、教室の先生が画面で読めるようにする機能を使いたいと考えています。下の内容をお読みのうえ、同意いただける場合は、ご署名をお願いします。",
  items: [
    { h: "預かるもの", b: `お子さまが自分で「先生に見せる」を押した文章だけです（1つの回に1つ・${KOU_MAX.toLocaleString("ja-JP")}字まで・文字だけ）。押さなければ、何も送られません。` },
    { h: "読める人", b: "この教室の先生だけです。ほかの教室の先生や、ほかの生徒さんには見えません。運営会社は、お問い合わせへの対応に必要なときにかぎり、確認することがあります。" },
    { h: "使いみち", b: "教室での指導（下書きへの助言）のためだけに使います。AIには送りません。AIの学習にも使いません。" },
    { h: "消える時", b: `見せた日から${KOU_KEEP_DAYS}日で、自動で消えます。お子さまが「見せるのをやめる」を押したとき、教室がこの機能を止めたとき、同意を取り消されたときは、その時に消えます。` },
    { h: "書かないもの", b: "名前・住所・電話番号・メールアドレスは書かないよう、教室からお子さまに伝えます。" },
    { h: "同意されない場合", b: "同意されない場合も、コースのほかの部分は、これまでどおり使えます。同意は、あとから取り消せます（教室にお伝えください）。" },
  ],
  keep: "この用紙は、教室で保管します（運営会社には送りません）。",
} as const;

/** プライバシーポリシーに足す文（TOC_LIVE.jukuKou が true のときだけ出る。app/legal/privacy/page.tsx） */
export const KOU_PRIVACY = {
  collect: "教室版（塾・学校むけ）で、ユーザーが「先生に見せる」を押して送信した文章（志望理由書の下書き 等）",
  purpose: "教室版で、ユーザーが「先生に見せる」を押して送信した文章を、そのユーザーが招待コードを登録している教室の先生に表示するため",
  provide:
    "教室版では、ユーザーが「先生に見せる」を押して送信した文章を、本人の操作にもとづいて、そのユーザーが招待コードを登録している教室（塾・学校 等）の先生に表示します。この機能は、教室が保護者の方の同意を確認した生徒についてのみ、有効になります。送信した文章を、生成AIモデルの提供事業者に送信することはありません。",
  keep: `教室版で「先生に見せる」を押して送信した文章は、送信した日から${KOU_KEEP_DAYS}日で消去します。ユーザーが「見せるのをやめる」を押したとき、教室がこの機能を止めたとき、ユーザーが教室の登録から外れたときは、その時点で消去します。`,
  /** 改定日（スイッチを入れるパッチで、その日の日付を入れる） */
  revised: "",
} as const;
