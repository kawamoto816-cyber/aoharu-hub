import "server-only";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { plusAccess } from "./access";
import { isToken, type MailReq } from "./parent-mail";
import { confirmMailWith, dropMailWith, pendingWith, requestMailWith, runNewsWith, type ConfirmResult, type DropResult, type MailIO, type NewsRun, type RequestResult } from "./parent-mail-core";
import type { PlusRecord } from "./rules";
import { bumpCount, claimOnce, dropKey, getPlus, listMailUsers, newKey, registerPlus, releaseOnce, savePlus } from "./store";
import { sendPlusMail } from "./stripe";

// 保護者の方のメールアドレスの登録の、本物の入れ物（決まりは lib/plus/parent-mail.ts、動かし方は lib/plus/parent-mail-core.ts）。
// 保存先は app_settings：
//   plus_mailreq:<あいことば> → { userId, mail, at }（確かめ待ち。7日。登録が済んだら消す）
//   plus_count:mailreq:<アカウント>:<日付>・plus_count:mailreq_all:<日付> → その日に送った確認のメールの数
//   plus_once:news:<アカウント>:<ending|ended>:<日付> → そのお知らせを送った印 ／ plus_news_done → お知らせを見終わった日
// 登録が済むと、プラスルームの記録（plus:<アカウント>）の mail・key・mailBy・mailAt に入る。

const reqKey = (token: string) => `plus_mailreq:${token}`;

const io: MailIO = {
  plus: getPlus,
  register: registerPlus,
  save: savePlus,
  dropKey,
  access: async (userId) => {
    const a = await plusAccess(userId);
    return { ok: a.ok, via: a.via, endsAt: a.endsAt, keepUntil: a.keepUntil };
  },
  getReq: async (token) => {
    if (!isToken(token)) return null;
    try {
      const r = JSON.parse((await getSetting(reqKey(token))) ?? "null") as Partial<MailReq> | null;
      return r && typeof r.userId === "string" && typeof r.mail === "string" && typeof r.at === "string" ? { userId: r.userId, mail: r.mail, at: r.at } : null;
    } catch {
      return null;
    }
  },
  putReq: (token, req) => setSetting(reqKey(token), JSON.stringify(req)),
  delReq: async (token) => {
    if (isToken(token)) await getSupabaseAdmin().from("app_settings").delete().eq("key", reqKey(token));
  },
  bump: bumpCount,
  send: sendPlusMail,
  claim: claimOnce,
  release: releaseOnce,
  newToken: newKey,
  newKey,
  mailUsers: listMailUsers,
  getFlag: (name) => getSetting(name).catch(() => null),
  setFlag: setSetting,
  purgeReqs: async (beforeMs) => {
    // 「_」は、どの1文字にも当たる記号だが、この形（plus?mailreq:…）に当たる行は、確かめ待ちのほかに無い
    const { error } = await getSupabaseAdmin().from("app_settings").delete().like("key", "plus_mailreq:%").lt("updated_at", new Date(beforeMs).toISOString());
    if (error) throw new Error(`app_settings delete: ${error.message}`);
  },
};

/** 確認のメールを送る（ログイン中のアカウントから） */
export const requestParentMail = (userId: string, email: unknown, agree: unknown, now: number = Date.now()): Promise<RequestResult> => requestMailWith(io, userId, email, agree, now);

/** メールのリンクを開いた人の、確かめ待ち（使えなければ null） */
export const pendingParentMail = (token: unknown, now: number = Date.now()): Promise<MailReq | null> => pendingWith(io, token, now);

/** 「登録する」を押した */
export const confirmParentMail = (token: unknown, now: number = Date.now()): Promise<ConfirmResult> => confirmMailWith(io, token, now);

/** 送り先の登録を消す（設定ページから） */
export const dropParentMail = (rec: PlusRecord, now: number = Date.now()): Promise<DropResult> => dropMailWith(io, rec, now);

/** お知らせ（お試しの終わりのご案内）を送る。5分ごとの定時処理から。メールの鍵（RESEND_API_KEY）が無い環境では、何もしない */
export async function runPlusNews(nowMs: number = Date.now()): Promise<NewsRun> {
  if (!process.env.RESEND_API_KEY) return { day: null, ending: 0, ended: 0, errors: [], more: false };
  return runNewsWith(io, nowMs);
}
