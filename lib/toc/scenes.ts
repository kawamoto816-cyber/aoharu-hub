import { seasonPrice, yen, SEASON_ENDS_LABEL } from "@/lib/aoharu-entitlements/config/season-price";
import { COURSE_PRICE_JPY, COURSES, KYOTSU_EXAM_DAY, type CourseKind } from "@/lib/station/course-kinds";
import { NEXT } from "@/lib/station/gakushubin";
import { JISHU } from "@/lib/station/brand";
import { MIMAMORI, mimamoriMoved } from "@/lib/station/mimamori";
import { PLUS } from "@/lib/plus/config";
import { TOC_LIVE } from "@/lib/toc/flags";

// ToC（生徒・保護者）に見せる「お金がかかる場面」（2026-12-28。じゅんさん OK）。
//
// 1つの文（どの入口でも、ここから始める）：
//   「小・中・高の授業とテストは、無料。お金がかかるのは、受験の書類・面接と、入試直前の伴走など一部だけ。」
//
// 場面カードは5段で書く：①いつ・だれ ②無料でここまで ③有料でここから ④いくら・いつまで ⑤だれが払う。
//   生徒の面（face="student"）には ①② だけ。値段は出さず「くわしくは、おうちの人のページに」と書く。
//   保護者の面（face="parent"）には5段すべて。
//   「受験の書類と面接」は、高校生・大学生・社会人が自分で払えるので、いままでどおり本人にも値段を見せる。
//
// 値段・期限は、もとの定義から読む（ここに数字を書かない）：
//   直前コース lib/station/course-kinds.ts ／ 受験シーズンパス season-price.ts ／ ラーニングトレイン lib/station/gakushubin.ts
//   アオハル自習室の見守りコース lib/station/mimamori.ts（名前は lib/station/brand.ts）
//   1通分の添削 300円は lib/tensaku/ticket.ts（サーバー専用なので読めない。下の TICKET_JPY と同じ値かをテストで確かめる）
//   Pro 月980円は components/PricingTable.tsx と同じ。
// 画面（クライアント）とサーバーの両方から読めるように、ここは純粋な値だけにする。

export const TOC_LINE = "小・中・高の授業とテストは、無料。お金がかかるのは、受験の書類・面接と、入試直前の伴走など一部だけ。";

export const TICKET_JPY = 300;
export const PRO_JPY = 980;
/** 受験シーズンパスを売る最後の日（components/billing/SeasonPassPage.tsx の SEASON_PASS_ENDS_AT と同じ） */
export const SEASON_ENDS_AT = "2027-03-31T23:59:59+09:00";

export type Grade = "sho" | "chu" | "ko";
export const GRADES: { key: Grade; label: string }[] = [
  { key: "sho", label: "小学生" },
  { key: "chu", label: "中学生" },
  { key: "ko", label: "高校生" },
];
export const isGrade = (v: unknown): v is Grade => v === "sho" || v === "chu" || v === "ko";

/** 単元id（e-・j-・h-）、学年の key（sho5・chu1・ko や e5・j1・h。学年末は matsu-sho5）、まとめの level（sho・chu・ko）から、学年を引く */
export function gradeOfKey(key: string): Grade | undefined {
  const k = key.replace(/^matsu-/, "");
  if (k.startsWith("sho") || /^e(-|\d)/.test(k)) return "sho";
  if (k.startsWith("chu") || /^j(-|\d)/.test(k)) return "chu";
  if (k.startsWith("ko") || /^h(-|$)/.test(k)) return "ko";
  return undefined;
}

export type SceneKey = "docs" | "nyushi-ko" | "nyushi-chu" | "nyushi" | "train" | "jishu";

/** 場面の出し方。jishu：見守りつきの自習を、新しい名前（アオハル自習室）で出すか。何も渡さなければ、スイッチ（TOC_LIVE.jishushitsu）のとおり */
export interface SceneOpt {
  jishu?: boolean;
}

export interface SceneOption {
  /** 何を買うか（申し込みのボタンを出すときに使う） */
  id: "ticket" | "pro" | "season";
  /** 場面の言い方（この1通だけ／今月は何度でも…） */
  name: string;
  price: string;
  note: string;
}

