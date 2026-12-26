import { DECKS, SOGO_STAGES, type DeckKey, type SogoSession, type SogoStage } from "./course";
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
