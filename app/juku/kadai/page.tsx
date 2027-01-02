import type { Metadata } from "next";
import Link from "next/link";
import { KadaiEdit, KadaiHand } from "@/components/juku/KadaiActions";
import { KadaiForm } from "@/components/juku/KadaiForm";
import { KadaiBadge, KadaiList } from "@/components/juku/KadaiList";
import { JukuNav } from "@/components/juku/JukuNav";
import { PICKER_GRADES, pickerData } from "@/lib/learn/picker";
import { addDays, dueLabel, jstDate, KADAI_DEFAULT_DAYS, KADAI_MAX_DAYS, KADAI_RULES, pctOf, type TestResult } from "@/lib/team-pass/kadai";
import { canReceive, listKadai, viewKadai, type KadaiCell, type KadaiView } from "@/lib/team-pass/kadai-store";
import { buildKadaiTest } from "@/lib/team-pass/kadai-test";
import { canAssign } from "@/lib/team-pass/kadai-units";
import { getTeamAccess } from "@/lib/team-pass/access";
import { getClassBook, type ClassBook } from "@/lib/team-pass/classes";
import { seatsActive, type TeamPass } from "@/lib/team-pass/store";

// /juku/kadai?k=<先生用の鍵>：課題（今週の単元）を出す・出した課題の「できた・とちゅう・まだ」を見る（2026-12-27）。
//   &t=<課題のID> を付けると、その課題の生徒ごとの表。
// 生徒には、/juku/home のいちばん上に「先生からの課題」として出る。決まりは lib/team-pass/kadai.ts。

export const metadata: Metadata = {
  title: "課題（今週の単元）｜先生用｜アオハルOS",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const nowMs = () => Date.now();
const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]";
const note = "mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]";

export default async function JukuKadaiPage({ searchParams }: { searchParams: Promise<{ k?: string; t?: string }> }) {
  const { k, t } = await searchParams;
  const pass = typeof k === "string" ? ((await getTeamAccess(k).catch(() => null))?.pass ?? null) : null;
  if (!k || !pass)
    return (
      <main className="mx-auto max-w-xl flex-1 px-5 py-8 text-[#15172B]">
        <JukuNav here="kadai" />
        <h1 className="mt-8 text-2xl font-black">課題（今週の単元）</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#3A3D55]">
          先生用ダッシュボードの「課題」から開いてください。ダッシュボードのURLが分からないときは、pr@bluespring.co.jp までご連絡ください。
        </p>
      </main>
    );

  let views: KadaiView[] | null = null;
  try {
    const list = await listKadai(pass.code);
    views = await viewKadai(pass, t ? list.filter((x) => x.id === t) : list);
  } catch (e) {
    console.error("[juku/kadai]", e instanceof Error ? e.message : e);
  }
  const today = jstDate(nowMs());
  const lastDue = addDays(today, KADAI_MAX_DAYS);

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-[#15172B] sm:px-6">
      <JukuNav here="kadai" k={k} />
      <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室の先生用{pass.org ? ` ／ ${pass.org}` : ""}</p>
      {views === null ? (
        <>
          <h1 className="mt-1 text-[24px] font-black leading-snug">課題（今週の単元）</h1>
          <p className="mt-3 text-[14.5px] font-bold text-[#B42318]">いま、課題を読みこめません。時間をおいて開き直してください。</p>
        </>
      ) : t ? (
        <Detail k={k} view={views[0]} today={today} lastDue={lastDue} />
      ) : (
        <Top k={k} pass={pass} book={await getClassBook(pass.code).catch(() => ({ list: [], of: {} }))} views={views} today={today} lastDue={lastDue} />
      )}
    </main>
  );
}