export interface Scene {
  key: SceneKey;
  grades: Grade[];
  /** ① いつ・だれ（入試の日が決まっているものは「あと何日」も） */
  when: string;
  title: string;
  /** 生徒の面に出す題（有料の中身を題にしない）。なければ title */
  studentTitle?: string;
  /** 生徒の面のいちばん下に出す1行（値段は書かない） */
  studentNote?: string;
  /** ② 無料でここまで */
  free: string;
  /** 無料の1歩（生徒の面のボタン。保護者の面では「お子さんの画面を見る」） */
  step: { label: string; href: string };
  /** ③ 有料でここから。募集していないときは null */
  paid: string | null;
  /** ④ いくら */
  price: string | null;
  /** ④ いつまで・自動更新 */
  terms: string | null;
  /** えらび方がいくつかあるとき（受験の書類と面接） */
  options?: SceneOption[];
  /** ⑤ だれが払う */
  payer: string | null;
  /** 募集していないときの文 */
  closed?: string;
  /** 保護者の面の「くわしく」 */
  more: { label: string; href: string };
}

const DAY = 86_400_000;
/** その日（YYYY-MM-DD・日本時間）まで、きょうから何日か（過ぎていれば負の数） */
export function daysLeftJst(day: string, now: number = Date.now()): number {
  const today = Math.floor((now + 9 * 3_600_000) / DAY);
  return Math.floor(Date.parse(`${day}T00:00:00Z`) / DAY) - today;
}
const md = (day: string) => `${Number(day.slice(5, 7))}月${Number(day.slice(8, 10))}日`;
/** アオハル プラスルームの公開のあと：直前コースは、プラスルームにまとめた（2026-12-31 決定。値段・払い方・案内の先を入れかえる） */
const MOVED: boolean = TOC_LIVE.plusRoom;
const STUDENT_NOTE = MOVED ? `2週目からの伴走は、${PLUS.name}のとびらが開いていると使えます。` : "2週目からの伴走は有料です。くわしくは、おうちの人のページに書いています。";
/** まとめたあとの、④いくら・いつまで・⑤だれが払う・くわしく */
const PLUS_TERMS = {
  price: `月${yen(PLUS.price.monthly)}円（${PLUS.full}にふくまれます）`,
  terms: `税込。毎月自動で更新・いつでも解約できます。1年パス ${yen(PLUS.price.year)}円（1回払い・自動更新なし）もあります。はじめの${PLUS.trialDays}日は、お試しです`,
  payer: "保護者の方（お申し込みは、保護者の方のページから）",
  more: { label: `${PLUS.full}について`, href: PLUS.parentPath },
};

/**
 * 見守りつきの自習（アオハル自習室）。小学生〜高校生。
 * 無料＝自由席、有料＝見守りコース（月額・自動更新）。申し込みを受けつける前（MIMAMORI.open が false）は「準備中」と書く。
 */
export function jishuScene(): Scene {
  // アオハル プラスルームの公開のあと：見守りコースは、プラスルームの「見守りの設定」にまとめた（2026-12-31 決定。lib/station/paid.ts・lib/plus/watch.ts）
  if (mimamoriMoved())
    return {
      key: "jishu",
      grades: ["sho", "chu", "ko"],
      when: "小学生〜高校生・家で自習する時刻を決めたいとき",
      title: "家でできる、見守りつきの自習室",
      studentTitle: `無料の自習室「${JISHU.free}」`,
      studentNote: "おうちの人に記録が届く「見守りの設定」は、おうちの人のページに書いています。",
      free: `「${JISHU.free}」：無料登録で、いつでも入れる自習室。授業・単元模試・プリントも無料（一部の機能は有料）`,
      step: { label: `${JISHU.free}を見る`, href: JISHU.room },
      paid: `${PLUS.full}の「見守りの設定」：決めた時刻に入室したかを記録し、未着のお知らせ・当日の報告を、保護者の方にメールで届けます。月曜の朝には、週のまとめも届きます（人は同席しません）`,
      ...PLUS_TERMS,
    };
  return {
    key: "jishu",
    grades: ["sho", "chu", "ko"],
    when: "小学生〜高校生・家で自習する時刻を決めたいとき",
    title: "家でできる、見守りつきの自習室",
    studentTitle: `無料の自習室「${JISHU.free}」`,
    studentNote: `保護者の方に記録が届く「${JISHU.paid}」は有料です。くわしくは、おうちの人のページに書いています。`,
    free: `「${JISHU.free}」：無料登録で、いつでも入れる自習室。授業・単元模試・プリントも無料（一部の機能は有料）`,
    step: { label: `${JISHU.free}を見る`, href: JISHU.room },
    paid: `「${JISHU.paid}」：決めた時刻に入室したかを記録し、未着のお知らせ・当日の報告・週の報告を、保護者の方にメールで届けます。毎週、図でみる1枚レポートも（人は同席しません）`,
    price: `月額${yen(MIMAMORI.priceJpy)}円`,
    terms: "税込。毎月自動で更新・いつでも解約できます",
    payer: "保護者の方（お申し込みは、保護者の方のページから）",
    closed: MIMAMORI.open ? undefined : `${JISHU.paid}のお申し込みの受付は、準備中です。`,
    more: { label: `${JISHU.paid}について`, href: JISHU.mimamori },
  };
}

