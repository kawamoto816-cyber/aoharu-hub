import { randomBytes } from "node:crypto";
import { getSetting, setSetting } from "@/lib/social/store";
import type { TeamPass } from "./store";

// クラス（2026-12-28 じゅんさんの指示）。先生が、生徒さんをクラスに分けて、表をしぼる・課題を出す。
// 保存先は app_settings の team_pass_classes:<CODE>（招待コードごとに1行・JSON）。新しいテーブルは作らない。
//   TeamPass（team_pass:<CODE>）とは別の行にしてある。生徒さんがコードを入れる処理・契約の同期と、書きこみが重ならないようにするため。
// 持つのは、クラスの名前（先生が決める）と、だれがどのクラスか（userId → クラスのID）だけ。
// クラスごとの招待URL（/juku/code?c=<コード>&g=<クラスのID>）から入った人は、そのクラスに入る（先生が1人ずつ分けなくてよい）。

export const CLASS_MAX = 20;
export const CLASS_NAME_MAX = 20;

export interface ClassRoom {
  id: string;
  name: string;
}
export interface ClassBook {
  list: ClassRoom[];
  /** userId → クラスのID（クラスに入っていない人は、無い） */
  of: Record<string, string>;
}

export class ClassError extends Error {}

const KEY = (code: string) => `team_pass_classes:${code}`;
export const isClassId = (v: unknown): v is string => typeof v === "string" && /^[a-f0-9]{8}$/.test(v);
const cleanName = (v: unknown) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, "").trim().slice(0, CLASS_NAME_MAX) : "");

/** こわれた行・消したクラスを指す割り当ては、読むときに落とす */
export async function getClassBook(code: string): Promise<ClassBook> {
  const raw = await getSetting(KEY(code));
  if (!raw) return { list: [], of: {} };
  try {
    const v = JSON.parse(raw) as Partial<ClassBook>;
    const list = (Array.isArray(v.list) ? v.list : []).filter((c): c is ClassRoom => !!c && isClassId(c.id) && typeof c.name === "string" && !!c.name).slice(0, CLASS_MAX);
    const ids = new Set(list.map((c) => c.id));
    const of: Record<string, string> = {};
    for (const [u, id] of Object.entries(v.of && typeof v.of === "object" ? v.of : {})) if (typeof id === "string" && ids.has(id)) of[u] = id;
    return { list, of };
  } catch {
    return { list: [], of: {} };
  }
}
const save = (code: string, book: ClassBook) => setSetting(KEY(code), JSON.stringify(book));

/** その人のクラスの名前（入っていなければ空） */
export const classNameOf = (book: ClassBook, userId: string) => book.list.find((c) => c.id === book.of[userId])?.name ?? "";
/** そのクラスの人（いま名簿にいる人だけ。コードを入れた順） */
export const classMembers = (pass: TeamPass, book: ClassBook, id: string) => pass.users.filter((u) => book.of[u] === id);

export async function addClass(pass: TeamPass, name: unknown): Promise<ClassRoom> {
  const n = cleanName(name);
  if (!n) throw new ClassError("クラスの名前を入れてください。");
  const book = await getClassBook(pass.code);
  if (book.list.length >= CLASS_MAX) throw new ClassError(`クラスは${CLASS_MAX}こまで作れます。`);
  if (book.list.some((c) => c.name === n)) throw new ClassError("同じ名前のクラスが、もうあります。");
  let id = randomBytes(4).toString("hex");
  while (book.list.some((c) => c.id === id)) id = randomBytes(4).toString("hex");
  const room = { id, name: n };
  await save(pass.code, { ...book, list: [...book.list, room] });
  return room;
}

export async function renameClass(pass: TeamPass, id: unknown, name: unknown): Promise<void> {
  const n = cleanName(name);
  if (!n) throw new ClassError("クラスの名前を入れてください。");
  const book = await getClassBook(pass.code);
  if (!book.list.some((c) => c.id === id)) throw new ClassError("このクラスは、もうありません。ページを開き直してください。");
  if (book.list.some((c) => c.name === n && c.id !== id)) throw new ClassError("同じ名前のクラスが、もうあります。");
  await save(pass.code, { ...book, list: book.list.map((c) => (c.id === id ? { ...c, name: n } : c)) });
}

/** クラスを消す。入っていた人は「クラスなし」になる。返すのは、消す前に入っていた人（課題の相手を書きかえるのに使う） */
export async function removeClass(pass: TeamPass, id: unknown): Promise<string[]> {
  const book = await getClassBook(pass.code);
  if (!book.list.some((c) => c.id === id)) throw new ClassError("このクラスは、もうありません。ページを開き直してください。");
  const members = classMembers(pass, book, id as string);
  await save(pass.code, { list: book.list.filter((c) => c.id !== id), of: Object.fromEntries(Object.entries(book.of).filter(([, c]) => c !== id)) });
  return members;
}

/** だれがどのクラスかを、まとめて決める。list は画面の番号と名前（一覧がずれていたら止める）。cls が空なら「クラスなし」 */
export async function assignClasses(pass: TeamPass, list: { no: unknown; name: unknown; cls: unknown }[]): Promise<void> {
  const book = await getClassBook(pass.code);
  const ids = new Set(book.list.map((c) => c.id));
  const of = { ...book.of };
  for (const x of list) {
    const u = typeof x.no === "number" && Number.isInteger(x.no) ? pass.users[x.no - 1] : undefined;
    if (!u || (pass.names?.[u] || `${x.no}人目`) !== x.name) throw new ClassError("生徒の一覧が新しくなっています。ページを開き直してください。");
    if (x.cls === "" || x.cls === null || x.cls === undefined) delete of[u];
    else if (typeof x.cls === "string" && ids.has(x.cls)) of[u] = x.cls;
    else throw new ClassError("このクラスは、もうありません。ページを開き直してください。");
  }
  await save(pass.code, { ...book, of });
}

/** クラスごとの招待URLから入った人を、そのクラスに入れる。クラスが無ければ何もしない（コードの利用は、そのまま進む） */
export async function joinClass(code: string, userId: string, classId: unknown): Promise<boolean> {
  if (!isClassId(classId)) return false;
  const book = await getClassBook(code);
  if (!book.list.some((c) => c.id === classId)) return false;
  if (book.of[userId] === classId) return true;
  await save(code, { ...book, of: { ...book.of, [userId]: classId } });
  return true;
}

/** クラスごとの招待URL */
export const classInviteUrl = (code: string, classId: string) => `https://app.bluespring.co.jp/juku/code?c=${encodeURIComponent(code)}&g=${classId}`;
