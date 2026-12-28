import type { Metadata } from "next";
import { BinDoc, BinSection } from "@/components/station/BinDoc";
import { TrackedLink } from "@/components/TrackedLink";
import { JISHU, jishuLive } from "@/lib/station/brand";
import { BIN, BIN_TIMETABLE, NEXT } from "@/lib/station/gakushubin";

// /station/gakushubin：ラーニングトレインの保護者向けご案内。いまは募集なし（lib/station/gakushubin.ts の NEXT）。
// 次の募集の前に、体験だけの申込（支払いなし）のフォームを用意して、ここのボタンにつなぐ。
export const metadata: Metadata = {
  title: "アオハル ラーニングトレイン（ラートレ）｜見守りつきのオンライン自習（中学生・保護者の方へ）",
  description: "決まった時刻にオンラインの自習室に集まり、見守り役のもとで90分学ぶ「ラーニングトレイン」（旧称：学習便）のご案内です。毎回の学習記録を保護者の方へお届けします。次は春休みと新学期の予定です。",
  openGraph: {
    title: "アオハル ラーニングトレイン（ラートレ）｜見守りつきのオンライン自習（中学生・保護者の方へ）",
    description: "決まった時刻にオンラインの自習室に集まり、見守り役のもとで90分学ぶ「ラーニングトレイン」（旧称：学習便）のご案内です。毎回の学習記録を保護者の方へお届けします。次は春休みと新学期の予定です。",
    url: "https://app.bluespring.co.jp/station/gakushubin",
    images: [{ url: "/og-learning-train.png", width: 1200, height: 630, alt: "アオハル ラーニングトレイン：「勉強しなさい」を、わたしたちが引き受けます。" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-learning-train.png"] },
  alternates: { canonical: "https://app.bluespring.co.jp/station/gakushubin" },
  robots: { index: true, follow: true },
};

const rows: { label: string; value: string }[] = [
  { label: "対象", value: "中学生" },
  { label: "無料の体験", value: `${NEXT.trial}（予定）。お支払いの登録なしで、1回だけでも参加できる形にします` },
  { label: "本番", value: `${NEXT.main}（予定）。参加費と日程は、募集を始めるときにお知らせします` },
  { label: "時刻", value: BIN_TIMETABLE.map((t) => `${t.name}：${t.days} ${t.time}`).join(" ／ ") + "（前回の案。春の時刻は決まりしだいお知らせします）" },
  { label: "必要なもの", value: "通信環境、パソコンまたはタブレット（スマートフォン1台だけでの参加はできません）、イヤホン" },
  { label: "ご質問", value: `LINE公式アカウント「${BIN.line}」またはメールでおたずねください` },
];

const faqs: { q: string; a: string }[] = [
  { q: "1月の回に申し込めますか。", a: "1月13日から2月7日までの試験運用は、募集を取りやめました。次は春休みと新学期の予定です。" },
  { q: "分からない問題は、誰が教えてくれますか。", a: "見守り役は教科の指導をしません。分からないところは、教材のアオハルラーンと、その中のAIコーチで解決します。手が止まっているときは、見守り役がチャットで声をかけます。" },
  { q: "成績は上がりますか。", a: "お約束しません。お約束するのは、学習の時間をつくることと、その記録をお届けすることです。" },
  { q: "顔を映さないといけませんか。", a: "顔を映すかどうかは任意です。手元を映すカメラをおすすめしています。ホームルームは声のみです。" },
  { q: "スマートフォン1台でも参加できますか。", a: "できません。Zoomと教材を同時に開くため、パソコンまたはタブレットをご用意ください。スマートフォンは、手元を映すカメラ用の2台目としては使えます。" },
  { q: "録画は誰が見るのですか。", a: "安全確認のための録画で、当社の担当者（見守り役と代表）だけが見ます。録画日から30日後に削除します。" },
  { q: "見守り役はどんな人ですか。", a: "当社の代表の川本と、現役大学生でもある副社長が務める予定です。見守り役とお子さま1人だけの部屋は作りません。" },
];

export default function Page() {
  return (
    <BinDoc
      title="「勉強しなさい」を、わたしたちが引き受けます。"
      lead={
        <>
          ラーニングトレイン（通称ラートレ。旧称：学習便）は、決まった時刻にオンラインの自習室に集まり、見守り役のもとで90分間学習するサービスです。教材は無料の学習サービス「アオハルラーン」を使います。お子さまが乗ったかどうか、何問解いたかを、その日のうちに保護者の方へお知らせします。いまは募集をしていません。次は春休みと新学期の予定です。
        </>
      }
    >
      <BinSection title="このようなご家庭に">
        <ul className="list-disc space-y-1 pl-5">
          <li>家ではなかなか机に向かわず、声をかけるたびに言い合いになる</li>
          <li>勉強していると言うが、実際にどれだけ進んだのか分からない</li>
          <li>塾のない日の学習時間を確保したい</li>
        </ul>
      </BinSection>

      <BinSection title="1回（1便）の流れ">
        <ol className="list-decimal space-y-1 pl-5">
          <li>決まった時刻に入室し、点呼を受けます。未着の場合は5分後に保護者の方へお知らせします。</li>
          <li>「今日やること」を宣言します。</li>
          <li>25分×2回、15分×1回、学習します。手が止まっていれば見守り役が声をかけます。</li>
          <li>学んだことを1分で説明して終了です。</li>
          <li>終了後、学習時間・解いた問題数・正解数を保護者の方へお送りします。</li>
        </ol>
        <p>週1回、5人の班で20分のホームルームがあります（夜便の20:30〜20:50）。その週に学んだことを1人3分ずつ話します。</p>
      </BinSection>

      <BinSection title="次の予定">
        <dl className="divide-y divide-slate-200 border-y border-slate-200">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-bold text-slate-500">{r.label}</dt>
              <dd className="text-slate-800">{r.value}</dd>
            </div>
          ))}
        </dl>
      </BinSection>

      <BinSection title="安心してご参加いただくために">
        <ul className="list-disc space-y-1 pl-5">
          <li>すべての便に運営の見守り役が同席します。週1回のホームルームの20分は班の生徒だけで進め、見守り役は同席せずに録画で確認します。</li>
          <li>表示名はニックネームのみです。本名や学校名は出しません。</li>
          <li>生徒どうしの個別メッセージはできない設定です。連絡先やSNSの交換は禁止しています。</li>
          <li>顔を映すかどうかは任意です。手元を映すカメラをおすすめしています。</li>
          <li>安全確認のため便を録画し、30日後に削除します。</li>
        </ul>
      </BinSection>

      <BinSection title="ご理解いただきたいこと">
        <ul className="list-disc space-y-1 pl-5">
          <li>見守り役は教科の指導をしません。分からない所は教材とAIコーチで解決します。</li>
          <li>日程と進め方は、変わることがあります。</li>
          <li>成績の向上をお約束するものではありません。お約束するのは、学習の時間とその記録をお届けすることです。</li>
        </ul>
      </BinSection>

      <BinSection title="よくあるご質問">
        <dl className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-bold text-slate-900">Q. {f.q}</dt>
              <dd className="mt-1 text-slate-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </BinSection>

      <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
        <p className="text-base font-bold text-slate-900">いまは募集をしていません</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">春の申込は、このページで始めます。それまでの家庭学習には、無料で使えるものがあります。</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <TrackedLink href="/learn/toki-koshu" event="bin_free_click" params={{ to: "toki" }} className="inline-flex min-h-[44px] items-center rounded-full bg-indigo-600 px-6 text-sm font-bold text-white hover:bg-indigo-500">
            アオハル冬期講習（0円・14日の時間割）
          </TrackedLink>
          <TrackedLink href="/station/room" event="bin_free_click" params={{ to: "room" }} className="inline-flex min-h-[44px] items-center rounded-full border border-indigo-600 bg-white px-6 text-sm font-bold text-indigo-700">
            {jishuLive() ? `無料のオンライン自習室「${JISHU.free}」` : "無料の自習室 アオハルーム"}
          </TrackedLink>
        </div>
        <p className="mt-4 text-xs text-slate-600">
          お問い合わせ：
          <a href={`mailto:${BIN.mail}`} className="text-indigo-600 underline underline-offset-2">
            {BIN.mail}
          </a>
        </p>
      </div>
    </BinDoc>
  );
}