function Top({ k, pass, book, views, today, lastDue }: { k: string; pass: TeamPass; book: ClassBook; views: KadaiView[]; today: string; lastDue: string }) {
  // 課題を出せる人が、いま何人いるクラスか
  const classes = book.list.map((c) => ({ id: c.id, name: c.name, count: pass.users.filter((u) => book.of[u] === c.id && canReceive(pass, u)).length }));
  const members = pass.users.flatMap((u, i) => (canReceive(pass, u) ? [{ no: i + 1, name: pass.names?.[u] || `${i + 1}人目` }] : []));
  const entries = pickerData()
    .map((e) => ({ ...e, units: e.units.filter((u) => canAssign(u.id)) }))
    .filter((e) => e.units.length);
  const now = views.filter((v) => !v.late).sort((a, b) => a.task.due.localeCompare(b.task.due));
  const past = views.filter((v) => v.late).sort((a, b) => b.task.due.localeCompare(a.task.due));
  const open = Date.parse(pass.endsAt) > nowMs();
  return (
    <>
      <h1 className="mt-1 text-[24px] font-black leading-snug">課題（今週の単元）</h1>
      <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">単元と期限を決めて出すと、生徒のページのいちばん上に出ます。できたかどうかは、生徒が解いた記録から自動で出ます。</p>

      <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
        <h2 className="m-0 text-[17px] font-black">課題を出す</h2>
        {open ? (
          <KadaiForm k={k} entries={entries} grades={PICKER_GRADES} members={members} classes={classes} today={today} firstDue={addDays(today, KADAI_DEFAULT_DAYS)} lastDue={lastDue} />
        ) : (
          <p className="m-0 mt-2 text-[14px] font-bold leading-relaxed">いまは招待コードを使える期間ではないので、課題を出せません。</p>
        )}
      </section>

      <h2 className="mb-0 mt-7 text-[17px] font-black">いまの課題</h2>
      {now.length ? <KadaiList k={k} views={now} /> : <p className="m-0 mt-2 text-[14px] text-[#3A3D55]">期限の前の課題は、ありません。</p>}
      {past.length > 0 && (
        <>
          <h2 className="mb-0 mt-7 text-[17px] font-black">期限を過ぎた課題</h2>
          <KadaiList k={k} views={past.slice(0, 5)} />
          {past.length > 5 && (
            <details className="mt-1">
              <summary className="flex min-h-[44px] cursor-pointer items-center text-[13.5px] font-black text-[#1533B8]">これより前の課題も見る（{past.length - 5}件）</summary>
              <KadaiList k={k} views={past.slice(5)} />
            </details>
          )}
        </>
      )}

      <section className={note}>
        <p className="m-0">
          「できた」は、課題を出したあとの記録で決まります。記録になるのは、招待コードを入れたアカウントでログインして解いた「単元模試」と「さかのぼり」です。図解のページを読んだだけの分や、紙でやった分は入りません。紙でやったときは、課題を開いて、手で「できた」にできます。
        </p>
        <p className="m-0 mt-1">
          基準を「確認テスト（画面で解く・自動で採点）を受ける」にすると、えらんだ単元から、1つの単元につき4問（1問5点。5つの単元なら100点満点）のテストを組みます。生徒のページの「確認テストを解く」から解くと、点が自動で届きます（記述の問題は入りません。何回でも解けて、はじめの回の点と、いちばん高い点が残ります）。
        </p>
        <p className="m-0 mt-1">単元模試がない単元（美術など）は、できたかどうかが分からないので、えらぶ所に出ません。生徒にメールや通知は送りません。課題を出したことは、教室でお伝えください。</p>
        {seatsActive(pass) && <p className="m-0 mt-1">課題を出せるのは、教科の席・両方の席・コースの席の生徒です（席は、ダッシュボードの「席の割り当て」で変えられます）。</p>}
        <p className="m-0 mt-1">期限を過ぎてできていない課題は、生徒のページに30日間、出たままになります。</p>
      </section>
    </>
  );
}

