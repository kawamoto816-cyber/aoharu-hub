import { randomBytes } from "node:crypto";
import { getSetting, setSetting } from "@/lib/social/store";
import { dashboardUrl, getTeamPass, newManagerKey, saveTeamPass, type TeamPass } from "./store";

// 先生用のページのURL（鍵）の種類（2026-12-28 じゅんさんの指示：先生ごとに別のURLを出す・URLを作り直す）。
//   管理用のURL … 招待コードといっしょにお渡ししたURL（TeamPass.mgr）。先生ごとのURLを出す・止める・作り直すことができる。
//   先生ごとのURL … 管理用のURLから出す。見られるもの・できることは同じだが、URLの管理と、本契約の申し込みはできない。
// 保存先は app_settings：
//   team_pass_mgr:<鍵>     → 招待コード（管理用・先生ごと、どちらの鍵もここから引く）
//   team_pass_mgrs:<CODE>  → 先生ごとのURLの一覧（JSON）
// 止めた・作り直した鍵の team_pass_mgr の行は残るが、TeamPass.mgr と一覧のどちらにも無い鍵は、通さない。

export const TEACHER_URL_MAX = 30;
export const TEACHER_NAME_MAX = 20;

export interface TeacherKey {
  /** 画面で指すための短いID（鍵そのものは、画面のURLの欄にだけ出す） */
  id: string;
  key: string;
  name: string;
  /** 出した時刻（ISO） */
  at: string;
}

export interface TeamAccess {
  pass: TeamPass;
  role: "owner" | "teacher";
  /** 先生ごとのURLで開いているとき */
  teacher?: { id: string; name: string };
}

export class AccessError extends Error {}

const LIST = (code: string) => `team_pass_mgrs:${code}`;
const isKey = (v: unknown): v is string => typeof v === "string" && /^[A-Z0-9]{20,40}$/.test(v);
const cleanName = (v: unknown) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, "").trim().slice(0, TEACHER_NAME_MAX) : "");

export async function listTeacherKeys(code: string): Promise<TeacherKey[]> {
  const raw = await getSetting(LIST(code));
  if (!raw) return [];
  try {
    const v = JSON.parse(raw) as unknown;
    return (Array.isArray(v) ? v : []).filter((t): t is TeacherKey => !!t && typeof t.id === "string" && isKey(t.key) && typeof t.name === "string" && typeof t.at === "string").slice(0, TEACHER_URL_MAX);
  } catch {
    return [];
  }
}
const save = (code: string, list: TeacherKey[]) => setSetting(LIST(code), JSON.stringify(list));

/** 鍵から、だれとして開いているかを決める（管理用・先生ごと）。知らない鍵・止めた鍵は null */
export async function getTeamAccess(key: unknown): Promise<TeamAccess | null> {
  if (!isKey(key)) return null;
  const code = await getSetting(`team_pass_mgr:${key}`);
  if (!code) return null;
  const pass = await getTeamPass(code);
  if (!pass) return null;
  if (pass.mgr === key) return { pass, role: "owner" };
  const t = (await listTeacherKeys(code)).find((x) => x.key === key);
  return t ? { pass, role: "teacher", teacher: { id: t.id, name: t.name } } : null;
}

/** 管理用・先生ごと、どちらの鍵でも、その招待コードを返す（表・課題・クラス・名前の変更の入口で使う） */
export const getTeamPassByAnyKey = async (key: unknown): Promise<TeamPass | null> => (await getTeamAccess(key))?.pass ?? null;

async function freshKey(): Promise<string> {
  let key = newManagerKey();
  while (await getSetting(`team_pass_mgr:${key}`)) key = newManagerKey();
  return key;
}

/** 先生ごとのURLを1つ出す */
export async function addTeacherKey(pass: TeamPass, name: unknown, now = Date.now()): Promise<TeacherKey> {
  const n = cleanName(name);
  if (!n) throw new AccessError("先生の名前（このURLを使う人）を入れてください。");
  const list = await listTeacherKeys(pass.code);
  if (list.length >= TEACHER_URL_MAX) throw new AccessError(`先生ごとのURLは${TEACHER_URL_MAX}こまで出せます。使っていないURLを止めてから、出してください。`);
  if (list.some((t) => t.name === n)) throw new AccessError("同じ名前のURLが、もうあります。");
  const t: TeacherKey = { id: randomBytes(4).toString("hex"), key: await freshKey(), name: n, at: new Date(now).toISOString() };
  await setSetting(`team_pass_mgr:${t.key}`, pass.code);
  await save(pass.code, [...list, t]);
  return t;
}

/** 先生ごとのURLを止める（そのURLは、すぐに開けなくなる） */
export async function removeTeacherKey(pass: TeamPass, id: unknown): Promise<void> {
  const list = await listTeacherKeys(pass.code);
  if (!list.some((t) => t.id === id)) throw new AccessError("このURLは、もうありません。ページを開き直してください。");
  await save(pass.code, list.filter((t) => t.id !== id));
}

/** 先生ごとのURLを作り直す（前のURLは、すぐに開けなくなる。名前はそのまま） */
export async function renewTeacherKey(pass: TeamPass, id: unknown, now = Date.now()): Promise<TeacherKey> {
  const list = await listTeacherKeys(pass.code);
  const old = list.find((t) => t.id === id);
  if (!old) throw new AccessError("このURLは、もうありません。ページを開き直してください。");
  const t: TeacherKey = { ...old, key: await freshKey(), at: new Date(now).toISOString() };
  await setSetting(`team_pass_mgr:${t.key}`, pass.code);
  await save(pass.code, list.map((x) => (x.id === id ? t : x)));
  return t;
}

/**
 * 管理用のURLを作り直す（前のURLは、すぐに開けなくなる）。返すのは、新しい鍵。
 * 先生ごとのURLと、契約のページのURL（/juku/keiyaku）は、変わらない。
 */
export async function renewOwnerKey(code: string): Promise<string> {
  // 生徒さんがコードを入れる処理と重なっても、名簿を古い中身で上書きしないように、書く直前に読み直す
  const pass = await getTeamPass(code);
  if (!pass) throw new AccessError("招待コードが見つかりませんでした。");
  const key = await freshKey();
  await setSetting(`team_pass_mgr:${key}`, code);
  pass.mgr = key;
  await saveTeamPass(pass);
  return key;
}

export { dashboardUrl };
