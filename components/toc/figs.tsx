// 「1枚でわかる使い方」と「料金のしくみ」に使う小さな図（2026-12-31 じゅんさんの依頼：図でわかるように。/start・/parents・/learn/sensei）。
// どれも、形と短い言葉だけの絵（飾り）。意味は、となりの文に書く。数字は見本。
// 色と線の太さは、アオハル プラスルームの図（components/plus/figures.tsx）と同じ。大きさも同じ（240×150）なので、ならべて使える。

const INK = "#15172B";
const BLUE = "#1533B8";
const YELLOW = "#FFE45C";
const PAPER = "#F7F6F1";
const GREEN = "#11643A";
const SOFT = "#DCE6F5";
const MINT = "#E7F6EC";

type FigProps = { className?: string; title?: string };
const base = (title?: string) => (title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const });
const bold = { fontWeight: 900 } as const;

/** えらぶ：スマホで、学年と教科をえらぶ */
export function FigPick({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <rect x="74" y="10" width="92" height="130" rx="13" fill="#fff" stroke={INK} strokeWidth="3" />
      {/* 学年 */}
      {["小", "中", "高"].map((t, i) => (
        <g key={t}>
          <rect x={83 + i * 26} y="22" width="22" height="20" rx="7" fill={i === 1 ? YELLOW : "#fff"} stroke={INK} strokeWidth="2" />
          <text x={94 + i * 26} y="37" textAnchor="middle" fontSize="13" fill={INK} {...bold}>
            {t}
          </text>
        </g>
      ))}
      {/* 教科 */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={83 + (i % 2) * 39} y={50 + Math.floor(i / 2) * 30} width="35" height="25" rx="6" fill={i === 1 ? BLUE : SOFT} stroke={i === 1 ? INK : "none"} strokeWidth="2" />
      ))}
      <rect x="83" y="113" width="74" height="7" rx="3.5" fill={SOFT} />
      <rect x="83" y="125" width="50" height="7" rx="3.5" fill={SOFT} />
      {/* 押すところ */}
      <circle cx="140" cy="63" r="17" fill="none" stroke={GREEN} strokeWidth="3.5" />
      <path d="M150 76 l12 16 l3 -9 l9 -2 z" fill={YELLOW} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <text x="37" y="72" textAnchor="middle" fontSize="18" fill={BLUE} {...bold}>
        登録
      </text>
      <text x="37" y="94" textAnchor="middle" fontSize="18" fill={BLUE} {...bold}>
        なし
      </text>
      <text x="204" y="72" textAnchor="middle" fontSize="18" fill={INK} {...bold}>
        小〜
      </text>
      <text x="204" y="94" textAnchor="middle" fontSize="18" fill={INK} {...bold}>
        高校
      </text>
    </svg>
  );
}

