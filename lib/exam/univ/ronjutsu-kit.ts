import type { ExamPoolSection } from "../pool/types";
import type { Difficulty, QuestionC } from "@/lib/moshi/types";
import { steps } from "./kankan-eigo-kit";

// 歴史・地理の論述の題を、短く書くための道具 (2026-12-31)。
/** [採点のめやす, 点, 手がかりの語] */
export type R = [label: string, points: number, keywords: string[]];
/** 論述1問：[id, 単元, 字数の上限, 問い, 解答例, 採点, 要点, ...「見出し|説明」] */
export type Q = [id: string, unit: string, max: number, prompt: string, model: string, rub: R[], point: string, ...how: string[]];

export function ron(key: string, tag: number, id: string, unit: string, title: string, lead: string, body: string | null, qs: Q[]): ExamPoolSection {
  return {
    unit, tag: `${key}:${tag}`,
    section: {
      id: `${key}-${tag}-r-${id}`, title, lead,
      ...(body ? { material: [{ kind: "passage" as const, lang: "ja" as const, body }] } : {}),
      questions: qs.map(([qid, u, max, prompt, model, rub, point, ...how]) => ({
        id: `${id}-${qid}`, type: "C", difficulty: (max >= 120 ? 3 : 2) as Difficulty, points: rub.reduce((a, r) => a + r[1], 0),
        seconds: max >= 600 ? 2100 : max >= 250 ? 900 : max >= 120 ? 540 : max >= 90 ? 360 : 240,
        skill: "思考・判断・表現", unit: u, prompt,
        answer: { kind: "written", limit: { min: Math.round(max * 0.8), max, unit: "字" }, model, rubric: rub.map(([label, points, keywords]) => ({ label, points, keywords })) },
        point, steps: steps(how),
      }) as QuestionC),
    },
  };
}
