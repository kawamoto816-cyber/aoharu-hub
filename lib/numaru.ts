import { ART_HOME, ART_WORKS } from "@/lib/art";
import { KYOTO_HOME, KYOTO_SPOTS } from "@/lib/kyoto";
import { NOBEL, NOBEL_HOME } from "@/lib/nobel";

// 沼るシリーズ（学校の単元＝わかる・できる／沼る＝面白い・語れる。大人も対象）のコースの一覧。
// /learn/numaru と /learn のトップ、教科の入口から使う。数はデータから数える（つくらない）。
// 2026-12-04 じゅんさん「京都観光の技法を含めて、沼るシリーズを『まなぶ』のトップページなどからアクセスできるように」。

export const NUMARU_HOME = "/learn/numaru";

export type NumaruCourse = {
  key: "art" | "kyoto" | "nobel";
  href: string;
  title: string;
  /** 小さな見出し（分野） */
  tag: string;
  desc: string;
  /** 試作のコース（ページに「試作」と出ている） */
  draft?: boolean;
  /** つながりの深い教科（/learn/kyoka/<key>） */
  kyoka?: string;
};

export function numaruCourses(): NumaruCourse[] {
  return [
    {
      key: "art",
      href: ART_HOME,
      title: "アート鑑賞の技法",
      tag: "美術",
      desc: `国宝や世界の名作${ART_WORKS.length}点を、構図・光・素材などの「見方の型」で読む。見どころと語りたくなる話を、出典つきで。`,
    },
    {
      key: "kyoto",
      href: KYOTO_HOME,
      title: "京都観光の技法",
      tag: "社会・教養としての京都",
      desc: `どこへ行くかではなく、どう見るか。6つの見方の型で、京都の寺社${KYOTO_SPOTS.length}か所を自分で読みとく。現場ミッションとスタンプラリーつき。`,
      draft: true,
      kyoka: "shakai",
    },
    {
      key: "nobel",
      href: NOBEL_HOME,
      title: "ノーベル賞（理科）",
      tag: "理科",
      desc: `受賞の発見を「何がわからなかったか → どう考えたか → どう確かめられたか」の3段と図解で読む。いま${NOBEL.length}ページ（日本出身の受賞者と、世界の受賞者）。`,
      draft: true,
      kyoka: "rika",
    },
  ];
}
