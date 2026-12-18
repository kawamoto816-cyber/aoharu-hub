import { LEVELS } from "@/lib/school";
import { hasLecture } from "@/lib/lecture";

// 「まとめ」「一問一答テスト」のセット（2026-12-19 流入づくり F0）。
// 学校の教科の地図（lib/school）の 教科×グループ（学年や科目）を、そのまま1セットにする。授業のある単元だけを入れる。
// id は URL に使う読める英字（小5理科＝sho5-rika、中2数学＝chu2-sugaku、生物基礎＝ko-seibutsu-kiso）。

export type MatomeLevel = "sho" | "chu" | "ko";

export interface MatomeSet {
  id: string;
  level: MatomeLevel;
  /** 小学校・中学校・高校 */
  levelName: string;
  subjectKey: string;
  subject: string;
  group: string;
  /** 題名や見出しに使う短い名前（例：小5理科、中学社会（地理）、生物基礎） */
  name: string;
  /** 小学校だけ：ルビつきの名前 */
  nameRuby?: string;
  units: { id: string; name: string }[];
}

const SUBJ: Record<MatomeLevel, Record<string, { slug: string; label: string; ruby?: string }>> = {
  sho: {
    japanese: { slug: "kokugo", label: "国語", ruby: "国語《こくご》" },
    math: { slug: "sansu", label: "算数", ruby: "算数《さんすう》" },
    science: { slug: "rika", label: "理科", ruby: "理科《りか》" },
    social: { slug: "shakai", label: "社会", ruby: "社会《しゃかい》" },
    english: { slug: "eigo", label: "英語", ruby: "英語《えいご》" },
  },
  chu: {
    kokugo: { slug: "kokugo", label: "国語" },
    math: { slug: "sugaku", label: "数学" },
    eigo: { slug: "eigo", label: "英語" },
    rika: { slug: "rika", label: "理科" },
    shakai: { slug: "shakai", label: "社会" },
    bijutsu: { slug: "bijutsu", label: "美術" },
  },
  ko: {},
};

// 学年ではないグループの題 → id と名前
const GROUP: Record<string, { slug: string; name: string; nameRuby?: string }> = {
  "外国語活動（小3・4）": { slug: "sho34-eigo", name: "小3・4英語", nameRuby: "小3・4 英語《えいご》" },
  "外国語（小5・6）": { slug: "sho56-eigo", name: "小5・6英語", nameRuby: "小5・6 英語《えいご》" },
  地理的分野: { slug: "chu-shakai-chiri", name: "中学社会（地理）" },
  歴史的分野: { slug: "chu-shakai-rekishi", name: "中学社会（歴史）" },
  公民的分野: { slug: "chu-shakai-komin", name: "中学社会（公民）" },
  共通事項: { slug: "chu-bijutsu-kyotsu", name: "中学美術（共通事項）" },
  "絵画・版画": { slug: "chu-bijutsu-kaiga", name: "中学美術（絵画・版画）" },
  "彫刻・工芸": { slug: "chu-bijutsu-chokoku", name: "中学美術（彫刻・工芸）" },
  "デザイン・映像": { slug: "chu-bijutsu-design", name: "中学美術（デザイン・映像）" },
  "鑑賞・日本": { slug: "chu-bijutsu-kansho-nihon", name: "中学美術（鑑賞・日本）" },
  "鑑賞・西洋": { slug: "chu-bijutsu-kansho-seiyo", name: "中学美術（鑑賞・西洋）" },
  現代の国語: { slug: "ko-gendai-no-kokugo", name: "現代の国語" },
  言語文化: { slug: "ko-gengo-bunka", name: "言語文化" },
  論理国語: { slug: "ko-ronri-kokugo", name: "論理国語" },
  文学国語: { slug: "ko-bungaku-kokugo", name: "文学国語" },
  古典探究: { slug: "ko-koten-tankyu", name: "古典探究" },
  数学Ⅰ: { slug: "ko-sugaku-1", name: "数学Ⅰ" },
  数学A: { slug: "ko-sugaku-a", name: "数学A" },
  数学Ⅱ: { slug: "ko-sugaku-2", name: "数学Ⅱ" },
  数学B: { slug: "ko-sugaku-b", name: "数学B" },
  数学Ⅲ: { slug: "ko-sugaku-3", name: "数学Ⅲ" },
  数学C: { slug: "ko-sugaku-c", name: "数学C" },
  語彙: { slug: "ko-eigo-goi", name: "高校英語（語彙）" },
  文法: { slug: "ko-eigo-bunpo", name: "高校英語（文法）" },
  技能: { slug: "ko-eigo-gino", name: "高校英語（技能）" },
  物理基礎: { slug: "ko-butsuri-kiso", name: "物理基礎" },
  物理: { slug: "ko-butsuri", name: "物理" },
  化学基礎: { slug: "ko-kagaku-kiso", name: "化学基礎" },
  化学: { slug: "ko-kagaku", name: "化学" },
  生物基礎: { slug: "ko-seibutsu-kiso", name: "生物基礎" },
  生物: { slug: "ko-seibutsu", name: "生物" },
  地学基礎: { slug: "ko-chigaku-kiso", name: "地学基礎" },
  地学: { slug: "ko-chigaku", name: "地学" },
  地理総合: { slug: "ko-chiri-sogo", name: "地理総合" },
  地理探究: { slug: "ko-chiri-tankyu", name: "地理探究" },
  歴史総合: { slug: "ko-rekishi-sogo", name: "歴史総合" },
  日本史探究: { slug: "ko-nihonshi-tankyu", name: "日本史探究" },
  世界史探究: { slug: "ko-sekaishi-tankyu", name: "世界史探究" },
  公共: { slug: "ko-kokyo", name: "公共" },
  倫理: { slug: "ko-rinri", name: "倫理" },
  "政治・経済": { slug: "ko-seikei", name: "政治・経済" },
  "特別授業　吉田松陰と松下村塾": { slug: "ko-shoin", name: "特別授業 吉田松陰と松下村塾" },
  情報Ⅰ: { slug: "ko-joho-1", name: "情報Ⅰ" },
};

