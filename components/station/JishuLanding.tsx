import Link from "next/link";
import { StationShell } from "@/components/station/StationShell";
import { SeasonLand } from "@/components/season/SeasonLand";
import { TrackedLink } from "@/components/TrackedLink";
import { JISHU, jishuHref } from "@/lib/station/brand";
import { NEXT } from "@/lib/station/gakushubin";
import { LENGTHS, MIMAMORI, hmLabel, latestStart, sampleMails } from "@/lib/station/mimamori";
import { paidWatch, plusPriceIn } from "@/lib/station/paid";
import { NAZE_LIMITS } from "@/lib/naze/limits";
import { PLUS } from "@/lib/plus/config";
import { watchSamples } from "@/lib/plus/watch";
import { sampleSubject, sampleText } from "@/lib/plus/weekly";
import { TOC_LIVE } from "@/lib/toc/flags";

// 「アオハル自習室」の入口（2026-12-28 じゅんさん決定。lib/station/brand.ts）。
//   /station（lib/toc/flags.ts の jishushitsu が true のとき）と、確認用の /station/v2 の両方から使う。
// 見せ方の決まり：
//   ・題は「家でできる、見守りつきの自習室」（「オンライン自習室」は他社の登録商標なので、題・見出しに使わない。lib/station/brand.ts）。「個別指導」「塾」とは名乗らない。他社・教室の名前は書かない。
//   ・通う教室（プリント学習の教室・個別指導の塾）とは、表で正直にくらべる。こちらに無いもの（教える先生・その場で見る人）も同じ表に書く。
//   ・「駅・列車・のりば・便」という言葉は使わない。
//   ・有料の案内は、保護者の方あて。生徒には、無料の自由席への入口だけを出す。
//   ・値段と時刻の決まりは lib/station/mimamori.ts から読む。届くメールの見本は、本物のメールと同じ関数（sampleMails）で作る。
//   ・「無料」には「一部の機能は有料」を添える。成績・合格について約束する言葉は書かない。
// 文を直すときは、見守りコースのご案内（/station/mimamori）・特定商取引法に基づく表記と食いちがわないようにする。
// 2026-12-31：アオハル プラスルームの公開のあと（lib/station/paid.ts の paidWatch().moved）は、有料の見守りを、プラスルームの「見守りの設定」として書く
//   （名前・値段・行き先は PAID から。週の報告は「週のまとめ」になり、図でみる1枚レポートは付かない。メールに、正解の数は入らない。見本は lib/plus/watch.ts・weekly.ts と同じ関数）。
// 自習室の中のリンクは jishuHref() をとおす：新しい名前に切りかえる前（このページが /station/v2 で出ているあいだ）は、行き先も確認用の道（/station/v2/…）になる。切りかえたあとは、そのまま。

const yen = (n: number) => n.toLocaleString("ja-JP");
/**
 * 問い返すAI「なぜなぜ先生」の回数の一言（lib/naze/limits.ts）。
 * プラスルームの公開のあとは、登録なしの回数を言う（登録ずみの人の回数は、プラスルームかどうかで変わるため。lib/plus/ai-rules.ts）。
 */
const NAZE_NOTE = TOC_LIVE.plusRoom ? `登録なしで1日${NAZE_LIMITS.guest}回まで` : `無料登録で1日${NAZE_LIMITS.free}回まで`;
/** 有料の見守り（公開の前＝見守りコース／公開のあと＝プラスルームの「見守りの設定」） */
const PAID = paidWatch();
const MOVED = PAID.moved;
const PRICE = PAID.price;
/** リンクの言葉 */
const CTA = `保護者の方へ：${PAID.guide}`;

const card = "rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";
const primary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#1533B8] px-6 text-center text-[16px] font-black text-white no-underline shadow-[0_4px_0_#0B1F7A]";
const secondary = "inline-flex min-h-[52px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-6 text-center text-[16px] font-black text-[#15172B] no-underline";
const h2 = "m-0 text-[22px] font-black leading-snug sm:text-[26px]";
const eyebrow = "m-0 text-[13px] font-black text-[#1533B8]";
const lead = "m-0 mt-1.5 max-w-[46em] text-[14.5px] leading-relaxed text-[#3A3D55]";

