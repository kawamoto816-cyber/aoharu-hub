import { PLUS } from "@/lib/plus/config";
import { yen } from "@/lib/plus/rules";
import { WATCH, watchSamples } from "@/lib/plus/watch";
import { sampleSubject, sampleText } from "@/lib/plus/weekly";
import { FigGoal, FigMail, FigSave, MailMark, StepIcon, type IconName } from "./figures";

// アオハル プラスルームの、保護者の方のページの「図で見せる」部分（2026-12-31 じゅんさんの依頼：文字だらけにしない）。
//   Hero … 何か・いくらか（一言と、値段の札）
//   Figs … できること3つ（図＋短い1文ずつ）
//   Steps … はじめ方（1→2→3）
//   WatchFlow … 見守りの設定の、1回の流れ（時計の線）と、届くメールの見本
// こまかい説明・表・よくある質問は、ページの下に、たたんで置く（components/plus/ParentPage.tsx）。
// 書くのは、事実だけ（順位・合格・成績の向上を約束する言葉は書かない）。「無料」と書くところには「一部の機能は有料」を添える。

const card = "min-w-0 rounded-[16px] border border-[#C9CCE0] bg-white p-4 sm:p-5";
const h2 = "m-0 text-[18px] font-black leading-snug text-[#15172B]";

/** jumps＝このページの中の近道（いちばん上から、メールの登録や料金へ、1回で行けるように。設定ページを開いているときは、出さない） */
export function Hero({ jumps, compact = false }: { jumps?: { href: string; label: string; primary?: boolean }[]; /** 設定ページを開いている方には、値段の札を出さない（題と一言だけ） */ compact?: boolean }) {
  return (
    <header>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">保護者の方へ</p>
      <h1 className="m-0 mt-1 text-[28px] font-black leading-tight sm:text-[32px]">{PLUS.full}</h1>
      <p className="m-0 mt-2 text-[16px] font-bold leading-relaxed text-[#2A2D45]">学習の記録が残り、続けやすくなる、お子さんの部屋です。</p>
      {!compact && (
        <>
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0 text-[12.5px] font-black">
            <li className="rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 py-1">はじめの{PLUS.trialDays}日は0円（カードの登録なし）</li>
            <li className="rounded-full border-[1.5px] border-[#15172B] bg-white px-3 py-1">そのあと 月{yen(PLUS.price.monthly)}円（税込）</li>
            <li className="rounded-full border-[1.5px] border-[#15172B] bg-white px-3 py-1">いつでも解約</li>
          </ul>
          <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">授業・ドリル・模試は、申し込みがなくても使えます（無料。一部の機能は有料です）。</p>
        </>
      )}
      {jumps && jumps.length > 0 && (
        <p className="m-0 mt-3 flex flex-wrap gap-2">
          {jumps.map((j) => (
            <a key={j.href} href={j.href} className={`inline-flex min-h-[44px] items-center rounded-full border-2 border-[#15172B] px-4 text-[13.5px] font-black text-[#15172B] no-underline ${j.primary ? "bg-[#FFE45C] shadow-[3px_3px_0_#15172B]" : "bg-white"}`}>
              {j.label}
            </a>
          ))}
        </p>
      )}
    </header>
  );
}

const FIGS = [
  { Fig: FigSave, title: "記録が残る", text: "読んだ授業・模試の点が、スマホでもパソコンでも、続きから。" },
  { Fig: FigGoal, title: "目標から、きょうやること", text: "次のテストの日を決めると、きょうやることが毎日出ます。" },
  { Fig: FigMail, title: "保護者の方にメール", text: "週に1回のまとめと、決めた時刻に自習を始めたかのお知らせ。" },
] as const;

