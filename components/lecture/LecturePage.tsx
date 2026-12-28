import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import type { Lecture } from "@/lib/lecture/types";
import { lectureUnitInfo } from "@/lib/lecture";
import { bookPlace } from "@/lib/lecture/book";
import { findKyoka } from "@/lib/learn/kyoka";
import { LectureFigure } from "./Figure";
import { Rich } from "./Rich";
import { LecturePhotoView } from "./Photo";
import { LectureStoryView } from "./Story";
import { MissionCard, MissionComplete } from "./Mission";
import { MoshiLink } from "@/components/moshi/MoshiLink";
import { StartLinks } from "./StartLinks";
import { NazeSensei } from "@/components/naze/NazeSensei";
import { KoeSetsumei } from "@/components/koe/KoeSetsumei";
import { OshieruLink } from "@/components/oshieru/OshieruLink";
import { isLowUnit } from "@/lib/naze";
import { BookNav } from "./BookNav";
import { ReadMarker } from "./ReadMarker";
import { UnitLand } from "./UnitLand";
import { TryThree } from "./v2/TryThree";
import { TeachPick } from "./v2/TeachPick";
import { FlowResult, StepRail } from "./v2/Flow";
import { ForAdults } from "./v2/ForAdults";
import { SiteGuide } from "@/components/toc/SiteGuide";
import { SeasonLinks } from "./v2/SeasonLinks";
import { KyotsuBridge } from "./v2/KyotsuBridge";
import { TokiReturn } from "@/components/course/TokiReturn";
import { TokiHere } from "@/components/course/TokiHere";
import { UntilWinter } from "@/components/course/UntilWinter";
import { shukudaiHref } from "@/lib/course/toki";
import { tokiOfUnit } from "@/lib/course/tokiGrades";
import { Points } from "./v2/Points";
import { pointsOf } from "@/lib/lecture/points";
import { teachPickOf } from "@/lib/oshieru/pick";
import { oshieruHref } from "@/lib/oshieru";
import { needsOf } from "@/lib/sakanobori";
import { LECTURE_V2_SUFFIX } from "@/lib/lecture/v2";
import { ReciteCard } from "./Recite";
import { reciteAudio } from "@/lib/tts/recite";
import { voiceCredit } from "@/lib/tts/manzai";
import { jugyoHref, jugyoSpan } from "@/lib/jugyo";

// 図解レクチャーの1単元のページ本体：導入 →（ちょっと待った授業があれば、その入口）→ 図解つきの節 → よくあるまちがい → 確認 → 次にやる教材。