function Detail({ k, view, today, lastDue }: { k: string; view?: KadaiView; today: string; lastDue: string }) {
  const back = (
    <Link href={`/juku/kadai?k=${encodeURIComponent(k)}`} className={link}>
      ← 課題の一覧へもどる
    </Link>
  );
  if (!view)
    return (
      <>
        <h1 className="mt-1 text-[24px] font-black leading-snug">この課題は、もうありません</h1>
        {back}
      </>
    );
  const { task, units, people, count, late } = view;
  // 確認テストの課題：何問・何点満点か（問題は、課題ごとに決まっている）
  const test = view.test ? buildKadaiTest(task) : null;
  return (
    <>
      <h1 className="mt-1 text-[22px] font-black leading-snug">課題：{units.map((u) => u.name).join("、")}</h1>
      <p className={`m-0 mt-1 text-[14px] font-black ${late ? "text-[#B42318]" : ""}`}>
        {dueLabel(task.due)}まで{late ? "（期限を過ぎました）" : ""}・{view.toLabel}{task.to === "all" || Array.isArray(task.to) ? "" : `（いま${people.length}人）`}
      </p>
      <p className="m-0 mt-0.5 text-[13px] text-[#3A3D55]">
        {dueLabel(jstDate(Date.parse(task.at)))}に出しました。「できた」の基準：{KADAI_RULES[task.rule].label}
      </p>
      {back}
      {view.test && (
        <section className="mt-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-3 text-[13.5px] leading-relaxed">
          <h2 className="m-0 text-[15px] font-black">確認テスト（画面で解く・自動で採点）</h2>
          <p className="m-0 mt-0.5">
            {test ? `${test.count}問・${test.exam.total}点満点・目安${test.exam.minutes}分。` : ""}
            どの生徒さんにも、同じ問題が出ます。受けた人 <b className="tabular-nums">{view.test.taken} / {people.length}人</b>
            {view.test.avg !== null ? (
              <>
                ・はじめの回の平均 <b className="tabular-nums">{view.test.avg}%</b>
              </>
            ) : null}
          </p>
          <p className="m-0 mt-1.5 flex flex-wrap gap-x-4">
            <a href={`/api/juku/kadai-csv?k=${encodeURIComponent(k)}&t=${task.id}`} className={link}>
              点の一覧を保存する（CSV）
            </a>
          </p>
        </section>
      )}
      <p className="m-0 mt-1 flex flex-wrap gap-1.5">
        <KadaiBadge state="yet" n={count.yet} />
        <KadaiBadge state="doing" n={count.doing} />
        <KadaiBadge state="done" n={count.done} />
      </p>

      {people.length === 0 ? (
        <p className="mt-4 text-[14px] leading-relaxed">この課題の相手が、いまの名簿にいません。</p>
      ) : (
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {people.map((p) => (
            <li key={p.no} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <Link href={`/juku/dashboard?k=${encodeURIComponent(k)}&s=${p.no}`} className="inline-flex min-h-[44px] min-w-0 items-center text-[15.5px] font-black text-[#1533B8] underline underline-offset-2">
                  {p.name}
                </Link>
                <KadaiBadge state={p.state} />
              </div>
              {p.test !== undefined && <p className="m-0 text-[13.5px] font-black tabular-nums">{testText(p.test)}</p>}
              <ul className="m-0 grid list-none gap-0 p-0">
                {p.cells.map((c, i) => (
                  <li key={c.unit} className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-t border-[#E4E2D8] py-1">
                    <span className="min-w-0 text-[14px] font-bold leading-snug">
                      {units[i].name}
                      <span className="block text-[12.5px] font-bold text-[#5A5D75]">{cellText(c)}</span>
                    </span>
                    <span className="text-right">
                      {c.state === "done" && !c.hand ? (
                        <KadaiBadge state="done" />
                      ) : (
                        <KadaiHand k={k} id={task.id} no={p.no} name={p.name} unit={c.unit} unitName={units[i].name} on={c.hand} />
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}

      <section className="mt-6 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
        <h2 className="m-0 text-[15px] font-black">期限を変える・消す</h2>
        <KadaiEdit key={task.due} k={k} id={task.id} due={task.due} today={today} lastDue={lastDue} />
      </section>
      <section className={note}>
        <p className="m-0">数えているのは、この課題を出したあとの記録です。「とちゅう」は、1問でも解いたが、基準に届いていない状態です。紙でやったときは「『できた』にする」を押してください。</p>
      </section>
    </>
  );
}

/** 確認テストの点：「はじめの回 24 / 30点（80%）・最高 28 / 30点・3回」 */
function testText(t: TestResult | null): string {
  if (!t) return "確認テスト：まだ受けていません";
  const one = `はじめの回 ${t.first[0]} / ${t.first[1]}点（${pctOf(t.first)}%）`;
  return t.n > 1 ? `${one}・最高 ${t.best[0]} / ${t.best[1]}点・${t.n}回` : one;
}

function cellText(c: KadaiCell): string {
  const parts = [
    ...(c.best !== null ? [`${c.test ? "確認テスト" : "単元模試 最高"}${c.best}%`] : []),
    ...(c.solved ? [`${c.solved}問`] : []),
  ];
  if (c.hand) return ["先生が「できた」にしました", ...parts].join("・");
  return parts.length ? parts.join("・") : "まだ記録がありません";
}
