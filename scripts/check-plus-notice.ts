// プラスルームの「その日かぎり」のお知らせ（lib/plus/notice.ts）と、見守りコースの受付の切りかえの点検。
//   npx tsx scripts/check-plus-notice.ts
import { PLUS } from "../lib/plus/config";
import { NOTICE_HIDE_DAYS, noticeCopy, noticeOn, noticePhase, wipeDayLabel } from "../lib/plus/notice";
import { inNotice, wipeList, wipeStart } from "../lib/plus/save";
import { COURSE_PRICE_JPY, coursePaidNote } from "../lib/station/course-kinds";
import { MIMAMORI, mimamoriMoved, mimamoriOpen } from "../lib/station/mimamori";
import { TOC_LIVE } from "../lib/toc/flags";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const jst = (s: string) => Date.parse(`${s}+09:00`);
const DAY = 86_400_000;

// ---- いつ出すか
const wipe = wipeStart();
ok(wipe === jst(`${PLUS.wipeFrom}T04:00:00`) && wipeDayLabel() === "1月23日", `切りかえは ${PLUS.wipeFrom} の朝4時（${wipeDayLabel()}）`);
ok(noticePhase(wipe - PLUS.noticeDays * DAY - 1, true) === null, "予告の前は、出さない");
ok(noticePhase(wipe - PLUS.noticeDays * DAY, true) === "before" && noticePhase(wipe - 1, true) === "before", "予告：切りかえの14日前から、切りかえまで");
ok(noticePhase(wipe, true) === "after" && noticePhase(wipe + 400 * DAY, true) === "after", "切りかえのあと");
for (const t of [wipe - 30 * DAY, wipe - DAY, wipe, wipe + DAY]) ok(noticePhase(t, false) === null, "公開の前は、いつでも出さない");
ok(inNotice(wipe - DAY, true) && !inNotice(wipe, true) && wipeList(wipe - 1, null, true).length === 0 && wipeList(wipe, null, true).length > 0, "予告のあいだは消さない。切りかえから「その日かぎり」");

// ---- 文：生徒が見る帯なので、値段・申し込みのことは書かない
for (const phase of ["before", "after"] as const)
  for (const signedIn of [false, true]) {
    const c = noticeCopy(phase, signedIn);
    const all = `${c.lead}${c.text}${c.link}`;
    ok(c.lead.includes("その日かぎり") && all.length < 110, `短い文：${all}`);
    ok(!/円|料金|有料|申し込|支払|購入|プラン|No\.?1|合格|成績|最短|最速/.test(all), `値段・申し込みの言葉が入っていない：${all}`);
    ok(signedIn ? c.text.includes("これまでどおり使えます") : c.text.includes("登録すると") && c.text.includes(`${PLUS.trialDays}日`), `相手に合った文：${all}`);
  }
ok(noticeCopy("before", false).lead.startsWith("1月23日から") && noticeCopy("after", false).lead.includes("朝4時に消えます"), "予告は日付、切りかえのあとは「朝4時に消えます」");

// ---- どのページに出すか
for (const p of ["/learn", "/learn/lecture/chu2-math-1", "/learn/gakko", "/station", "/station/room"]) ok(noticeOn(p), `出す：${p}`);
for (const p of ["/", "/plus", "/plus/hogosha", "/admin/plus", "/juku/home", "/parents", "/legal/terms", "/station/mimamori", "/learn/moshi/x", "/learn/exam/teiki", "/learn/kakomon/a/play", "/learn/oshieru/x", "/tensaku"]) ok(!noticeOn(p), `出さない：${p}`);
ok(NOTICE_HIDE_DAYS === 7, "閉じたら7日は出さない");

// ---- 見守りコースの受付：プラスルームの公開のあとは、終える
ok(mimamoriOpen() === (MIMAMORI.open && !TOC_LIVE.plusRoom) && mimamoriMoved() === (MIMAMORI.open && TOC_LIVE.plusRoom), "見守りコースの受付は、プラスルームの公開で終える");
ok(TOC_LIVE.plusRoom ? !mimamoriOpen() : mimamoriOpen() === MIMAMORI.open, "公開の前は、いままでどおり");

// ---- 直前コース：プラスルームにまとめたあとは、説明文に値段を書かない
ok(coursePaidNote(false) === "2週目からの伴走は4,980円（1回払い・自動更新なし）。" && coursePaidNote(false, "・全大学で使えます").includes("自動更新なし・全大学で使えます）"), `公開の前の説明文は、いままでどおり：${coursePaidNote(false)}`);
ok(coursePaidNote(true) === "2週目からの伴走は、アオハル プラスルームにふくまれます。" && !/円/.test(coursePaidNote(true, "・全大学で使えます")), "まとめたあとの説明文には、値段が無い");
ok(COURSE_PRICE_JPY === 4980, "直前コースの値段（公開の前）");

if (errors.length) {
  console.error(`✗ ${errors.length}件`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 問題ありません（予告 ${PLUS.noticeDays}日前から／切りかえ ${wipeDayLabel()} 朝${PLUS.dayStartsAtHour}時／いまの公開スイッチ：${TOC_LIVE.plusRoom ? "入" : "切"}）`);
