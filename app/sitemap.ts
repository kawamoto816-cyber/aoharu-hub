import { KOKO_PREFS } from "@/lib/exam/koko";
import { MATSU_HOME, MATSU_KEYS, matsuHref, matsuPrintHref } from "@/lib/course/matsu";
import { SUGOROKU_KEYS, sugorokuHref } from "@/lib/course/oshogatsu";
import { shukudaiHref, TOKI_HOME, tokiHref } from "@/lib/course/toki";
import { TOKI_GRADES } from "@/lib/course/tokiGrades";
import { UNIV_LIST } from "@/lib/exam/univ/area";
import { KAKOMON } from "@/lib/kakomon/data";
import type { MetadataRoute } from "next";
import { TOC_LIVE } from "@/lib/toc/flags";
import { loadGuideArticles } from "@/lib/guide";
import { SHORONBUN } from "@/lib/learn/shoronbun";
import { MENSETSU } from "@/lib/learn/mensetsu";
import { SHIBORIYUSHO } from "@/lib/learn/shiboriyusho";
import { JIBUN } from "@/lib/learn/jibun";
import { DAIGAKU } from "@/lib/learn/daigaku";
import { KYOYO } from "@/lib/learn/kyoyo";
import { PARADIGM } from "@/lib/learn/paradigm";
import { KINDAI } from "@/lib/learn/kindai";
import { CHISEIGAKU } from "@/lib/learn/chiseigaku";
import { KOKUSAI } from "@/lib/learn/kokusai";
import { GENDAI } from "@/lib/learn/gendai";
import { BOOKS } from "@/lib/library/books";
import { STEPS } from "@/lib/math/steps";
import { KENTEI_LEVELS } from "@/lib/kentei";
import { STAGES as WORD_STAGES } from "@/lib/eitango/stages";
import { STEPS as SANSU_STEPS } from "@/lib/sansu/steps";
import { STEPS as KOUSUU_STEPS } from "@/lib/kousuu/steps";
import { TERM_SET_KEYS } from "@/lib/terms";
import { DRILL_SETS } from "@/lib/drill";
import { KYOKA } from "@/lib/learn/kyoka";
import { LECTURES } from "@/lib/lecture";
import { ART_HOME, ART_RANKING, ART_WORKS, artWorkHref } from "@/lib/art";
import { ART_EN, ART_EN_HOME, artEnHref } from "@/lib/art/en";
import { KYOTO_EN, KYOTO_EN_HOME, kyotoEnHref } from "@/lib/kyoto/en";
import { KYOTO_HOME, KYOTO_SPOTS, kyotoKataHref, kyotoSpotHref } from "@/lib/kyoto";
import { KYOTO_KATA } from "@/lib/kyoto/types";
import { KYOTO_SHINISE, kyotoShiniseHref } from "@/lib/kyoto/shinise";
import { KYOTO_STAMP_HOME } from "@/lib/kyoto/stamp";
import { NOBEL_EN, NOBEL_EN_HOME, nobelEnHref } from "@/lib/nobel/en";
import { UNIT_MOSHI_IDS } from "@/lib/moshi/unit";
import { UZ_CASES, UZ_DEN, UZ_ENSHU, UZ_EP, UZ_LECTURES } from "@/lib/unizeb";
import { APL_LECTURES } from "@/lib/apply-lec";
import { TSUKKOMI_HOME, TSUKKOMI_UNITS, tsukkomiHref } from "@/lib/tsukkomi";
import { isLockedCard } from "@/lib/learn/lock";
import { JUGYO_HOME, UNITS as JUGYO_UNITS, jugyoHref } from "@/lib/jugyo";
import { uzJugyoPublicPaths } from "@/lib/jugyo/uz/lessons";
import {
  TSUMAZUKI_HOME,
  TSUMAZUKI_UNITS,
  tsumazukiHref,
} from "@/lib/tsumazuki";
import { OSHIERU_HOME, OSHIERU_UNITS, oshieruHref } from "@/lib/oshieru";
import { OSHIERU_AI_HOME } from "@/lib/oshieru/ai-lesson-home";
import { MATOME_SETS } from "@/lib/matome/sets";
import { yogoSets } from "@/lib/yogo";
import { JIGAKU_GRADES } from "@/lib/jigaku";
import { GAKUNEN_GRADES } from "@/lib/gakunen";
import { TESTMAKER_KEYS } from "@/lib/testmaker";
import { HT_HOME, HT_RANGES, htRangeHref } from "@/lib/hyakunin/test";
import { NYUSHI_SUBJECTS } from "@/lib/nyushi";
import { KYOTSU_SUBJECTS } from "@/lib/kyotsu-chokuzen";
import { KOKO_GUIDES } from "@/lib/koko/guide";
import { GAKUNENMATSU_PUBLIC, KOKO_PUBLIC, SEASON_PUBLIC } from "@/lib/season/flags";

