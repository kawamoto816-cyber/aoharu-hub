import Link from "next/link";
import { CourseCarry, CourseNext, CourseStarted } from "@/components/juku/CourseCheck";
import { KadaiToday } from "@/components/juku/KadaiToday";
import { UnitPicker } from "@/components/learn/UnitPicker";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { AIS, COURSE_NAME, COURSE_TOTAL, SOGO_TELL, SOGO_TOTAL, type AiKey } from "@/lib/juku/course";
import { courseTitles } from "@/lib/juku/course-topics";
import { KOKO_NAME, KOKO_TOTAL, kokoTitles } from "@/lib/juku/koko-course";
import { KOU_ON } from "@/lib/juku/kou";
import { KYOTSU_NAME, KYOTSU_TOTAL, kyotsuTitles } from "@/lib/juku/kyotsu-course";
import { PICKER_GRADES, pickerData } from "@/lib/learn/picker";
import type { StudentKadai } from "@/lib/team-pass/kadai";
import { coversKyoka, coversSogo, type SeatRole } from "@/lib/team-pass/seats";

// 塾・教室の生徒のホーム（/juku/home）の中身（2026-12-26）。
// 招待コードを入れた生徒が、ここだけ開けば「きょうすること」に行けるようにする。
// 決まり：料金・有料プランの話は書かない（生徒あてに有料を勧めない）。先生用のメニューも出さない。合格・成績は約束しない。
// 教室版の席（2026-12-27）：教科の席の人には教科の学習だけ、総合型選抜の席の人には総合型選抜コースとAIだけを出す。席の名前や料金は書かない。

export type JukuHomeState =
  | { kind: "guest" }
  | { kind: "nocode" }
  /** 利用権を読めなかったとき（何も出さない） */
  | { kind: "unknown" }
  | { kind: "member"; org: string; until: string; ended: boolean; seat: SeatRole; /** コースの名簿に入っている人か（コースの席・席の種類がないコード） */ course?: boolean; /** 先生からの課題 */ kadai?: StudentKadai[] };

const sec = "mx-auto max-w-3xl px-4 pb-8";
const h2 = "m-0 text-[20px] font-black leading-snug";
const card = "mt-3 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B]";
const sub = "inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2";

const MAIN_AI: { key: AiKey; what: string }[] = [
  { key: "tensakun", what: "志望理由書・小論文を出して、採点と直し方を受け取る" },
  { key: "mensatsu", what: "AIの面接官と、面接の練習をする" },
  { key: "shiboriyu", what: "質問に答えて、志望理由書の材料と構成をつくる" },
];

const KYOKA_LINKS: { label: string; href: string }[] = [
  { label: "学年ごとの総復習（まとめテスト）", href: "/learn/gakunen" },
  { label: "さかのぼり（前の学年の、どこにもどるか）", href: "/learn/sakanobori" },
  { label: "音声で進む授業の一覧", href: "/learn/jugyo" },
  { label: "全部の単元（教科の地図）", href: "/learn/school" },
];

