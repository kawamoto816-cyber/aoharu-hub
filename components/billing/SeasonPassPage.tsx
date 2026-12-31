import { MAX_OPEN } from "@/lib/billing/sale";
import Link from "next/link";
import { SeasonPassOffer } from "@/components/billing/SeasonPassOffer";
import { DocsChooser } from "@/components/toc/DocsChooser";
import { VoiceList } from "@/components/voices/VoiceList";
import { seasonPrice, yen, SEASON_ENDS_LABEL } from "@/lib/aoharu-entitlements/config/season-price";
import { priceScenes } from "@/lib/toc/scenes";

// 受験シーズンパスのページ（/season）の中身（2026-12-28 に app/season/page.tsx から移した）。
//   scene=false … いままでの形（文と見た目は変えていない）：題「出願と面接が終わるまで、◯円で全部使い放題。」とパスの申し込み
//   scene=true  … 料金を場面で見せる形（じゅんさん OK の提案）：題「志望理由書・小論文を、出願まで直す。」→ ここまで無料｜ここから有料 →
//                 「あと、どのくらい直しますか」（この1通だけ／今月は何度でも／出願と面接が終わるまで。はじめはパスをえらんである）→ その場で申し込み
// 切りかえは lib/toc/flags.ts の TOC_LIVE.pricing。確認用は /season/v2（noindex）。パスでできること・声・よくある質問は、どちらも同じ。

const SEASON_PASS_ENDS_AT = "2027-03-31T23:59:59+09:00";

const APP_LABEL: Record<string, string> = {
  mensatsu: "メンサツ（面接練習）",
  shiboriyu: "しぼりゆ（志望理由書の構成づくり）",
  tensaku: "テンサクン（添削）",
};

const STEPS: { t: string; d: string }[] = [
  { t: "しぼりゆで、書く材料をそろえる", d: "対話で自分の経験を引き出して、志望理由書の骨組みを作ります。" },
  { t: "テンサクンで、書いては直す", d: "書き直すたびに点数と直すところが返ってきます。回数の制限はありません。" },
  { t: "メンサツで、面接の本番まで練習する", d: "大学の求める人物像を読み込んだAI面接官と、何度でも練習できます。" },
];

const FAQ: { q: string; a: string }[] = [
  { q: "月額のサブスクリプションですか？", a: `いいえ。1回払うだけです。${SEASON_ENDS_LABEL}が来たら無料プランにもどるだけで、自動で更新されたり追加で請求されたりすることはありません。` },
  { q: "親に払ってもらえますか？", a: "はい。「保護者にお願いする」を押すと、保護者の方が支払えるリンク（24時間有効）ができるので、LINEやメールで送れます。保護者の方が支払うと、あなたのアカウントがすぐに使い放題になります。" },
  { q: "どんな払い方ができますか？", a: "クレジットカード・PayPay・Apple Pay・Google Pay が使えます（端末によって出る払い方が変わります）。決済は Stripe という決済サービスで行います。" },
  { q: "Pro（月980円）とどちらがいいですか？", a: "添削・構成づくり・面接練習の3つだけを使うなら、Pro（月980円・毎月自動で更新・いつでも解約可）がいちばん安く済みます。シーズンパスは、1回払いで解約の手続きが要らないこと、全アプリが使えること、保護者の方が PayPay などでまとめて払いやすいことが良いところです。" },
];

/** 今日から期限までの月数（小数第1位で切り上げ） */
const monthsLeft = (now: number = Date.now()) => Math.max(1, Math.ceil(((Date.parse(SEASON_PASS_ENDS_AT) - now) / (30.4 * 86_400_000)) * 10) / 10);

