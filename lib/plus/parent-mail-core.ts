import type { Mail } from "./mail";
import { linkMail } from "./mail";
import { MAILREG, checkMailInput, confirmMail, movedMail, newsDue, newsWindow, registeredMail, reqAlive, trialEndedMail, trialEndingMail, type MailReq } from "./parent-mail";
import { subAlive, type PlusAccess, type PlusRecord } from "./rules";

// 保護者の方のメールアドレスの登録の「動かし方」（決まりと文は lib/plus/parent-mail.ts）。DB・メールには、入れ物 MailIO をとおして触る
// （本番の入れ物は lib/plus/parent-mail-store.ts。点検 scripts/check-plus-mail.ts は、にせの入れ物で同じ関数を動かす）。

export interface MailIO {
  plus(userId: string): Promise<PlusRecord | null>;
  /** 記録を保存して、鍵・送り先の一覧から引けるようにする */
  register(rec: PlusRecord): Promise<void>;
  /** 記録だけを保存する */
  save(rec: PlusRecord): Promise<void>;
  /** 設定ページの鍵を、使えなくする */
  dropKey(key: string): Promise<void>;
  /** そのアカウントが、いまプラスルームを使えるか（お試し・コード・教室の席・ほかのプランもふくむ） */
  access(userId: string): Promise<Pick<PlusAccess, "ok" | "via" | "endsAt" | "keepUntil">>;
  getReq(token: string): Promise<MailReq | null>;
  putReq(token: string, req: MailReq): Promise<void>;
  delReq(token: string): Promise<void>;
  /** その名前の数を1つ足して、足したあとの数を返す（1日の上限を数える） */
  bump(name: string): Promise<number>;
  send(to: string, mail: Mail): Promise<boolean>;
  claim(name: string): Promise<boolean>;
  release(name: string): Promise<void>;
  newToken(): string;
  newKey(): string;
  /** 送り先のあるアカウントの一覧 */
  mailUsers(): Promise<string[]>;
  getFlag(name: string): Promise<string | null>;
  setFlag(name: string, value: string): Promise<void>;
  /** 古い確かめ待ち（その時刻より前に作ったもの）を消す。登録しなかった人のアドレスを、残さないため */
  purgeReqs(beforeMs: number): Promise<void>;
}

export type RequestResult = { ok: true; already: boolean } | { ok: false; error: string; status: 400 | 403 | 429 };

const jstDay = (now: number) => new Date(now + 9 * 3_600_000).toISOString().slice(0, 10);

/**
 * 確認のメールを送る（ログイン中のアカウント＝お子さんが使うアカウントから）。まだ登録はしない。
 * agree＝届くものを確かめたチェック。プラスルームを使えているアカウントだけ（使えないアカウントに登録しても、届くものが無いため）。
 */
export async function requestMailWith(io: MailIO, userId: string, input: unknown, agree: unknown, now: number): Promise<RequestResult> {
  if (agree !== true) return { ok: false, error: "届くものをお確かめのうえ、チェックを入れてください。", status: 400 };
  const c = checkMailInput(input);
  if (!c.ok) return { ok: false, error: c.error, status: 400 };
  const rec = await io.plus(userId);
  // もう同じアドレスで登録してある：設定ページのリンクを送り直す（1時間に1回まで）
  if (rec?.mail && rec.key && rec.mail.toLowerCase() === c.mail.toLowerCase()) {
    const hour = new Date(now).toISOString().slice(0, 13);
    if (await io.claim(`link:${userId}:${hour}`)) await io.send(rec.mail, linkMail(rec.key)).catch(() => false);
    return { ok: true, already: true };
  }
  if (!(await io.access(userId)).ok) return { ok: false, error: "このアカウントは、いまプラスルームを使っていないので、登録できません。お申し込みのあとは、控えのメールが届きます。", status: 403 };
  // 上限（アカウントごと・サイトぜんたい）
  const day = jstDay(now);
  if ((await io.bump(`mailreq:${userId}:${day}`)) > MAILREG.perDay) return { ok: false, error: "確認のメールを、続けて何度もお送りしました。あしたになってから、もう一度おためしください。", status: 429 };
  if ((await io.bump(`mailreq_all:${day}`)) > MAILREG.allPerDay) return { ok: false, error: "いま、確認のメールを送れません。あしたになってから、もう一度おためしください。", status: 429 };
  const token = io.newToken();
  await io.putReq(token, { userId, mail: c.mail, at: new Date(now).toISOString() });
  if (!(await io.send(c.mail, confirmMail(token)))) {
    await io.delReq(token).catch(() => undefined);
    return { ok: false, error: "確認のメールを送れませんでした。少し待って、もう一度おためしください。", status: 400 };
  }
  return { ok: true, already: false };
}

