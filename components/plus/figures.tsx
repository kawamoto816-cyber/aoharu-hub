// アオハル プラスルームの、説明に使う小さな図（2026-12-31 じゅんさんの依頼：文字だらけにしない。図で見せる）。
// どれも、形と短い言葉だけの絵（飾り）。数字は見本。色は、サイトの色（紺 #15172B・青 #1533B8・黄 #FFE45C・紙 #F7F6F1）。
// 保護者の方のページ（components/plus/ParentPage.tsx）と、部屋のチュートリアル（components/plus/RoomGuide.tsx）から使う。

const INK = "#15172B";
const BLUE = "#1533B8";
const YELLOW = "#FFE45C";
const PAPER = "#F7F6F1";
const GREEN = "#11643A";
const SOFT = "#DCE6F5";

type FigProps = { className?: string; title?: string };
const base = (title?: string) => (title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const });

/** 記録が残る：スマホとパソコンに、同じ記録が出ている */
export function FigSave({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      {/* パソコン */}
      <rect x="92" y="26" width="124" height="80" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="80" y="108" width="148" height="10" rx="5" fill={INK} />
      <rect x="106" y="74" width="14" height="22" rx="3" fill={BLUE} />
      <rect x="128" y="60" width="14" height="36" rx="3" fill={BLUE} />
      <rect x="150" y="48" width="14" height="48" rx="3" fill={YELLOW} stroke={INK} strokeWidth="2" />
      <rect x="172" y="66" width="14" height="30" rx="3" fill={BLUE} />
      <line x1="102" y1="97" x2="204" y2="97" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* スマホ */}
      <rect x="20" y="40" width="50" height="88" rx="9" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="30" y="98" width="7" height="14" rx="2" fill={BLUE} />
      <rect x="41" y="88" width="7" height="24" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      <rect x="52" y="94" width="7" height="18" rx="2" fill={BLUE} />
      <rect x="30" y="52" width="30" height="6" rx="3" fill={SOFT} />
      <rect x="30" y="63" width="20" height="6" rx="3" fill={SOFT} />
      {/* つながる印 */}
      <path d="M74 62 h13 M82 56 l6 6 l-6 6" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M88 82 h-13 M80 76 l-6 6 l6 6" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="205" cy="34" r="13" fill={GREEN} />
      <path d="M199 34 l4 5 l8 -9" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 次のテストの目標 → きょうやること：カレンダーの「あと12日」から、やることの表へ */
export function FigGoal({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      {/* カレンダー */}
      <rect x="18" y="32" width="86" height="88" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="18" y="32" width="86" height="24" rx="10" fill={BLUE} stroke={INK} strokeWidth="3" />
      <rect x="18" y="46" width="86" height="10" fill={BLUE} />
      <line x1="18" y1="56" x2="104" y2="56" stroke={INK} strokeWidth="3" />
      <rect x="36" y="24" width="7" height="16" rx="3.5" fill={INK} />
      <rect x="79" y="24" width="7" height="16" rx="3.5" fill={INK} />
      <text x="61" y="50" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">
        テスト
      </text>
      <text x="61" y="88" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>
        あと
      </text>
      <text x="61" y="112" textAnchor="middle" fontSize="24" fontWeight="900" fill={BLUE}>
        12日
      </text>
      {/* 矢印 */}
      <path d="M112 76 h20" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M128 68 l8 8 l-8 8" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* やることの表 */}
      <rect x="144" y="26" width="80" height="100" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="154" y="38" width="60" height="8" rx="4" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      {[58, 80, 102].map((y, i) => (
        <g key={y}>
          <rect x="154" y={y} width="15" height="15" rx="4" fill={i === 0 ? GREEN : "#fff"} stroke={INK} strokeWidth="2" />
          {i === 0 && <path d={`M157 ${y + 8} l3 4 l6 -8`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="176" y={y + 4} width={i === 1 ? 30 : 38} height="7" rx="3.5" fill={SOFT} />
        </g>
      ))}
    </svg>
  );
}

/** 保護者の方にメール：封筒から、数だけの紙が出ている */
export function FigMail({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      {/* 紙 */}
      <rect x="62" y="16" width="116" height="84" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <text x="76" y="38" fontSize="11" fontWeight="900" fill={BLUE}>
        週のまとめ
      </text>
      <text x="76" y="57" fontSize="11" fontWeight="700" fill={INK}>
        学習した日
      </text>
      <text x="164" y="57" textAnchor="end" fontSize="12" fontWeight="900" fill={INK}>
        5日
      </text>
      <text x="76" y="74" fontSize="11" fontWeight="700" fill={INK}>
        読んだ授業
      </text>
      <text x="164" y="74" textAnchor="end" fontSize="12" fontWeight="900" fill={INK}>
        6こ
      </text>
      {/* 封筒 */}
      <path d="M40 82 h160 v52 a8 8 0 0 1 -8 8 h-144 a8 8 0 0 1 -8 -8 z" fill={YELLOW} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 82 l80 36 l80 -36" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="196" cy="34" r="16" fill={BLUE} stroke={INK} strokeWidth="3" />
      <path d="M196 25 v10 l7 4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 小さな丸い絵（手順の番号のとなり・チュートリアルに使う） */
export type IconName = "login" | "mail" | "clock" | "flag" | "quest" | "chart" | "door" | "book" | "star";
export function StepIcon({ name, className = "" }: { name: IconName; className?: string }) {
  const s = { fill: "none", stroke: INK, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill={YELLOW} stroke={INK} strokeWidth="2.4" />
      {name === "login" && (
        <>
          <circle cx="24" cy="19" r="6" {...s} fill="#fff" />
          <path d="M12 37 c2 -9 22 -9 24 0" {...s} fill="#fff" />
        </>
      )}
      {name === "mail" && (
        <>
          <rect x="11" y="15" width="26" height="19" rx="3" {...s} fill="#fff" />
          <path d="M11 17 l13 10 l13 -10" {...s} />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="24" cy="24" r="12" {...s} fill="#fff" />
          <path d="M24 17 v8 l5 3" {...s} />
        </>
      )}
      {name === "flag" && (
        <>
          <path d="M16 36 v-24" {...s} />
          <path d="M16 13 h17 l-4 6 l4 6 h-17 z" {...s} fill={BLUE} />
        </>
      )}
      {name === "quest" && (
        <>
          <rect x="13" y="11" width="22" height="26" rx="3" {...s} fill="#fff" />
          <path d="M17 19 l2.5 3 l4.5 -5 M27 19 h4 M17 29 h14" {...s} />
        </>
      )}
      {name === "chart" && (
        <>
          <path d="M12 36 h24" {...s} />
          <rect x="15" y="25" width="5" height="9" rx="1.5" {...s} fill="#fff" />
          <rect x="22" y="19" width="5" height="15" rx="1.5" {...s} fill="#fff" />
          <rect x="29" y="13" width="5" height="21" rx="1.5" {...s} fill={BLUE} />
        </>
      )}
      {name === "door" && (
        <>
          <rect x="15" y="10" width="18" height="28" rx="2" {...s} fill="#fff" />
          <circle cx="29" cy="25" r="1.6" fill={INK} />
        </>
      )}
      {name === "book" && (
        <>
          <path d="M24 15 c-4 -3 -9 -3 -12 -1 v20 c3 -2 8 -2 12 1 c4 -3 9 -3 12 -1 v-20 c-3 -2 -8 -2 -12 1 z" {...s} fill="#fff" />
          <path d="M24 15 v20" {...s} />
        </>
      )}
      {name === "star" && <path d="M24 11 l4 8.5 l9 1.2 l-6.6 6.3 l1.7 9 l-8.1 -4.4 l-8.1 4.4 l1.7 -9 l-6.6 -6.3 l9 -1.2 z" {...s} fill="#fff" />}
    </svg>
  );
}

/** 封筒の小さな印（時計の線の「メールが届く」ところ） */
export function MailMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 22" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="25" height="19" rx="3" fill={YELLOW} stroke={INK} strokeWidth="2" />
      <path d="M2 3 l12 9 l12 -9" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