/** いま出せる場面。売っている期間をすぎたものは、日付で自動に消える */
export function scenes(now: number = Date.now(), opt: SceneOpt = {}): Scene[] {
  const out: Scene[] = [];
  const onSale = (endsAt: string) => now <= Date.parse(endsAt);

  // 受験の書類と面接
  const sp = seasonPrice(now);
  const options: SceneOption[] = [
    { id: "ticket", name: "この1通だけ", price: `${yen(TICKET_JPY)}円`, note: "書き直したあとの再添削1回つき" },
    { id: "pro", name: "今月は何度でも", price: `月${yen(PRO_JPY)}円`, note: "Pro。面接練習と構成づくりも。いつでも解約できます" },
  ];
  if (onSale(SEASON_ENDS_AT))
    options.push({
      id: "season",
      name: "出願と面接が終わるまで",
      price: `${yen(sp.jpy)}円`,
      note: `受験シーズンパス。${SEASON_ENDS_LABEL}まで全部・1回払い・自動更新なし${sp.early ? `（${sp.earlyLabel}までの早割。通常は${yen(sp.regularJpy)}円）` : ""}`,
    });
  out.push({
    key: "docs",
    grades: ["ko"],
    when: "総合型選抜・学校推薦型選抜の出願の前",
    title: "志望理由書・小論文を、出願まで直す",
    free: "登録なしで3つ指摘。無料登録で、添削 月2本（1本目はすべての指摘）・面接練習 月1回・志望理由書の構成案 月1回",
    step: { label: "書いた文章を貼ってみる", href: "/tensaku" },
    paid: "3本目からの添削と、面接練習・構成づくりを何度でも",
    price: `${yen(TICKET_JPY)}円から`,
    terms: null,
    options,
    payer: "本人、または保護者の方（Pro と受験シーズンパスは、保護者の方が払えるリンクを作って送れます。24時間有効）",
    more: { label: "受験シーズンパスについて", href: "/parents#season" },
  });

  // 入試直前の伴走（直前コース）。高校生：共通テスト・大学入試
  const ko = [COURSES.kyotsu, COURSES.daigaku].filter((c) => c.sale && onSale(c.sale.endsAt));
  if (ko.length) {
    const kyotsu = ko.find((c) => c.kind === "kyotsu");
    const daigaku = ko.find((c) => c.kind === "daigaku");
    // あと何日：共通テスト（日が決まっている）→ 終わったら、国公立の前期日程（例年2月25日から）
    const toKyotsu = kyotsu ? daysLeftJst(KYOTSU_EXAM_DAY, now) : -1;
    const zenkiDay = `${(daigaku ?? kyotsu)!.sale!.endsAt.slice(0, 4)}-02-25`;
    const toZenki = daigaku ? daysLeftJst(zenkiDay, now) : -1;
    const koWhen = toKyotsu >= 0 ? `高校3年生・共通テスト（${md(KYOTSU_EXAM_DAY)}）まで あと${toKyotsu}日` : toZenki >= 0 ? `高校3年生・国公立の前期日程（例年${md(zenkiDay)}から）まで あと${toZenki}日` : "高校3年生・入試の前";
    out.push({
      key: "nyushi-ko",
      grades: ["ko"],
      when: koWhen,
      title: "入試の日まで、計画を毎週作り直す",
      studentTitle: toKyotsu >= 0 ? "共通テストまで、あと何日？" : "入試の日まで、あと何日？",
      studentNote: STUDENT_NOTE,
      free: "模試で診断 → 作戦表 → 最初の1週間の計画",
      step: { label: "模試で診断する", href: (kyotsu ?? daigaku)!.href },
      paid: "2週目からの伴走（毎週の計画の作り直し・週のふり返り・保護者の方に見せる週の報告）",
      price: MOVED ? PLUS_TERMS.price : `${ko.length > 1 ? "各" : ""}${yen(COURSE_PRICE_JPY)}円`,
      terms: MOVED ? PLUS_TERMS.terms : [
        "1回払い・自動更新なし",
        kyotsu ? `共通テストは${kyotsu.sale!.endsLabel}まで` : "",
        daigaku ? `国公立2次・私大は${daigaku.sale!.endsLabel}まで` : "",
      ]
        .filter(Boolean)
        .join("。"),
      payer: MOVED ? PLUS_TERMS.payer : "本人、または保護者の方（保護者の方が払えるリンクを送れます）",
      more: MOVED ? PLUS_TERMS.more : { label: "直前コースについて", href: "/parents#course" },
    });
  }

  // 中学生：公立高校入試・私立高校入試（お申し込みは、保護者の方あてのリンクからだけ）
  const chu = [COURSES.koko, COURSES.shikoko].filter((c) => c.sale && onSale(c.sale.endsAt));
  if (chu.length)
    out.push({
      key: "nyushi-chu",
      grades: ["chu"],
      when: "中学3年生・高校入試の前",
      title: "入試の日まで、計画を毎週作り直す",
      studentTitle: "高校入試まで、あと何日？",
      studentNote: STUDENT_NOTE,
      free: "5教科の模試で診断 → 作戦表 → 最初の1週間の計画",
      step: { label: "入試の日を入れてみる", href: COURSES.koko.href },
      paid: "2週目からの伴走（毎週の計画の作り直し・週のふり返り・保護者の方に見せる週の報告）",
      price: MOVED ? PLUS_TERMS.price : `${chu.length > 1 ? "各" : ""}${yen(COURSE_PRICE_JPY)}円`,
      terms: MOVED ? PLUS_TERMS.terms : `公立高校入試・私立高校入試。1回払い・${chu[0].sale!.endsLabel}まで・自動更新なし`,
      payer: MOVED ? PLUS_TERMS.payer : "保護者の方（お子さんがコースの画面で作る、保護者の方あての支払いリンクから）",
      more: MOVED ? PLUS_TERMS.more : { label: "直前コースについて", href: "/parents#course" },
    });

  // 見守りつきの自習。新しい名前（アオハル自習室）に切りかえたあとは、自由席と見守りコースの場面を出す
  if (opt.jishu ?? TOC_LIVE.jishushitsu) {
    out.push(jishuScene());
    return out;
  }

  // 見守りつきの自習（ラーニングトレイン）。募集を始めるときは、lib/station/gakushubin.ts の NEXT.open と、ここの文をいっしょに直す
  out.push({
    key: "train",
    grades: ["chu"],
    when: `中学生・${NEXT.season}`,
    title: "見守りつきのオンライン自習",
    free: "無料のオンライン自習室「アオハルーム」（無料登録で使えます）",
    step: { label: "無料の自習室を見る", href: "/station/room" },
    paid: null,
    price: null,
    terms: null,
    payer: null,
    closed: `いまは募集していません。次は、無料の体験を${NEXT.trial}に予定しています。`,
    more: { label: "ラーニングトレインの内容", href: "/station" },
  });

  return out;
}

