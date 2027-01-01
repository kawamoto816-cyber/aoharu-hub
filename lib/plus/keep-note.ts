import { PLUS } from "./config";
import { noticeCopy } from "./notice";
import { KEEP_UNTIL, wipeStart, type SaveKey } from "./save";

// 画面の「記録は、この端末に保存されます」の1文を、プラスルームの決まりに合わせる（2027-01-01。純粋な関数だけ。画面は components/plus/KeepNote.tsx）。
//   公開の前（live が false）… 前の文のまま。
//   公開のあと：
//     プラスルームの人（お試し中もふくむ）… 記録はアカウントに写る（セーブ）ので、「アカウントに保存されます」。
//     それ以外の人 … 切りかえの日（PLUS.wipeFrom の朝4時）までは前の文＋「◯月◯日からは、その日かぎり」、切りかえのあとは「その日かぎり」。
//   生徒が読む文なので、値段と申し込みのことは書かない。
// 使うのは、「セーブ」の一覧（lib/plus/save.ts の SAVE_ITEMS）にある記録の文だけ。一覧に無い記録（漢字パーク・映画の記録など）は、いまも端末に残るので、文を変えない。
// カード（漢字・47都道府県・用語・英単語など）の記録は、2027-01-01 に一覧へ入れたので、ここを通す。

/** この記録が、プラスルームでない人の端末で「その日かぎり」になる時刻（ミリ秒）。期限のあるもの（冬期講習）は、その次の日の朝4時 */
export function wipeAtOf(key?: SaveKey): number {
  const until = key ? KEEP_UNTIL[key] : undefined;
  if (!until) return wipeStart();
  const next = Date.parse(`${until}T${String(PLUS.dayStartsAtHour).padStart(2, "0")}:00:00+09:00`) + 86_400_000;
  return Math.max(next, wipeStart());
}

/** 例「1月23日」（日本時間） */
export function dayLabel(t: number): string {
  const d = new Date(t + 9 * 3_600_000);
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;
}

export interface KeepInput {
  /** プラスルームを公開している */
  live: boolean;
  /** プラスルームの人（お試し中もふくむ） */
  plus: boolean;
  /** いまの時刻。0 のときは「切りかえの前」の文にする（はじめの表示を、サーバーと端末でそろえるため） */
  now: number;
  /** 何の記録か（例「記録」「結果」「時間割とスタンプ」） */
  what: string;
  /** 公開の前の文（終わりの「。」はつけない）。公開の前は、この文に「。」をつけて、そのまま出す */
  before: string;
  /** 公開のあとの、もとになる文（「。」なし）。無ければ before */
  base?: string;
  /** 公開のあと、どの形でも先に出す文（例「登録なし・無料。」） */
  lead?: string;
  /** どの記録か（期限のあるものを見るため） */
  key?: SaveKey;
  /** 切りかえのあと、プラスルームでない人に足す1文（例「日をまたぐ復習は、記録が残っているときだけ出ます。」） */
  after?: string;
  /** 公開のあと、どの形でも終わりに足す文（例「名前や学校は入りません。」。公開の前の文には、もとから入っている） */
  tail?: string;
}

/** 画面に出す文 */
export function keepText(o: KeepInput): string {
  if (!o.live) return `${o.before}。`;
  const lead = o.lead ?? "";
  const tail = o.tail ?? "";
  if (o.plus) return `${lead}${o.what}は、アカウントに保存されます（ほかの端末でも、続きから使えます）。${tail}`;
  const at = wipeAtOf(o.key);
  if (o.now < at) return `${lead}${o.base ?? o.before}（${dayLabel(at)}からは、その日かぎりになります）。${tail}`;
  return `${lead}${o.what}は、その日かぎりです（朝4時に消えます）。${o.after ?? ""}${tail}`;
}

/**
 * 人によって変えられない所（ページの説明文など）に出す文。公開の前は before、公開のあとは after。
 * after には、保存の場所を言い切らない文を入れる（プラスルームの人と、それ以外の人で、ちがうため）。
 */
export const keepStatic = (live: boolean, before: string, after: string) => (live ? after : before);

/**
 * 期限のある記録（冬期講習の時間割とスタンプ）について、「登録もいりません」「スタンプは消えません」と言い切る文を、
 * 期限のあと（wipeAtOf(key)。冬期講習は 2027-02-01 の朝4時）に切りかえる。公開の前（live が false）は、いつも前の文。
 * now は呼ぶ側で渡す。サーバーで作るページ（説明文・募集要項・よくある質問）は、1時間ごとに作り直して、その時刻で決める（revalidate = 3600）。
 */
export const keepByDay = (o: { live: boolean; now: number; key: SaveKey; before: string; after: string }): string => (o.live && o.now >= wipeAtOf(o.key) ? o.after : o.before);

/** よくある質問の答え（保存の場所）。key＝どの記録か、tail＝終わりに足す文 */
export function keepFaq(o: { live: boolean; before: string; key?: SaveKey; tail?: string }): string {
  if (!o.live) return o.before;
  const at = wipeAtOf(o.key);
  return `使っている端末のブラウザに残ります（${dayLabel(at)}からは、その日かぎりになります）。${PLUS.name}の方（お試し中もふくみます）は、アカウントに保存され、ほかの端末でも続きから使えます。${o.tail ?? ""}`;
}

/**
 * 「残すには」の1文（KeepNote のとなりに出す。画面は components/plus/KeepHow.tsx）。出さないときは null。
 *   state … 端末の印（"plus"＝プラスルーム／"no"＝ちがうと分かった／""＝分からない）
 * 文は、お知らせの帯（noticeCopy）と同じ。ログイン中の人（お試しが終わった人）には、リンクだけ。値段と申し込みのことは書かない。
 */
export function keepHow(o: { live: boolean; loaded: boolean; signedIn: boolean; state: "plus" | "no" | "" }): { text: string; link: string } | null {
  if (!o.live || !o.loaded || o.state === "plus") return null;
  if (o.signedIn && o.state !== "no") return null;
  const c = noticeCopy("after", o.signedIn);
  return { text: o.signedIn ? "" : c.text, link: c.link };
}