/** 確かめ待ちの控えを読む（使えなければ null）。画面に「このアドレスを登録しますか」を出すとき */
export async function pendingWith(io: MailIO, token: unknown, now: number): Promise<MailReq | null> {
  if (typeof token !== "string" || !token) return null;
  const req = await io.getReq(token);
  return reqAlive(req, now) ? req : null;
}

export type ConfirmResult = { ok: true; rec: PlusRecord & { mail: string; key: string } } | { ok: false; error: string };

/** 「登録する」を押した：送り先を記録して、設定ページの鍵を作る。控えのメールを送る */
export async function confirmMailWith(io: MailIO, token: unknown, now: number): Promise<ConfirmResult> {
  const req = await pendingWith(io, token, now);
  if (!req) return { ok: false, error: "このリンクは、使えません（古いリンクか、もう登録が済んでいます）。保護者の方のページから、もう一度お送りください。" };
  const cur = await io.plus(req.userId);
  const before = cur?.mail;
  const base: PlusRecord = cur ?? { userId: req.userId, createdAt: new Date(now).toISOString(), trialEnds: null, passEnds: null, passKind: null, sub: null };
  const rec = { ...base, mail: req.mail, key: base.key ?? io.newKey(), mailBy: "form" as const, mailAt: new Date(now).toISOString() };
  await io.register(rec);
  await io.delReq(token as string).catch(() => undefined);
  await io.send(rec.mail, registeredMail(rec.key)).catch(() => false);
  if (before && before.toLowerCase() !== rec.mail.toLowerCase()) await io.send(before, movedMail()).catch(() => false);
  return { ok: true, rec };
}

export type DropResult = { ok: true } | { ok: false; error: string };

/**
 * 送り先の登録を消す（設定ページから）。お申し込み（月払い・家族プラン・1年パス）が続いているあいだは、解約やお知らせに使うので消せない。
 * 消すと、設定ページの鍵も使えなくなる（週のまとめ・見守りの設定・お知らせは、どれも届かなくなる）。
 */
export async function dropMailWith(io: MailIO, rec: PlusRecord, now: number): Promise<DropResult> {
  const fresh = (await io.plus(rec.userId)) ?? rec;
  if (subAlive(fresh.sub) || (fresh.passKind === "year" && !!fresh.passEnds && Date.parse(fresh.passEnds) > now))
    return { ok: false, error: "お申し込みが続いているあいだは、解約の手続きやお知らせに使うため、登録を消せません。メールを止めることは、できます。" };
  const next: PlusRecord = { ...fresh };
  const key = next.key;
  delete next.mail;
  delete next.mailBy;
  delete next.mailAt;
  delete next.key;
  delete next.reportOff;
  delete next.newsOff;
  await io.save(next);
  if (key) await io.dropKey(key).catch(() => undefined);
  return { ok: true };
}

export interface NewsRun {
  day: string | null;
  ending: number;
  ended: number;
  errors: string[];
  more: boolean;
}

/**
 * お知らせ（お試しの終わりのご案内・終わったお知らせ）を送る。日本時間の朝10時〜夕方6時に、1日1回ずつ見る。同じお知らせは、1回だけ。
 * perRun：1回に送る数（残りは、次の5分に回す）。
 */
export async function runNewsWith(io: MailIO, nowMs: number, perRun = 20): Promise<NewsRun> {
  const day = newsWindow(nowMs);
  const out: NewsRun = { day, ending: 0, ended: 0, errors: [], more: false };
  if (!day) return out;
  if ((await io.getFlag("plus_news_done")) === day) return out;
  // 使えなくなった確かめ待ち（確認のメールを送ったまま、登録しなかったアドレス）を消す
  await io.purgeReqs(nowMs - (MAILREG.tokenDays + 1) * 86_400_000).catch(() => undefined);
  let sent = 0;
  for (const userId of await io.mailUsers()) {
    if (sent >= perRun) {
      out.more = true;
      break;
    }
    try {
      const rec = await io.plus(userId);
      if (!rec?.mail || !rec.key || rec.newsOff) continue;
      const a = await io.access(userId);
      const due = newsDue(rec, a, nowMs);
      if (!due) continue;
      if (!(await io.claim(due.mark))) continue;
      let ok = false;
      try {
        ok = await io.send(rec.mail, due.kind === "ending" ? trialEndingMail(a.endsAt ?? rec.trialEnds ?? "", rec.key) : trialEndedMail(a.keepUntil, rec.key));
      } finally {
        if (!ok) await io.release(due.mark).catch(() => undefined);
      }
      if (!ok) continue;
      sent++;
      if (due.kind === "ending") out.ending++;
      else out.ended++;
    } catch (e) {
      out.errors.push(e instanceof Error ? e.message : String(e));
    }
  }
  if (!out.more && !out.errors.length) await io.setFlag("plus_news_done", day).catch(() => undefined);
  return out;
}