/** 1回の流れ（19:00 から 60分の例）。分は lib/station/mimamori.ts の決まりから */
const FLOW: [string, string, string][] = [
  [`18:${60 - MIMAMORI.earlyMin}`, "入室できます", `予定の${MIMAMORI.earlyMin}分前から。${JISHU.free}をひらいて、きょうやることを決める`],
  ["19:00", "集中を始める", "25分の集中 → ふり返り → 休けい をくり返す"],
  [`19:${MIMAMORI.lateMin}`, "入室がないとき", "保護者の方に「未着のお知らせ」のメール"],
  ["20:00", "予定の終わり", "つづけて学んでもかまいません"],
  [`20:${MIMAMORI.reportAfterMin}`, "当日の報告", "入室の時刻・集中した時間・解いた数を、保護者の方へ"],
  MOVED ? ["月曜の朝", "週のまとめ", "前の週の月曜〜日曜のまとめ。予定のうち、何回に入室したかも入ります"] : ["月曜 7:00", "週の報告", "前の週の月曜〜日曜のまとめ。図でみる1枚レポートも開けます"],
];

/** 通う教室とくらべる（教室の名前は書かない。こちらに無いものも書く） */
const VERSUS: [string, string, string][] = [
  ["場所", "家（通いません。送りむかえはありません）", "教室に通う"],
  ["曜日と時刻", `ご家庭で決める（週1回から毎日まで。1回${LENGTHS.map((l) => l.label).join("・")}）`, "教室の時間割に合わせる"],
  ["教材", "小学校から高校までの授業・単元模試・プリント（無料。一部の機能は有料）", "教室のプリント・テキスト"],
  ["進み方", "一人ひとりの進度。学年をこえて、前の単元に戻る・先に進む", "教室による（一人ひとりの進度で進む教室もあります）"],
  ["教える人", `いません。図の授業を読み、問い返すAI「なぜなぜ先生」に聞けます（${NAZE_NOTE}）`, "先生・講師がいる"],
  ["見ている人", "人は同席しません。入室と学習を、システムが記録します", "先生が、その場で見る"],
  [
    "保護者への知らせ",
    MOVED ? "未着のお知らせ・当日の報告・週のまとめが、メールで届く（書くのは、入室の時刻と数だけ。点数は入りません）" : "未着のお知らせ・当日の報告・週の報告が、メールで届く。毎週、図でみる1枚レポート（学んだ単元・理解度の目安・学びの地図）",
    "教室による",
  ],
  ["費用", MOVED ? `${PLUS.full}の料金（${plusPriceIn()}）にふくまれます。入会金・教材費はありません` : `${PRICE}。入会金・教材費はありません`, "教室・コースによる（月謝のほか、入会金・教材費・交通費がかかることがあります）"],
];

/**
 * 参考の数字：文部科学省「令和7年度子供の学習費調査の結果を公表します」（令和8年12月23日）表1「学校種別の学習費総額」の「うち学校外活動費」。
 * https://www.mext.go.jp/content/20261223-mxt_chousa01-000054245_1.pdf （2026-12-28 に確かめた。学校教育費＋学校給食費＋学校外活動費＝学習費総額になることも確かめた）
 * 学校外活動費＝補助学習費（家庭内学習費・通信教育・家庭教師費・学習塾費など）と、その他の学校外活動費（けいこごとなど）の合計。次の調査が出たら、ここを直す。
 */
const GAKUSHUHI = { sho: "279,809", chu: "369,762", ko: "250,996", source: "文部科学省「令和7年度子供の学習費調査」令和8年12月23日公表" } as const;