export function SeasonPassPage({ from, scene }: { from?: string; scene: boolean }) {
  const fromKey = from && APP_LABEL[from] ? from : null;
  const sp = seasonPrice();
  // 今日から期限までの月数。1か月あたりと、Max を同じ期間使った場合との差を見せる
  const months = monthsLeft();
  const perMonth = Math.round(sp.jpy / months / 10) * 10;
  const maxMonths = Math.ceil(months);
  const maxTotal = 2980 * maxMonths;

  const docs = scene ? priceScenes().find((s) => s.key === "docs") : undefined;
  const hasPass = !!docs?.options?.some((o) => o.id === "season");

  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-2xl px-4 pb-10 pt-12 sm:pt-16">
        {scene && docs ? (
          <>
            <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 受験の書類と面接</p>
            <h1 className="mt-2 text-[28px] font-black leading-tight sm:text-[34px]">
              志望理由書・小論文を、
              <br />
              出願まで直す。
            </h1>
            {fromKey && (
              <p className="mt-4 rounded-xl border border-[#15172B]/20 bg-white px-4 py-3 text-sm font-bold leading-relaxed">
                {APP_LABEL[fromKey]}の今月の無料分を使い切りました。下の{docs.options?.length ?? 3}つから、続け方をえらべます。
              </p>
            )}
            <DocsChooser scene={docs} location={`season_page${fromKey ? `_${fromKey}` : ""}`} initial="season" bare className="mt-5" />
            {hasPass && (
              <p className="mt-3 text-[12.5px] leading-relaxed text-[#3A3D55]">
                受験シーズンパスは、{SEASON_ENDS_LABEL}までの約{months}か月で、1か月あたり約{yen(perMonth)}円。
                {MAX_OPEN ? `全アプリが使える Max（月2,980円）で${maxMonths}か月分払うと${yen(maxTotal)}円なので、${yen(maxTotal - sp.jpy)}円おトクです。` : "全アプリが使えます。自動更新はありません。"}
              </p>
            )}
          </>
        ) : (
          <>
            <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 受験シーズンパス</p>
            <h1 className="mt-2 text-[28px] font-black leading-tight sm:text-[34px]">
              出願と面接が終わるまで、
              <br />
              {yen(sp.jpy)}円で全部使い放題。
            </h1>
            {fromKey && (
              <p className="mt-4 rounded-xl border border-[#15172B]/20 bg-white px-4 py-3 text-sm font-bold leading-relaxed">
                {APP_LABEL[fromKey]}の今月の無料分を使い切りました。パスにすると、{SEASON_ENDS_LABEL}まで回数を気にせず続けられます。
              </p>
            )}
            <SeasonPassOffer location={`season_page${fromKey ? `_${fromKey}` : ""}`} />
            <p className="mt-3 text-[12.5px] leading-relaxed text-[#3A3D55]">
              {SEASON_ENDS_LABEL}までの約{months}か月で、1か月あたり約{yen(perMonth)}円。
              {MAX_OPEN ? `全アプリが使える Max（月2,980円）で${maxMonths}か月分払うと${yen(maxTotal)}円なので、${yen(maxTotal - sp.jpy)}円おトクです。` : "全アプリが使えます。自動更新はありません。"}
            </p>
          </>
        )}
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-10">
        <h2 className="text-xl font-black">パスでできること</h2>
        <ol className="mt-4 grid list-none gap-3 p-0">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4">
              <p className="m-0 text-sm font-black">
                <span className="mr-2 text-[#1533B8]">{i + 1}</span>
                {s.t}
              </p>
              <p className="mb-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <VoiceList className="mx-auto max-w-2xl px-4 pb-10" />

      <section className="mx-auto max-w-2xl px-4 pb-14">
        <h2 className="text-xl font-black">よくある質問</h2>
        <div className="mt-4 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="rounded-2xl border border-[#15172B]/20 bg-white p-4">
              <summary className="cursor-pointer list-none text-sm font-bold">Q. {f.q}</summary>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-[#3A3D55]">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-[#5A5D73]">
          株式会社ブルースプリング ／{" "}
          <Link href="/legal/tokushoho" className="underline">
            特定商取引法に基づく表記
          </Link>{" "}
          ／{" "}
          <Link href="/parents#season" className="underline">
            保護者の方へ
          </Link>
        </p>
      </section>
    </main>
  );
}