export function JukuHomeView({ state }: { state: JukuHomeState }) {
  const org = state.kind === "member" && state.org ? state.org : "";
  // 席が分かっている人だけ、出すものをしぼる。ログイン前・コードなしの人には、全部を見せる
  const seat = state.kind === "member" && !state.ended ? state.seat : "both";
  const sogo = coversSogo(seat);
  const kyoka = coversKyoka(seat);
  // コースの印が先生に届く人か。ログイン前・コードなしの人には、届く場合の文を見せておく（書きすぎるほうが安全）
  const inCourse = state.kind === "member" && !state.ended ? !!state.course : true;
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室の生徒のページ</p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">{org ? `${org} のホーム` : "塾・教室のホーム"}</h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">きょうすることを、ここからえらびます。まよったら、先生に聞いてください。</p>

        {state.kind === "member" && !state.ended && (
          <p className="m-0 mt-3 inline-block rounded-full border-[1.5px] border-[#15172B] bg-[#E7F6EC] px-3 py-1.5 text-[13px] font-bold">
            招待コードが入っています（{state.until}まで）
          </p>
        )}
        {state.kind === "member" && state.ended && (
          <p className="m-0 mt-3 rounded-[14px] border-[1.5px] border-[#B42318] bg-white p-3 text-[13.5px] font-bold leading-relaxed text-[#B42318]">
            招待コードの期限が切れています（{state.until}まで）。続けて使うときは、先生に聞いてください。
          </p>
        )}
        {state.kind === "nocode" && (
          <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-3">
            <p className="m-0 text-[14px] font-black">このアカウントには、招待コードが入っていません</p>
            <p className="m-0 mt-0.5 text-[13px] leading-relaxed">
              先生から受け取ったコードを入れると、学習のようすが先生に届くようになります。前に入れたコードの期限が切れたときは、先生に聞いてください。
            </p>
            <Link href="/juku/code" className="mt-2 inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-5 text-[14px] font-black text-white no-underline">
              招待コードを入れる
            </Link>
          </div>
        )}
        {state.kind === "guest" && (
          <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] p-3">
            <p className="m-0 text-[14px] font-black">はじめに、ログインしてください</p>
            <p className="m-0 mt-0.5 text-[13px] leading-relaxed">ログインして使うと、学習のようすが先生に届きます。はじめての人は、登録してから、先生に受け取った招待コードを入れます。</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <SmartSignUpButton
                redirectUrl="/juku/home"
                analyticsLocation="juku_home"
                className="inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-5 text-[14px] font-black text-white"
              >
                ログイン・登録する
              </SmartSignUpButton>
              <Link
                href="/juku/code"
                className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-5 text-[14px] font-black text-[#15172B] no-underline"
              >
                招待コードを入れる
              </Link>
            </div>
          </div>
        )}
      </section>

      {state.kind === "member" && !state.ended && !!state.kadai?.length && <KadaiToday list={state.kadai} />}

      {sogo && (
      <section id="sogo" className={`${sec} scroll-mt-4`}>
        <h2 className={h2}>
          {COURSE_NAME}{" "}
          <span className="text-[14px] font-bold text-[#3A3D55]">
            幹{SOGO_TOTAL}回＋枝{COURSE_TOTAL - SOGO_TOTAL}回
          </span>
        </h2>
        <div className={card}>
          <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55]">
            志望理由書・小論文・面接の準備を、1回ずつ進めます。毎回「学ぶ → AIで試す → 先生と確かめる」の順です。どの回をやるかは、先生が入試方式に合わせて決めます。
          </p>
          <div className="mt-3">
            <CourseNext sessions={courseTitles()} base="/juku/home/sogo" />
          </div>
          <CourseCarry />
          <Link href="/juku/home/sogo" className={sub}>
            回の一覧を見る →
          </Link>
        </div>
      </section>
      )}

      {/* 公立高校対策コース（2027-01-02）。教科の記録が出る席の人に出す。始めていない人には、1行の入口だけ（中学3年生むけのため） */}
      {kyoka && (
      <section id="koko" className={`${sec} scroll-mt-4`}>
        <CourseStarted
          course="koko"
          fallback={
            <Link href="/juku/home/koko" className="flex min-h-[56px] items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
              <span>
                {KOKO_NAME}
                <span className="ml-2 text-[12.5px] font-bold text-[#3A3D55]">中学3年生むけ・全{KOKO_TOTAL}回</span>
              </span>
              <span aria-hidden="true" className="flex-none text-[#1533B8]">
                →
              </span>
            </Link>
          }
        >
          <h2 className={h2}>
            {KOKO_NAME} <span className="text-[14px] font-bold text-[#3A3D55]">全{KOKO_TOTAL}回</span>
          </h2>
          <div className={card}>
            <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55]">公立高校の入試にむけて、模試・単元・過去問を、1回ずつ進めます。どの回をやるかは、先生が入試の日に合わせて決めます。</p>
            <div className="mt-3">
              <CourseNext sessions={kokoTitles()} base="/juku/home/koko" course="koko" />
            </div>
            <CourseCarry course="koko" />
            <Link href="/juku/home/koko" className={sub}>
              回の一覧を見る →
            </Link>
          </div>
        </CourseStarted>
      </section>
      )}

      {/* 共通テスト対策コース（2027-01-02）。公立高校と同じ出し方。始めていない人には、1行の入口だけ（高校生むけのため） */}
      {kyoka && (
      <section id="kyotsu" className={`${sec} scroll-mt-4`}>
        <CourseStarted
          course="kyotsu"
          fallback={
            <Link href="/juku/home/kyotsu" className="flex min-h-[56px] items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-2 text-[14.5px] font-black text-[#15172B] no-underline">
              <span>
                {KYOTSU_NAME}
                <span className="ml-2 text-[12.5px] font-bold text-[#3A3D55]">高校生むけ・全{KYOTSU_TOTAL}回</span>
              </span>
              <span aria-hidden="true" className="flex-none text-[#1533B8]">
                →
              </span>
            </Link>
          }
        >
          <h2 className={h2}>
            {KYOTSU_NAME} <span className="text-[14px] font-bold text-[#3A3D55]">全{KYOTSU_TOTAL}回</span>
          </h2>
          <div className={card}>
            <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55]">大学入学共通テストにむけて、模試・単元・過去問を、1回ずつ進めます。どの回をやるかは、先生が試験の日に合わせて決めます。</p>
            <div className="mt-3">
              <CourseNext sessions={kyotsuTitles()} base="/juku/home/kyotsu" course="kyotsu" />
            </div>
            <CourseCarry course="kyotsu" />
            <Link href="/juku/home/kyotsu" className={sub}>
              回の一覧を見る →
            </Link>
          </div>
        </CourseStarted>
      </section>
      )}

      {kyoka && (
      <section id="kyoka" className={`${sec} scroll-mt-4`}>
        <h2 className={h2}>
          教科の学習 <span className="text-[14px] font-bold text-[#3A3D55]">5教科・小学校〜高校</span>
        </h2>
        <div className={card}>
          <p className="m-0 text-[13.5px] leading-relaxed text-[#3A3D55]">先生と決めた単元を、「授業 → 練習 → 単元模試」の順に進めます。家でも、同じアカウントで続きができます。</p>
          <div className="mt-3 rounded-[16px] bg-[#1533B8] p-2">
            <UnitPicker entries={pickerData()} grades={PICKER_GRADES} title="先生と決めた単元を、ここからえらぶ" />
          </div>
          <ul className="m-0 mt-2 grid list-none gap-x-5 p-0 sm:grid-cols-2">
            {KYOKA_LINKS.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className={sub}>
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {sogo && (
      <section id="ai" className={`${sec} scroll-mt-4`}>
        <h2 className={h2}>よく使うAI</h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {MAIN_AI.map((x) => (
            <li key={x.key}>
              <a
                href={AIS[x.key].url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full min-h-[64px] flex-col rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3 text-[#15172B] no-underline"
              >
                <span className="text-[16px] font-black">{AIS[x.key].name} ↗</span>
                <span className="mt-0.5 text-[12.5px] leading-relaxed text-[#3A3D55]">{x.what}</span>
              </a>
            </li>
          ))}
        </ul>
        <details className="mt-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[14px] font-black text-[#1533B8]">11のAIを、ぜんぶ見る</summary>
          <ul className="m-0 mt-1 grid list-none gap-1 p-0">
            {(Object.keys(AIS) as AiKey[]).map((k) => (
              <li key={k} className="border-t border-[#E4E2D8] py-1.5">
                <a href={AIS[k].url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-[14.5px] font-black text-[#1533B8] underline underline-offset-2">
                  {AIS[k].name} ↗
                </a>
                <span className="block text-[12.5px] leading-relaxed text-[#3A3D55]">{AIS[k].does}</span>
              </li>
            ))}
          </ul>
        </details>
      </section>
      )}

      <section className="mx-auto max-w-3xl px-4 pb-14">
        {sogo ? (
          <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
            <h2 className="m-0 text-[16px] font-black">使うときの約束</h2>
            <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
              {SOGO_TELL.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
            <h2 className="m-0 text-[16px] font-black">使うときの約束</h2>
            <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
              <li>ログインしてから学ぶ（ログインしないと、学習のようすが先生に届きません）</li>
              <li>名前・住所・電話番号は、入力しない</li>
            </ul>
          </div>
        )}
        {!kyoka && (
          <Link href="/learn/school" className={sub}>
            教科の単元をさがす（教科の地図）→
          </Link>
        )}
        <p className="mt-4 text-[12.5px] leading-relaxed text-[#5A5D73]">
          先生に見えるのは、あなたが決めた名前と、学習のようす（
          {[
            sogo ? `添削・面接練習・AIを使った日と回数${inCourse ? "、コースの回が終わった印と、先生がつけたチェック" : ""}` : "教科のAIを使った日と回数",
            ...(kyoka ? ["単元ごとの解いた数と正解の割合、単元模試・模試の得点、課題ができたかどうか"] : []),
          ].join("、")}
          ）です。書いた文章の中身{KOU_ON && inCourse ? "（自分で「先生に見せる」を押したものは、のぞきます）" : ""}、{sogo ? "自己分析のAIで話したこと、" : ""}メールアドレスは、先生には見えません。
        </p>
      </section>
    </main>
  );
}
