import { isEmail } from "@/lib/station/mimamori";
import { PLUS } from "./config";
import { manageUrl, type Mail } from "./mail";
import { untilLabel, yen, type PlusAccess, type PlusRecord } from "./rules";

// 保護者の方のメールアドレスの登録（2026-12-31 じゅんさん決定：申し込みの無い方にも、お知らせを届けられるようにする）。
// ここは純粋な関数と値だけ。動かすのは lib/plus/parent-mail-core.ts（入れ物をとおす）と parent-mail-store.ts（本物の DB とメール）。
//
// 流れ（確かめを2回はさむ）：
//   1. 保護者の方のページ（/plus/hogosha）で、お子さんが使うアカウントにログインした状態で、メールアドレスを入れ、届くものを確かめてチェックを入れる
//   2. そのアドレスに「確認のメール」が届く（ここでは、まだ登録していない）
//   3. メールのリンクを開き、画面の「登録する」を押すと、登録が終わる（リンクを開いただけでは登録しない：メールの安全確認のしくみが、リンクを自動で開くことがあるため）
//   4. 「登録しました」のメールが届く（設定ページのリンクつき）
// 登録すると届くもの：週のまとめ（月曜の朝）／見守りの設定のお知らせ（予定を決めたときだけ）／プラスルームからのお知らせ（お試しの終わりのご案内・料金やお申し込みのご案内）。
// どれも、設定ページから止められる。登録そのものも、設定ページから消せる（お申し込みが続いているあいだは、解約の手続きに使うので消せない）。
// 入れてよいのは、保護者（または18歳以上の本人）のアドレス。確かめのメールを開いて「登録する」を押した人のアドレスにだけ、送る。
// 広告・宣伝をふくむメールには、受け取る人の同意が要る（特定電子メール法）。同意の記録として、登録を確かめた時刻（mailAt）と、受け取り方（mailBy: "form"）を残す。
// メールには、送り主の名前・止め方（設定ページ）・問い合わせ先・運営者の表示（特定商取引法に基づく表記のページ）を入れる。法律の判断は、専門家に確かめること。

export const MAILREG = {
  /** 確認のメールのリンクが使える日数 */
  tokenDays: 7,
  /** 1つのアカウントから、1日に送れる確認のメールの数 */
  perDay: 3,
  /** サイトぜんたいで、1日に送れる確認のメールの数（いたずらで、たくさんのアドレスに送られないように） */
  allPerDay: 200,
  /** メールのリンクを開いてから「登録する」を押すまでの、あいことばを入れるクッキー（30分） */
  cookie: "aoharu_plus_m",
  cookieMaxAgeSec: 30 * 60,
  /** お試しの終わりのご案内：終わりの何日前から */
  endingDays: 7,
  /** お試しが終わったお知らせ：終わってから何日のあいだに送るか */
  endedDays: 3,
  /** お知らせを送る時間（日本時間の、朝10時〜夕方6時） */
  newsFromHour: 10,
  newsUntilHour: 18,
} as const;

const DAY = 86_400_000;
const TOKEN_RE = /^[A-Za-z0-9_-]{24,64}$/;
export const isToken = (v: unknown): v is string => typeof v === "string" && TOKEN_RE.test(v);

/** 確認のメールのリンク。開くと、あいことばを30分だけクッキーに入れて、あいことばの無いURLに移る（app/plus/hogosha/m/[token]/route.ts） */
export const confirmUrl = (token: string) => `${PLUS.site}${PLUS.parentPath}/m/${encodeURIComponent(token)}`;

/** 入れてもらったアドレスの検証（前後の空白は落とす。大文字・小文字は、そのまま） */
export function checkMailInput(v: unknown): { ok: true; mail: string } | { ok: false; error: string } {
  const mail = typeof v === "string" ? v.trim() : "";
  if (!mail) return { ok: false, error: "メールアドレスを入れてください。" };
  if (!isEmail(mail)) return { ok: false, error: "メールアドレスの形を確かめてください。" };
  return { ok: true, mail };
}

