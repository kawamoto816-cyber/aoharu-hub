// 使い方の動画（PV）の一覧。ファイルは public/pv/ に置く（縦 720×1280・音つき・字幕つき）。
// 2027-01-01 じゅんさんの依頼：「動画はナレーションとBGMも入れて、最適な場所へ掲出してください」。
//   ・画面は、実際のページを撮ったもの。名前・答え・点数は見本。
//   ・声は合成音声（Kokoro・Apache-2.0）、BGM は自作（ほかの人の曲や音源は使っていない）。
//   ・生徒が見るページに置く動画（room・unit・plus・exam・sho・kyotsu・cm）には、値段は出てこない。
//     値段が出てくるのは、保護者の方むけ（oya）と、先生むけ（sensei）だけ。置く場所も、そのページだけにする。
//   ・学年末テスト対策の動画（toki）は、時間割とスタンプの残り方の決まり（2月1日から、プラスルームでない人は「その日かぎり」）に
//     文を合わせてから置いた（2027-01-01 じゅんさん決定）。小学生の動画（sho）の「次の日は、ふくしゅうから」も、「記録が残っていれば」に直した。
// 点検：scripts/check-pv.ts（ファイルがあるか・大きさ・字幕の言葉）。

export interface Pv {
  /** カードに出す題 */
  title: string;
  /** 題の下の1行 */
  note: string;
  /** 長さ（秒） */
  sec: number;
  /** だれに向けた動画か（値段が出てくる動画は、保護者の方・先生のページにだけ置く） */
  face: "student" | "parent" | "teacher";
}

export const PV = {
  cm: { title: "アオハルでできること", note: "授業・模試・自習室・あなたの部屋を、28秒で", sec: 28, face: "student" },
  unit: { title: "はじめての1単元", note: "読む前に3問 → 図解 → AIの生徒に教える", sec: 39, face: "student" },
  room: { title: "アオハル自習室の使い方", note: "やることを1つ決めて、25分 集中する", sec: 31, face: "student" },
  plus: { title: "あなたの部屋", note: "学んだ記録が残り、きょうやることが出る", sec: 36, face: "student" },
  exam: { title: "公立高校入試模試の受け方", note: "えらぶ → 50分で解く → 採点と弱い単元", sec: 59, face: "student" },
  kyotsu: { title: "共通テスト型の模試の受け方", note: "型をえらぶ → 時間を計って解く → 採点", sec: 46, face: "student" },
  sho: { title: "漢字と計算を、毎日すこしずつ", note: "漢字はカードと4択、計算は63段", sec: 37, face: "student" },
  toki: { title: "学年末テスト対策の進め方", note: "学年 → テストの日 → コース → 1日1コマの時間割", sec: 42, face: "student" },
  oya: { title: "保護者の方へ：記録で見守る", note: "自習の予定・未着のお知らせ・週のまとめ", sec: 51, face: "parent" },
  sensei: { title: "先生の方へ：授業で配る・映す", note: "プリント・確認テスト・教室版", sec: 43, face: "teacher" },
} as const satisfies Record<string, Pv>;

export type PvId = keyof typeof PV;

export const pvSrc = (id: PvId) => ({ mp4: `/pv/${id}.mp4`, poster: `/pv/${id}.jpg`, vtt: `/pv/${id}.vtt` });
