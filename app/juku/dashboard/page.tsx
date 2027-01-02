import type { Metadata } from "next";
import Link from "next/link";
import {
  isWeak,
  loadDashboard,
  loadStudentDetail,
  periodOf,
  PERIODS,
} from "@/lib/team-pass/dashboard";
import type { AiDay, StudentDetail } from "@/lib/team-pass/dashboard";
import { ClassForm } from "@/components/juku/ClassForm";
import { KouSwitchForm } from "@/components/juku/CourseTeacherForms";
import { JukuNav, RememberDashboard } from "@/components/juku/JukuNav";
import { KadaiBadge, KadaiList } from "@/components/juku/KadaiList";
import { RenameForm } from "@/components/juku/RenameForm";
import { ParentReport } from "@/components/juku/ParentReport";
import { SeatForm } from "@/components/juku/SeatForm";
import { UrlForm } from "@/components/juku/UrlForm";
import { dashboardUrl, getTeamAccess, listTeacherKeys, TEACHER_URL_MAX } from "@/lib/team-pass/access";
import { CLASS_MAX, classInviteUrl, getClassBook, type ClassBook } from "@/lib/team-pass/classes";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { KOU_KEEP_DAYS, KOU_MAX, KOU_ON, KOU_TEACHER_AGREE } from "@/lib/juku/kou";
import { getCourseBook, kouUsers } from "@/lib/team-pass/course-store";
import { listKouOfCode } from "@/lib/team-pass/kou-store";
import { dueLabel } from "@/lib/team-pass/kadai";
import { listKadai, viewKadai, type KadaiView } from "@/lib/team-pass/kadai-store";
import { monthOf, monthShort, reportMonths } from "@/lib/team-pass/month-report";
import { parentReport } from "@/lib/team-pass/report";
import { isEnded } from "@/lib/team-pass/monthly";
import { SEAT_KEYS, SEATS } from "@/lib/team-pass/pricing";
import { dateLabel } from "@/lib/team-pass/schedule";
import { coversKyoka, coversSogo, ROLE_NAME } from "@/lib/team-pass/seats";
import { seatsActive, TEACHER_SEATS, type TeamPass } from "@/lib/team-pass/store";

// /juku/dashboard?k=<鍵>：塾・教室の先生用。招待コードを入れた生徒さんの学習状況（名前と回数）を見るページ。
// 鍵（URL）を知っている人だけが見られる。鍵は、コードを出したときに先生へお渡しする。
// 出すのは回数と日付だけ。書いた文章の中身・メールアドレスは出さない。
// 2026-12-28：クラス（#class。?c=<クラスのID> で表をしぼる）と、先生用のページのURL（#url。先生ごとのURLを出す・止める・作り直す）を足した。
//   鍵は2種類：管理用（招待コードといっしょに渡したURL）と、先生ごと（lib/team-pass/access.ts）。URLの管理と「本契約に進む」は、管理用だけ。
// 教室版（月払いの本契約）では、席の種類を生徒ごとに選ぶ所（#seki）があり、表には、その席に入っている記録だけを出す（lib/team-pass/seats.ts）。

