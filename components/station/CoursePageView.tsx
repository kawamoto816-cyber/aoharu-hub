import type { ReactNode } from "react";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";
import { TrackedLink } from "@/components/TrackedLink";
import { Course } from "@/components/station/Course";
import { CourseTabs } from "@/components/station/CourseTabs";
import { StationShell } from "@/components/station/StationShell";
import { examPlayHref } from "@/lib/exam";
import { UNIV_EXAMS } from "@/lib/exam/univ";
import { hasUnitMoshi, unitMoshiHref, unitView } from "@/lib/moshi/unit";
import { todayJst, type CourseSubject, type CourseUniv, type UnitInfo } from "@/lib/station/course";
import { COURSES, type CourseKind } from "@/lib/station/course-kinds";
import { courseSubjects } from "@/lib/station/course-server";
import { jishuNow } from "@/lib/station/preview";
import { paidWatch } from "@/lib/station/paid";

/** 有料の見守り（公開の前＝見守りコース／アオハル プラスルームの公開のあと＝プラスルームの「見守りの設定」） */
const PAID_WATCH = paidWatch();

// 直前コース4ページ（共通テスト・大学入試・公立高校入試・私立高校入試）の中身（2026-12-28 に、4つの page.tsx から1つにまとめた）。
//   top=false … いままでの形（文と見た目は変えていない）：注意書き → 駅のメニュー → コースの切りかえ → 題と説明 → コース
//   top=true  … 新しい最初の画面（じゅんさん OK の提案）：題 →「あと何日・無料の1歩・有料の線」（Course の中の CourseTop）→ コース → 説明 → ほかのコース → 駅のメニュー
// 切りかえは lib/toc/flags.ts の TOC_LIVE.courseTop。確認用は /station/course/v2/<kind>（noindex）。
// 値段・期限は lib/station/course-kinds.ts。題名・説明文（metadata）は、それぞれの page.tsx に置いたまま。

const sum = (xs: { points: number }[]) => xs.reduce((a, x) => a + x.points, 0);

/** 大学入試：大学と科目は、大学別模試（lib/exam/univ）の型から作る。型が増えると、えらべる大学も自動で増える */
function daigakuData(): { univs: CourseUniv[]; units: Record<string, UnitInfo> } {
  const byUniv = new Map<string, CourseUniv>();
  const units: Record<string, UnitInfo> = {};
  for (const u of UNIV_EXAMS) {
    if (!u) continue;
    const c = byUniv.get(u.univ) ?? { univ: u.univ, tier: u.tier, subjects: [] };
    c.subjects.push({ key: u.key, kamoku: u.kamoku, minutes: u.minutes, total: sum(u.sections), play: examPlayHref("daigaku", { subject: u.key }) });
    byUniv.set(u.univ, c);
    for (const p of u.pool)
      for (const q of p.section.questions) {
        const id = q.unit ?? p.unit;
        if (units[id]) continue;
        const v = unitView(id);
        units[id] = { name: v.name, ...(hasUnitMoshi(id) ? { moshi: unitMoshiHref(id) } : {}) };
      }
  }
  // 一覧は 国公立 → 早慶上智 → MARCH → 関関同立 の順（2次の受験生がいちばん多く使うので国公立を先に）
  const order = ["国公立", "早慶上智", "MARCH", "学習院・東京理科", "関関同立", "産近甲龍・日東駒専など", "私立の医・薬系"];
  const univs = [...byUniv.values()].sort((a, b) => order.indexOf(a.tier ?? "") - order.indexOf(b.tier ?? ""));
  return { univs, units };
}

const MODE = { kyotsu: "kyotsu", koko: "koritsu", shikoko: "shiritsu" } as const;

/**
 * アオハル プラスルームの公開のあと：直前コースは、プラスルームにまとめた。注意書きの「2週目からの伴走だけが有料（4,980円…）です。」を、値段の無い文に入れかえる。
 * （公開の前は、そのまま返す）
 */