/** 1単元：ためす → わかる → 教える */
export function FigThree({ className = "", title }: FigProps) {
  const xs = [10, 88, 166];
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      {xs.map((x) => (
        <rect key={x} x={x} y="20" width="64" height="78" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
      ))}
      {/* ためす：？と、3問 */}
      <text x="42" y="66" textAnchor="middle" fontSize="38" fill={BLUE} {...bold}>
        ?
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={28 + i * 14} cy="84" r="4.5" fill={i === 0 ? YELLOW : "#fff"} stroke={INK} strokeWidth="2" />
      ))}
      {/* わかる：図 */}
      <path d="M100 86 v-48 M100 86 h42" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M103 80 l12 -16 l10 8 l14 -24" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="139" cy="48" r="5" fill={YELLOW} stroke={INK} strokeWidth="2" />
      {/* 教える：ふきだしと、AIの生徒 */}
      <rect x="174" y="28" width="38" height="24" rx="8" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
      <path d="M184 52 l-2 9 l10 -9" fill={YELLOW} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M181 37 h24 M181 44 h15" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="208" cy="78" r="13" fill={SOFT} stroke={INK} strokeWidth="2.5" />
      <circle cx="203.5" cy="76" r="2" fill={INK} />
      <circle cx="212.5" cy="76" r="2" fill={INK} />
      <path d="M203 83 q5 4 10 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* 矢印 */}
      {[78, 156].map((x) => (
        <path key={x} d={`M${x} 59 h6 M${x + 3} 54 l5 5 l-5 5`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {["ためす", "わかる", "教える"].map((t, i) => (
        <text key={t} x={xs[i] + 32} y="126" textAnchor="middle" fontSize="17" fill={INK} {...bold}>
          {t}
        </text>
      ))}
    </svg>
  );
}

/** たしかめる：模試の点と、大問ごとの棒 */
export function FigScore({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <rect x="26" y="16" width="118" height="120" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
      <text x="85" y="62" textAnchor="middle" fontSize="36" fill={BLUE} {...bold}>
        72
        <tspan fontSize="17" fill={INK}>
          点
        </tspan>
      </text>
      {[
        [80, BLUE],
        [38, YELLOW],
        [64, BLUE],
      ].map(([w, c], i) => (
        <g key={i}>
          <rect x="40" y={78 + i * 17} width="90" height="10" rx="5" fill={SOFT} />
          <rect x="40" y={78 + i * 17} width={w as number} height="10" rx="5" fill={c as string} stroke={c === YELLOW ? INK : "none"} strokeWidth="1.5" />
        </g>
      ))}
      {/* 時計（時間を計る） */}
      <circle cx="188" cy="50" r="26" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M188 33 v18 l11 7" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="182" y="18" width="12" height="7" rx="2" fill={INK} />
      <text x="188" y="106" textAnchor="middle" fontSize="16" fill={INK} {...bold}>
        自動で
      </text>
      <text x="188" y="126" textAnchor="middle" fontSize="16" fill={INK} {...bold}>
        採点
      </text>
    </svg>
  );
}

/** お子さんに送る：ふきだしから、お子さんのスマホへ */
export function FigSend({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <rect x="16" y="34" width="104" height="62" rx="14" fill={MINT} stroke={INK} strokeWidth="3" />
      <path d="M40 96 l-6 18 l22 -18" fill={MINT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M32 54 h72 M32 68 h54" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="32" y="77" width="46" height="9" rx="4.5" fill={BLUE} />
      <path d="M130 66 h26 M148 56 l10 10 l-10 10" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="170" y="18" width="54" height="104" rx="11" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="180" y="34" width="34" height="8" rx="4" fill={SOFT} />
      <rect x="180" y="48" width="34" height="34" rx="6" fill={YELLOW} stroke={INK} strokeWidth="2" />
      <path d="M190 65 l5 6 l10 -12" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="180" y="90" width="24" height="8" rx="4" fill={SOFT} />
      <text x="68" y="136" textAnchor="middle" fontSize="15" fill={INK} {...bold}>
        保護者の方
      </text>
      <text x="197" y="140" textAnchor="middle" fontSize="15" fill={INK} {...bold}>
        お子さん
      </text>
    </svg>
  );
}

/** きょうの記録のカード：読む前 1/3 → 読んだあと 3/3 */
export function FigCard({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <rect x="34" y="20" width="172" height="110" rx="12" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="34" y="20" width="172" height="30" rx="12" fill={BLUE} stroke={INK} strokeWidth="3" />
      <rect x="34" y="38" width="172" height="12" fill={BLUE} />
      <line x1="34" y1="50" x2="206" y2="50" stroke={INK} strokeWidth="3" />
      <text x="120" y="42" textAnchor="middle" fontSize="16" fill="#fff" {...bold}>
        きょうの成果
      </text>
      <text x="76" y="96" textAnchor="middle" fontSize="30" fill={INK} {...bold}>
        1/3
      </text>
      <path d="M108 86 h18 M119 78 l8 8 l-8 8" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="166" y="96" textAnchor="middle" fontSize="30" fill={GREEN} {...bold}>
        3/3
      </text>
      <text x="76" y="118" textAnchor="middle" fontSize="13" fill={INK} {...bold}>
        読む前
      </text>
      <text x="166" y="118" textAnchor="middle" fontSize="13" fill={INK} {...bold}>
        読んだあと
      </text>
    </svg>
  );
}

/** つづけるかは、あとで決める：道が2つに分かれる（そのまま0円／つづける） */
export function FigFork({ className = "", title, paid }: FigProps & { /** 「月500円」のように、短く */ paid: string }) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <path d="M20 75 h56 c22 0 22 -38 46 -38 h30" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M76 75 c22 0 22 38 46 38 h30" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="24" cy="75" r="10" fill={YELLOW} stroke={INK} strokeWidth="3" />
      <rect x="150" y="16" width="78" height="42" rx="10" fill={YELLOW} stroke={INK} strokeWidth="3" />
      <text x="189" y="34" textAnchor="middle" fontSize="12.5" fill={INK} {...bold}>
        つづける
      </text>
      <text x="189" y="51" textAnchor="middle" fontSize="14.5" fill={INK} {...bold}>
        {paid}
      </text>
      <rect x="150" y="92" width="78" height="42" rx="10" fill={MINT} stroke={INK} strokeWidth="3" />
      <text x="189" y="110" textAnchor="middle" fontSize="12.5" fill={INK} {...bold}>
        そのまま
      </text>
      <text x="189" y="127" textAnchor="middle" fontSize="14.5" fill={GREEN} {...bold}>
        0円
      </text>
    </svg>
  );
}

/** 配る・映す：プリントと、教室の画面 */
export function FigHandout({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      {/* プリント（3枚） */}
      <rect x="30" y="34" width="70" height="92" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" transform="rotate(-8 65 80)" />
      <rect x="36" y="30" width="70" height="92" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" transform="rotate(-3 71 76)" />
      <rect x="42" y="26" width="70" height="92" rx="6" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="52" y="38" width="50" height="9" rx="4.5" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      {[58, 72, 86, 100].map((y, i) => (
        <rect key={y} x="52" y={y} width={i % 2 ? 36 : 50} height="6" rx="3" fill={SOFT} />
      ))}
      {/* 画面 */}
      <rect x="134" y="30" width="88" height="62" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M178 92 v16 M160 110 h36" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M146 80 l14 -18 l12 9 l16 -26 l12 14" fill="none" stroke={BLUE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="188" cy="45" r="5" fill={YELLOW} stroke={INK} strokeWidth="2" />
      <text x="178" y="134" textAnchor="middle" fontSize="14" fill={INK} {...bold}>
        配る・映す
      </text>
    </svg>
  );
}

/** 先生用のページ：生徒の一覧と、進み具合の棒 */
export function FigRoster({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <rect x="22" y="18" width="196" height="114" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="22" y="18" width="196" height="24" rx="10" fill={INK} />
      <rect x="22" y="32" width="196" height="10" fill={INK} />
      <text x="36" y="35" fontSize="12.5" fill="#fff" {...bold}>
        先生用のページ
      </text>
      {[0, 1, 2, 3].map((i) => {
        const y = 54 + i * 19;
        const w = [96, 58, 110, 22][i];
        return (
          <g key={i}>
            <circle cx="40" cy={y + 5} r="6.5" fill={SOFT} stroke={INK} strokeWidth="2" />
            <rect x="54" y={y} width="34" height="10" rx="5" fill={SOFT} />
            <rect x="96" y={y} width="110" height="10" rx="5" fill="#EFEDE4" />
            <rect x="96" y={y} width={w} height="10" rx="5" fill={i === 3 ? YELLOW : BLUE} stroke={i === 3 ? INK : "none"} strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
}

/** 保護者に伝える：月ごとの学習レポート（1枚） */
export function FigReport({ className = "", title }: FigProps) {
  return (
    <svg viewBox="0 0 240 150" className={className} {...base(title)}>
      <rect x="0" y="0" width="240" height="150" rx="16" fill={PAPER} />
      <rect x="58" y="12" width="124" height="126" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="70" y="24" width="74" height="12" rx="6" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      <text x="107" y="34" textAnchor="middle" fontSize="9.5" fill={INK} {...bold}>
        月のレポート
      </text>
      {/* 棒グラフ */}
      <path d="M72 92 h96" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {[
        [78, 24],
        [98, 38],
        [118, 30],
        [138, 46],
      ].map(([x, h], i) => (
        <rect key={x} x={x} y={90 - h} width="13" height={h} rx="3" fill={i === 3 ? YELLOW : BLUE} stroke={i === 3 ? INK : "none"} strokeWidth="1.5" />
      ))}
      {[104, 116, 128].map((y, i) => (
        <rect key={y} x="72" y={y} width={i === 1 ? 70 : 96} height="6" rx="3" fill={SOFT} />
      ))}
      <circle cx="190" cy="34" r="15" fill={GREEN} stroke={INK} strokeWidth="3" />
      <path d="M183 34 l5 6 l9 -11" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