export const metadata: Metadata = {
  title: "先生用ダッシュボード｜アオハルOS",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const day = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("ja-JP", {
        timeZone: "Asia/Tokyo",
        month: "numeric",
        day: "numeric",
      })
    : "—";
const daysAgo = (iso: string | null, now: number) =>
  iso ? Math.floor((now - Date.parse(iso)) / 86400000) : null;
const nowMs = () => Date.now();
/** 課題。読めないときは null（ほかの数字は出す） */
const loadKadai = async (pass: TeamPass, only?: string): Promise<KadaiView[] | null> => {
  try {
    return await viewKadai(pass, await listKadai(pass.code), only);
  } catch (e) {
    console.error("[juku/dashboard] kadai", e instanceof Error ? e.message : e);
    return null;
  }
};

export default async function JukuDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ k?: string; s?: string; p?: string; c?: string; new?: string }>;
}) {
  const { k, s, p, c, new: renewed } = await searchParams;
  const period = periodOf(p);
  const access = k ? await getTeamAccess(k).catch(() => null) : null;
  const pass = access?.pass ?? null;
  if (!pass || !access) {
    return (
      <main className="mx-auto max-w-xl flex-1 px-5 py-8 text-[#15172B]">
        <JukuNav here="dashboard" />
        <p className="m-0 mt-8 text-xs font-black tracking-wider text-[#1533B8]">
          アオハルOS ／ 塾・教室の先生用
        </p>
        <h1 className="mt-2 text-2xl font-black">先生用ダッシュボード</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#3A3D55]">
          このページは、招待コードといっしょにお渡しした「先生用のページ」のURLから開いてください。URLが分からないときは、pr@bluespring.co.jp
          までご連絡ください。
        </p>
        <Link
          href="/juku"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-xl border-[1.5px] border-[#15172B] px-5 text-sm font-bold text-[#15172B] no-underline"
        >
          塾向けプランの説明へ
        </Link>
      </main>
    );
  }
  const no = s && /^\d{1,3}$/.test(s) ? Number(s) : 0;
  if (no) {
    const detail = await loadStudentDetail(pass, no);
    if (detail) {
      const at = nowMs();
      const part =
        period.days === null
          ? detail
          : await loadStudentDetail(pass, no, at - period.days * 86400000);
      const report = parentReport(part ?? detail, {
        org: pass.org,
        days: period.days,
        now: at,
      });
      return (
        <StudentPage
          k={k!}
          p={period.key}
          org={pass.org}
          seated={seatsActive(pass)}
          d={detail}
          report={part?.missing.length ? null : report}
          months={reportMonths(at, pass.createdAt).slice(0, 2)}
          kadai={((await loadKadai(pass, pass.users[no - 1])) ?? []).filter((v) => v.people.length > 0)}
        />
      );
    }
  }
  const now = nowMs();
  const { rows: allRows, missing } = await loadDashboard(pass, now, period);
  const book: ClassBook = await getClassBook(pass.code).catch(() => ({ list: [], of: {} }));
  // クラスでしぼる（?c=<クラスのID>。none＝クラスなし）。知らないIDは、しぼらない
  const cls = c && (c === "none" || book.list.some((x) => x.id === c)) ? c : "";
  const classOfNo = (no: number) => book.of[pass.users[no - 1]] ?? "";
  const rows = cls ? allRows.filter((r) => (cls === "none" ? !classOfNo(r.no) : classOfNo(r.no) === cls)) : allRows;
  const clsName = cls === "none" ? "クラスなし" : (book.list.find((x) => x.id === cls)?.name ?? "");
  const cq = cls ? `&c=${cls}` : "";
  const owner = access.role === "owner";
  const teachers = owner ? await listTeacherKeys(pass.code).catch(() => []) : [];
  // 下書きを先生に見せる（lib/juku/kou.ts）：全体のスイッチが入っているときだけ、教室の設定の欄を出す
  const kou = KOU_ON
    ? await (async () => {
        const courseBook = await getCourseBook(pass.code);
        const allowed = kouUsers(pass, courseBook);
        const list = courseBook.kou ? [...(await listKouOfCode(pass.code, now))].filter(([u]) => allowed.has(u)) : [];
        return { since: courseBook.kou?.at ?? "", students: list.length, drafts: list.reduce((a, [, x]) => a + x.length, 0), ok: allowed.size };
      })().catch(() => null)
    : null;
  const kadai = await loadKadai(pass);
  // 期限の前の課題を先に、つぎに、期限を過ぎてまだの人がいる課題（新しい順）を出す
  const kadaiTop = [
    ...(kadai ?? []).filter((v) => !v.late).sort((a, b) => a.task.due.localeCompare(b.task.due)),
    ...(kadai ?? []).filter((v) => v.late && v.count.done < v.people.length).sort((a, b) => b.task.due.localeCompare(a.task.due)),
  ].slice(0, 3);
  const active = rows.filter((r) => r.used).length;
  const quiet = rows.filter((r) => {
    const d = daysAgo(r.last, now);
    return d === null || d >= 7;
  });
  const ends = new Date(pass.endsAt).toLocaleDateString("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const contract = !!pass.monthly && !isEnded(pass);
  const left = Math.ceil((Date.parse(pass.endsAt) - now) / 86400000);
  // 教室版の席。seated＝席で出し分けている（開始日を過ぎた本契約）。mixed＝生徒の席が2種類以上ある
  const plan = contract ? pass.seatPlan : undefined;
  const seated = seatsActive(pass);
  const mixed = !!plan && SEAT_KEYS.filter((x) => plan[x] > 0).length > 1;
  const seatMembers = pass.users.slice(0, 200).map((u, i) => ({
    no: i + 1,
    name: pass.names?.[u] || `${i + 1}人目`,
    role: pass.seatOf?.[u] ?? ("kyoka" as const),
    auto: mixed && (pass.seatAuto ?? []).includes(u),
  }));
  const autoNames = seatMembers.filter((x) => x.auto).map((x) => x.name);
  const stat = "rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3";
  const th =
    "whitespace-nowrap border-b-[1.5px] border-[#15172B] px-2 py-2 text-left text-[12px] font-black";
  const td =
    "whitespace-nowrap border-b border-[#E4E2D8] px-2 py-2 text-[13.5px] tabular-nums";

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-[#15172B] sm:px-6">
      <JukuNav here="dashboard" k={k} />
      <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
        アオハルOS ／ 塾・教室の先生用
      </p>
      <h1 className="mt-1 text-[24px] font-black leading-snug">
        {pass.org ? `${pass.org} ` : ""}学習ダッシュボード
      </h1>
      <p className="mt-1 text-[13px] text-[#3A3D55]">
        招待コード <b className="font-mono">{pass.code}</b>・
        {contract
          ? pass.monthly?.status === "trialing"
            ? `${dateLabel(pass.monthly.periodEnd)}から本契約`
            : "本契約でご利用中"
          : `${ends}まで（${left > 0 ? `あと${left}日` : "期限が切れています"}）`}
      </p>
      {access.teacher && (
        <p className="m-0 mt-1 text-[13px] font-bold text-[#3A3D55]">「{access.teacher.name}」用のURLで開いています。</p>
      )}
      {owner && renewed && (
        <section className="mt-3 rounded-[14px] border-[1.5px] border-[#0B5B2B] bg-[#E7F6EC] p-3 text-[13.5px] leading-relaxed">
          <p className="m-0 text-[15px] font-black">管理用のURLを作り直しました</p>
          <p className="m-0 mt-0.5">前のURLは、もう開けません。このページをブックマークし直してください。新しいURL：</p>
          <p className="m-0 select-all break-all font-mono text-[12.5px] text-[#1533B8]">{dashboardUrl(k!)}</p>
        </section>
      )}
      {!contract && owner && (
        <Link
          href={`/juku/moushikomi?k=${encodeURIComponent(k!)}`}
          className="mt-3 flex min-h-[50px] items-center justify-center rounded-[14px] bg-[#1533B8] px-4 text-center text-[14.5px] font-black text-white no-underline sm:inline-flex"
        >
          本契約に進む →
        </Link>
      )}

      <nav aria-label="集計する期間" className="mt-4">
        <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
          集計する期間
        </p>
        <div className="mt-1 grid grid-cols-4 gap-1.5 sm:max-w-md">
          {PERIODS.map((x) => (
            <Link
              key={x.key}
              href={`/juku/dashboard?k=${encodeURIComponent(k!)}&p=${x.key}${cq}`}
              aria-current={x.key === period.key ? "page" : undefined}
              scroll={false}
              className={`flex min-h-[44px] items-center justify-center rounded-xl border-[1.5px] border-[#15172B] text-[13.5px] font-black no-underline ${
                x.key === period.key
                  ? "bg-[#1533B8] text-white"
                  : "bg-white text-[#15172B]"
              }`}
            >
              {x.label}
            </Link>
          ))}
        </div>
      </nav>

      {book.list.length > 0 && (
        <nav aria-label="クラスでしぼる" className="mt-3">
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">クラス</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {[
              { id: "", name: "全員", n: allRows.length },
              ...book.list.map((x) => ({ id: x.id, name: x.name, n: allRows.filter((r) => classOfNo(r.no) === x.id).length })),
              { id: "none", name: "クラスなし", n: allRows.filter((r) => !classOfNo(r.no)).length },
            ].map((x) => (
              <Link
                key={x.id || "all"}
                href={`/juku/dashboard?k=${encodeURIComponent(k!)}&p=${period.key}${x.id ? `&c=${x.id}` : ""}`}
                aria-current={x.id === cls ? "page" : undefined}
                scroll={false}
                className={`inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] px-3.5 text-[13.5px] font-black no-underline ${
                  x.id === cls ? "bg-[#1533B8] text-white" : "bg-white text-[#15172B]"
                }`}
              >
                {x.name}
                <span className="ml-1.5 text-[12px] font-bold tabular-nums">{x.n}</span>
              </Link>
            ))}
          </div>
        </nav>
      )}

      <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            {cls ? `「${clsName}」の人` : "コードを入れた人"}
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {rows.length}
            <span className="text-[13px] font-bold"> / {cls ? allRows.length : pass.seats}人</span>
          </p>
        </li>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            使った人（{period.label}）
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {active}
            <span className="text-[13px] font-bold">人</span>
          </p>
        </li>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            添削・面接練習（{period.label}）
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {rows.reduce((a, r) => a + r.tensaku + r.mensetsu, 0)}
            <span className="text-[13px] font-bold">回</span>
          </p>
        </li>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            解いた問題（{period.label}）
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {rows.reduce((a, r) => a + r.solved, 0)}
            <span className="text-[13px] font-bold">問</span>
          </p>
        </li>
      </ul>

      {/* 2026-12-27：課題（今週の単元）。総合型選抜の席だけの契約では、教科の記録が出ないので置かない */}
      {(!seated || !plan || plan.kyoka + plan.both > 0) && (
      <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
        <h2 className="m-0 text-[15px] font-black">課題（今週の単元）</h2>
        {kadai === null ? (
          <p className="m-0 mt-1 text-[13.5px] font-bold text-[#B42318]">いま、課題を読みこめません。時間をおいて開き直してください。</p>
        ) : kadaiTop.length > 0 ? (
          <KadaiList k={k!} views={kadaiTop} />
        ) : (
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            単元と期限を決めて出すと、生徒のページのいちばん上に出ます。できたかどうかは、生徒が解いた記録から自動で出ます。
          </p>
        )}
        <Link
          href={`/juku/kadai?k=${encodeURIComponent(k!)}`}
          className="mt-3 inline-flex min-h-[48px] items-center rounded-xl bg-[#1533B8] px-5 text-[14px] font-black text-white no-underline"
        >
          {kadai?.length ? "課題を出す・全部の課題を見る" : "課題を出す"}
        </Link>
      </section>
      )}

      {allRows.length > 0 && rows.length === 0 ? (
        <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <p className="m-0 text-[15px] font-black">「{clsName}」には、まだ人がいません</p>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            下の「
            <a href="#class" className="font-black text-[#1533B8] underline underline-offset-2">
              クラス
            </a>
            」で、だれがどのクラスかを決められます。クラスごとの招待URLから入った人は、自動でそのクラスに入ります。
          </p>
        </section>
      ) : rows.length === 0 ? (
        <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <p className="m-0 text-[15px] font-black">
            まだ、コードを入れた人がいません
          </p>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            生徒さんに、次のページを開いてもらってください。無料の登録のあと、コードを入れると使えるようになります。先生ご自身も1人分使えます。
          </p>
          <p className="m-0 mt-2 break-all font-mono text-[13px] text-[#1533B8]">
            https://app.bluespring.co.jp/juku/code?c={pass.code}
          </p>
        </section>
      ) : (
        <>
          {plan && autoNames.length > 0 && (
            <section className="mt-5 rounded-[14px] border-[1.5px] border-[#B42318] bg-white p-4">
              <p className="m-0 text-[15px] font-black text-[#B42318]">
                席の種類を確かめてください（{autoNames.length}人）
              </p>
              <p className="m-0 mt-1 text-[14px] leading-relaxed">
                {autoNames.join("、")} さんは、空いている席に自動で入っています。
                <a href="#seki" className="font-black text-[#1533B8] underline underline-offset-2">
                  席の割り当て
                </a>
                で、正しい席を選んでください。
              </p>
            </section>
          )}
          {quiet.length > 0 && (
            <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
              <p className="m-0 text-[15px] font-black">
                声をかけたい人（7日以上、使っていない）
              </p>
              <p className="m-0 mt-1 text-[14px] leading-relaxed">
                {quiet.map((r) => r.name).join("、")}
              </p>
            </section>
          )}
          <p className="m-0 mt-5 text-[13px] font-bold text-[#3A3D55]">
            名前を押すと、その人の内訳（添削・面接練習、単元ごとの正解の割合、模試の得点）が開きます。名前を直すのも、そこからできます。
          </p>
          <div className="mt-2 overflow-x-auto rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
            <table className="w-full min-w-[780px] border-collapse">
              <thead>
                <tr>
                  <th className={th}>名前</th>
                  {book.list.length > 0 && <th className={th}>クラス</th>}
                  {seated && <th className={th}>席</th>}
                  <th className={th}>最後に使った日</th>
                  <th className={th}>添削</th>
                  <th className={th}>面接練習</th>
                  <th className={th}>解いた問題</th>
                  <th className={th}>正解の割合</th>
                  <th className={th}>単元模試</th>
                  <th className={th}>覚えたカード</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const d = daysAgo(r.last, now);
                  const so = coversSogo(r.seat);
                  const ky = coversKyoka(r.seat);
                  return (
                    <tr key={r.no}>
                      <td className={`${td} font-black`}>
                        <Link
                          href={`/juku/dashboard?k=${encodeURIComponent(k!)}&s=${r.no}&p=${period.key}${cq}`}
                          className="text-[#1533B8] underline underline-offset-2"
                        >
                          {r.name}
                        </Link>
                      </td>
                      {book.list.length > 0 && (
                        <td className={`${td} text-[12.5px] font-bold`}>{book.list.find((x) => x.id === classOfNo(r.no))?.name ?? "—"}</td>
                      )}
                      {seated && (
                        <td className={`${td} text-[12.5px] font-bold`}>{ROLE_NAME[r.seat]}</td>
                      )}
                      <td
                        className={`${td} ${d === null || d >= 7 ? "font-black text-[#B42318]" : ""}`}
                      >
                        {day(r.last)}
                        {d !== null && d > 0
                          ? `（${d}日前）`
                          : d === 0
                            ? "（今日）"
                            : ""}
                      </td>
                      <td className={td}>
                        {so ? (
                          <>
                            {r.tensaku}回<Steps n={r.tensakuSteps} />
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={td}>
                        {so ? (
                          <>
                            {r.mensetsu}回<Steps n={r.mensetsuSteps} />
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={td}>
                        {ky ? `${r.solved}問${r.units ? `・${r.units}単元` : ""}` : "—"}
                      </td>
                      <td className={td}>
                        {ky && r.solved
                          ? `${Math.round((r.correct / r.solved) * 100)}%`
                          : "—"}
                      </td>
                      <td className={td}>
                        {ky
                          ? `${r.moshi}回${r.moshiAvg !== null ? `・平均${r.moshiAvg}%` : ""}`
                          : "—"}
                      </td>
                      <td className={td}>{r.cards}枚</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <a
            href={`/api/juku/dashboard-csv?k=${encodeURIComponent(k!)}&p=${period.key}${cq}`}
            className="mt-3 inline-flex min-h-[46px] items-center rounded-xl border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            この表を保存する（CSV・Excel で開けます）
          </a>
          <Link
            href={`/juku/report?k=${encodeURIComponent(k!)}&all=1&m=${monthOf(now)}${cq}`}
            className="ml-0 mt-2 inline-flex min-h-[46px] items-center rounded-xl border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline sm:ml-2 sm:mt-3"
          >
            月ごとの学習レポートを、まとめて開く（{cls ? `「${clsName}」` : "全員"}・1人1枚）
          </Link>
        </>
      )}

      {/* 2026-12-28：クラス。作る・名前を変える・消す・だれがどのクラスか。クラスごとの招待URL */}
      <section id="class" className="mt-6 scroll-mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
        <h2 className="m-0 text-[15px] font-black">クラス</h2>
        <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
          生徒さんをクラスに分けると、上の表をクラスでしぼれます。課題も、クラスごとに出せます。クラスごとの招待URLを配ると、そこから入った人は、自動でそのクラスに入ります。
        </p>
        <ClassForm
          k={k!}
          max={CLASS_MAX}
          classes={book.list.map((x) => ({ id: x.id, name: x.name, count: pass.users.filter((u) => book.of[u] === x.id).length, url: classInviteUrl(pass.code, x.id) }))}
          members={pass.users.slice(0, 200).map((u, i) => ({ no: i + 1, name: pass.names?.[u] || `${i + 1}人目`, cls: book.of[u] ?? "" }))}
        />
      </section>

      {/* 2026-12-27：教室版の席の割り当て（月払いの本契約だけ） */}
      {plan && (
        <section id="seki" className="mt-6 scroll-mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <h2 className="m-0 text-[15px] font-black">席の割り当て</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            だれがどの席かを、ここで選びます。教科の席は教科の記録、総合型選抜の席は添削・面接練習の記録、両方の席はどちらも、上の表に出ます。先生ご自身は「先生（無料）」を選んでください。
          </p>
          <SeatForm
            k={k!}
            plan={plan}
            members={seatMembers}
            started={seated}
          />
        </section>
      )}

      {/* 2026-12-26：生徒さんに配る2つの URL（コードを入れるページと、生徒のページ） */}
      <section className="mt-6 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
        <h2 className="m-0 text-[15px] font-black">生徒さんに配るもの</h2>
        <dl className="m-0 mt-2 grid gap-2 text-[13.5px] leading-relaxed">
          <div>
            <dt className="font-black">① はじめに1回：招待コードを入れるページ</dt>
            <dd className="m-0 select-all break-all font-mono text-[13px] text-[#1533B8]">
              https://app.bluespring.co.jp/juku/code?c={pass.code}
            </dd>
          </div>
          <div>
            <dt className="font-black">② 毎回：生徒のページ（つぎの回・教科の単元・AIを、ここから開く）</dt>
            <dd className="m-0 select-all break-all font-mono text-[13px] text-[#1533B8]">
              https://app.bluespring.co.jp/juku/home
            </dd>
          </div>
        </dl>
        <p className="m-0 mt-1 text-[12.5px] text-[#5A5D75]">
          ②は、ホーム画面に追加（ブックマーク）してもらうと、次から迷いません。料金や先生用のメニューは出ません。
        </p>
        <RememberDashboard k={k!} />
      </section>

      {/* 2026-12-28：先生用のページのURL（先生ごとのURLを出す・止める・作り直す）。管理用のURLで開いている人だけ */}
      <section id="url" className="mt-6 scroll-mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
        <h2 className="m-0 text-[15px] font-black">先生用のページのURL</h2>
        {owner ? (
          <>
            <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
              先生ごとに、別のURLを出せます。見られるもの・できること（表・課題・クラス・名前の変更）は同じです。担当が変わったときは、その先生のURLだけを止められます。URLを出す・止める・作り直すのは、この管理用のURLからだけできます。
            </p>
            <UrlForm
              k={k!}
              max={TEACHER_URL_MAX}
              teachers={teachers.map((t) => ({ id: t.id, name: t.name, day: day(t.at), url: dashboardUrl(t.key) }))}
            />
          </>
        ) : (
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            このURLは「{access.teacher?.name}」用です。ほかの人に渡さないでください。URLを出す・止める・作り直すのは、管理用のURL（招待コードといっしょに届いたURL）を持っている方ができます。
          </p>
        )}
      </section>

      {/* 2026-12-25：塾のコースとしてそのまま使える進め方（/juku/course）への入口 */}
      <section className="mt-6 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
        <h2 className="m-0 text-[15px] font-black">コースのしおり</h2>
        <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
          教室のコースとしてそのまま使える進め方です。回ごとにすること、先生が見ること、保護者へのご案内のひな形をまとめています。
        </p>
        <p className="m-0 mt-1 flex flex-wrap gap-x-5">
          <Link
            href="/juku/course/sogo"
            className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2"
          >
            総合型選抜・推薦対策コース（幹25回＋枝10回）
          </Link>
          <Link
            href="/juku/course/koko"
            className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2"
          >
            公立高校対策コース（全24回）
          </Link>
          <Link
            href="/juku/course/kyotsu"
            className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2"
          >
            共通テスト対策コース（全23回）
          </Link>
          <Link
            href={`/juku/course/meibo?k=${encodeURIComponent(k!)}`}
            className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2"
          >
            コースの名簿（進み具合とチェック）
          </Link>
          <Link
            href="/juku/course/kyoka"
            className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2"
          >
            教科の個別指導コース
          </Link>
        </p>
        {/* 2027-01-02：コースの名簿・先生カードの全部が、どの席で使えるか。説明のページ（/juku/course/seki）へ */}
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          コースの名簿・回ごとの先生カードの全部・入試の日からの逆算・先生のチェックは、「{SEATS.course.name}」の生徒さんについて使えます（無料お試しのあいだは、コードを入れた全員）。
          <Link href={SEKI_HREF} className="ml-1 font-black text-[#1533B8] underline underline-offset-2">
            {SEATS.course.name}で、できること
          </Link>
        </p>
      </section>

      {/* 2027-01-02：下書きを先生に見せる（えらべます）。全体のスイッチ TOC_LIVE.jukuKou が入っているときだけ出る。決まりは lib/juku/kou.ts */}
      {kou && (
        <section id="kou" className="mt-6 scroll-mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
          <h2 className="m-0 text-[15px] font-black">下書きを先生に見せる（えらべます）</h2>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            総合型選抜・推薦対策コースで、生徒さんが自分で「先生に見せる」を押した下書き（志望理由書など）を、コースの名簿で読めるようにする機能です。はじめは、使わない設定です。使うには、ここでの設定と、生徒さんごとの保護者の方の同意（コースの名簿で入れます）の、両方が要ります。
          </p>
          <ul className="m-0 mt-1.5 grid list-disc gap-0.5 pl-5 text-[13px] leading-relaxed text-[#3A3D55]">
            <li>預かるのは、生徒さんが自分で押した文章だけです（1つの回に1つ・{KOU_MAX.toLocaleString("ja-JP")}字まで・文字だけ）。AIには送りません。</li>
            <li>読めるのは、この教室の先生用のページ（コースの名簿）を開ける人だけです。</li>
            <li>見せた日から{KOU_KEEP_DAYS}日で、自動で消えます。生徒さんは、いつでも消せます。</li>
          </ul>
          <div className="mt-3">
            <KouSwitchForm
              key={kou.since}
              k={k!}
              since={kou.since ? kou.since.split("-").map(Number).slice(1).join("/") : ""}
              owner={owner}
              agree={KOU_TEACHER_AGREE}
              students={kou.students}
              drafts={kou.drafts}
            />
          </div>
          {kou.since && (
            <p className="m-0 mt-2 text-[13px] leading-relaxed">
              保護者の方の同意を入れた生徒さん：<b className="font-black">{kou.ok}人</b>／いま下書きを見せている生徒さん：<b className="font-black">{kou.students}人</b>（{kou.drafts}本）
              {kou.ok === 0 && <span className="block font-bold">つぎに、コースの名簿で生徒さんの名前を押して、生徒さんごとに「保護者の方の同意」を入れてください。</span>}
            </p>
          )}
          <p className="m-0 mt-1 flex flex-wrap gap-x-5">
            <Link href="/juku/course/kou-doui" target="_blank" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
              保護者の方へのお知らせと同意書（印刷用のひな形）
            </Link>
            <Link href={`/juku/course/meibo?k=${encodeURIComponent(k!)}`} className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
              コースの名簿へ
            </Link>
          </p>
        </section>
      )}

      <section className="mt-6 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-4">
        <h2 className="m-0 text-[15px] font-black">
          印刷して使える1枚（PDF）
        </h2>
        <ul className="m-0 mt-1 list-none p-0">
          {[
            ["先生へ：チュートリアル ① 教科学習編", "aoharu-os-tutorial-kyoka"],
            ["先生へ：チュートリアル ② 総合型選抜編", "aoharu-os-tutorial-sogo"],
            ...(contract
              ? []
              : [["先生へ：お試しの30日 週ごとの進め方", "aoharu-os-otameshi-30"]]),
            ["先生へ：面接練習のはじめ方", "aoharu-os-mensetsu-sensei"],
            ["生徒さんへ：添削と面接練習の使い方", "aoharu-os-tsukaikata-seito"],
            ["生徒さんへ：2次試験までの小論文・面接 練習メニュー", "aoharu-os-niji-menu"],
          ].map(([t, f]) => (
            <li key={f}>
              <a
                href={`/docs/${f}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-[14px] font-bold text-[#1533B8] underline underline-offset-2"
              >
                {t}
              </a>
            </li>
          ))}
        </ul>
        {/* 2027-01-02：ご案内・スライド・チラシ・コースのしおり・配るものを、1か所にならべたページ（/juku/shiryo）へ */}
        <Link href={SHIRYO_HREF} className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2">
          ほかの資料も見る（ご案内・スライド・チラシ・コースのしおり・配るもの）→ 資料・しおりの一覧
        </Link>
      </section>

      <section className="mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]">
        <p className="m-0">
          回数と正解の割合は、選んだ期間（いまは{period.label}
          ）の分です。「最後に使った日」は、期間に関係なく出します。「全期間」には、招待コードを入れる前に使った分も入ります。「単元模試」の平均は、単元ごとの最高点（得点率）をならしたもので、「全期間」のときだけ出ます。得点は、生徒さんがログインしてサイトを開いたときに届きます。「解いた問題」は、生徒さんの端末の記録から数えています（その端末でログインして使った分）。
        </p>
        <p className="m-0 mt-1">
          「添削」と「面接練習」は、結果まで出した回数です。「とちゅう」は、ヒント・書き直し・面接の1往復など、とちゅうで使った回数です。
        </p>
        <p className="m-0 mt-1">
          このページに出るのは、生徒さんか先生が決めた名前と、回数・正解の割合・模試の得点・日付だけです。書いた文章の中身やメールアドレスは出ません{kou?.since ? "（生徒さんが自分で「先生に見せる」を押した下書きは、コースの名簿で読めます）" : ""}。先生用（
          {TEACHER_SEATS}
          人分）でコードを入れた方も、表に入ります。
        </p>
        {seated && (
          <p className="m-0 mt-1">
            表に出るのは、その人の席に入っている記録です。教科の席の人は「添削」「面接練習」が、総合型選抜の席の人は「解いた問題」「正解の割合」「単元模試」が「—」になります。「最後に使った日」と「覚えたカード」は、席に関係なく出ます。
          </p>
        )}
        <p className="m-0 mt-1">
          このページのURLを知っている人は、だれでも表を見られます。先生だけでお持ちください。URLが広まったときは、「先生用のページのURL」で作り直せます（前のURLは、すぐに開けなくなります）。
        </p>
        {missing.length > 0 && (
          <p className="m-0 mt-1 font-bold text-[#B42318]">
            いま読みこめなかった項目：{missing.join("・")}
            （時間をおいて開き直してください）
          </p>
        )}
      </section>
    </main>
  );
}

/** ヒントや面接の1往復など、とちゅうで使った回数 */
function Steps({ n }: { n: number }) {
  return n > 0 ? (
    <span className="text-[12px] font-bold text-[#5A5D75]">
      ・とちゅう{n}回
    </span>
  ) : null;
}

function StudentPage({
  k,
  p,
  org,
  seated,
  d,
  report,
  months,
  kadai,
}: {
  k: string;
  p: string;
  org?: string;
  /** 教室版の席で出し分けているか */
  seated: boolean;
  d: StudentDetail;
  /** 保護者への報告文の下書き。数字が一部読めなかったときは null */
  report: string | null;
  /** 月ごとの学習レポートを開ける月（いまの月と、前の月。新しい順） */
  months: string[];
  /** この生徒に出した課題（新しい順） */
  kadai: KadaiView[];
}) {
  const th =
    "whitespace-nowrap border-b-[1.5px] border-[#15172B] px-2 py-2 text-left text-[12px] font-black";
  const td = "border-b border-[#E4E2D8] px-2 py-2 text-[13.5px] tabular-nums";
  const pct = (n: number, of: number) =>
    of ? `${Math.round((n / of) * 100)}%` : "—";
  const weak = d.units.filter(isWeak);
  const solved = d.units.reduce((a, u) => a + u.solved, 0);
  const correct = d.units.reduce((a, u) => a + u.correct, 0);
  const tried = d.units.filter((u) => u.best !== null);
  const stat = "rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3";
  const so = coversSogo(d.seat);
  const ky = coversKyoka(d.seat);
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-[#15172B] sm:px-6">
      <JukuNav here="dashboard" k={k} />
      <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
        アオハルOS ／ 塾・教室の先生用{org ? ` ／ ${org}` : ""}
      </p>
      <h1 className="mt-1 text-[24px] font-black leading-snug">
        {d.name} さんの学習
      </h1>
      {seated && (
        <p className="m-0 mt-1 text-[13px] font-bold text-[#3A3D55]">
          {ROLE_NAME[d.seat]}
          {!so && "（添削・面接練習の記録は、このページに出ません）"}
          {!ky && "（教科の記録は、このページに出ません）"}
          <Link
            href={`/juku/dashboard?k=${encodeURIComponent(k)}#seki`}
            className="ml-2 font-black text-[#1533B8] underline underline-offset-2"
          >
            席を変える
          </Link>
        </p>
      )}
      <RenameForm key={d.name} k={k} no={d.no} name={d.name} />
      <Link
        href={`/juku/dashboard?k=${encodeURIComponent(k)}&p=${p}`}
        className="flex min-h-[44px] w-fit items-center text-[13.5px] font-black text-[#1533B8]"
      >
        ← 全員の表へもどる
      </Link>

      <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
        {(
          [
            ...(so
              ? ([
                  ["添削", d.tensaku, "回", d.tensakuSteps],
                  ["面接練習", d.mensetsu, "回", d.mensetsuSteps],
                ] as const)
              : []),
            ["そのほかのAIの学習", d.otherAi, "回", 0],
            ["覚えたカード", d.cards, "枚", 0],
          ] as const
        ).map(([name, n, unit, steps]) => (
          <li key={name} className={stat}>
            <p className="m-0 text-[12px] font-bold text-[#5A5D75]">{name}</p>
            <p className="m-0 text-[24px] font-black tabular-nums">
              {n}
              <span className="text-[13px] font-bold">{unit}</span>
              <Steps n={steps} />
            </p>
          </li>
        ))}
        {ky && (
          <>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            勉強した単元
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {d.units.length}
            <span className="text-[13px] font-bold">単元</span>
          </p>
        </li>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">解いた問題</p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {solved}
            <span className="text-[13px] font-bold">
              問・正解{pct(correct, solved)}
            </span>
          </p>
        </li>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            単元模試を受けた単元
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {tried.length}
            <span className="text-[13px] font-bold">
              単元
              {tried.length
                ? `・平均${Math.round(tried.reduce((a, u) => a + (u.best ?? 0), 0) / tried.length)}%`
                : ""}
            </span>
          </p>
        </li>
        <li className={stat}>
          <p className="m-0 text-[12px] font-bold text-[#5A5D75]">
            模試（時間をはかる試験）
          </p>
          <p className="m-0 text-[24px] font-black tabular-nums">
            {d.exams.length}
            <span className="text-[13px] font-bold">回</span>
          </p>
        </li>
          </>
        )}
      </ul>

      {kadai.length > 0 && (
        <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
          <h2 className="m-0 text-[15px] font-black">
            課題（{kadai.length}件のうち、できた{kadai.filter((v) => v.people[0].state === "done").length}件）
          </h2>
          <ul className="m-0 mt-1 list-none p-0">
            {kadai.slice(0, 5).map((v) => (
              <li key={v.task.id} className="border-t border-[#C9D2F5] first:border-t-0">
                <Link
                  href={`/juku/kadai?k=${encodeURIComponent(k)}&t=${v.task.id}`}
                  className="flex min-h-[48px] items-center justify-between gap-3 py-1 text-[14px] font-bold text-[#15172B] no-underline"
                >
                  <span className="min-w-0">
                    {v.units.map((u) => u.name).join("、")}
                    <span className="block text-[12px] text-[#5A5D75]">{dueLabel(v.task.due)}まで</span>
                  </span>
                  <KadaiBadge state={v.people[0].state} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {weak.length > 0 && (
        <section className="mt-5 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
          <p className="m-0 text-[15px] font-black">
            いっしょに見直したい単元（5問以上解いて、正解が6割に届かない）
          </p>
          <p className="m-0 mt-1 text-[14px] leading-relaxed">
            {weak
              .map((u) => `${u.name}（${pct(u.correct, u.solved)}）`)
              .join("、")}
          </p>
        </section>
      )}

      <h2 className="mb-0 mt-6 text-[17px] font-black">
        {so ? "添削・面接練習・AI（新しい順）" : "教科のAI（新しい順）"}
      </h2>
      {d.aiDays.length === 0 ? (
        <p className="mt-2 text-[14px] leading-relaxed text-[#3A3D55]">
          {so
            ? "まだ、記録がありません。生徒さんがログインして添削や面接練習を使うと、ここにならびます。"
            : "まだ、記録がありません。生徒さんがログインして、なぜなぜ先生やオシエルなどを使うと、ここにならびます。"}
        </p>
      ) : (
        <>
          <AiTable rows={d.aiDays.slice(0, 10)} />
          {d.aiDays.length > 10 && (
            <details className="mt-1">
              <summary className="flex min-h-[44px] cursor-pointer items-center text-[13.5px] font-black text-[#1533B8]">
                これより前の記録も見る（{d.aiDays.length - 10}行）
              </summary>
              <AiTable rows={d.aiDays.slice(10)} />
            </details>
          )}
        </>
      )}

      {ky && (
        <>
      <h2 className="mb-0 mt-6 text-[17px] font-black">単元ごと（新しい順）</h2>
      {d.units.length === 0 ? (
        <p className="mt-2 text-[14px] leading-relaxed text-[#3A3D55]">
          まだ、記録がありません。生徒さんがログインして問題を解くと、ここに単元がならびます。
        </p>
      ) : (
        <div className="mt-2 overflow-x-auto rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className={th}>単元</th>
                <th className={th}>最後にやった日</th>
                <th className={th}>解いた問題</th>
                <th className={th}>正解の割合</th>
                <th className={th}>単元模試</th>
                <th className={th}>最高点</th>
                <th className={th}>最後の点</th>
              </tr>
            </thead>
            <tbody>
              {d.units.map((u) => (
                <tr key={u.unit}>
                  <td className={td}>
                    <b className="font-black">{u.name}</b>
                    {u.where && (
                      <span className="block text-[11.5px] text-[#5A5D75]">
                        {u.where}
                      </span>
                    )}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>{day(u.last)}</td>
                  <td className={`${td} whitespace-nowrap`}>{u.solved}問</td>
                  <td
                    className={`${td} whitespace-nowrap ${isWeak(u) ? "font-black text-[#B42318]" : ""}`}
                  >
                    {pct(u.correct, u.solved)}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>
                    {u.moshi ? `${u.moshi}回` : "—"}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>
                    {u.best !== null ? `${u.best}%` : "—"}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>
                    {u.lastPct !== null ? `${u.lastPct}%` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mb-0 mt-6 text-[17px] font-black">
        模試（時間をはかる試験）
      </h2>
      {d.exams.length === 0 ? (
        <p className="mt-2 text-[14px] leading-relaxed text-[#3A3D55]">
          まだ、届いた結果がありません。
        </p>
      ) : (
        <div className="mt-2 overflow-x-auto rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full min-w-[480px] border-collapse">
            <thead>
              <tr>
                <th className={th}>試験</th>
                <th className={th}>受けた日</th>
                <th className={th}>得点</th>
                <th className={th}>得点率</th>
              </tr>
            </thead>
            <tbody>
              {d.exams.map((e, i) => (
                <tr key={i}>
                  <td className={`${td} font-black`}>{e.title}</td>
                  <td className={`${td} whitespace-nowrap`}>{day(e.at)}</td>
                  <td className={`${td} whitespace-nowrap`}>
                    {e.score} / {e.total}
                  </td>
                  <td className={`${td} whitespace-nowrap`}>
                    {pct(e.score, e.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
        </>
      )}

      <section id="report1" className="mt-8 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-4">
        <h2 className="m-0 text-[17px] font-black">月ごとの学習レポート（図でみる1枚）</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          1か月の学習を、保護者の方にわたせる1枚の図にまとめます（学習した日・解いた問題と正解・学んだ単元と理解度の目安・課題と確認テスト・学びの地図）。開いた紙の上で、名前と「先生から」のひとことを打って、印刷・PDFで保存できます。打った文字は、保存されません。
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {months.map((m, i) => (
            <Link
              key={m}
              href={`/juku/report?k=${encodeURIComponent(k)}&s=${d.no}&m=${m}`}
              className={`flex min-h-[46px] items-center rounded-xl border-[1.5px] border-[#15172B] px-4 text-[14px] font-black no-underline ${i === 0 ? "bg-[#1533B8] text-white" : "bg-white text-[#15172B]"}`}
            >
              {monthShort(m)}のレポートを開く{i === 0 ? "（とちゅう）" : ""}
            </Link>
          ))}
          <Link href="/juku/report?mihon=1" className="flex min-h-[46px] items-center px-2 text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
            見本を見る
          </Link>
        </div>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">前の月は、開いた先でえらべます（招待コードを出した月から。12か月まで）。</p>
      </section>

      <section
        id="hokoku"
        className="mt-6 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4"
      >
        <h2 className="m-0 text-[17px] font-black">保護者への報告文（下書き）</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          上の記録から作った下書きです。名前やことばを直し、ひとことを足してから、メールやプリントにはってお使いください。ここから送られることはなく、直した文も保存されません。
        </p>
        <div className="mt-3 grid grid-cols-4 gap-1.5 sm:max-w-md">
          {PERIODS.map((x) => (
            <Link
              key={x.key}
              href={`/juku/dashboard?k=${encodeURIComponent(k)}&s=${d.no}&p=${x.key}#hokoku`}
              aria-current={x.key === p ? "page" : undefined}
              className={`flex min-h-[44px] items-center justify-center rounded-xl border-[1.5px] border-[#15172B] text-[13.5px] font-black no-underline ${
                x.key === p
                  ? "bg-[#1533B8] text-white"
                  : "bg-white text-[#15172B]"
              }`}
            >
              {x.label}
            </Link>
          ))}
        </div>
        {report ? (
          <ParentReport key={`${d.no}-${p}`} text={report} />
        ) : (
          <p className="m-0 mt-3 text-[14px] font-bold text-[#B42318]">
            いま読みこめない項目があるので、下書きを作れません。時間をおいて開き直してください。
          </p>
        )}
      </section>

      <section className="mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]">
        <p className="m-0">
          このページは、全期間の記録です。「解いた問題」と「正解の割合」は、練習問題の記録です。「単元模試」の最高点・最後の点と「模試」の得点は、生徒さんの端末にある記録が、ログインしてサイトを開いたときに届きます
          {d.scoresAt
            ? `（最後に届いた日：${day(d.scoresAt)}）`
            : "（まだ届いていません）"}
          。
        </p>
        <p className="m-0 mt-1">
          「添削」と「面接練習」は、結果まで出した回数です。「とちゅう」は、ヒント・書き直し・面接の1往復など、とちゅうで使った回数です。
        </p>
        <p className="m-0 mt-1">
          別の端末や、ログインしないで解いた分は入りません。書いた文章の中身は出ません。
        </p>
        {d.missing.length > 0 && (
          <p className="m-0 mt-1 font-bold text-[#B42318]">
            いま読みこめなかった項目：{d.missing.join("・")}
            （時間をおいて開き直してください）
          </p>
        )}
      </section>
    </main>
  );
}

function AiTable({ rows }: { rows: AiDay[] }) {
  const cell = "border-b border-[#E4E2D8] px-2 py-2 text-[13.5px] tabular-nums";
  const head =
    "whitespace-nowrap border-b-[1.5px] border-[#15172B] px-2 py-2 text-left text-[12px] font-black";
  return (
    <div className="mt-2 overflow-x-auto rounded-[14px] border-[1.5px] border-[#15172B] bg-white">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className={head}>日付</th>
            <th className={head}>したこと</th>
            <th className={head}>回数</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.date}-${r.label}`}>
              <td className={`${cell} whitespace-nowrap`}>
                {r.date.split("-").map(Number).join("/")}
              </td>
              <td className={`${cell} font-black`}>{r.label}</td>
              <td className={`${cell} whitespace-nowrap`}>
                {r.done === null ? (
                  `${r.steps}回`
                ) : r.done > 0 ? (
                  <>
                    {r.done}回<Steps n={r.steps} />
                  </>
                ) : (
                  `とちゅう${r.steps}回`
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