function movedNotice(notice: string): string {
  if (!TOC_LIVE.plusRoom) return notice;
  return notice.replace(/2週目からの伴走だけが有料（[^）]*）です。/, `2週目からの伴走は、「${PLUS.full}」のとびらが開いていると使えます。`);
}

const TEXT: Record<CourseKind, { here: string; eyebrow: string; h1: string; notice: string; intro: string }> = {
  daigaku: {
    here: "大学入試 直前コース",
    eyebrow: "直前コース・高校生向け",
    h1: "大学入試 直前コース（国公立2次・私大）",
    notice: "模試・授業・さかのぼりは無料です。診断・作戦表・最初の1週間の計画も無料で、2週目からの伴走だけが有料（4,980円・1回払い。1回のお申し込みで、どの大学にも切りかえて使えます）です。計画と模試の結果はこのブラウザに残るので、同じ端末・同じブラウザで続けてください。",
    intro: "志望校をえらび、その大学の出題形式に寄せた大学別模試（オリジナル問題）で診断して、目標まであと何点・どの大問・どの単元かを作戦表にします。試験日から逆算して、最初の1週間の計画まで無料で作れます。2週目からは、毎週の診断に合わせて計画を作り直します。",
  },
  kyotsu: {
    here: "共通テスト 直前コース",
    eyebrow: "直前コース・高校生向け",
    h1: "共通テスト 直前コース",
    notice: "模試・授業・さかのぼりは無料です。診断・作戦表・最初の1週間の計画も無料で、2週目からの伴走だけが有料（4,980円・1回払い）です。計画と模試の結果はこのブラウザに残るので、同じ端末・同じブラウザで続けてください。",
    intro: "受ける科目をえらび、共通テスト模試（マーク式・オリジナル問題）で診断して、目標まであと何点・どの大問・どの単元かを作戦表にします。試験日から逆算して、最初の1週間の計画まで無料で作れます。2週目からは、毎週の診断に合わせて計画を作り直します。",
  },
  koko: {
    here: "公立高校入試 直前コース",
    eyebrow: "直前コース・中学3年生向け",
    h1: "公立高校入試 直前コース",
    notice: "模試・授業・さかのぼりは無料です。診断・作戦表・最初の1週間の計画も無料で、2週目からの伴走だけが有料（4,980円・1回払い）です。計画と模試の結果はこのブラウザに残るので、同じ端末・同じブラウザで続けてください。",
    intro: "入試の日を入れ、公立高校入試模試（5教科・各50分・オリジナル問題）で診断して、目標まであと何点・どの大問・どの単元かを作戦表にします。入試の日から逆算して、最初の1週間の計画まで無料で作れます。2週目からは、毎週の診断に合わせて計画を作り直します。",
  },
  shikoko: {
    here: "私立高校入試 直前コース",
    eyebrow: "直前コース・中学3年生向け",
    h1: "私立高校入試 直前コース",
    notice: "模試・授業・さかのぼりは無料です。診断・作戦表・最初の1週間の計画も無料で、2週目からの伴走だけが有料（4,980円・1回払い）です。計画と模試の結果はこのブラウザに残るので、同じ端末・同じブラウザで続けてください。",
    intro: "入試の日と受ける教科（国語・数学・英語の3教科、または5教科）をえらび、私立入試型の模試（中学の全範囲・各50分・標準〜発展を多めにしたオリジナル問題）で診断して、目標まであと何点・どの大問・どの単元かを作戦表にします。入試の日から逆算して、最初の1週間の計画まで無料で作れます。2週目からは、毎週の診断に合わせて計画を作り直します。特定の学校の入試を再現するものではないので、志望校の出題の傾向は募集要項や学校の先生に確かめてください。",
  },
};

