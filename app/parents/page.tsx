import type { Metadata } from "next";
import Link from "next/link";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { ShareToChild } from "@/components/ShareToChild";
import { TrackedLink } from "@/components/TrackedLink";
import { VoiceList } from "@/components/voices/VoiceList";
import { BIN } from "@/lib/station/gakushubin";
import { seasonPrice, yen, SEASON_ENDS_LABEL } from "@/lib/aoharu-entitlements/config/season-price";

// /parents: 保護者向けLP。
// 高校生本人はSNSから /try に来るが、決済者は保護者。検索から来た保護者に
// 「塾との費用差」「学術的な裏付け」「本人が考えて書く設計」「いつでも解約」を伝え、
// 無料登録か「お子さんに送る」に誘導する。個人情報・顔出し・体験談は載せない方針。

// 受験シーズンパスの早割（日付で値段が変わる）を出すので、1時間ごとに作り直す
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "保護者の方へ｜アオハルOS",
  description:
    "総合型選抜・推薦入試の志望理由書・小論文・面接対策を、専門塾の100分の1、月980円から。まずは無料で添削レポートを。クレジットカード不要、いつでも解約できます。",
  alternates: { canonical: "https://app.bluespring.co.jp/parents" },
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "AIが書いてしまって、本人の力にならないのでは？",
    a: "アオハルOSは代筆ツールではありません。添削は本人が書いた文章に対して「どこが良く、どこを直すべきか」を返し、志望理由書の構成案は本人が対話で答えた内容だけから組み立てます（AIが勝手にエピソードを作ることはしません）。書くのはあくまで本人で、AIは何度でも付き合う添削者・面接官の役割です。",
  },
  {
    q: "塾と併用しても意味がありますか？",
    a: "はい。塾の先生に見てもらえるのは週に1回程度ですが、AIなら書き直すたびにその場で見てもらえます。塾に通っている方は「先生に見せる前の下準備」として、通っていない方は「塾の代わり」として使えます。",
  },
  {
    q: "解約は簡単にできますか？",
    a: "マイページの「プラン管理」からいつでも解約できます。解約後も期間末まで使え、次回以降の請求は発生しません。無料プランのままなら、そもそも請求はありません。",
  },
  {
    q: "支払いはどうすればいいですか？",
    a: "決済はStripe（世界中のサービスで使われている決済基盤）で、クレジットカード・PayPay・Apple Pay・Google Pay が使えます（月額のプランはクレジットカードのみの場合があります）。アカウントはお子さん本人のメールアドレスで作り、お支払いだけ保護者の方が行う形が一般的です。お子さんの画面の「保護者にお願いする」から、保護者の方がそのまま支払えるリンク（24時間有効）を送ってもらえます。リンクの期限が切れたときは、お子さんにもう一度送ってもらってください。",
  },
  {
    q: "子どもの書いた文章はどう扱われますか？",
    a: "添削や構成案の生成に使うためにAIに送信されますが、許可なく広告目的で利用したり第三者に販売したりすることはありません。登録に必要なのはメールアドレスだけで、住所や電話番号は求めません。",
  },
];