// 検索エンジン向けサイトマップ。入口ページを追加したらここに足す。
// /guide の記事は静的記事とDBの記事の両方を載せる (取り込んだ記事が当日中に見つかるように)。
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://app.bluespring.co.jp";
  const now = new Date();
  const articles = await loadGuideArticles();
  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/try`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/try?for=highschool`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/try?for=student`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/try?for=career`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/tensaku`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/parents`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/season`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/juku`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      // 塾・教室・学校向け 導入のご案内（2026-12-27）
      url: `${base}/donyu`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      // 学校・自治体の方への入口（2027-01-01）
      url: `${base}/donyu/gakko`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      // 「コースの席」で、できること（先生へ。2027-01-02）
      url: `${base}/juku/course/seki`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      // 教室版の資料・しおりの一覧（先生へ。2027-01-02）
      url: `${base}/juku/shiryo`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/guide`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${base}/learn`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/learn/gakko`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/learn/gakko/dashboard`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/learn/shoronbun`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...SHORONBUN.cards
      .filter((c) => !isLockedCard(SHORONBUN, c))
      .map((c) => ({
        url: `${base}/learn/shoronbun/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/jibun`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...JIBUN.cards
      .filter((c) => !isLockedCard(JIBUN, c))
      .map((c) => ({
        url: `${base}/learn/jibun/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/daigaku`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...DAIGAKU.cards
      .filter((c) => !isLockedCard(DAIGAKU, c))
      .map((c) => ({
        url: `${base}/learn/daigaku/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/kyoyo`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...KYOYO.cards
      .filter((c) => !isLockedCard(KYOYO, c))
      .map((c) => ({
        url: `${base}/learn/kyoyo/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/paradigm`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...PARADIGM.cards
      .filter((c) => !isLockedCard(PARADIGM, c))
      .map((c) => ({
        url: `${base}/learn/paradigm/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/kindai`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...KINDAI.cards
      .filter((c) => !isLockedCard(KINDAI, c))
      .map((c) => ({
        url: `${base}/learn/kindai/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/chiseigaku`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...CHISEIGAKU.cards
      .filter((c) => !isLockedCard(CHISEIGAKU, c))
      .map((c) => ({
        url: `${base}/learn/chiseigaku/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/kokusai`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...KOKUSAI.cards
      .filter((c) => !isLockedCard(KOKUSAI, c))
      .map((c) => ({
        url: `${base}/learn/kokusai/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/gendai`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...GENDAI.cards
      .filter((c) => !isLockedCard(GENDAI, c))
      .map((c) => ({
        url: `${base}/learn/gendai/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/library`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/apply`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/learn/school`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/math`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...STEPS.map((st) => ({
      url: `${base}/learn/math/${st.no}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${base}/learn/kentei`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
    ...KENTEI_LEVELS.map((l) => ({ url: `${base}/learn/kentei/${l.kind}/${l.kyu}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    {
      url: `${base}/learn/kanji`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...[1, 2, 3, 4, 5, 6].map((g) => ({
      url: `${base}/learn/kanji/${g}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${base}/learn/todofuken`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/sensei`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...["guide", "oshirase", "kiroku"].map((d) => ({
      url: `${base}/learn/sensei/${d}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${base}/learn/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}${ART_HOME}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${base}${ART_RANKING}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    // 英語版（/en）。英語の文があるページだけ。日本語のページとは各ページの hreflang でつなぐ。
    ...["/en", NOBEL_EN_HOME, KYOTO_EN_HOME, ART_EN_HOME].map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...Object.keys(NOBEL_EN).map((id) => ({
      url: `${base}${nobelEnHref(id)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...Object.keys(ART_EN).map((id) => ({
      url: `${base}${artEnHref(id)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...Object.keys(KYOTO_EN).map((id) => ({
      url: `${base}${kyotoEnHref(id)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // 京都観光の技法（2026-12-13 公開版。番外編 hisoka は入れない）
    ...[KYOTO_HOME, KYOTO_STAMP_HOME, ...KYOTO_KATA.map((k) => kyotoKataHref(k.key))].map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...KYOTO_SPOTS.map((x) => ({
      url: `${base}${kyotoSpotHref(x.id)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...KYOTO_SHINISE.map((x) => ({
      url: `${base}${kyotoShiniseHref(x.id)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...ART_WORKS.map((w) => ({
      url: `${base}${artWorkHref(w.id)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...LECTURES.map((l) => ({
      url: `${base}/learn/lecture/${l.unit}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${base}${TSUKKOMI_HOME}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...TSUKKOMI_UNITS.map((u) => ({
      url: `${base}${tsukkomiHref(u)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // つまずきの原因（単元ごとのよくあるまちがい・原因の単元・前に必要な単元）
    {
      url: `${base}${TSUMAZUKI_HOME}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...TSUMAZUKI_UNITS.map((u) => ({
      url: `${base}${tsumazukiHref(u)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // オシエル（AIの生徒ハルに教える。2026-11-23 公開）
    {
      url: `${base}${OSHIERU_HOME}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    ...OSHIERU_UNITS.map((u) => ({
      url: `${base}${oshieruHref(u)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${base}${OSHIERU_AI_HOME}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    // 直前コース（共通テスト・大学入試・公立高校入試・私立高校入試。2026-11-23 販売。駅のほかのページは入れない）
    // ラーニングステーションの入口・学習便のご案内・アオハルーム（2026-11-23 代表の公開OK。実験室などの試作は入れない）
    {
      url: `${base}/station`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    // 見守りコース（アオハル自習室の保護者の方のページ）。新しい名前に切りかえたあとだけ入れる（lib/toc/flags.ts の jishushitsu）
    // アオハル プラスルームの公開のあとは、見守りコースのページを外して、プラスルームの2つのページ（とびら・保護者の方へ）を入れる
    ...(TOC_LIVE.jishushitsu && !TOC_LIVE.plusRoom ? [{ url: `${base}/station/mimamori`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 }] : []),
    ...(TOC_LIVE.plusRoom
      ? [
          { url: `${base}/plus`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
          { url: `${base}/plus/hogosha`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
        ]
      : []),
    {
      url: `${base}/station/staff`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${base}/station/gakushubin`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${base}/station/room`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${base}/station/course`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${base}/station/course/shikoko`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${base}/station/course/kyotsu`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${base}/station/course/koko`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    // ちょっと待った授業（?cast= は入れない。canonical は cast なし）
    {
      url: `${base}${JUGYO_HOME}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...JUGYO_UNITS.map((u) => ({
      url: `${base}${jugyoHref(u)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // ゼロワンOSユース版の授業は Lv1〜3 だけ（Lv4 以降は Pro・Max 限定）
    ...uzJugyoPublicPaths().map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...["", "/koritsu", "/kyotsu", "/shiritsu", "/teiki"].map((m) => ({
      url: `${base}/learn/exam${m}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...[
      "/start",
      "/learn/koko-moshi",
      "/learn/kyotsu-moshi",
      "/learn/kakomon",
      "/learn/daigaku-moshi",
      "/learn/tokubetsu/shoin",
    ].map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...(TOC_LIVE.kokoPrefMoshi ? KOKO_PREFS : []).map((p) => ({
      url: `${base}/learn/koko-moshi/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...UNIV_LIST.map((u) => ({
      url: `${base}/learn/daigaku-moshi/${u.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...KAKOMON.map((e) => ({
      url: `${base}/learn/kakomon/${e.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    // 季節の流入づくり（2026-12-19）：まとめ・一問一答・プリント・冬休みの計画・あと何日・県別ガイド・英検ライティング
    ...(SEASON_PUBLIC
      ? [
          { url: `${base}/learn/oshogatsu`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
          { url: `${base}/learn/hogosha`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
          ...TOKI_GRADES.map((g) => ({ url: `${base}${shukudaiHref(g.key)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
          ...SUGOROKU_KEYS.map((k) => ({ url: `${base}${sugorokuHref(k)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
          ...(GAKUNENMATSU_PUBLIC
            ? [
                { url: `${base}${MATSU_HOME}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
                ...MATSU_KEYS.flatMap((k) => [
                  { url: `${base}${matsuHref(k)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
                  { url: `${base}${matsuPrintHref(k)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
                ]),
              ]
            : []),
          { url: `${base}${TOKI_HOME}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
          ...TOKI_GRADES.map((g) => ({ url: `${base}${tokiHref(g.key)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
          ...["/learn/matome", "/learn/worksheet", "/learn/fuyu", "/learn/ato-nannichi", "/learn/eiken-writing", "/learn/hyakunin-isshu", "/learn/hyakunin-isshu/kimariji", "/learn/himekuri", "/learn/sengen"].map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
          ...MATOME_SETS.flatMap((s) => [
            { url: `${base}/learn/matome/${s.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
            { url: `${base}/learn/matome/${s.id}/test`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 },
            { url: `${base}/learn/worksheet/set/${s.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
          ]),
          { url: `${base}/learn/kyotsu-chokuzen`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
          ...KYOTSU_SUBJECTS.map((s) => ({ url: `${base}/learn/kyotsu-chokuzen/${s.key}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
          { url: `${base}/learn/nyushi-matome`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
          ...NYUSHI_SUBJECTS.map((s) => ({ url: `${base}/learn/nyushi-matome/${s.key}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
          { url: `${base}/learn/gakunen`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
          ...GAKUNEN_GRADES.flatMap((g) => [
            { url: `${base}/learn/gakunen/${g.key}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
            { url: `${base}/learn/gakunen/${g.key}/test`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
          ]),
          { url: `${base}${HT_HOME}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
          ...HT_RANGES.map((r) => ({ url: `${base}${htRangeHref(r.key)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
          { url: `${base}/learn/test-maker`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
          ...TESTMAKER_KEYS.map((key) => ({ url: `${base}/learn/test-maker/${key}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
          { url: `${base}/learn/jigaku`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
          ...JIGAKU_GRADES.map((g) => ({ url: `${base}/learn/jigaku/${g.key}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
          { url: `${base}/learn/yogo`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 },
          ...yogoSets().map((s) => ({ url: `${base}/learn/yogo/${s.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
          ...yogoSets().map((s) => ({ url: `${base}/learn/yogo/${s.id}/cards`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
          ...LECTURES.map((l) => ({ url: `${base}/learn/worksheet/${l.unit}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
        ]
      : []),
    ...(KOKO_PUBLIC
      ? [
          { url: `${base}/learn/koko-guide`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
          ...KOKO_GUIDES.map((g) => ({ url: `${base}/learn/koko-guide/${g.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
        ]
      : []),
    ...UNIT_MOSHI_IDS.map((u) => ({
      url: `${base}/learn/moshi/${u}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // 選ばれる力の図解の教科書（小論文・面接・総合型選抜）。書いた単元だけ
    {
      url: `${base}/learn/apply/lec`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...APL_LECTURES.map((l) => ({
      url: `${base}/learn/apply/lec/${l.unit}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // ゼロワンOSユース版（起業の棚）。カード・ボード・アセット・演習は個人の画面なので入れない
    {
      url: `${base}/learn/unizeb`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${base}/learn/unizeb/shiryo`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    ...UZ_LECTURES.map((l) => ({
      url: `${base}/learn/unizeb/lec/${l.unit.replace(/^unizeb-/, "")}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...UZ_DEN.map((d) => ({
      url: `${base}/learn/unizeb/den/${d.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...UZ_CASES.map((c) => ({
      url: `${base}/learn/unizeb/case/${c.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...UZ_EP.map((e) => ({
      url: `${base}/learn/unizeb/ep/${e.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...UZ_ENSHU.map((e) => ({
      url: `${base}/learn/unizeb/enshu/${e.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...KYOKA.map((k) => ({
      url: `${base}/learn/kyoka/${k.key}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...TERM_SET_KEYS.map((k) => ({
      url: `${base}/learn/${k}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...Object.values(DRILL_SETS).flatMap((s) => [
      {
        url: `${base}/learn/${s.key}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      },
      ...s.units.map((u) => ({
        url: `${base}/learn/${s.key}/${u.unit}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ]),
    {
      url: `${base}/learn/kotowaza`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/kobun-tango`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/chu-tango`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/jukugo`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/learn/kousuu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...KOUSUU_STEPS.map((st) => ({
      url: `${base}/learn/kousuu/${st.no}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${base}/learn/sansu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...SANSU_STEPS.map((st) => ({
      url: `${base}/learn/sansu/${st.no}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${base}/learn/eitango`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/learn/eitango/kitaeru`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...WORD_STAGES.filter((s) => s.open).map((s) => ({
      url: `${base}/learn/eitango/${s.no}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...BOOKS.map((b) => ({
      url: `${base}/learn/library/${b.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    {
      url: `${base}/learn/shiboriyusho`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...SHIBORIYUSHO.cards
      .filter((c) => !isLockedCard(SHIBORIYUSHO, c))
      .map((c) => ({
        url: `${base}/learn/shiboriyusho/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${base}/learn/mensetsu`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...MENSETSU.cards
      .filter((c) => !isLockedCard(MENSETSU, c))
      .map((c) => ({
        url: `${base}/learn/mensetsu/${c.no}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ...["shiboriyu", "tensakun", "mensatsu"].map((k) => ({
      url: `${base}/tutorial/${k}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${base}/guide/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    {
      url: `${base}/legal/tokushoho`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