/** 確かめ待ちの控え */
export interface MailReq {
  userId: string;
  mail: string;
  at: string;
}
/** 確かめ待ちが、まだ使えるか */
export const reqAlive = (r: MailReq | null, now: number): r is MailReq => !!r && now - Date.parse(r.at) < MAILREG.tokenDays * DAY && now >= Date.parse(r.at) - 60_000;

/** 登録すると届くもの（画面とメールの両方に、同じ文を出す） */
export const MAIL_ITEMS = [
  "週のまとめ（月曜の朝。学習した日・読んだ授業・受けた模試の数）",
  "見守りの設定のお知らせ（設定ページで、自習の予定を決めたときだけ）",
  `${PLUS.full}からのお知らせ（お試しの終わりや、料金・お申し込みのご案内をふくみます）`,
] as const;

const who = ["お問い合わせ：" + PLUS.replyTo, `運営者の表示：${PLUS.site}/legal/tokushoho`, "株式会社ブルースプリング"];

/** 設定ページのリンクつきの、下の部分 */
function foot(key: string): string {
  return ["", "――――――――", `設定ページ（メールを止める・見守りの設定・登録を消す）：${manageUrl(key)}`, "このリンクは、ほかの人に見せないでください。", ...who].join("\n");
}

/** 確認のメール（まだ登録していない。設定ページのリンクは入れない） */
export function confirmMail(token: string): Mail {
  return {
    subject: `【${PLUS.full}】メールアドレスの確認（まだ、登録は終わっていません）`,
    text: [
      `${PLUS.full}の「保護者の方のページ」で、保護者の方のメールアドレスとして、このアドレスが入力されました。`,
      "",
      `登録するときは、下のリンクを開いて「登録する」を押してください（リンクは、${MAILREG.tokenDays}日のあいだ使えます）。`,
      confirmUrl(token),
      "",
      "登録すると、このアドレスに届くもの：",
      ...MAIL_ITEMS.map((x) => `・${x}`),
      "どれも、登録のあとに届く「設定ページ」から、いつでも止められます。登録に、お金はかかりません。",
      "",
      "お心あたりがないときは、このメールをそのままにしてください。登録はされず、ここからメールが届くことはありません。",
      "",
      "――――――――",
      ...who,
    ].join("\n"),
  };
}

/** 登録が終わった控え */
export function registeredMail(key: string): Mail {
  return {
    subject: `【${PLUS.full}】メールアドレスを登録しました`,
    text: [
      "保護者の方のメールアドレスを登録しました。",
      "",
      "これから、週のまとめ（月曜の朝）と、お知らせが、このアドレスに届きます。",
      "見守りの設定（決めた時刻に、お子さんが自習室に入ったかのお知らせ）は、下の設定ページで、自習の予定を決めると始まります。決めなければ、届きません。",
      "メールを止めるとき・登録を消すときも、下の設定ページからできます。",
      foot(key),
    ].join("\n"),
  };
}

/** 送り先が、ほかのアドレスに変わったときに、前のアドレスへ送る1通 */
export function movedMail(): Mail {
  return {
    subject: `【${PLUS.full}】送り先のメールアドレスが変わりました`,
    text: [`${PLUS.full}の、保護者の方の送り先が、ほかのメールアドレスに変わりました。このアドレスには、これから届きません。`, "お心あたりがないときは、このメールに返信してお知らせください。", "", "――――――――", ...who].join("\n"),
  };
}

const priceLine = `月${yen(PLUS.price.monthly)}円・税込。家族プラン 月${yen(PLUS.price.family)}円・1年パス ${yen(PLUS.price.year)}円`;
const day = (iso: string | null) => untilLabel(iso).replace(/まで$/, "");