export const scenesFor = (grade: Grade, now: number = Date.now(), opt: SceneOpt = {}): Scene[] => scenes(now, opt).filter((s) => s.grades.includes(grade));

/** いま売っている直前コース */
export function coursesOnSale(now: number = Date.now()): CourseKind[] {
  return (Object.keys(COURSES) as CourseKind[]).filter((k) => COURSES[k].sale && now <= Date.parse(COURSES[k].sale!.endsAt));
}

/** 入試の日まで「あと何日」：共通テスト（日が決まっている）→ 終わったら、国公立の前期日程（例年2月25日から）→ そのあとは null */
export function examCountdown(now: number = Date.now()): { label: string; days: number; href: string } | null {
  const onSale = (endsAt: string) => now <= Date.parse(endsAt);
  const kyotsu = COURSES.kyotsu.sale && onSale(COURSES.kyotsu.sale.endsAt) ? COURSES.kyotsu : null;
  const daigaku = COURSES.daigaku.sale && onSale(COURSES.daigaku.sale.endsAt) ? COURSES.daigaku : null;
  const toKyotsu = kyotsu ? daysLeftJst(KYOTSU_EXAM_DAY, now) : -1;
  if (kyotsu && toKyotsu >= 0) return { label: `共通テスト（${md(KYOTSU_EXAM_DAY)}）まで`, days: toKyotsu, href: kyotsu.href };
  if (daigaku) {
    const zenkiDay = `${daigaku.sale!.endsAt.slice(0, 4)}-02-25`;
    const toZenki = daysLeftJst(zenkiDay, now);
    if (toZenki >= 0) return { label: `国公立の前期日程（例年${md(zenkiDay)}から）まで`, days: toZenki, href: daigaku.href };
  }
  return null;
}