const FITS = ["家で勉強する曜日と時刻を決めて、習慣にしたい", "送りむかえの時間がとれない・近くに通える教室がない", "学年より前に戻って、または先に進んで学びたい", "「勉強したの？」と聞くかわりに、記録で確かめたい"];
const NOT_FITS = ["先生に、その場で教えてもらいたい", "ひとりで画面の前にすわるのが、まだむずかしい（小学校の低学年は、はじめのうち保護者の方がそばに）", "人に見られているほうが、がんばれる"];

/** 自由席と見守りコース（公開のあとは、プラスルームの「見守りの設定」）のちがい */
const PLANS: [string, string, string][] = ([
  ["料金", "無料（無料登録が要ります）", MOVED ? `${PLUS.full}（${PAID.priceIn} など）にふくまれます` : `${PRICE}。毎月自動で更新・いつでも解約`],
  ["入れる時間", "いつでも", "いつでも（同じ部屋です）"],
  ["曜日と時刻の約束", "ありません", "あります（ご家庭で決めます）"],
  ["未着のお知らせ", "ありません", `予定の${MIMAMORI.lateMin}分後に、メール`],
  ["当日の報告", "ありません", `予定の終わりの${MIMAMORI.reportAfterMin}分後に、メール`],
  MOVED ? ["週のまとめ", "ありません", "月曜の朝に、メール（予定のうち、何回に入室したか）"] : ["週の報告", "ありません", "月曜の朝7時に、メール"],
  ...(MOVED ? [] : [["図でみる1枚レポート", "ありません", "毎週。学んだ単元・理解度の目安・学びの地図"]]),
  ["声・映像・チャット", "ありません（ニックネームと「集中中」の表示だけ）", "ありません（同じ部屋です）"],
] as [string, string, string][]);

const GRADES: { name: string; lines: string[]; links: [string, string][] }[] = [
  {
    name: "小学生",
    lines: ["図と文の授業を読んで、確認の問いを解く", "プリントを印刷して、紙で解く", "1回30分から。低学年は、はじめのうち保護者の方がそばに"],
    links: [
      ["/start", "学年をえらんで始める"],
      ["/learn/worksheet", "プリント"],
    ],
  },
  {
    name: "中学生",
    lines: ["定期テストの範囲を、まとめ・一問一答・プリントで復習する", "わからない単元は、前の学年の単元まで戻る", "3年生は、5教科の公立高校入試模試で、いまの力を確かめる"],
    links: [
      ["/learn/matome", "まとめ・一問一答"],
      ["/learn/koko-moshi", "公立高校入試模試"],
    ],
  },
  {
    name: "高校生",
    lines: ["授業の復習と、定期テストの準備", "共通テスト模試・大学別の模試で、いまの力を確かめる", "まちがえた所から、もとの単元に戻る"],
    links: [
      ["/learn/kyotsu-moshi", "共通テスト模試"],
      ["/learn/daigaku-moshi", "大学別の模試"],
    ],
  },
];