// v2 = 新しい1本道のページ（2026-12-16 戦略キュー S10〜S15）。/learn/lecture/<単元id>/v2 だけで使う。
//   ためす（確認の問いを読む前に）→ わかる（本文）→ 教える（えらんで教える・AIなし）→ もう一度ためす → きょうの成果。
//   v2 でないとき（いまのページ）の出力は、これまでと同じ。
export function LecturePage({ lec, v2 = false }: { lec: Lecture; v2?: boolean }) {
  const info = lectureUnitInfo(lec.unit);
  const name = info?.name ?? lec.unit;
  // 小学校の単元は、見出しなどの決まった文言にもルビをつける
  const kids = lec.unit.startsWith("e-");
  const L = kids
    ? { hook: "導入《どうにゅう》　なぜ学《まな》ぶの？", check: "確認《かくにん》しよう", next: "次《つぎ》にやる教材《きょうざい》", open: "答《こた》えを見《み》る", close: "答《こた》えをとじる", back: "学校《がっこう》の教科《きょうか》の地図《ちず》にもどる", answer: "答《こた》え：" }
    : { hook: "導入　なぜ学ぶの？", check: "確認しよう", next: "次にやる教材", open: "答えを見る", close: "答えをとじる", back: "学校の教科の地図にもどる", answer: "答え：" };
  const place = bookPlace(lec.unit);
  const jugyo = jugyoSpan(lec.unit);
  const kyoka = place ? findKyoka(place.kyoka) : undefined;
  let figNo = 0;
  let photoNo = 0;
  // v2：ためす（確認の問い）・教える（えらんで教える）・1問もできなかったときの前の単元
  const tryItems = v2 ? lec.check.slice(0, 3) : [];
  const teach = v2 ? teachPickOf(lec.unit) : null;
  const backNeed = v2 ? needsOf(lec.unit).find((n) => lectureUnitInfo(n.unit)) : undefined;
  const backInfo = backNeed ? lectureUnitInfo(backNeed.unit) : undefined;
  // 冬期講習（2026-12-25）：この単元の学年・教科。3問のあとの「ここから始める」と、先生への宿題セットの案内に使う
  const toki = v2 ? tokiOfUnit(lec.unit) : null;
  const back = backNeed && backInfo ? { label: `${backInfo.group}　${backInfo.name}`, href: `/learn/lecture/${backNeed.unit}${LECTURE_V2_SUFFIX}` } : undefined;
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, place && kyoka ? { href: `/learn/kyoka/${kyoka.key}#book-${place.level}`, label: kyoka.name } : { href: "/learn/school", label: "学校の教科" }, { label: name }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        図解レクチャー{info && `　${info.level}・${info.subject}・${info.group}`}
      </p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight"><Rich text={lec.nameRuby ?? name} /></h1>
      <p className="m-0 mt-2 text-[16px] font-black leading-snug text-[#3A3D55]"><Rich text={lec.title} /></p>
      {v2 && (
        <>
          <StepRail unit={lec.unit} kids={kids} hasTeach={!!teach} />
          <TryThree unit={lec.unit} items={tryItems} kids={kids} phase="pre" back={back} />
          {toki && <TokiHere unit={lec.unit} kids={kids} gradeKey={toki.key} label={toki.label} kyoka={toki.kyoka} start={toki.start} />}
          {pointsOf(lec.unit) && <Points points={pointsOf(lec.unit)!} kids={kids} />}
        </>
      )}

      <section aria-labelledby="lec-hook" className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 sm:p-5">
        <h2 id="lec-hook" className="m-0 text-[13px] font-black text-[#1533B8]">
          <Rich text={L.hook} />
        </h2>
        <p className="m-0 mt-2 text-[15px] leading-relaxed">
          <Rich text={lec.hook} />
        </p>
        {lec.mystery && <MissionCard lec={lec} kids={kids} />}
        <ol className="m-0 mt-3 grid list-none gap-1 border-t border-dashed border-[#C9C6B4] p-0 pt-3 text-[13px] font-bold text-[#3A3D55]">
          {lec.sections.map((s, i) => (
            <li key={s.heading}>
              <a href={`#lec-s${i + 1}`} className="text-[#3A3D55] hover:text-[#1533B8]">
                {i + 1}. <Rich text={s.heading} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      {jugyo && (
        <Link href={jugyoHref(lec.unit)} className="mt-3 flex min-h-[52px] items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#15172B] px-3.5 py-2.5 text-white no-underline shadow-[3px_3px_0_#1533B8] transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5">
          <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#FFE45C] text-[13px] text-[#15172B]">
            ▶
          </span>
          <span className="min-w-0">
            <span className="block text-[14.5px] font-black leading-snug">
              <Rich text={kids ? "この単元《たんげん》を授業《じゅぎょう》で見《み》る" : "この単元を授業で見る"} />
            </span>
            <span className="block text-[12px] font-bold text-[#C9CEF2]">
              <Rich text={kids ? `約《やく》${jugyo.minutes}分《ふん》・${jugyo.stops}回《かい》止《と》まる　ちょっと待《ま》った授業《じゅぎょう》` : `約${jugyo.minutes}分・${jugyo.stops}回止まる　ちょっと待った授業`} />
            </span>
          </span>
          <span aria-hidden="true" className="ml-auto flex-none text-[16px] font-black">→</span>
        </Link>
      )}

      {!v2 && <StartLinks unit={lec.unit} kids={kids} />}

      {lec.sections.map((s, i) => (
        <section key={s.heading} id={`lec-s${i + 1}`} aria-labelledby={`lec-s${i + 1}-h`} className="mt-9 scroll-mt-4">
          <h2 id={`lec-s${i + 1}-h`} className="m-0 flex items-start gap-2.5 text-[19px] font-black leading-snug">
            <span aria-hidden="true" className="mt-[1px] flex h-7 w-7 flex-none items-center justify-center rounded-[8px] bg-[#15172B] text-[14px] text-white">
              {i + 1}
            </span>
            <span><Rich text={s.heading} /></span>
          </h2>
          {s.reading?.length ? (
            <>
              <p className="m-0 mt-2.5 rounded-[12px] border-l-4 border-[#FFE45C] bg-[#FFFBE6] px-3 py-2 text-[14px] font-bold leading-[1.75]">
                <Rich text={s.body} />
              </p>
              {s.reading.map((para, k) => (
                <p key={k} className="m-0 mt-3 text-[15.5px] leading-[1.95] [text-indent:1em]">
                  <Rich text={para} />
                </p>
              ))}
            </>
          ) : (
            <p className="m-0 mt-2.5 text-[15px] leading-[1.85]">
              <Rich text={s.body} />
            </p>
          )}
          {s.recite?.map((r) => <ReciteCard key={r.text} r={r} src={reciteAudio(r).src} credit={voiceCredit(reciteAudio(r).name)} />)}
          {s.photos?.map((ph) => <LecturePhotoView key={ph.src} ph={ph} no={++photoNo} />)}
          {s.figure && <LectureFigure fig={s.figure} no={++figNo} />}
          {s.reveal && <MissionComplete lec={lec} kids={kids} answer={s.reveal} />}
          {s.cliff && i < lec.sections.length - 1 && (
            <p className="m-0 mt-4 text-right text-[13.5px] font-black text-[#1533B8]">
              <a href={`#lec-s${i + 2}`} className="text-[#1533B8] no-underline">
                <Rich text={s.cliff} />
                <span className="ml-1.5 inline-block whitespace-nowrap rounded-full bg-[#1533B8] px-2 py-0.5 align-[1px] text-[11px] text-white">
                  {lec.mystery ? <Rich text={kids ? "つぎの手《て》がかりへ ↓" : "次の手がかりへ ↓"} /> : "次へ ↓"}
                </span>
              </a>
            </p>
          )}
        </section>
      ))}

      {lec.story && <LectureStoryView story={lec.story} kids={kids} />}

      <section aria-labelledby="lec-mis" className="mt-10">
        <h2 id="lec-mis" className="m-0 text-[19px] font-black">
          よくあるまちがい
        </h2>
        <ul className="m-0 mt-3 grid list-none gap-3 p-0">
          {lec.mistakes.map((m) => (
            <li key={m.wrong} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
              <p className="m-0 flex items-start gap-2 text-[14px] font-bold leading-snug text-[#B42318]">
                <span aria-hidden="true" className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#D9341F] text-[12px] font-black text-white">
                  ✕
                </span>
                <span>
                  <span className="sr-only">まちがい：</span>
                  <span><Rich text={m.wrong} /></span>
                </span>
              </p>
              <p className="m-0 mt-1.5 flex items-start gap-2 text-[14px] font-black leading-snug text-[#1533B8]">
                <span aria-hidden="true" className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[12px] font-black text-white">
                  ○
                </span>
                <span>
                  <span className="sr-only">正しくは：</span>
                  <Rich text={m.right} />
                </span>
              </p>
              <p className="m-0 mt-2 border-t border-dashed border-[#C9C6B4] pt-2 text-[13px] leading-relaxed text-[#3A3D55]"><Rich text={m.why} /></p>
            </li>
          ))}
        </ul>
      </section>

      {v2 && teach && <TeachPick unit={lec.unit} data={teach} kids={kids} oshieruHref={oshieruHref(lec.unit)} />}
      {v2 && (
        <>
          <TryThree unit={lec.unit} items={tryItems} kids={kids} phase="post" />
          <FlowResult unit={lec.unit} kids={kids} total={tryItems.length} next={lec.next[0]} />
          <TokiReturn unit={lec.unit} kids={kids} stamp />
          {lec.unit.startsWith("h-") && <KyotsuBridge unit={lec.unit} />}
          <SeasonLinks unit={lec.unit} kids={kids} />
          <ForAdults lec={lec} extra={toki?.shukudai ? <UntilWinter><Link href={`${shukudaiHref(toki.key)}?c=${toki.shukudai}&u=${lec.unit}`} className="inline-flex min-h-[40px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2">{toki.label}の冬休みの宿題セット（表紙・プリント・答えを1回で印刷）</Link></UntilWinter> : undefined} />
        </>
      )}
      {!v2 && (
      <section aria-labelledby="lec-chk" className="mt-10">
        <h2 id="lec-chk" className="m-0 text-[19px] font-black">
          <Rich text={L.check} />
        </h2>
        <ol className="m-0 mt-3 grid list-none gap-3 p-0">
          {lec.check.map((c, i) => (
            <li key={c.q} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
              <p className="m-0 text-[14.5px] font-bold leading-relaxed">
                <span className="mr-1.5 font-black text-[#1533B8]">Q{i + 1}.</span>
                <Rich text={c.q} />
              </p>
              <details className="group mt-2">
                <summary className="inline-flex min-h-[40px] cursor-pointer list-none items-center rounded-full border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[13px] font-black [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden"><Rich text={L.open} /></span>
                  <span className="hidden group-open:inline"><Rich text={L.close} /></span>
                </summary>
                <div className="mt-2 rounded-[10px] bg-[#FFFBE6] px-3 py-2">
                  <p className="m-0 text-[15px] font-black"><Rich text={L.answer} /><Rich text={c.a} /></p>
                  <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]"><Rich text={c.why} /></p>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>
      )}

      {/* いまのページ（v1）にも、高校の単元だけ共通テストの入口を出す（2026-12-17 じゅんさんの OK。1/15まで） */}
      {!v2 && lec.unit.startsWith("h-") && <KyotsuBridge unit={lec.unit} />}

      <UnitLand unit={lec.unit} v={v2 ? 2 : 1} />
      <ReadMarker unit={lec.unit} />
      <BookNav unit={lec.unit} kids={kids} />
      {v2 ? (
        <details className="mt-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-4 py-3">
          <summary className="min-h-[32px] cursor-pointer text-[14px] font-black">
            <Rich text={kids ? "ほかの道具《どうぐ》（模試《もし》・なぜなぜ先生《せんせい》・声《こえ》で説明《せつめい》）" : "ほかの道具（模試・なぜなぜ先生・声で説明）"} />
          </summary>
          <MoshiLink unit={lec.unit} className="mt-3" />
          <NazeSensei unit={lec.unit} low={isLowUnit(lec.unit)} className="mt-3" />
          <KoeSetsumei unit={lec.unit} low={isLowUnit(lec.unit)} className="mt-3" />
          {!teach && <OshieruLink unit={lec.unit} low={isLowUnit(lec.unit)} className="mt-3" />}
        </details>
      ) : (
        <>
          <MoshiLink unit={lec.unit} className="mt-3" />
          <NazeSensei unit={lec.unit} low={isLowUnit(lec.unit)} className="mt-3" />
          <KoeSetsumei unit={lec.unit} low={isLowUnit(lec.unit)} className="mt-3" />
          <OshieruLink unit={lec.unit} low={isLowUnit(lec.unit)} className="mt-3" />
        </>
      )}

      <section aria-labelledby="lec-next" className="mt-10 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#15172B] p-4 text-white sm:p-5">
        <h2 id="lec-next" className="m-0 text-[15px] font-black text-[#FFE45C]">
          <Rich text={L.next} />
        </h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {lec.next.map((x) => (
            <li key={x.href}>
              <Link href={x.href} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[12px] bg-white px-3.5 py-2 text-[14px] font-black text-[#15172B] no-underline">
                <span><Rich text={x.label} /></span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={`/learn/school#${lec.unit}`} className="flex min-h-[44px] items-center justify-between gap-2 rounded-[12px] border-[1.5px] border-white/40 px-3.5 py-2 text-[13px] font-bold text-white no-underline">
              <span><Rich text={L.back} /></span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </section>

      {/* はじめて来た人あての小さな案内（2026-12-28）。値段は書かない */}
      <SiteGuide unit={lec.unit} kids={kids} className="mt-6" />

      <p className="m-0 mt-6 text-center text-[12.5px] leading-[1.8] text-[#3A3D55]">
        学校・塾・教室で使いたい方へ：
        <Link href="/donyu" className="font-bold text-[#1533B8] underline underline-offset-2">
          導入のご案内
        </Link>
        ／
        <Link href={`/learn/contact?from=/learn/lecture/${lec.unit}`} className="font-bold text-[#1533B8] underline underline-offset-2">
          お問い合わせ
        </Link>
        ／
        <Link href="/learn/sensei" className="font-bold text-[#1533B8] underline underline-offset-2">
          先生向けの無料のひな形
        </Link>
      </p>
    </LearnShell>
  );
}