/**
 * 料金を場面で見せるときの3枚（受験の書類と面接／入試直前の伴走／見守りつきの自習）。3枚めは、スイッチの前はラーニングトレイン、あとはアオハル自習室。
 * 直前コースは、売っている4コースを1枚にまとめる（学年ごとに分けて見せるのは scenesFor）。
 */
export function priceScenes(now: number = Date.now(), opt: SceneOpt = {}): Scene[] {
  const all = scenes(now, opt);
  const out: Scene[] = [];
  const docs = all.find((s) => s.key === "docs");
  if (docs) out.push(docs);

  const on = [COURSES.kyotsu, COURSES.daigaku, COURSES.koko, COURSES.shikoko].filter((c) => c.sale && now <= Date.parse(c.sale.endsAt));
  if (on.length) {
    const count = examCountdown(now);
    const kyotsu = on.find((c) => c.kind === "kyotsu");
    const rest = on.filter((c) => c.kind !== "kyotsu");
    const ends = [kyotsu ? `共通テストは${kyotsu.sale!.endsLabel}まで` : "", rest.length ? `${kyotsu ? "ほかは" : ""}${rest[0].sale!.endsLabel}まで` : ""].filter(Boolean).join("、");
    const hasKo = on.some((c) => !c.sale!.parentOnly);
    const hasChu = on.some((c) => c.sale!.parentOnly);
    out.push({
      key: "nyushi",
      grades: ["chu", "ko"],
      when: count ? `${count.label} あと${count.days}日` : "入試の前（高校3年生・中学3年生）",
      title: "入試の日まで、計画を毎週作り直す",
      free: "模試で診断 → 作戦表 → 最初の1週間の計画",
      step: { label: "直前コースを見る", href: (count?.href ?? on[0].href) as string },
      paid: "2週目からの伴走（毎週の計画の作り直し・週のふり返り・保護者の方に見せる週の報告）",
      price: MOVED ? PLUS_TERMS.price : `${on.length > 1 ? "各" : ""}${yen(COURSE_PRICE_JPY)}円`,
      terms: MOVED ? PLUS_TERMS.terms : `${on.map((c) => c.short).join("／")}。1回払い・自動更新なし。${ends}`,
      payer: MOVED ? PLUS_TERMS.payer : [hasKo ? "高校生は本人か保護者の方" : "", hasChu ? "中学生は保護者の方（お子さんが作る、保護者の方あての支払いリンクから）" : ""].filter(Boolean).join("、"),
      more: MOVED ? PLUS_TERMS.more : { label: "直前コースについて", href: "/parents#course" },
    });
  }

  const jishu = all.find((s) => s.key === "train" || s.key === "jishu");
  if (jishu) out.push(jishu);
  return out;
}