/** お試しの終わりのご案内（終わりの7日前から。保護者の方あてなので、値段を書く） */
export function trialEndingMail(endsAt: string, key: string): Mail {
  return {
    subject: `【${PLUS.full}】お試しは、${day(endsAt)}までです`,
    text: [
      `${PLUS.full}のお試しは、${day(endsAt)}までです。`,
      "",
      "お試しが終わると：",
      `・学習の記録が、増えなくなります（その日の分だけ端末に置き、朝${PLUS.dayStartsAtHour}時に消えます）。これまでの記録は消さずに、${PLUS.keepDays}日とっておきます。`,
      "・部屋（めあて・クエスト・学習歴・図鑑）と、週のまとめ・見守りの設定のメールが、お休みになります。",
      "・授業・ドリル・模試は、これまでどおり、お申し込みがなくても使えます。",
      "・自動でお支払いが始まることは、ありません。",
      "",
      `続けるときは、保護者の方のページからお申し込みください（${priceLine}）。お子さんが使うアカウントにログインした状態で、開いてください。`,
      `${PLUS.site}${PLUS.parentPath}`,
      foot(key),
    ].join("\n"),
  };
}

/** お試しが終わったお知らせ */
export function trialEndedMail(keepUntil: string | null, key: string): Mail {
  return {
    subject: `【${PLUS.full}】お試しが終わりました`,
    text: [
      `${PLUS.full}のお試しが終わりました。自動でお支払いが始まることは、ありません。`,
      "",
      `これまでの記録は、${keepUntil ? `${day(keepUntil)}まで` : `${PLUS.keepDays}日`}、とっておきます。そのあいだにお申し込みいただくと、続きから使えます（${priceLine}）。`,
      "週のまとめ・見守りの設定のメールは、お休みします。授業・ドリル・模試は、これまでどおり使えます。",
      `${PLUS.site}${PLUS.parentPath}`,
      foot(key),
    ].join("\n"),
  };
}

export type NewsKind = "ending" | "ended";

/**
 * いま、その人に送るお知らせ（無ければ null）。送り先と鍵があって、お知らせを止めていない人だけ。
 *   ending … お試しで使えていて、終わりまで7日以内
 *   ended  … お試しが終わって3日以内で、ほかの道でも使えていない（さいごに使えていたのが、お試し）
 */
export function newsDue(rec: PlusRecord | null, access: Pick<PlusAccess, "ok" | "via" | "endsAt" | "keepUntil">, now: number): { kind: NewsKind; mark: string } | null {
  if (!rec?.mail || !rec.key || rec.newsOff) return null;
  if (access.ok) {
    if (access.via !== "trial" || !access.endsAt) return null;
    const left = Date.parse(access.endsAt) - now;
    return left > 0 && left <= MAILREG.endingDays * DAY ? { kind: "ending", mark: `news:${rec.userId}:ending:${access.endsAt.slice(0, 10)}` } : null;
  }
  if (!rec.trialEnds || !access.keepUntil) return null;
  const ended = Date.parse(rec.trialEnds);
  // さいごに使えていたのが、お試し（とっておく期限が、お試しの終わりから数えたもの）
  const lastWasTrial = Math.abs(Date.parse(access.keepUntil) - (ended + PLUS.keepDays * DAY)) < 60_000;
  return lastWasTrial && now >= ended && now - ended < MAILREG.endedDays * DAY ? { kind: "ended", mark: `news:${rec.userId}:ended:${rec.trialEnds.slice(0, 10)}` } : null;
}

/** お知らせを送る時間か（日本時間の朝10時〜夕方6時）。その日の日付（日本時間）を返す。時間の外は null */
export function newsWindow(nowMs: number): string | null {
  const d = new Date(nowMs + 9 * 3_600_000);
  const h = d.getUTCHours();
  if (h < MAILREG.newsFromHour || h >= MAILREG.newsUntilHour) return null;
  return d.toISOString().slice(0, 10);
}