const FAQS: [string, string][] = [
  ["分からない問題は、だれが教えてくれますか", `人の先生は教えません。図の授業を読み、前の単元に戻る「さかのぼり」と、答えを言わずに問い返すAI「なぜなぜ先生」（${NAZE_NOTE}）で進めます。`],
  ["カメラやマイクは使いますか", "使いません。声・映像・チャットはありません。ほかの人に見えるのは、ニックネームと「集中中」の表示、ポイントなどの数字だけです。"],
  ["入室は、どうやって数えますか", `予定の時刻（${MIMAMORI.earlyMin}分前から）に、${JISHU.free}で集中のタイマーを始めると、入室と数えます。カメラで見ているわけではありません。集中の時間は、タイマーが動いていた時間です。${MOVED ? "解いた問題の数といっしょにお届けします（正解の数・点数は、お届けしません）。" : "解いた問題の数・正解の数といっしょにお届けします。"}`],
  ["スマートフォンでも使えますか", `${JISHU.free}は、スマートフォンでもひらけます。授業やプリントは、画面の広いパソコン・タブレットのほうが見やすいです。`],
  ["予定の時刻に、行けない日があります", MOVED ? `保護者の方の設定ページで、お知らせを止めたり、曜日と時刻を変えたりできます。止めているあいだも、${PLUS.name}の料金は変わりません。` : "保護者の方の設定ページで、報告を止めたり、曜日と時刻を変えたりできます。報告を止めているあいだも、月額はかかります。"],
  [
    "きょうだいで使えますか",
    MOVED
      ? `${PLUS.name}の家族プラン（月${yen(PLUS.price.family)}円・税込）は、お子さん${PLUS.familyKids}人まで使えます。お子さんごとに、別のアカウントで登録し、曜日と時刻も、お子さんごとに決められます。`
      : "1つのお申し込みで、お子さん1人（1つのアカウント）の記録が届きます。きょうだいは、それぞれのアカウントでお申し込みください。",
  ],
  [
    "解約は、どうすればよいですか",
    MOVED
      ? "月払い・家族プランは、保護者の方の設定ページから、いつでも解約できます。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。日割りの返金はありません。1年パスは1回払いで、自動では更新しません。"
      : "保護者の方の設定ページから、いつでも解約できます。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。日割りの返金はありません。",
  ],
  ["人が見守る回は、ありますか", `見守り役（人）が進行する90分の回（旧称：ラーニングトレイン）は、いまは募集していません。次は${NEXT.season}の予定です。`],
];

const OTHERS: [string, string, string][] = [
  ["/station/passport", "アオハルパスポート", "学んだ記録を1か所に。学校に出せる学習の記録も（無料）"],
  ["/station/staff", "職員室", "保護者の方・先生の窓口"],
  ["/station/course", "直前コース", "共通テスト・大学入試・高校入試の前に"],
  ["/station/guide", "使い方", "はじめての方へ"],
  ["/station/gakushubin", "人が進行する回（旧称：ラーニングトレイン）", `いまは募集していません。次は${NEXT.season}の予定`],
];

/**
 * くらべる表。パソコンでは表、スマホでは1項目ずつ縦にならべる（横にスクロールさせない）。
 * 1列め（黄色）がこちらのコース、2列めがくらべる相手。short は、スマホで各行に付ける短い名前。
 */
