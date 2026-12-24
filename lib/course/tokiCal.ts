// 冬期講習の「カレンダーに入れる」（2026-12-25）。毎日おなじ時刻に、時間割へもどる予定を入れる。
// 予定は使う人のカレンダーに入るだけで、こちらには何も送られない・残らない。
export const CAL_TIMES = [
  { t: "0700", label: "朝7時" },
  { t: "1300", label: "昼1時" },
  { t: "1700", label: "夕方5時" },
  { t: "1900", label: "夜7時" },
] as const;
export const CAL_TITLE = "アオハル冬期講習 きょうのコマ";
export const CAL_URL = "https://app.bluespring.co.jp/learn/fuyu#kyou";
export const CAL_NOTE = "時間割を作った端末で開いてください。";

const ymd = (d: string) => d.replace(/-/g, "");
/** 15分後（時刻は4けた） */
const plus15 = (t: string) => {
  const m = +t.slice(0, 2) * 60 + +t.slice(2) + 15;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}${String(m % 60).padStart(2, "0")}`;
};
export const calOk = (d: string, t: string, n: number) =>
  /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d && CAL_TIMES.some((x) => x.t === t) && Number.isInteger(n) && n >= 1 && n <= 14;

/** iPhone・パソコンのカレンダー用のファイルの住所 */
export const icsHref = (d: string, t: string, n: number) => `/learn/fuyu/calendar?d=${d}&t=${t}&n=${n}`;
/** Google カレンダーの「予定を作る」画面 */
export const googleCalHref = (d: string, t: string, n: number) =>
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(CAL_TITLE)}&dates=${ymd(d)}T${t}00/${ymd(d)}T${plus15(t)}00&ctz=Asia/Tokyo&recur=${encodeURIComponent(`RRULE:FREQ=DAILY;COUNT=${n}`)}&details=${encodeURIComponent(`${CAL_URL}\n${CAL_NOTE}`)}`;

/** 1行は75バイトまで（RFC 5545）。こえる行は、次の行の頭に空白を入れて折る */
function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (bytes + b > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}

export function buildIcs(d: string, t: string, n: number, now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Bluespring//Aoharu Learn//JA",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VTIMEZONE",
      "TZID:Asia/Tokyo",
      "BEGIN:STANDARD",
      "DTSTART:19700101T000000",
      "TZOFFSETFROM:+0900",
      "TZOFFSETTO:+0900",
      "TZNAME:JST",
      "END:STANDARD",
      "END:VTIMEZONE",
      "BEGIN:VEVENT",
      `UID:toki-${ymd(d)}-${t}-${n}@app.bluespring.co.jp`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Tokyo:${ymd(d)}T${t}00`,
      `DTEND;TZID=Asia/Tokyo:${ymd(d)}T${plus15(t)}00`,
      `RRULE:FREQ=DAILY;COUNT=${n}`,
      `SUMMARY:${CAL_TITLE}`,
      `DESCRIPTION:${CAL_URL}\\n${CAL_NOTE}`,
      `URL:${CAL_URL}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${CAL_TITLE}`,
      "TRIGGER:PT0M",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .map(fold)
      .join("\r\n") + "\r\n"
  );
}
