import Link from "next/link";
import { StepIcon, type IconName } from "@/components/plus/figures";
import { TRIAL } from "@/lib/donyu/content";
import { SEKI_HREF, SHIRYO_HREF } from "@/lib/juku/hrefs";
import { PLUS } from "@/lib/plus/config";
import { BOTH_SAVING, PLAN_NAME, SEAT_KEYS, SEATS, yen } from "@/lib/team-pass/pricing";
import { TOC_LIVE } from "@/lib/toc/flags";

// 先生の方へ（/learn/sensei）の「料金のしくみ」の図（2026-12-31 じゅんさんの依頼：先生のページも、わかりやすく・料金を新しく）。
//   0円の土台（授業で配る・映す・リンクを配る）＋ 必要な教室・学校だけ（教室版：席は4種類・先生は無料・30日のお試し）＋ お金がかかるまでの流れ。
// 値段は lib/team-pass/pricing.ts、お試しの形は lib/donyu/content.ts から読む（ここに数字を書かない）。形は、/start・/parents の図（PriceMap.tsx）と同じ。
// 書き方の決まり（lib/donyu/content.ts の頭と同じ）：事実だけ。成績・合格は約束しない。料金は「先生のしくみ」の分で、教材の代金と書かない。「無料」には「一部の機能は有料」を添える。

const tag = "rounded-full border-[1.5px] border-[#15172B] bg-white px-2 py-0.5 text-[11px] font-black leading-snug text-[#15172B]";
const link = "inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2";

function Feature({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <li className="flex min-w-0 items-start gap-2">
      <StepIcon name={icon} className="h-8 w-8 flex-none" />
      <span className="min-w-0 text-[12.5px] leading-snug">
        <b className="block text-[13.5px] font-black">{title}</b>
        <span className="text-[#3A3D55]">{text}</span>
      </span>
    </li>
  );
}