export function CoursePageView({ kind, top }: { kind: CourseKind; top: boolean }) {
  const def = COURSES[kind];
  const t = TEXT[kind];
  let univs: CourseUniv[] = [];
  let pool: CourseSubject[] = [];
  let units: Record<string, UnitInfo>;
  if (kind === "daigaku") ({ univs, units } = daigakuData());
  else ({ pool, units } = courseSubjects(MODE[kind]));

  const intro: ReactNode =
    kind === "daigaku" ? (
      <>
        {t.intro}いま選べるのは、国公立{univs.filter((x) => x.tier === "国公立").length}大学と、早慶上智・MARCH・関関同立などの私立{univs.filter((x) => x.tier !== "国公立").length}大学です。
      </>
    ) : (
      t.intro
    );
  // 公立高校入試のページにだけある、保護者の方あての1行（ラーニングトレイン）。
  // 新しい名前（アオハル自習室。スイッチが入っているか、確認用の /station/v2/course/koko で開いたとき）では、見守りコースのご案内（保護者の方のページ）へ。値段は、そのページに書く。
  const forParent =
    kind !== "koko" ? null : jishuNow() ? (
      <p className="m-0 mt-5 rounded-[12px] border-[1.5px] border-dashed border-[#5A5D73] bg-white px-4 py-3 text-[13px] leading-relaxed text-[#3A3D55]">
        保護者の方へ：計画どおりに机に向かう時間をつくるために、決めた時刻の入室と学習の記録がメールで届く{PAID_WATCH.label}があります（人は同席しません{PAID_WATCH.closed ? "。お申し込みの受付は、準備中です" : ""}）。
        <TrackedLink href={PAID_WATCH.href} event="jishu_cta_click" params={{ to: PAID_WATCH.to, place: "course_koko" }} className="ml-1 font-black text-[#1533B8]">{PAID_WATCH.guide}を見る →</TrackedLink>
      </p>
    ) : (
      <p className="m-0 mt-5 rounded-[12px] border-[1.5px] border-dashed border-[#5A5D73] bg-white px-4 py-3 text-[13px] leading-relaxed text-[#3A3D55]">
        保護者の方へ：計画どおりに机に向かう時間をつくる、見守りつきのオンライン自習便があります。
        <TrackedLink href="/station" event="bin_link_click" params={{ location: "course_koko" }} className="ml-1 font-black text-[#1533B8]">アオハル ラーニングトレインを見る →</TrackedLink>
      </p>
    );
  const course = <Course def={def} univs={univs} pool={pool} units={units} serverToday={todayJst()} top={top} />;

  if (!top)
    return (
      <StationShell
        here={t.here}
        notice={
          <p className="m-0 mb-3 rounded-[10px] border border-[#C9C7BD] bg-white px-3 py-2 text-[12px] font-bold leading-relaxed text-[#3A3D55]">
            {movedNotice(t.notice)}
          </p>
        }
      >
        <CourseTabs here={kind} />
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">{t.eyebrow}</p>
        <h1 className="m-0 mt-1 text-[26px] font-black">{t.h1}</h1>
        <p className="m-0 mt-1 max-w-[760px] text-[14px] leading-relaxed text-[#3A3D55]">{intro}</p>
        <div className="mt-4">{course}</div>
        {forParent}
      </StationShell>
    );

  return (
    <StationShell here={t.here} navBelow>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">{t.eyebrow}</p>
      <h1 className="m-0 mt-1 text-[24px] font-black leading-snug sm:text-[26px]">{t.h1}</h1>
      <div className="mt-3">{course}</div>
      <section aria-labelledby="course-about" className="mt-6">
        <h2 id="course-about" className="m-0 text-[16px] font-black">
          このコースについて
        </h2>
        <p className="m-0 mt-1 max-w-[760px] text-[14px] leading-relaxed text-[#3A3D55]">{intro}</p>
      </section>
      {forParent}
      <section aria-labelledby="course-others" className="mt-6">
        <h2 id="course-others" className="m-0 mb-2 text-[16px] font-black">
          ほかの直前コース
        </h2>
        <CourseTabs here={kind} />
      </section>
    </StationShell>
  );
}
