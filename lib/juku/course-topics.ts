import { DECKS, SOGO_BRANCHES, SOGO_STAGES, type AiKey, type BranchKey, type DeckKey, type SogoSession, type SogoStage } from "./course";
import { JIBUN } from "@/lib/learn/jibun";
import { DAIGAKU } from "@/lib/learn/daigaku";
import { SHIBORIYUSHO } from "@/lib/learn/shiboriyusho";
import { SHORONBUN } from "@/lib/learn/shoronbun";
import { MENSETSU } from "@/lib/learn/mensetsu";
import { KYOYO } from "@/lib/learn/kyoyo";
import type { LearnRegionTopic } from "@/lib/learn/types";

// 総合型選抜コースの回と、カード（lib/learn/<領域>.ts）をつなぐ。サーバーのページだけで使う（カードの本文をブラウザへ送らないため）。
// 回の題は、カードの章の題をそのまま使う（lib/juku/course.ts の決まり）。

const TOPIC: Record<DeckKey, LearnRegionTopic> = {
  jibun: JIBUN,
  daigaku: DAIGAKU,
  shiboriyusho: SHIBORIYUSHO,
  shoronbun: SHORONBUN,
  mensetsu: MENSETSU,
};

export const chapterOf = (deck: DeckKey, chapter: number) => TOPIC[deck].chapters.find((c) => c.no === chapter) ?? null;
export const chapterTitle = (deck: DeckKey, chapter: number) => chapterOf(deck, chapter)?.title ?? "";

/** その章のカード（題とリンク） */
export const chapterCards = (deck: DeckKey, chapter: number): { no: number; title: string; href: string }[] =>
  TOPIC[deck].cards.filter((c) => c.chapter === chapter).map((c) => ({ no: c.no, title: c.title, href: `${DECKS[deck].path}/${c.no}` }));

export interface SessionInfo extends SogoSession {
  stage: SogoStage;
  title: string;
}

/** 全部の回（第1回から順に） */
export const SOGO_SESSIONS: SessionInfo[] = SOGO_STAGES.flatMap((stage) =>
  stage.sessions.map((s) => ({ ...s, stage, title: chapterTitle(s.deck, s.chapter) })),
);

export const sessionOf = (no: number) => SOGO_SESSIONS.find((s) => s.no === no) ?? null;

/** 生徒の回ごとのページ */
export const sessionHref = (no: number) => `/juku/home/sogo/${no}`;

/** ブラウザへ渡す、回の番号と題だけの一覧（「つぎの回」を出すため） */
export const sessionTitles = () => SOGO_SESSIONS.map((s) => ({ no: s.no, title: s.title, stage: s.stage.no }));

/** はじめの5分に読む、教養・時事のカード（全20枚を、回の順に1枚ずつ。21回目からは、もう一度1枚目から） */
export function warmupCard(no: number): { title: string; href: string } | null {
  const cards = KYOYO.cards;
  const c = cards[(no - 1) % cards.length];
  return c ? { title: c.title, href: `${KYOYO.basePath}/${c.no}` } : null;
}

// ---- 幹（第1〜25回）と枝（第26〜35回）を、同じ形で引く（2027-01-02）----
// 枝の回は、カードの章ではなく、いまある教材（図解の教科書・カード・記事・教科の教材）へのリンクをならべる。

export interface CourseSession {
  no: number;
  kind: "trunk" | "branch";
  /** 段階（幹）か、枝 */
  group: { key: string; label: string; name: string; color: string };
  title: string;
  summary: string;
  ai: AiKey[];
  aiDo: string;
  make: string;
  teacher: string;
  /** 幹だけ：カードの章 */
  deck?: DeckKey;
  chapter?: number;
  /** 枝だけ：読むもの */
  read?: { label: string; href: string }[];
  branch?: BranchKey;
}

export const COURSE_SESSIONS: CourseSession[] = [
  ...SOGO_SESSIONS.map(
    (s): CourseSession => ({
      no: s.no,
      kind: "trunk",
      group: { key: `dankai-${s.stage.no}`, label: `段階${s.stage.no}`, name: s.stage.name, color: s.stage.color },
      title: s.title,
      summary: chapterOf(s.deck, s.chapter)?.summary ?? "",
      ai: s.ai,
      aiDo: s.aiDo,
      make: s.make,
      teacher: s.teacher,
      deck: s.deck,
      chapter: s.chapter,
    }),
  ),
  ...SOGO_BRANCHES.flatMap((b) =>
    b.sessions.map(
      (s): CourseSession => ({
        no: s.no,
        kind: "branch",
        group: { key: `eda-${b.key}`, label: "枝", name: b.name, color: b.color },
        title: s.title,
        summary: s.summary,
        ai: s.ai,
        aiDo: s.aiDo,
        make: s.make,
        teacher: s.teacher,
        read: s.read,
        branch: b.key,
      }),
    ),
  ),
];

export const courseSession = (no: number) => COURSE_SESSIONS.find((s) => s.no === no) ?? null;

/** ブラウザへ渡す、全部の回の番号と題（並びかえ・「つぎの回」に使う。カードの本文は入れない） */
export const courseTitles = () => COURSE_SESSIONS.map((s) => ({ no: s.no, title: s.title, group: s.group.name, color: s.group.color, branch: s.kind === "branch" }));
export type CourseTitle = ReturnType<typeof courseTitles>[number];
