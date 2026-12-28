import Link from "next/link";
import { stHref } from "@/lib/station/preview";

// 「もとの構想」の10ステップのツアー（改札から教壇まで。サークルと教壇は準備中の試作）。
// いままでは、使い方のページ（/station/guide）の中身。
// 新しい名前（アオハル オンライン自習室。lib/station/brand.ts）では、使い方のページを「自習室の使い方」に書き直し（components/station/JishuGuide.tsx）、
// このツアーは、試作をまとめた実験室（/station/lab）の下に出す。文と見た目は、2026-12-28 に app/station/guide/page.tsx から、そのまま移した。

export type TourRoom = "free" | "circle" | "stage" | "all";
export const TOUR_ROOM: Record<TourRoom, { label: string; cls: string }> = {
  free: { label: "無料", cls: "bg-white text-[#15172B] border-[#15172B]" },
  circle: { label: "サークル（準備中）", cls: "bg-[#E6EAFB] text-[#1533B8] border-[#1533B8]" },
  stage: { label: "教壇（準備中）", cls: "bg-[#1533B8] text-white border-[#1533B8]" },
  all: { label: "みんな", cls: "bg-[#FFF8D6] text-[#5A4A00] border-[#C9A400]" },
};

export type TourStep = { verb: string; title: string; body: string; room: TourRoom; href: string; cta: string; coin?: string };
export const TOUR_STEPS: TourStep[] = [
  { verb: "入る", title: "改札をとおる", body: "無料登録をして、駅でのニックネームを決めます。本名・学校・連絡先は出しません。実験室で、自分の段とブルーコインが見られます。", room: "free", href: "/station/lab", cta: "実験室へ" },
  { verb: "学ぶ", title: "自習ホームで、ひとりで学ぶ", body: "教科の授業・図解・演習・模試・さかのぼりは、これまでどおり全部無料。学んだ日は「今日の学びを記録」でコインが貯まります。", room: "free", href: "/learn", cta: "自習ホームで学ぶ", coin: "＋5" },
  { verb: "加わる", title: "ラーニングサークルに入る", body: "4〜6人のサークルに入ります。いまは準備中で、まだ募集していません（値段や始める時期も決まっていません）。試作は、実験室の「ラーニングサークル」のボタンで動かせます。始めるときは、保護者の同意をいただきます。", room: "circle", href: "/station/lab", cta: "実験室で試作を動かす" },
  { verb: "たずねる", title: "わからないことは「教えて」を出す", body: "掲示板に、どの単元の、どこがわからないかを書きます。同じことを知りたい人が「わたしも知りたい」で集まり、覚えた人が「教えます」と手をあげて授業をつくります。", room: "circle", href: "/station/board", cta: "「教えて」を見る", coin: "＋1" },
  { verb: "受ける", title: "学生の先生の授業を受ける", body: "掲示板で予約して、20分の授業を受けます。最後の「確かめの1問」が、先生役の星になります。受けたあとは、わかりやすさ・ていねいさ・また受けたいを評価し、感謝のコインを送れます。", room: "circle", href: "/station/board", cta: "授業を予約する", coin: "＋3・評価＋2" },
  { verb: "シェア", title: "サークルで、学んだことをシェアする", body: "4〜6人のサークルで週に1回、1人3分。途中の学びや、まだ分からないことも出してよい場です。仲間からは「問い」と「拍手」だけが返ってきます。", room: "circle", href: "/station/circle", cta: "シェアカードをつくる", coin: "＋10・問い＋2" },
  { verb: "練習", title: "オシエルで、AIに教えて合格する", body: "教える前に、AIの生徒ハルに教えてみます。ハルを「わかった！」にできたら、その単元は教壇に立てる単元になります。", room: "all", href: "/learn/oshieru", cta: "オシエルを開く" },
  { verb: "教える", title: "教壇に立つ（書いて、または声で）", body: "授業の案を書くか、マイクに向かって声で授業をします。AIが教材の「よくあるまちがい」と照らして点検し、声の授業なら話す速さと問いかけも見ます。60点以上で、まちがいがなければ掲示板に出せます。", room: "stage", href: "/station/stage", cta: "授業をつくる", coin: "＋20" },
  { verb: "格付け", title: "星と格付けを見る", body: "わかった星は「わからせたか」（AI点検＋確かめの正答率）で星0〜3つ。受けた人の声は、授業を受けた生徒の評価だけで30点満点の格付け。2つの物差しを分けて見せます。", room: "all", href: "/station/ranking", cta: "格付けを見る" },
  { verb: "ふり返る", title: "自分の棚と、ボーナス期", body: "シェア・授業・コインの記録が積み上がり、保護者への月のレポートと、総合型選抜の活動の記録になります。年2回のボーナス期の報酬・景品は、法律の確認が済んでから始めます。コインはお金で買えず、換金もできません。", room: "all", href: "/station/shelf", cta: "自分の棚へ" },
];

/**
 * ツアーの文。jishu（新しい名前で出すとき）は、「改札」「駅」という言葉を使わない文にする（1つめのステップだけがちがう）。
 */
export const tourSteps = (jishu: boolean): TourStep[] =>
  jishu
    ? TOUR_STEPS.map((s, i) =>
        i === 0
          ? { ...s, title: "登録して、ニックネームを決める", body: "無料登録をして、ここでのニックネームを決めます。本名・学校・連絡先は出しません。実験室で、自分の段とブルーコインが見られます。" }
          : s,
      )
    : TOUR_STEPS;

/** 10ステップのカード（2列）。各ステップの「やってみる」から、その場所へ直接とぶ */
export function TourSteps({ jishu = false }: { /** 新しい名前で出すとき */ jishu?: boolean }) {
  return (
    <ol className="m-0 mt-5 grid list-none gap-3 p-0 sm:grid-cols-2">
      {tourSteps(jishu).map((s, i) => (
        <li key={s.title} id={`step-${i + 1}`} className="flex flex-col rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#15172B] text-[14px] font-black text-white">{i + 1}</span>
            <span className="text-[13px] font-black text-[#1533B8]">{s.verb}</span>
            <span className={`ml-auto rounded-full border px-2 py-0.5 text-[11px] font-black ${TOUR_ROOM[s.room].cls}`}>{TOUR_ROOM[s.room].label}</span>
          </div>
          <h2 className="m-0 mt-2 text-[17px] font-black leading-snug">{s.title}</h2>
          <p className="m-0 mt-1 flex-1 text-[13.5px] leading-[1.75] text-[#3A3D55]">{s.body}</p>
          <div className="mt-3 flex items-center gap-2">
            <Link href={stHref(s.href)} className="inline-flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-3 py-1.5 text-[13px] font-black text-[#15172B] no-underline">
              {s.cta} →
            </Link>
            {s.coin && <span className="text-[12px] font-bold text-[#5A5D73]">コイン {s.coin}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
