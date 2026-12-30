import { getKokoSpec, KOKO_PREFS, KOKO_SUBJECTS } from "./index";

/** 地図でえらぶ画面 (components/picker/KokoPicker) に渡す、県別の型の要点だけ。サーバー側で作る */
export interface KokoMoshiCard {
  pref: string;
  slug: string;
  total: number;
  /** 大問の並びと配点が目安の県 */
  meyasu: boolean;
  subjects: { key: string; name: string; minutes: number; daimon: number }[];
}

export const kokoMoshiCards = (): KokoMoshiCard[] =>
  KOKO_PREFS.map((p) => ({
    pref: p.pref,
    slug: p.slug,
    total: p.total,
    meyasu: p.kosei === "meyasu",
    subjects: KOKO_SUBJECTS.map(([k, name]) => {
      const s = getKokoSpec(`${p.slug}-${k}`)!;
      return { key: k, name, minutes: s.minutes, daimon: s.sections.length };
    }),
  }));