function Table({ head, short, rows }: { head: [string, string]; short: [string, string]; rows: [string, string, string][] }) {
  const tag = "mr-1.5 inline-block rounded-full px-2 py-0.5 align-[1px] text-[11px] font-black sm:hidden";
  return (
    <div className={`${card} mt-4 !p-2`}>
      <table className="w-full border-collapse text-left text-[14px]">
        <thead className="hidden sm:table-header-group">
          <tr>
            <td className="p-3" />
            <th scope="col" className="rounded-t-[10px] bg-[#FFE45C] p-3 font-black">
              {head[0]}
            </th>
            <th scope="col" className="p-3 font-black">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b], i) => (
            <tr key={k} className={`block border-[#C9C6B8] sm:table-row sm:border-t ${i ? "border-t" : ""}`}>
              <th scope="row" className="block px-2.5 pt-2.5 text-[14.5px] font-black sm:table-cell sm:w-[7.5em] sm:p-3 sm:align-top sm:text-[14px]">
                {k}
              </th>
              <td className="mx-1.5 mt-1 block rounded-[10px] bg-[#FFF6C4] px-2.5 py-2 font-bold leading-relaxed sm:mx-0 sm:mt-0 sm:table-cell sm:rounded-none sm:p-3 sm:align-top">
                <span className={`${tag} bg-[#FFE45C]`}>{short[0]}</span>
                {a}
              </td>
              <td className="block px-2.5 pb-3 pt-2 leading-relaxed text-[#4A4D63] sm:table-cell sm:p-3 sm:align-top">
                <span className={`${tag} border border-[#9A9CB0] text-[#3A3D55]`}>{short[1]}</span>
                {b}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function JishuLanding({ preview = false }: { /** 確認用のURL（/station/v2）で開いたとき。数を分けておく */ preview?: boolean }) {
  // 届くメールの見本。公開のあとは、プラスルームの「見守りの設定」のメール2通と、週のまとめ（lib/plus/watch.ts・weekly.ts と同じ関数）
  const mails = MOVED
    ? [...watchSamples(), { label: "週のまとめ", when: "月曜の朝（前の週のまとめ）", mail: { subject: sampleSubject(), text: sampleText(true) } }]
    : sampleMails();
  const place = preview ? "v2_preview" : "live";
  const closed = PAID.closed;
  return (
    <StationShell notice={<></>} preview>
      <SeasonLand event="jishu_view" id={place} />

      {/* 最初の画面：何か・だれに・いくら */}
      <section>
        <p className={eyebrow}>
          {JISHU.name}
          <span className="ml-2 font-bold text-[#5A5D75]">（旧称：{JISHU.formerName}）</span>
        </p>
        <h1 className="m-0 mt-2 text-[30px] font-black leading-[1.4] sm:text-[40px]">
          家でできる、
          <br />
          <span className="bg-[linear-gradient(transparent_62%,#FFE45C_62%)]">見守りつき</span>の
          <wbr />
          自習室。
        </h1>
        <p className="m-0 mt-3 max-w-[42em] text-[15.5px] leading-relaxed text-[#3A3D55]">
          小学生から高校生まで。決めた時刻に、家の机から入ります。授業・単元模試・プリントは無料（一部の機能は有料）。だれでも入れる「{JISHU.free}」は無料。
          {MOVED
            ? `入室と学習の記録が保護者の方にメールで届く「${PAID.name}」は、学習の記録を残して続ける「${PLUS.full}」（${PAID.priceIn}）にふくまれます。`
            : `入室と学習の記録が保護者の方にメールで届く「${JISHU.paid}」は、${PRICE}です。`}
        </p>
        <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0 text-[12.5px] font-black">
          {["通いません", "曜日と時刻は、ご家庭で決める", "一人ひとりの進度で進む", "人は同席しません"].map((x) => (
            <li key={x} className="rounded-full border-[1.5px] border-[#15172B] bg-white px-3 py-1">
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className={card}>
            <p className="m-0 inline-block rounded-full bg-[#E7F6EC] px-2.5 py-0.5 text-[12px] font-black text-[#11643A]">無料</p>
            <h2 className="m-0 mt-1.5 text-[20px] font-black">{JISHU.free}</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              いつでも入れる自習室です。ニックネームで、だまって並んで学びます。声・映像・チャットはありません。無料登録が要ります。
            </p>
            <TrackedLink href={jishuHref(JISHU.room)} event="jishu_cta_click" params={{ to: "room", place }} className={`${secondary} mt-3 w-full sm:w-auto`}>
              {JISHU.free}に入る（生徒）
            </TrackedLink>
          </div>
          <div className={`${card} !bg-[#FFF6C4] shadow-[4px_4px_0_#15172B]`}>
            <p className="m-0 inline-block rounded-full bg-[#FFE45C] px-2.5 py-0.5 text-[12px] font-black">{PRICE}</p>
            <h2 className="m-0 mt-1.5 text-[20px] font-black">
              {PAID.name}
              {MOVED && <span className="ml-1.5 text-[13px] font-black text-[#3A3D55]">（{PLUS.full}）</span>}
            </h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">
              {MOVED
                ? `曜日と時刻を決めると、入室したかを記録します。未着のお知らせ・当日の報告が、保護者の方にメールで届きます。月曜の「週のまとめ」には、予定のうち何回に入室したかが入ります。学習の記録を残して続ける「${PLUS.full}」にふくまれます。人は同席しません。`
                : "曜日と時刻を決めると、入室したかを記録します。未着のお知らせ・当日の報告・週の報告が、保護者の方にメールで届きます。毎週の「図でみる1枚レポート」で、お子さんの学びの内容と理解度が、一目でわかります。人は同席しません。"}
            </p>
            <TrackedLink href={PAID.href} event="jishu_cta_click" params={{ to: PAID.to, place }} className={`${primary} mt-3 w-full sm:w-auto`}>
              {CTA}
            </TrackedLink>
            {closed && <p className="m-0 mt-2 text-[12.5px] font-bold text-[#5A4A00]">お申し込みの受付は、準備中です。</p>}
          </div>
        </div>
      </section>

      {/* 届くメールの見本 */}
      <section id="mail" className="mt-12 grid scroll-mt-20 items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className={eyebrow}>{PAID.name}で届くもの</p>
          <h2 className={`${h2} mt-1`}>
            「勉強したの？」と聞くかわりに、
            <br />
            記録が届きます。
          </h2>
          <p className={lead}>
            保護者の方のメールに、3つのお知らせが届きます。書くのは事実と数字だけです。評価や指導の言葉は入れません。お子さんの名前は、ニックネームで書きます。
            {MOVED ? "点数や、お子さんが書いた文は、入れません。" : ""}
          </p>
          <ul className="m-0 mt-3 grid list-none gap-1.5 p-0 text-[14px] leading-relaxed">
            {mails.map((m) => (
              <li key={m.label} className="flex gap-2">
                <b className="flex-none font-black">{m.label}</b>
                <span className="text-[#4A4D63]">{m.when}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[20px] border-[1.5px] border-[#15172B] bg-[#DCE6F5] p-4 shadow-[5px_5px_0_#15172B]">
          <p className="m-0 text-[12.5px] font-black">保護者の方に届くメール（見本）</p>
          <div className="mt-2 grid gap-2.5">
            {mails.map((m) => (
              <div key={m.label} className="rounded-[12px] bg-white px-3.5 py-3 text-[13.5px] leading-relaxed">
                <p className="m-0 text-[12.5px] font-black text-[#1533B8]">{m.mail.subject}</p>
                {m.mail.text.split("\n").map((l) => (
                  <p key={l} className="m-0">
                    {l}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <p className="m-0 mt-2 text-[12px]">見本です（実在のお子さんの記録ではありません）。</p>
        </div>
      </section>

      {/* 1回の流れ */}
      <section className="mt-12">
        <h2 className={h2}>1回の流れ</h2>
        <p className={lead}>
          月・水・金の19時から60分、と決めたときの例です。始める時刻は、朝{Number(MIMAMORI.earliest.slice(0, 2))}時から、夜は{hmLabel(latestStart(30))}（30分のとき）までの間でえらべます。
        </p>
        <ol className="m-0 mt-4 grid list-none gap-2.5 p-0 sm:grid-cols-3 lg:grid-cols-6">
          {FLOW.map(([t, name, text]) => (
            <li key={t} className="rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3">
              <span className="block text-[12.5px] font-black text-[#1533B8]">{t}</span>
              <span className="block text-[15px] font-black">{name}</span>
              <span className="block text-[12.5px] leading-relaxed text-[#4A4D63]">{text}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 通う教室とくらべる */}
      <section id="kuraberu" className="mt-12 scroll-mt-20">
        <p className={eyebrow}>通う教室と、くらべる</p>
        <h2 className={`${h2} mt-1`}>プリント学習の教室や、個別指導の塾とのちがい</h2>
        <p className={lead}>
          教える先生がいる教室と、同じことをするものではありません。家で自習する曜日と時刻を決めて、続けるための仕組みです。ちがいを、そのまま表にしました。
        </p>
        <Table head={[`${JISHU.name}（${PAID.name}）`, "通う教室（プリント学習の教室・個別指導の塾など）"]} short={[PAID.name, "通う教室"]} rows={VERSUS} />
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">通う教室の内容は、教室によってちがいます。くわしくは、それぞれの教室でお確かめください。</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className={card}>
            <h3 className="m-0 text-[16px] font-black">こういうご家庭に</h3>
            <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
              {FITS.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <h3 className="m-0 text-[16px] font-black">通う教室のほうが、合うとき</h3>
            <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
              {NOT_FITS.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="m-0 mt-3 rounded-[12px] border border-[#C9C6B8] bg-white px-3.5 py-3 text-[12.5px] leading-relaxed text-[#4A4D63]">
          参考：保護者が1年間に「学校外活動費」（家庭での学習・学習塾・通信教育・家庭教師の費用と、習いごとなどの費用の合計）として使った金額の平均は、子ども1人あたり、公立小学校 {GAKUSHUHI.sho}円、公立中学校 {GAKUSHUHI.chu}円、公立高等学校（全日制）{GAKUSHUHI.ko}円です（{GAKUSHUHI.source}）。この金額には、自習の見守りとはちがうものが多くふくまれます。{PAID.name}が、これらのかわりになるわけではありません。費用を考えるときの目安として書いています。
        </p>
      </section>

      {/* 自由席と見守りコース */}
      <section id="plan" className="mt-12 scroll-mt-20">
        <p className={eyebrow}>{JISHU.free}と{PAID.name}</p>
        <h2 className={`${h2} mt-1`}>部屋は同じ。ちがいは「約束」と「お知らせ」です</h2>
        <p className={lead}>
          ひとりで学ぶのも、みんなでだまって学ぶのも、無料です。{PAID.name}は、曜日と時刻を決めて、その記録を保護者の方に届けます。
        </p>
        <Table head={[PAID.name, `${JISHU.free}（無料）`]} short={[PAID.name, JISHU.free]} rows={PLANS.map(([k, free, paid]) => [k, paid, free])} />
        <div className="mt-4 flex flex-wrap gap-3">
          <TrackedLink href={PAID.href} event="jishu_cta_click" params={{ to: PAID.to, place: `${place}_plan` }} className={primary}>
            {CTA}
          </TrackedLink>
          <TrackedLink href={jishuHref(JISHU.room)} event="jishu_cta_click" params={{ to: "room", place: `${place}_plan` }} className={secondary}>
            {JISHU.free}に入る（生徒）
          </TrackedLink>
        </div>
      </section>

      {/* 学年ごとの使い方 */}
      <section className="mt-12">
        <h2 className={h2}>学年ごとの使い方</h2>
        <p className={lead}>自習の中身は、アオハルラーンの授業・単元模試・プリントです（無料。一部の機能は有料）。何をするかは、お子さんが決めます。</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {GRADES.map((g) => (
            <div key={g.name} className={card}>
              <h3 className="m-0 text-[17px] font-black">{g.name}</h3>
              <ul className="m-0 mt-2 list-disc pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
                {g.lines.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="m-0 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] font-black">
                {g.links.map(([href, label]) => (
                  <Link key={href} href={href} className="inline-flex min-h-[44px] items-center text-[#1533B8]">
                    {label} →
                  </Link>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 約束しないこと・安心のための決まり */}
      <section className="mt-12 grid gap-3 sm:grid-cols-2">
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">約束しないこと</h2>
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>人は同席しません（先生・見守り役はいません）</li>
            <li>教科は教えません</li>
            <li>成績の向上は、お約束しません</li>
            <li>お約束するのは、決めた時刻の入室と学習の記録を、保護者の方にお届けすることです</li>
          </ul>
        </div>
        <div className={card}>
          <h2 className="m-0 text-[17px] font-black">安心のための決まり</h2>
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>表示名はニックネームだけ。本名・学校名は出しません</li>
            <li>声・映像・チャットはありません。生徒どうしでメッセージは送れません</li>
            <li>{MOVED ? "お知らせのメールは、保護者の方が登録したアドレス（お申し込みのときのアドレスか、保護者の方のページで登録したアドレス）にだけ届きます" : "報告のメールは、保護者の方が決めたアドレスにだけ届きます"}</li>
            {MOVED && <li>お子さんの画面にも、決めた予定と、保護者の方に何が届くかが出ます</li>}
            <li>{JISHU.free}の画面で、お子さんに有料のコースを勧めることはしません。お申し込みは、保護者の方のページからです</li>
          </ul>
        </div>
      </section>

      {/* 料金とお申し込み */}
      <section id="ryokin" className={`${card} mt-12 scroll-mt-20 !bg-[#EEF1FF]`}>
        <p className={eyebrow}>料金とお申し込み</p>
        <div className="mt-1 flex flex-wrap items-end gap-x-4 gap-y-1">
          <p className="m-0 text-[20px] font-black">{MOVED ? PLUS.full : JISHU.paid}</p>
          <p className="m-0 text-[30px] font-black leading-none tabular-nums">
            {MOVED ? `月${yen(PLUS.price.monthly)}円` : `月額${yen(MIMAMORI.priceJpy)}円`}
            <span className="ml-1 text-[14px]">（税込）</span>
          </p>
        </div>
        {MOVED ? (
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>
              見守りの設定は、学習の記録を残して続ける「{PLUS.full}」（{PLUS.tagline}）にふくまれます。家族プラン（月{yen(PLUS.price.family)}円・お子さん{PLUS.familyKids}人まで）と、1年パス（{yen(PLUS.price.year)}円・1回払い）もあります
            </li>
            <li>月払い・家族プランは、毎月、自動で更新します。いつでも解約でき、お支払いずみの1か月の終わりまで使えます（日割りの返金はありません）</li>
            <li>入会金・教材費はありません。{JISHU.free}と、授業・単元模試・プリントは、無料のまま使えます（一部の機能は有料）</li>
            <li>お申し込みは、保護者の方から。お子さんが使うアカウントでログインして申し込み、届いたメールの「設定ページ」で、曜日と時刻を決めます</li>
            <li>はじめの{PLUS.trialDays}日は、お試しです（カードの登録は要りません）。お試しのあいだも、保護者の方のメールアドレスを登録すると、見守りの設定を使えます</li>
          </ul>
        ) : (
          <ul className="m-0 mt-2 list-disc pl-5 text-[14px] leading-relaxed text-[#3A3D55]">
            <li>毎月、自動で更新します。いつでも解約でき、お支払いずみの1か月の終わりまで使えます（日割りの返金はありません）</li>
            <li>入会金・教材費はありません。{JISHU.free}と、授業・単元模試・プリントは、無料のまま使えます（一部の機能は有料）</li>
            <li>お申し込みは、保護者の方から。お子さんが使うアカウントでログインして、曜日・時刻・報告の送り先を決めます</li>
          </ul>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <TrackedLink href={PAID.href} event="jishu_cta_click" params={{ to: PAID.to, place: `${place}_price` }} className={primary}>
            {CTA}
          </TrackedLink>
          {closed && <span className="text-[13px] font-bold text-[#3A3D55]">お申し込みの受付は、準備中です。</span>}
        </div>
      </section>

      {/* よくあるご質問（使い方のページから「#faq」で来る） */}
      <section id="faq" className="mt-12 scroll-mt-4">
        <h2 className={h2}>よくあるご質問</h2>
        <dl className="m-0 mt-2">
          {FAQS.map(([q, a]) => (
            <div key={q} className="border-b border-[#C9C6B8] py-3">
              <dt className="text-[15px] font-black">Q. {q}</dt>
              <dd className="m-0 mt-1 text-[14px] leading-relaxed text-[#3A3D55]">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* そのほかのページ */}
      <section className="mt-12">
        <h2 className="m-0 text-[18px] font-black">そのほかのページ</h2>
        <ul className="m-0 mt-3 grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {OTHERS.map(([href, name, text]) => (
            <li key={href}>
              <Link href={jishuHref(href)} className="block h-full rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5 text-[#15172B] no-underline hover:bg-[#E6EAFB]">
                <span className="block text-[15px] font-black">{name} →</span>
                <span className="block text-[12.5px] leading-relaxed text-[#4A4D63]">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-4 text-[13px] leading-relaxed text-[#4A4D63]">
          ラーニングサークル・教壇・掲示板・格付け・ブルーコインは準備中です。試作は
          <Link href={jishuHref("/station/lab")} className="mx-1 font-black text-[#1533B8]">
            実験室
          </Link>
          にまとめました。
        </p>
      </section>
    </StationShell>
  );
}
