"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Rich } from "@/components/lecture/Rich";
import { QrCode } from "@/components/season/QrCode";
import { SendRow } from "@/components/season/SendRow";
import { trackEvent } from "@/lib/analytics";
import type { TmSet } from "@/lib/testmaker";
import { SEEDS, buildTest, decodeSel, encodeSel, testMakerHash, type Order, type Per } from "@/lib/testmaker/build";

// 範囲テストメーカー（2026-12-20 第5便 L2）。
// 学校の範囲表のとおりに単元をえらぶと、その単元の確認の問いで確認テストができる。印刷は window.print()。
// えらんだ範囲は、ページのリンク（# のうしろ）に入るので、同じテストをリンクで渡せる。
// リンクに入るのは「何番目の単元か・問いの数・並べ方」だけ。自由に書いた題は、この端末の中にだけ残す（リンクにも入れない）。名前や学校名は聞かない。

const KEY = "aoharu_testmaker_v1";
const SITE = "https://app.bluespring.co.jp";
interface Saved {
  r: string;
  n: Per;
  o: Order;
  s: number;
  t: string;
  a: boolean;
}
const asPer = (v: unknown): Per => (v === 2 || v === "2" ? 2 : v === 3 || v === "3" ? 3 : 1);
const asOrder = (v: unknown): Order => (v === "m" ? "m" : "r");
const asSeed = (v: unknown): number => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 && n < SEEDS ? n : 0;
};