export function TeacherPriceMap({ units, className = "" }: { /** 図解の授業がある単元の数 */ units: number; className?: string }) {
  const min = Math.min(...SEAT_KEYS.map((k) => SEATS[k].price));
  const flow: { title: string; text: string; price: string; paid?: boolean }[] = [
    { title: "申し込む", text: "導入のご案内のフォームか、メールで。", price: "0円" },
    { title: "コードを、生徒さんに配る", text: "招待コードと、先生用のページが届きます。名簿の提出は要りません。", price: "0円" },
    { title: `${TRIAL.days}日、使ってみる`, text: `生徒${TRIAL.students}人＋先生${TRIAL.teachers}人が基本です。お支払いの登録は要りません。`, price: "0円" },
    { title: "続けるときだけ、本契約", text: "席の数と開始日をえらびます。自動では、始まりません。", price: `1人 月${min}円から`, paid: true },
  ];
  return (
    <div className={`text-[#15172B] ${className}`}>
      <p className="m-0 w-fit rounded-full bg-[#15172B] px-2.5 py-0.5 text-[11.5px] font-black text-[#FFE45C]">図でみる</p>
      <h2 className="m-0 mt-1.5 text-[21px] font-black leading-snug">料金のしくみ（先生・教室・学校）</h2>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">授業で配る・映すことは、0円です。お金がかかるのは、生徒さんの進み具合を先生用のページで見るとき（{PLAN_NAME}）だけです。</p>

      {/* ---- 0円の土台 ---- */}
      <div className="mt-3 rounded-[18px] border-2 border-[#15172B] bg-[#E7F6EC] p-3.5 shadow-[4px_4px_0_#15172B] sm:p-4 print:shadow-none">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <StepIcon name="book" className="h-11 w-11 flex-none" />
            <div className="min-w-0">
              <p className="m-0 text-[11.5px] font-black text-[#11643A]">申し込みなし・登録なし</p>
              <p className="m-0 text-[18px] font-black leading-snug">授業で配る・映す・リンクを配る</p>
            </div>
          </div>
          <p className="m-0 flex-none whitespace-nowrap text-right font-black leading-none">
            <span className="text-[38px] tracking-tight">0</span>
            <span className="ml-0.5 text-[15px]">円</span>
          </p>
        </div>
        <ul className="m-0 mt-2.5 flex list-none flex-wrap gap-1.5 p-0">
          {[`図解の授業 ${units}単元`, "プリント（答えつき）", "範囲テストメーカー", "まとめ・一問一答", "入試の形の模試", "先生向けのひな形 3種"].map((x) => (
            <li key={x} className={tag}>
              {x}
            </li>
          ))}
        </ul>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#2A2D45]">
          学校・塾・ご家庭の、授業や学習のためなら、印刷して配る・教室の画面に映す・リンクやQRコードを配ることができます（無料。一部の機能は有料です）。のせるときは、出典を書いてください（下の「使い方の決まり」）。
        </p>
      </div>

      {/* ---- つなぎ ---- */}
      <div aria-hidden="true" className="flex items-center justify-center py-1.5">
        <span className="h-5 w-[2px] bg-[#15172B]" />
      </div>
      <p className="m-0 mx-auto flex w-fit items-center gap-1.5 rounded-full border-2 border-[#15172B] bg-white px-3 py-1 text-[12.5px] font-black">
        <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-[#15172B] text-[14px] leading-none text-white">
          ＋
        </span>
        進み具合を見たい教室・学校だけ
      </p>
      <div aria-hidden="true" className="flex items-center justify-center py-1.5">
        <span className="h-5 w-[2px] bg-[#15172B]" />
      </div>

      {/* ---- 教室版 ---- */}
      <div className="min-w-0 overflow-hidden rounded-[18px] border-2 border-[#15172B] bg-white shadow-[4px_4px_0_#15172B] print:shadow-none">
        <div className="bg-[#FFE45C] p-3.5 sm:p-4">
          <p className="m-0 flex flex-wrap gap-1">
            <span className={tag}>塾・教室・学校</span>
            <span className={tag}>先生は無料</span>
            <span className={tag}>1人から・月払い</span>
          </p>
          <div className="mt-2 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-[18px] font-black leading-snug">{PLAN_NAME}</p>
              <p className="m-0 text-[12.5px] font-bold leading-snug text-[#2A2D45]">先生のしくみ（名簿・課題・報告）</p>
            </div>
            <p className="m-0 flex-none whitespace-nowrap text-right font-black leading-none">
              <span className="mr-0.5 text-[13px]">生徒1人 月</span>
              <span className="text-[38px] tracking-tight">{min}</span>
              <span className="ml-0.5 text-[15px]">円から</span>
              <span className="mt-1 block text-[10.5px] font-bold text-[#3A3D55]">税込・いつでも解約</span>
            </p>
          </div>
        </div>
        <div className="p-3.5 sm:p-4">
          <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-3">
            <Feature icon="chart" title="進み具合を、一覧に" text="生徒全員の記録を、先生用のページで。クラスごとにも見られます。" />
            <Feature icon="quest" title="課題と確認テスト" text="単元と期限を決めて出し、できたかどうかを一覧で見ます。" />
            <Feature icon="mail" title="保護者に伝える" text="月ごとの学習レポート（1枚）と、報告文の下書き。" />
          </ul>
          <p className="m-0 mt-3 text-[13px] font-black">席は{SEAT_KEYS.length}種類（生徒さんごとに、えらべます）</p>
          <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0 sm:grid-cols-2">
            {SEAT_KEYS.map((k) => (
              <li key={k} className={`rounded-[12px] border-[1.5px] border-[#15172B] px-3 py-2 ${k === "both" ? "bg-[#FFFBE6]" : "bg-white"}`}>
                <p className="m-0 flex items-baseline justify-between gap-2">
                  <b className="text-[14px] font-black">{SEATS[k].name}</b>
                  <span className="whitespace-nowrap text-[16px] font-black text-[#1533B8]">月{yen(SEATS[k].price)}</span>
                </p>
                <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#3A3D55]">
                  {SEATS[k].who}
                  {k === "both" ? `（別々に入れるより、月${BOTH_SAVING}円安くなります）` : ""}
                </p>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2.5 rounded-[10px] bg-[#E7F6EC] px-2.5 py-2 text-[12.5px] font-bold leading-relaxed text-[#0B4A2A]">
            {TRIAL.days}日間の無料お試し（生徒{TRIAL.students}人＋先生{TRIAL.teachers}人が基本）。お支払いの登録は要らず、期限のあとに、自動で請求されることもありません。
          </p>
          <p className="m-0 mt-2 text-[12px] leading-relaxed text-[#5A5D73]">
            料金は、先生のしくみの分です。教材は、{PLAN_NAME}の生徒さんも、ほかの人と同じものを使います。お支払いは、教室・学校からです（生徒さん・保護者の方への請求は、ありません）。
          </p>
          <p className="m-0 flex flex-wrap gap-x-5 print:hidden">
            <Link href="/donyu" className={link}>
              導入のご案内（できること・流れ・お申し込み）→
            </Link>
            <Link href="/juku/mitsumori" className={link}>
              お見積もりを出す →
            </Link>
            {/* 2027-01-02：コースの席の説明のページと、資料の一覧へ */}
            <Link href={SEKI_HREF} className={link}>
              {SEATS.course.name}で、できること →
            </Link>
            <Link href={SHIRYO_HREF} className={link}>
              資料・しおりの一覧 →
            </Link>
          </p>
        </div>
      </div>

      {/* ---- お金がかかるまでの流れ ---- */}
      <div className="mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FBF8EE] p-3.5 sm:p-4 print:bg-white">
        <p className="m-0 text-[14.5px] font-black">{PLAN_NAME}：お金がかかるまでの流れ</p>
        <ol className="m-0 mt-2 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-4">
          {flow.map((f, i) => (
            <li key={f.title} className={`min-w-0 rounded-[12px] border-[1.5px] p-2.5 ${f.paid ? "border-[#15172B] bg-[#FFE45C]" : "border-[#15172B]/25 bg-white"}`}>
              <p className="m-0 flex items-center justify-between gap-2">
                <span aria-hidden="true" className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#15172B] text-[12px] font-black text-white">
                  {i + 1}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-black ${f.paid ? "bg-[#15172B] text-white" : "bg-[#E7F6EC] text-[#11643A]"}`}>{f.price}</span>
              </p>
              <p className="m-0 mt-1.5 text-[13.5px] font-black leading-snug">{f.title}</p>
              <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#3A3D55]">{f.text}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-2 text-[12.5px] font-bold leading-relaxed">続けないときは、何もしなくてかまいません。自動で請求されることは、ありません。</p>
      </div>

      {/* ---- ご家庭むけ（アオハル プラスルームの公開のあとだけ） ---- */}
      {TOC_LIVE.plusRoom && (
        <p className="m-0 mt-3 rounded-[12px] border border-[#15172B]/25 bg-white px-3 py-2.5 text-[12.5px] leading-relaxed text-[#2A2D45]">
          <b className="font-black">ご家庭むけの料金は、別です。</b>
          学習の記録を残して続ける「{PLUS.full}」（月{PLUS.price.monthly.toLocaleString("ja-JP")}円・税込。お申し込みは保護者の方）があります。{PLAN_NAME}の席がある生徒さんは、{PLUS.name}も、追加の料金なしで使えます。
          <Link href="/parents" className="ml-1 font-bold text-[#1533B8] underline underline-offset-2">
            保護者の方へ
          </Link>
        </p>
      )}
    </div>
  );
}
