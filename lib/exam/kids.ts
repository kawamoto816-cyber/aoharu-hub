// 入試モードの「有料の案内」を、中学生・小学生が解く型で出さないためのスイッチ。
//   決まり：docs/toc-miseikata.md「生徒の画面と値段」（授業・テスト・プリントのページには、有料の案内を出さない。
//   共通テスト・大学入試は、いままでどおり出す＝本人も申し込める）。
//   出さなくなる所：結果の「時間配分」（ぼかした見本の上の「Pro・受験シーズンパス では…」「プランを見る →」）と、
//   回数の案内の1文（components/exam/ExamResult.tsx・ExamGate.tsx）。
//   true＝出さない（2027-01-01 に、じゅんさんの OK で入れた）。false にすると、前の見た目にもどる。
export const EXAM_KIDS_NO_PAID = true;

/** 中学生・小学生が解く型か（公立高校入試型・私立入試型・定期テスト型）。共通テスト型・大学別型は、高校生向け */
export const isKidsMode = (mode: string) => mode === "koritsu" || mode === "shiritsu" || mode === "teiki";

/** この型の画面で、有料の案内を出さないか */
export const hidePaidFor = (mode: string) => EXAM_KIDS_NO_PAID && isKidsMode(mode);