export function TestMaker({ gradeKey, gradeLabel, kids, sets, path, ko = false }: { gradeKey: string; gradeLabel: string; kids: boolean; sets: TmSet[]; path: string; ko?: boolean }) {
  // 高校のページでは、科目（数学Ⅰ・物理基礎など）が「教科」の位置に入る
  const kyoka = ko ? "科目" : "教科";
  const total = useMemo(() => sets.reduce((a, s) => a + s.units.length, 0), [sets]);
  const starts = useMemo(() => {
    let n = 0;
    return sets.map((s) => {
      const at = n;
      n += s.units.length;
      return at;
    });
  }, [sets]);
  const [sel, setSel] = useState<boolean[]>(() => new Array<boolean>(total).fill(false));
  const [per, setPer] = useState<Per>(1);
  const [order, setOrder] = useState<Order>("r");
  const [seed, setSeed] = useState(0);
  const [title, setTitle] = useState("");
  const [ans, setAns] = useState(true);
  const [ready, setReady] = useState(false);
  const [stale, setStale] = useState(false);
  const [open, setOpen] = useState<boolean[]>(() => sets.map((_, i) => i === 0));
  const made = useRef(false);

  // 開いたとき：リンクに範囲が入っていればそれを使う。なければ、この端末に残した前回の内容を使う。
  useEffect(() => {
    // えらんだ単元がある教科は、開いた状態にする（1つもないときは、いちばん上の教科だけ）
    const applySel = (next: boolean[]) => {
      setSel(next);
      const any = next.some(Boolean);
      setOpen(sets.map((s, si) => (any ? s.units.some((_u, k) => next[starts[si] + k]) : si === 0)));
    };
    const fromHash = (): boolean => {
      const h = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const r = h.get("r");
      if (!r) return false;
      if (Number(h.get("c")) !== total) {
        // 単元の数が、リンクを作ったときと変わっている（単元が足された）。まちがった範囲を出さないように、えらび直してもらう。
        setStale(true);
        return false;
      }
      applySel(decodeSel(r, total));
      setPer(asPer(h.get("n")));
      setOrder(asOrder(h.get("o")));
      setSeed(asSeed(h.get("s")));
      return true;
    };
    let used = fromHash();
    try {
      const all = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, Partial<Saved> | undefined>;
      const s = all[gradeKey];
      if (s) {
        if (typeof s.t === "string") setTitle(s.t.slice(0, 30));
        if (typeof s.a === "boolean") setAns(s.a);
        if (!used && typeof s.r === "string") {
          applySel(decodeSel(s.r, total));
          setPer(asPer(s.n));
          setOrder(asOrder(s.o));
          setSeed(asSeed(s.s));
          used = true;
        }
      }
    } catch {
      /* 端末に残せない設定のときは、何も読まない */
    }
    setReady(true);
    const onHash = () => {
      fromHash();
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [gradeKey, total, sets, starts]);

  const blocks = useMemo(() => buildTest(sets, sel, per, order, seed), [sets, sel, per, order, seed]);
  const nUnits = sel.reduce((a, v) => a + (v ? 1 : 0), 0);
  const nQ = blocks.reduce((a, b) => a + b.items.length, 0);
  const hash = useMemo(() => testMakerHash(sel, total, per, order, seed), [sel, total, per, order, seed]);

  // えらぶたびに、端末に残し、ページのリンク（# のうしろ）も今の範囲に合わせる
  useEffect(() => {
    if (!ready) return;
    try {
      const all = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, Saved>;
      all[gradeKey] = { r: encodeSel(sel), n: per, o: order, s: seed, t: title, a: ans };
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {
      /* 残せなくても、そのまま使える */
    }
    try {
      window.history.replaceState(null, "", hash ? `#${hash}` : window.location.pathname + window.location.search);
    } catch {
      /* リンクを書きかえられなくても、そのまま使える */
    }
    if (nQ > 0 && !made.current) {
      made.current = true;
      trackEvent("testmaker_make", { id: gradeKey });
    }
  }, [ready, gradeKey, sel, per, order, seed, title, ans, hash, nQ]);

  const toggle = (i: number) => setSel((p) => p.map((v, k) => (k === i ? !v : v)));
  const setRange = (from: number, len: number, on: boolean) => setSel((p) => p.map((v, k) => (k >= from && k < from + len ? on : v)));
  const print = () => {
    trackEvent("testmaker_print", { id: gradeKey, units: String(nUnits), qs: String(nQ), per: String(per), order, ans: ans ? "1" : "0" });
    window.print();
  };

  const T = kids
    ? {
        step1: "1. 範囲《はんい》の 単元《たんげん》を えらぶ",
        hint1: "学校《がっこう》の テストの 範囲《はんい》を 見《み》て、同《おな》じ 単元《たんげん》に しるしを つけます。教科《きょうか》の 名前《なまえ》を おすと、単元《たんげん》が ひらきます。",
        all: "ぜんぶ えらぶ",
        none: "はずす",
        picked: "えらんだ",
        step2: "2. 問題《もんだい》の 数《かず》と ならべ方《かた》",
        per: "1単元《たんげん》あたり",
        q: "問《もん》",
        order: "ならべ方《かた》",
        orderR: "範囲《はんい》の じゅん",
        orderM: "教科《きょうか》の 中《なか》で まぜる",
        title: "テストの 題《だい》（紙《かみ》に 印刷《いんさつ》されます）",
        titleNote: "題《だい》は、この 端末《たんまつ》の 中《なか》にだけ のこります。",
        titleDefault: "かくにんテスト",
        ans: "答《こた》えの ページ",
        ansOn: "つける",
        ansOff: "つけない",
        swap: "問《と》いを 入《い》れかえる",
        sumUnits: "えらんだ 単元《たんげん》",
        sumQ: "問題《もんだい》",
        print: "印刷《いんさつ》する",
        empty: "単元《たんげん》を えらぶと、ここに テストが 出《で》ます。",
        made: "できた テスト",
        name: "名前《なまえ》",
        open: "答《こた》えを見《み》る",
        answer: "答《こた》え：",
        answers: "答《こた》えと わけ",
        review: "を 図《ず》で ふり返《かえ》る",
        stale: "この リンクを 作《つく》った ときから、単元《たんげん》が ふえています。もう一度《いちど》 範囲《はんい》を えらんで ください。",
        qrLabel: "この テストを 画面《がめん》で ひらく",
      }
    : {
        step1: "1. 範囲の単元をえらぶ",
        hint1: `学校の範囲表を見て、同じ単元にチェックを入れます。${kyoka}の名前をおすと、単元の一覧が開きます。`,
        all: "ぜんぶえらぶ",
        none: "はずす",
        picked: "えらんだ",
        step2: "2. 問題の数と並べ方",
        per: "1単元あたり",
        q: "問",
        order: "並べ方",
        orderR: "範囲の順",
        orderM: `${kyoka}の中でまぜる`,
        title: "テストの題（紙に印刷されます）",
        titleNote: "題は、この端末の中にだけ残ります。",
        titleDefault: "確認テスト",
        ans: "答えのページ",
        ansOn: "つける",
        ansOff: "つけない",
        swap: "問いを入れかえる",
        sumUnits: "えらんだ単元",
        sumQ: "問題",
        print: "印刷する・PDFで保存する",
        empty: "単元をえらぶと、ここにテストが出ます。",
        made: "できたテスト",
        name: "名前",
        open: "答えを見る",
        answer: "答え：",
        answers: "答えとわけ",
        review: "を図解でふり返る",
        stale: "このリンクを作ったときから、単元が増えています。もう一度、範囲をえらんでください。",
        qrLabel: "このテストを画面で開く",
      };
  const sheetTitle = title.trim() || `${gradeLabel}の${kids ? " " : ""}${T.titleDefault}`;
  const seg = (on: boolean) => `min-h-[40px] rounded-full border-[1.5px] border-[#15172B] px-3.5 text-[13px] font-black ${on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`;
  const mini = "min-h-[36px] rounded-full border-[1.5px] border-[#15172B] bg-white px-3 text-[12px] font-black text-[#15172B]";
  // 入れかえて変わるのは、まぜているときか、えらんだ単元に per より多くの問いがあるとき
  const hasMore = sets.some((s, si) => s.units.some((u, k) => sel[starts[si] + k] && u.qs.length > per));
  const canSwap = nQ > 0 && (order === "m" || hasMore);
  const testUrl = `${SITE}${path}${hash ? `#${hash}` : ""}`;

  return (
    <div>
      <style>{`@media print { @page { size: A4 portrait; margin: 12mm; } }`}</style>

      <div className="print:hidden">
        {stale && (
          <p role="status" className="m-0 mb-3 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] px-3 py-2 text-[13px] font-bold leading-relaxed">
            <Rich text={T.stale} />
          </p>
        )}

        <h2 className="m-0 text-[17px] font-black">
          <Rich text={T.step1} />
        </h2>
        <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
          <Rich text={T.hint1} />
        </p>
        <div className="mt-3 grid gap-2">
          {sets.map((s, si) => {
            const from = starts[si];
            const on = s.units.reduce((a, _u, k) => a + (sel[from + k] ? 1 : 0), 0);
            return (
              <details
                key={s.id}
                open={open[si] ?? false}
                onToggle={(e) => {
                  const now = e.currentTarget.open;
                  setOpen((p) => (p[si] === now ? p : p.map((v, k) => (k === si ? now : v))));
                }}
                className="rounded-[12px] border-[1.5px] border-[#15172B] bg-white"
              >
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 text-[15px] font-black [&::-webkit-details-marker]:hidden">
                  <span>
                    <Rich text={s.name} />
                  </span>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-black ${on > 0 ? "bg-[#FFE45C]" : "bg-[#F1EFE4] text-[#3A3D55]"}`}>
                    <Rich text={T.picked} /> {on}／{s.units.length}
                  </span>
                </summary>
                <div className="border-t-[1.5px] border-[#15172B] px-3.5 pb-3 pt-2.5">
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => setRange(from, s.units.length, true)} className={mini}>
                      {T.all}
                    </button>
                    <button type="button" onClick={() => setRange(from, s.units.length, false)} className={mini}>
                      {T.none}
                    </button>
                  </div>
                  <ul className="m-0 mt-2 grid list-none gap-x-4 p-0 sm:grid-cols-2">
                    {s.units.map((u, k) => (
                      <li key={u.id}>
                        <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[14px] font-bold leading-snug">
                          <input type="checkbox" checked={sel[from + k] ?? false} onChange={() => toggle(from + k)} className="h-5 w-5 shrink-0 accent-[#1533B8]" />
                          <span>
                            <Rich text={u.name} />
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            );
          })}
        </div>

        <h2 className="m-0 mt-6 text-[17px] font-black">
          <Rich text={T.step2} />
        </h2>
        <div className="mt-2 grid gap-3">
          <div>
            <p className="m-0 text-[13px] font-black text-[#3A3D55]">
              <Rich text={T.per} />
            </p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {([1, 2, 3] as Per[]).map((n) => (
                <button key={n} type="button" aria-pressed={per === n} onClick={() => setPer(n)} className={seg(per === n)}>
                  <Rich text={`${n}${T.q}`} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="m-0 text-[13px] font-black text-[#3A3D55]">
              <Rich text={T.order} />
            </p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={order === "r"} onClick={() => setOrder("r")} className={seg(order === "r")}>
                <Rich text={T.orderR} />
              </button>
              <button type="button" aria-pressed={order === "m"} onClick={() => setOrder("m")} className={seg(order === "m")}>
                <Rich text={T.orderM} />
              </button>
            </div>
          </div>
          <div>
            <p className="m-0 text-[13px] font-black text-[#3A3D55]">
              <Rich text={T.ans} />
            </p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              <button type="button" aria-pressed={ans} onClick={() => setAns(true)} className={seg(ans)}>
                {T.ansOn}
              </button>
              <button type="button" aria-pressed={!ans} onClick={() => setAns(false)} className={seg(!ans)}>
                {T.ansOff}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="tm-title" className="block text-[13px] font-black text-[#3A3D55]">
              <Rich text={T.title} />
            </label>
            <input
              id="tm-title"
              type="text"
              value={title}
              maxLength={30}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`${gradeLabel}の${kids ? " " : ""}${T.titleDefault}`}
              className="mt-1.5 min-h-[44px] w-full rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[15px]"
            />
            <p className="m-0 mt-1 text-[12px] text-[#3A3D55]">
              <Rich text={T.titleNote} />
            </p>
          </div>
        </div>

        <div className="sticky bottom-2 z-10 mt-5 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 shadow-[0_3px_0_#15172B]">
          <p className="m-0 text-[13.5px] font-black" aria-live="polite">
            <Rich text={`${T.sumUnits} ${nUnits}・${T.sumQ} ${nQ}${T.q}`} />
          </p>
          <div className="flex flex-wrap gap-2">
            {canSwap && (
              <button type="button" onClick={() => setSeed((v) => (v + 1) % SEEDS)} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B]">
                <Rich text={T.swap} />
              </button>
            )}
            <button type="button" onClick={print} disabled={nQ === 0} className="min-h-[44px] rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] disabled:opacity-40">
              <Rich text={T.print} />
            </button>
          </div>
        </div>
      </div>

      {/* できたテスト（画面では「答えを見る」で開く。印刷では、問い → 答えのページ） */}
      <section className="mt-6 print:mt-0" aria-label="できたテスト">
        <h2 className="m-0 text-[17px] font-black print:hidden">
          <Rich text={nQ > 0 ? `${T.made}（${nQ}${T.q}）` : T.made} />
        </h2>
        {nQ === 0 ? (
          <p className="m-0 mt-2 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3.5 py-4 text-[14px] leading-relaxed text-[#3A3D55] print:hidden">
            <Rich text={T.empty} />
          </p>
        ) : (
          <>
            <div className="hidden print:block">
              <div className="flex items-end justify-between gap-3 border-b-2 border-black pb-1">
                <p className="m-0 text-[18px] font-black leading-tight">
                  <Rich text={sheetTitle} />
                </p>
                <p className="m-0 shrink-0 text-[12px]">
                  　　月　　日　　<Rich text={T.name} />（　　　　　　　　　　　　）　　　　　／{nQ}
                </p>
              </div>
              <p className="m-0 mt-1 text-[9.5px] text-[#3A3D55]">
                アオハルラーンの範囲テストメーカーで作成　app.bluespring.co.jp{path}
              </p>
            </div>
            <div className="mt-3 grid gap-5 print:mt-2 print:block">
              {blocks.map((b) => (
                <section key={b.id} className="print:mt-3">
                  <h3 className="m-0 break-after-avoid text-[16px] font-black print:text-[14px]">
                    <Rich text={b.name} />
                  </h3>
                  <ol className="m-0 mt-2 grid list-none gap-2 p-0 print:mt-1 print:gap-1.5">
                    {b.items.map((c) => (
                      <li key={`${c.unit}-${c.no}`} className="break-inside-avoid rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-3 print:rounded-none print:border-0 print:p-0">
                        <p className={`m-0 text-[14.5px] font-bold leading-relaxed ${kids ? "print:text-[16px]" : "print:text-[12.5px]"}`}>
                          <span className="mr-1.5 font-black text-[#1533B8] print:text-black">Q{c.no}.</span>
                          <Rich text={c.q} />
                        </p>
                        <div aria-hidden="true" className={`mt-1 hidden border-b border-dashed border-[#999] print:block ${kids ? "h-[38px]" : "h-[26px]"}`} />
                        <details className="mt-1.5 print:hidden">
                          <summary className="inline-flex min-h-[36px] cursor-pointer list-none items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3.5 text-[12.5px] font-black [&::-webkit-details-marker]:hidden">
                            <Rich text={T.open} />
                          </summary>
                          <div className="mt-2 rounded-[10px] bg-[#FFFBE6] px-3 py-2">
                            <p className="m-0 text-[14.5px] font-black">
                              <Rich text={T.answer} />
                              <Rich text={c.a} />
                            </p>
                            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
                              <Rich text={c.why} />
                            </p>
                            <Link href={`/learn/lecture/${c.unit}`} className="mt-1 inline-flex min-h-[40px] items-center text-[12.5px] font-bold text-[#1533B8] underline underline-offset-2">
                              <span>
                                <Rich text={`${c.unitName}${T.review}`} />
                              </span>
                            </Link>
                          </div>
                        </details>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>

            {/* 印刷のときだけ：答えのページ（「つけない」のときは出さない） */}
            {ans && (
              <section className="relative hidden print:block print:break-before-page">
                <p className="m-0 pr-[84px] text-[16px] font-black">
                  <Rich text={`${sheetTitle}　${T.answers}`} />
                </p>
                <QrCode url={testUrl} size={72} label="このテストの QR コード" className="absolute right-0 top-0" />
                <p className="m-0 mt-0.5 pr-[84px] text-[9.5px] text-[#3A3D55]">
                  <Rich text={T.qrLabel} />：右の QR コード
                </p>
                <ol className="m-0 mt-8 grid list-none gap-1.5 p-0">
                  {blocks.flatMap((b) =>
                    b.items.map((c) => (
                      <li key={`a-${c.unit}-${c.no}`} className={`break-inside-avoid leading-relaxed ${kids ? "text-[13.5px]" : "text-[12.5px]"}`}>
                        <b>Q{c.no}. </b>
                        <b>
                          <Rich text={c.a} />
                        </b>
                        <span className="text-[#3A3D55]">
                          　<Rich text={c.why} />
                        </span>
                      </li>
                    )),
                  )}
                </ol>
              </section>
            )}
          </>
        )}
      </section>

      <div className="mt-6 print:hidden">
        <SendRow
          path={`${path}${hash ? `#${hash}` : ""}`}
          text={nQ > 0 ? `${gradeLabel}の確認テスト（${nQ}問・答えつき）` : `${gradeLabel}の範囲テストメーカー（単元をえらんで確認テストを印刷）`}
          place="testmaker"
          kids={kids}
        />
      </div>
    </div>
  );
}