/** 直前コース（共通テスト・大学入試・公立高校入試・私立高校入試）の説明。お子さんから届く支払いリンクの文面から #course で来る */
function CourseForParents() {
  const rows: [string, string][] = [
    ["値段", "各コース 4,980円（税込・1回払い）"],
    ["コースの種類", "共通テスト／大学入試（国公立2次・私大。1回のお申し込みで、大学別模試のある全ての大学で使えます）／公立高校入試／私立高校入試"],
    ["使える期間", "共通テスト 直前コースは2027年1月31日まで／そのほかの3コースは2027年3月31日まで"],
    ["有料の内容", "毎週の診断（模試の結果）に合わせた計画の作り直し、週のふり返り、科目ごとの点の動きと計画をこなした割合、保護者の方に見せる週の報告"],
    ["無料の内容", "模試・授業・さかのぼり学習、診断・作戦表・最初の1週間の計画（お申し込みがなくても使えます）"],
    ["自動更新", "ありません。期限が来たら有料の機能が閉じるだけで、追加の請求はありません"],
    ["払い方", "クレジットカード・PayPay・Apple Pay・Google Pay（Stripe の決済画面）"],
    ["ご注意", "点数はアオハルラーンの模試（オリジナル問題）での目安で、合否や本番の点数を予想・保証するものではありません。計画と模試の結果は、お子さんの端末のブラウザに保存されます"],
  ];
  return (
    <section id="course" className="scroll-mt-16 border-b border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs font-bold text-indigo-600">お子さんから「保護者にお願いする」のリンクが届いた方へ</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">直前コース（大学入試・高校入試）について</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          模試で科目ごとに診断し、「目標まであと何点・どの大問・どの単元か」を作戦表にして、試験日までの計画を毎週作り直す学習コースです。
          届いたリンクを開いて支払うと、お子さんのアカウントでコースの有料部分が使えるようになります（保護者の方の登録は要りません）。
          公立高校入試・私立高校入試の直前コース（中学生向け）のお申し込みは、保護者の方あてのリンクからだけ受け付けています。
        </p>
        <dl className="mt-5 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="font-bold text-slate-900">{k}</dt>
              <dd className="m-0 text-slate-700">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-slate-500">
          コースの画面：{" "}
          <Link href="/station/course/kyotsu" className="underline underline-offset-2">
            共通テスト 直前コース
          </Link>
          {" ／ "}
          <Link href="/station/course" className="underline underline-offset-2">
            大学入試 直前コース
          </Link>
          {" ／ "}
          <Link href="/station/course/koko" className="underline underline-offset-2">
            公立高校入試 直前コース
          </Link>
          {" ／ "}
          <Link href="/station/course/shikoko" className="underline underline-offset-2">
            私立高校入試 直前コース
          </Link>
          {" ／ "}
          <Link href="/legal/tokushoho" className="underline underline-offset-2">
            特定商取引法に基づく表記
          </Link>
        </p>
      </div>
    </section>
  );
}

