// 教室版の「資料・しおり」の一覧（2027-01-02 じゅんさんの指示：ご案内としおりを、WEB のページから、見るべき人がたどり着けるように）。
// 資料は、だれが・いつ使うかで、4つに分ける。ページは app/juku/shiryo/page.tsx。
//   1 導入を考えるとき（教室の代表の方・学校の管理職の方・担当の先生）
//   2 コースのしおり（コースを担当する先生）
//   3 使い方（はじめて使う先生）
//   4 生徒さん・保護者の方にわたすもの（先生が印刷・配布する）
// PDF は public/docs に置いてある。ページ数は、ここに書く（点検 scripts/check-juku-shiryo.ts が、ファイルがあるか・ページ数が合うか・
//   public/docs の教室版の PDF が、ぜんぶ一覧に入っているかを確かめる）。
// 値段は、ここには書かない（値段が書いてあるのは、資料の中と、先生むけのページ）。
// 「生徒さん・保護者の方にわたすもの」には、教室版の席の値段が書いてあるものを入れない（足すときは、中身を読んで確かめてから。点検は、この組に入っている資料の名前を決め打ちで見る）。

import { COURSE_NAME, COURSE_TOTAL, SOGO_TOTAL } from "./course";
import { SEKI_HREF, SHIRYO_HREF } from "./hrefs";
import { KOKO_NAME, KOKO_TOTAL } from "./koko-course";
import { KYOTSU_NAME, KYOTSU_TOTAL } from "./kyotsu-course";

// 場所の名前は lib/juku/hrefs.ts（/start など、コースの中身を読み込みたくない所は、そちらから読む）
export { SEKI_HREF, SHIRYO_HREF };

export interface ShiryoItem {
  key: string;
  name: string;
  note: string;
  href: string;
  /** PDF のときは、ページ数 */
  pdf?: number;
  /** 先生用のページの鍵が要る（先生用のメニューから開く。鍵を覚えている端末では、そのまま開く） */
  keyed?: boolean;
}

export interface ShiryoGroup {
  key: string;
  title: string;
  /** だれが使うか */
  who: string;
  lead: string;
  items: ShiryoItem[];
}

const doc = (f: string) => `/docs/${f}.pdf`;