export function Figs() {
  return (
    <section aria-labelledby="plus-dekiru">
      <h2 id="plus-dekiru" className={h2}>
        できること
      </h2>
      <ul className="m-0 mt-2 grid list-none gap-3 p-0 sm:grid-cols-3">
        {FIGS.map(({ Fig, title, text }) => (
          // せまい画面：図を左・文を右にならべる（縦に長くしない）。広い画面：図を上に、3つならべる
          <li key={title} className="flex min-w-0 items-center overflow-hidden rounded-[16px] border border-[#C9CCE0] bg-white sm:block">
            <Fig className="block h-auto w-[42%] flex-none sm:w-full" title={title} />
            <div className="min-w-0 p-3">
              <p className="m-0 text-[15px] font-black leading-snug">{title}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#2A2D45] sm:text-[13px]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "login", title: "お子さんが、無料登録する", text: `登録すると、${PLUS.trialDays}日のお試しが始まります。カードは要りません。` },
  { icon: "mail", title: "保護者の方のメールアドレスを登録する", text: "0円です。確認のメールが届くので、リンクを開いて「登録する」を押します。" },
  { icon: "clock", title: "見守りの予定を決める（使う方だけ）", text: "届いたメールの「設定ページ」で、自習の曜日と時刻をえらびます。" },
];

/** はじめ方（1→2→3）。mailHref＝このページの「メールアドレスを登録する」の箱（出ているときだけ） */
export function Steps({ mailHref }: { mailHref?: string }) {
  return (
    <section className={card} aria-labelledby="plus-hajimekata">
      <h2 id="plus-hajimekata" className={h2}>
        はじめ方
      </h2>
      <ol className="m-0 mt-3 grid list-none gap-3 p-0 sm:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative min-w-0 rounded-[14px] bg-[#F7F6F1] p-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#15172B] text-[14px] font-black text-white">{i + 1}</span>
              <StepIcon name={s.icon} className="h-10 w-10 flex-none" />
            </div>
            <p className="m-0 mt-2 text-[14.5px] font-black leading-snug">{s.title}</p>
            <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#2A2D45]">{s.text}</p>
            {i === 1 && mailHref && (
              <a href={mailHref} className="mt-2 inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#1533B8] no-underline">
                このページで登録する ↓
              </a>
            )}
          </li>
        ))}
      </ol>
      <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">お試しが終わっても、自動でお支払いが始まることはありません。続けるときに、下の「料金とお申し込み」からえらびます。</p>
    </section>
  );
}

/** 見守りの、1回の流れ（19:00 から 60分の例）。mail＝そのとき保護者の方に届くメール */
const FLOW: { time: string; label: string; mail?: string }[] = [
  { time: `18:${60 - WATCH.earlyMin}`, label: "入室できます" },
  { time: "19:00", label: "予定の時刻" },
  { time: `19:${WATCH.lateMin}`, label: "入室がないとき", mail: "未着のお知らせ" },
  { time: "20:00", label: "予定の終わり" },
  { time: `20:${WATCH.reportAfterMin}`, label: "おわったあと", mail: "当日の報告" },
];

/** 時計の線（せまい画面では縦、広い画面では横にならべる） */
export function WatchLine({ className = "" }: { className?: string }) {
  return (
    <ol className={`m-0 grid list-none gap-0 p-0 sm:grid-cols-5 ${className}`} aria-label="見守りの設定の、1回の流れ（19時から60分の例）">
      {FLOW.map((f, i) => (
        <li key={f.time} className="relative flex min-w-0 items-start gap-3 pb-3 pl-1 sm:block sm:pb-0 sm:pl-0 sm:pt-0 sm:text-center">
          {/* 線（縦：左／横：上） */}
          {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute left-[10px] top-[18px] h-full w-[3px] bg-[#15172B] sm:left-1/2 sm:top-[9px] sm:h-[3px] sm:w-full" />}
          <span aria-hidden="true" className={`relative z-[1] mt-0.5 h-[21px] w-[21px] flex-none rounded-full border-[3px] border-[#15172B] sm:mx-auto sm:mt-0 sm:block ${f.mail ? "bg-[#FFE45C]" : "bg-white"}`} />
          <span className="min-w-0 sm:mt-1.5 sm:block">
            <span className="block text-[15px] font-black tabular-nums leading-tight">{f.time}</span>
            <span className="block text-[12.5px] leading-snug text-[#2A2D45]">{f.label}</span>
            {f.mail && (
              <span className="mt-1 inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#15172B] bg-white px-2 py-0.5 text-[12px] font-black">
                <MailMark className="h-[13px] w-[17px]" />
                {f.mail}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** お子さんがすること（見守りの時刻に。3つの絵と矢印）。保護者の方が、お子さんに伝えられるように、ボタンの名前をそのまま書く */
const KID_HOW: { icon: IconName; title: string; text: string }[] = [
  { icon: "login", title: "ログインして、部屋を開く", text: `${PLUS.name}（お子さんのアカウント）` },
  { icon: "door", title: "「自習室に入る」を押す", text: "部屋のいちばん上に、きょうの予定と出ます" },
  { icon: "clock", title: "「集中をはじめる」を押す", text: "やることを書いて押すと、入室になります" },
];

export function KidHow({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[12px] border border-[#C9CCE0] bg-white p-3 ${className}`}>
      <p className="m-0 text-[13.5px] font-black leading-snug">お子さんがすること（予定の時刻に）</p>
      {/* せまい画面：絵を左・文を右にして、上から下へ。広い画面：3つを横にならべて、矢印でつなぐ */}
      <ol className="m-0 mt-2 grid list-none gap-1.5 p-0 sm:grid-cols-3 sm:gap-3">
        {KID_HOW.map((k, i) => (
          <li key={k.title} className="relative flex min-w-0 items-center gap-2.5 rounded-[10px] bg-[#F7F6F1] px-2.5 py-2 sm:block sm:px-1.5 sm:py-2.5 sm:text-center">
            <StepIcon name={k.icon} className="block h-9 w-9 flex-none sm:mx-auto" />
            <div className="min-w-0">
              <p className="m-0 text-[13px] font-black leading-snug sm:mt-1">
                {i + 1}. {k.title}
              </p>
              <p className="m-0 mt-0.5 text-[11.5px] leading-snug text-[#3A3D55]">{k.text}</p>
            </div>
            {i < KID_HOW.length - 1 && (
              <span aria-hidden="true" className="absolute -right-3 top-[20px] z-[1] hidden text-[15px] font-black text-[#1533B8] sm:block">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
        予定の{WATCH.earlyMin}分前から、予定の終わりまでに始めると、入室と数えます。ニックネームは、決めなくても記録されます。自習室の場所：{PLUS.site.replace("https://", "")}/station/room
      </p>
    </div>
  );
}

const SAMPLES = [...watchSamples().map((s) => ({ label: s.label, subject: s.mail.subject, text: s.mail.text })), { label: "週のまとめ", subject: sampleSubject(), text: sampleText(true) }];

/** 届くメールの見本（たたんである。数字は架空） */
export function MailSamples() {
  return (
    <details className="mt-3">
      <summary className="cursor-pointer text-[13.5px] font-black text-[#1533B8]">届くメールの見本を見る（数字は架空です）</summary>
      <div className="mt-2 grid gap-2">
        {SAMPLES.map((s) => (
          <div key={s.label} className="rounded-[10px] border border-[#D4D2C6] p-3">
            <p className="m-0 text-[12.5px] font-black text-[#5A5D73]">{s.label}</p>
            <p className="m-0 mt-1 text-[13px] font-black leading-snug">{s.subject}</p>
            <pre className="m-0 mt-1.5 overflow-x-auto whitespace-pre-wrap font-sans text-[13px] leading-[1.8] text-[#2A2D45]">{s.text}</pre>
          </div>
        ))}
      </div>
    </details>
  );
}

export function WatchFlow() {
  return (
    <section className={card} aria-labelledby="plus-mimamori">
      <h2 id="plus-mimamori" className={h2}>
        見守りの設定：1回の流れ
      </h2>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#2A2D45]">「19時から60分」と決めたときの例です。お子さんは、家の机から、オンラインの自習室に入ります。</p>
      <div className="mt-4 rounded-[14px] bg-[#F4F8FF] px-3 py-4">
        <WatchLine />
        <p className="m-0 mt-3 flex items-center gap-2 border-t border-dashed border-[#9AA0C3] pt-3 text-[13px] font-black sm:justify-center">
          月曜の朝
          <span className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#15172B] bg-white px-2 py-0.5 text-[12px] font-black">
            <MailMark className="h-[13px] w-[17px]" />
            週のまとめ
          </span>
        </p>
      </div>
      <KidHow className="mt-3" />
      <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">届くのは、入室の時刻と数だけです。点数や、お子さんが書いた文は入りません。人は同席しません。予定を決めなければ、見守りのお知らせは届きません。</p>
      <MailSamples />
    </section>
  );
}