// 中学生の保護者に向けた「アオハル 学習便」の案内（/station へ）。値段と日付は lib/station/gakushubin.ts から読む
function BinForParents() {
  return (
    <section id="gakushubin" className="scroll-mt-16 border-b border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs font-bold text-indigo-600">中学生の保護者の方へ・モニター募集中（{BIN.seats}名）</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">「勉強しなさい」を引き受ける、見守りつきのオンライン自習便</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          「{BIN.name}」は、決まった時刻にオンラインの自習室に集まり、見守り役のもとで90分学ぶサービスです。乗ったかどうか、何問解いたかを、その日のうちに保護者の方へお届けします。{BIN.period}の試験運用で、参加費は{BIN.priceJpy.toLocaleString("ja-JP")}円（税込）。{BIN.refundBy}までのお申し出で全額を返金します。
        </p>
        <TrackedLink href="/station" event="bin_link_click" params={{ location: "parents" }} className="mt-4 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          ラーニングトレインのくわしい内容を見る →
        </TrackedLink>
        {/* アオハルステーションの無料の部分（2026-11-29）。記録のページと、保護者・先生の窓口 */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-900">学んだ記録が残る「アオハルパスポート」（無料）</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              学んだ単元、解いた問題の数、自習室で集中した時間が、日ごとに残ります。お子さまが共有リンクを作ると、保護者の方はログインなしで数字だけを見られます。
            </p>
            <Link href="/station/passport" className="mt-2 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
              アオハルパスポートを見る →
            </Link>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-900">学校に出せる学習の記録</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              学校に通いづらい時期などに、家庭で学んだ事実を1枚の書類にできます。出席の扱いを決めるものではありません。出席の扱いは、在籍する学校の校長先生が判断します。
            </p>
            <Link href="/station/staff" className="mt-2 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
              職員室（保護者・先生の窓口）へ →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SeasonForParents() {
  const sp = seasonPrice();
  const rows: [string, string][] = [
    ["値段", sp.early ? `${yen(sp.jpy)}円（税込・1回払い）※${sp.earlyLabel}までの早割。通常は${yen(sp.regularJpy)}円` : `${yen(sp.jpy)}円（税込・1回払い）`],
    ["使える期間", `お支払いの日から${SEASON_ENDS_LABEL}まで`],
    ["使えるもの", "アオハルOSの全アプリ（志望理由書・小論文の添削、志望理由書の構成づくり、AI面接官との面接練習など）が回数の制限なし"],
    ["自動更新", "ありません。期限が来たら無料プランにもどるだけで、追加の請求はありません"],
    ["払い方", "クレジットカード・PayPay・Apple Pay・Google Pay（Stripe の決済画面）"],
    ["販売者", "株式会社ブルースプリング（詳しくは特定商取引法に基づく表記）"],
  ];
  return (
    <section id="season" className="scroll-mt-16 border-y border-amber-200 bg-amber-50/70 py-12">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs font-bold text-amber-700">お子さんから「保護者にお願いする」のリンクが届いた方へ</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">受験シーズンパスについて</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          出願・面接が終わるまでの期間だけ、全アプリを使い放題にする買い切りのパスです。月額の契約ではないので、解約の手続きは要りません。
          届いたリンクを開いて支払うと、お子さんのアカウントがすぐに使い放題になります（保護者の方の登録は要りません）。
        </p>
        <dl className="mt-5 divide-y divide-amber-100 overflow-hidden rounded-2xl border border-amber-200 bg-white text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="font-bold text-slate-900">{k}</dt>
              <dd className="m-0 text-slate-700">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-slate-500">
          ご不明な点は pr@bluespring.co.jp までお問い合わせください。／{" "}
          <Link href="/legal/tokushoho" className="underline underline-offset-2">
            特定商取引法に基づく表記
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function ParentsPage() {
  const sp = seasonPrice();
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-12 sm:pt-24">
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">アオハルOS ／ 保護者の方へ</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
          塾に年間100万円を払う前に、
          <br />
          月980円で試してみませんか。
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          いま大学入学者の半数以上が総合型選抜・学校推薦型選抜で入学しています（令和6年度 53.6%
          <sup>※1</sup>）。志望理由書・小論文・面接の対策は「塾に通う」以外の選択肢がほとんどありませんでした。
          アオハルOSは、その対策をAIで、専門塾の100分の1の価格で提供します。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <SmartSignUpButton
            analyticsLocation="parents_hero"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-500"
          >
            無料ではじめる（カード不要）
          </SmartSignUpButton>
          <TrackedLink
            href="/try?for=highschool"
            event="parents_cta_click"
            params={{ target: "try" }}
            className="rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
          >
            何が無料でできるか見る
          </TrackedLink>
        </div>
      </section>

      <SeasonForParents />
      <CourseForParents />
      <BinForParents />

      <section className="bg-slate-50/60 py-14">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-xl font-bold text-slate-900">費用の比較</h2>
          <p className="mt-2 text-sm text-slate-500">
            総合型選抜・推薦入試の専門塾の一般的な料金<sup>※2</sup>と、アオハルOSの料金です。
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-500">
                  <th className="px-5 py-3"> </th>
                  <th className="px-5 py-3">月額</th>
                  <th className="px-5 py-3">年間の目安</th>
                  <th className="px-5 py-3">見てもらえる回数</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-5 py-4 font-bold text-slate-900">推薦・総合型選抜の専門塾</td>
                  <td className="px-5 py-4 text-slate-700">約4万〜9万円</td>
                  <td className="px-5 py-4 text-slate-700">約50万〜100万円＋入会金</td>
                  <td className="px-5 py-4 text-slate-700">週1回程度の面談</td>
                </tr>
                <tr className="bg-indigo-50/40">
                  <td className="px-5 py-4 font-bold text-indigo-700">アオハルOS Pro</td>
                  <td className="px-5 py-4 font-bold text-indigo-700">980円</td>
                  <td className="px-5 py-4 font-bold text-indigo-700">11,760円（いつでも解約可）</td>
                  <td className="px-5 py-4 text-slate-700">添削・模擬面接・志望理由書づくりが回数無制限</td>
                </tr>
                <tr className="bg-amber-50/50">
                  <td className="px-5 py-4 font-bold text-slate-900">アオハルOS 受験シーズンパス</td>
                  <td className="px-5 py-4 text-slate-700">—（1回払い）</td>
                  <td className="px-5 py-4 font-bold text-slate-900">
                    {yen(sp.jpy)}円{sp.early ? `（${sp.earlyLabel}までの早割）` : ""}・{SEASON_ENDS_LABEL}まで
                  </td>
                  <td className="px-5 py-4 text-slate-700">全アプリが回数無制限・自動更新なし</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-bold text-slate-900">アオハルOS Free</td>
                  <td className="px-5 py-4 text-slate-700">0円</td>
                  <td className="px-5 py-4 text-slate-700">0円</td>
                  <td className="px-5 py-4 text-slate-700">添削レポート月2本、面接の評価レポート月1回、志望理由書の構成案月1回</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
            ※1 文部科学省「令和6年度 国公私立大学入学者選抜実施状況」。※2 複数の専門塾が公開している料金表をもとにした目安で、コースや学年により異なります。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <h2 className="text-xl font-bold text-slate-900">お子さんが使うのは、主にこの3つです</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-5">
            <p className="text-2xl">📝</p>
            <p className="mt-2 font-bold text-slate-900">テンサクン</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              志望理由書・小論文を貼り付けると、観点別のスコアと改善点が1分で返る添削AI。書き直すたびに何度でも。
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-5">
            <p className="text-2xl">🖋️</p>
            <p className="mt-2 font-bold text-slate-900">しぼりゆ</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              「何を書けばいいか分からない」段階から、対話で原体験を引き出して志望理由書の骨子と初稿を組み立てるAI。
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-5">
            <p className="text-2xl">🎤</p>
            <p className="mt-2 font-bold text-slate-900">メンサツ</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              大学の求める人物像（アドミッションポリシー）を読み込んだAI面接官と、本番形式の模擬面接ができるAI。
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-600">
          いずれも教育心理学・キャリア理論（P-E Fit理論など）に基づいて設計しています。AIが本人の代わりに書くのではなく、本人が書いた・話した内容を土台に、添削と問いかけで引き上げる仕組みです。
        </p>
      </section>

      <VoiceList title="使った高校生の声" className="mx-auto max-w-4xl px-6 pb-14" />

      <section className="bg-slate-50/60 py-14">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-xl font-bold text-slate-900">保護者の方からよくいただく質問</h2>
          <div className="mt-6 space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer list-none text-sm font-bold text-slate-900">
                  <span className="mr-2 text-indigo-600">Q.</span>
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-xl font-bold text-slate-900">はじめ方は2通り</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              保護者の方がまず無料登録して中身を確かめてから、お子さんに勧める。あるいは、下の文面をそのままお子さんに送って、本人に試してもらう。どちらでも構いません。
            </p>
            <div className="mt-5">
              <SmartSignUpButton
                analyticsLocation="parents_bottom"
                className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-indigo-600/20 transition-colors hover:bg-indigo-500"
              >
                まず自分で無料登録して確かめる
              </SmartSignUpButton>
            </div>
          </div>
          <ShareToChild />
        </div>
      </section>

      <footer className="mx-auto max-w-4xl px-6 pb-12 text-center text-xs text-slate-400">
        <Link href="/legal/tokushoho" className="underline underline-offset-2 hover:text-slate-600">
          特定商取引法に基づく表記
        </Link>
      </footer>
    </main>
  );
}