export const SHIRYO: ShiryoGroup[] = [
  {
    key: "kentou",
    title: "導入を考えるときの資料",
    who: "教室の代表の方・学校の管理職の方・導入を担当する先生",
    lead: "料金と、先生用のしくみが分かる資料です。どれも、登録なしで開けます。印刷して、会議の資料にお使いください。",
    items: [
      { key: "kyoshitsu", name: "教室版のご案内", note: "料金（席は4種類）と、先生用のしくみのまとめ。無料でできること・教室版でできることの表つき", href: doc("aoharu-os-kyoshitsu"), pdf: 2 },
      { key: "slides", name: "画面つきのご案内スライド", note: "生徒の画面と先生の画面をならべた、説明用のスライド", href: doc("aoharu-os-juku-slides"), pdf: 8 },
      { key: "flyer", name: "ご案内のチラシ", note: "A4の両面1枚。しくみ・生徒ができること・先生用のページ・料金", href: doc("aoharu-os-juku-flyer"), pdf: 2 },
      { key: "seki", name: "コースの席で、できること", note: "3つの対策コースを、名簿・先生カード・逆算つきで使う席の説明と、ほかの席とのちがい", href: SEKI_HREF },
      { key: "mitsumori", name: "お見積もり", note: "席の数と開始日を入れると、月額とお支払いの予定が出ます。印刷できます", href: "/juku/mitsumori" },
      { key: "otameshi", name: "お試しの30日　週ごとの進め方", note: "30日の無料お試しを、準備と4つの週に分けた進め方", href: doc("aoharu-os-otameshi-30"), pdf: 1 },
      { key: "donyu", name: "導入のご案内（塾・教室・学校の方へ）", note: "種類ごとの使い方・導入の流れ・生徒の情報のあつかい・申し込みと相談のフォーム", href: "/donyu" },
      { key: "gakko", name: "学校・自治体の方へ", note: "授業や補習での使い方と、校内で確かめること", href: "/donyu/gakko" },
    ],
  },
  {
    key: "course",
    title: "コースのしおり（回ごとの進め方）",
    who: "コースを担当する先生",
    lead: "回ごとに、読むもの・解くもの・残るもの・先生が見ることをまとめています。先生カードの見本も入っています。",
    items: [
      { key: "sogo", name: `${COURSE_NAME}（幹${SOGO_TOTAL}回＋枝${COURSE_TOTAL - SOGO_TOTAL}回）`, note: "高校生。志望理由書・小論文・面接の準備。入試方式に合わせて、枝の回を足します", href: "/juku/course/sogo" },
      { key: "koko", name: `${KOKO_NAME}（全${KOKO_TOTAL}回）`, note: "中学3年生。5教科の模試・県の型の模試・過去問・単元を、入試の日から逆算", href: "/juku/course/koko" },
      { key: "kyotsu", name: `${KYOTSU_NAME}（全${KYOTSU_TOTAL}回）`, note: "高校生。共通テストの形の模試・過去問・高校の単元を、試験の日から逆算", href: "/juku/course/kyotsu" },
      { key: "kyoka", name: "教科の個別指導コース", note: "小学生〜高校生。ひとりずつの計画で進める、6つのステップ", href: "/juku/course/kyoka" },
      { key: "sogo-pdf", name: `${COURSE_NAME}のしおり（幹の${SOGO_TOTAL}回・印刷用）`, note: "回ごとの進め方・生徒の進み表・保護者へのご案内のひな形", href: doc("aoharu-os-course-sogo"), pdf: 5 },
      { key: "kyoka-pdf", name: "教科の個別指導コースのしおり（印刷用）", note: "6つのステップ・学習計画表・保護者へのご案内のひな形", href: doc("aoharu-os-course-kyoka"), pdf: 3 },
    ],
  },
  {
    key: "tsukaikata",
    title: "使い方が分かる資料",
    who: "はじめて使う先生",
    lead: "生徒の画面と先生の画面の見方を、1枚ずつにまとめています。",
    items: [
      { key: "tut-kyoka", name: "先生向けチュートリアル ① 教科学習編", note: "単元を決める・進み具合を先生用のページで見る", href: doc("aoharu-os-tutorial-kyoka"), pdf: 1 },
      { key: "tut-sogo", name: "先生向けチュートリアル ② 総合型選抜編", note: "4つの段階と11のAI、先生の15分の使い方", href: doc("aoharu-os-tutorial-sogo"), pdf: 1 },
      { key: "mensetsu", name: "先生へ：面接練習のはじめ方", note: "AIの面接官との練習を、1人1問から始める手順", href: doc("aoharu-os-mensetsu-sensei"), pdf: 1 },
    ],
  },
  {
    key: "kubaru",
    title: "生徒さん・保護者の方にわたすもの",
    who: "先生が、印刷・配布するもの",
    lead: "印刷して、または画面で、生徒さん・保護者の方にわたすものです。教室版の席の値段は、どれにも書いてありません。",
    items: [
      { key: "home", name: "生徒のページ", note: "生徒さんに配るページです。先生からの課題・コースのつぎの回・教科の単元を、1か所から開けます", href: "/juku/home" },
      { key: "seito", name: "生徒さんへ：添削と面接練習の使い方", note: "招待コードの入れ方と、添削・面接練習の使い方", href: doc("aoharu-os-tsukaikata-seito"), pdf: 1 },
      { key: "niji", name: "生徒さんへ：2次試験までの小論文・面接 練習メニュー", note: "共通テストのあとの5週間の進め方", href: doc("aoharu-os-niji-menu"), pdf: 1 },
      { key: "oshirase", name: "保護者向けお知らせのひな形", note: "教室で使うことを、保護者の方に知らせる文のひな形。印刷・PDF保存できます", href: "/learn/sensei/oshirase" },
      { key: "report", name: "月ごとの学習レポート（見本）", note: "保護者の方にわたす1枚の見本。じっさいの紙は、先生用ダッシュボードの生徒さんごとのページから", href: "/juku/report?mihon=1" },
      { key: "sheet", name: "コースの進み表（保護者の方にわたす1枚）", note: "回の並びと、終わった回、できあがるもの。コースの名簿の、生徒さんごとのページから開きます", href: "/juku/course/meibo", keyed: true },
    ],
  },
];

/** 一覧に入っている PDF のファイル名（public/docs の中の名前） */
export const shiryoPdfFiles = (): string[] => SHIRYO.flatMap((g) => g.items.filter((x) => x.pdf).map((x) => x.href.replace(/^\/docs\//, "")));