function build(): MatomeSet[] {
  const out: MatomeSet[] = [];
  const used = new Set<string>();
  for (const l of LEVELS) {
    const level = l.key as MatomeLevel;
    for (const s of l.subjects) {
      const subj = SUBJ[level]?.[s.key];
      s.groups.forEach((g, gi) => {
        const units = g.units.filter((u) => hasLecture(u.id)).map((u) => ({ id: u.id, name: u.name }));
        if (!units.length) return;
        const grade = g.title.match(/^(小|中)([1-6])$/);
        const named = GROUP[g.title];
        let id: string;
        let name: string;
        let nameRuby: string | undefined;
        if (grade && subj) {
          id = `${level}${grade[2]}-${subj.slug}`;
          name = `${g.title}${subj.label}`;
          if (subj.ruby) nameRuby = `${g.title} ${subj.ruby}`;
        } else if (named) {
          id = named.slug;
          name = named.name;
          nameRuby = named.nameRuby;
        } else {
          id = `${level}-${s.key}-${gi + 1}`;
          name = `${s.name} ${g.title}`;
        }
        if (used.has(id)) id = `${id}-${gi + 1}`;
        used.add(id);
        out.push({ id, level, levelName: l.name, subjectKey: s.key, subject: s.name, group: g.title, name, nameRuby, units });
      });
    }
  }
  return out;
}

export const MATOME_SETS: MatomeSet[] = build();
const BY_ID = new Map(MATOME_SETS.map((s) => [s.id, s]));
const BY_UNIT = new Map<string, MatomeSet>();
for (const s of MATOME_SETS) for (const u of s.units) if (!BY_UNIT.has(u.id)) BY_UNIT.set(u.id, s);

export const getMatomeSet = (id: string) => BY_ID.get(id);
/** その単元が入っているセット */
export const matomeSetOf = (unit: string) => BY_UNIT.get(unit);
export const matomeHref = (id: string) => `/learn/matome/${id}`;
export const matomeTestHref = (id: string) => `/learn/matome/${id}/test`;
export const MATOME_HOME = "/learn/matome";
