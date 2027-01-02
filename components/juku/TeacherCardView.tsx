import { TEACHER_DONT, type TeacherCard } from "@/lib/juku/course-teacher";

// 先生カード（総合型選抜・推薦対策コース。2027-01-02）の、読むだけの表示。公立高校対策コースでも使う（共通の「しないこと」を dont で渡す）。
// 使う所：生徒の回ごとのページ（たたんだ中）・先生のしおり（/juku/course/sogo）・コースの名簿の、生徒ごとのページ。
// 印をつけるのは components/juku/CourseCheckForm.tsx（先生用のページだけ）。

const dt = "m-0 mt-3 text-[12px] font-black text-[#1533B8]";

export function TeacherCardView({
  card,
  noChecks,
  dont = TEACHER_DONT,
}: {
  card: TeacherCard;
  /** チェック表を出さない（すぐ上に、印をつける欄があるとき） */
  noChecks?: boolean;
  /** どの回にも共通の「しないこと」（言わなければ、総合型選抜・推薦対策コースのもの） */
  dont?: readonly string[];
}) {
  return (
    <div className="text-[13.5px] leading-relaxed text-[#15172B]">
      <p className={dt}>ねらい</p>
      <p className="m-0">{card.aim}</p>
      {!noChecks && (
        <>
          <p className={dt}>チェック表（「できた」の基準）</p>
          <ol className="m-0 grid list-decimal gap-0.5 pl-5">
            {card.checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </>
      )}
      <p className={dt}>聞くこと（そのまま読めます）</p>
      <ul className="m-0 grid list-disc gap-0.5 pl-5">
        {card.ask.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <p className={dt}>つまずきと、声かけ</p>
      <ul className="m-0 grid list-none gap-1.5 p-0">
        {card.stuck.map((x) => (
          <li key={x.sign} className="rounded-lg border border-[#15172B]/25 bg-white px-2.5 py-1.5">
            <b className="font-black">{x.sign}</b>
            <span className="block text-[#3A3D55]">→ {x.say}</span>
          </li>
        ))}
      </ul>
      {!noChecks && (
        <>
          <p className={dt}>次に直す1点（1つえらぶ）</p>
          <ul className="m-0 grid list-disc gap-0.5 pl-5">
            {card.next.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </>
      )}
      <p className={dt}>しないこと</p>
      <ul className="m-0 grid list-disc gap-0.5 pl-5">
        {dont.map((d) => (
          <li key={d}>{d}</li>
        ))}
        {card.dont && <li>{card.dont}</li>}
      </ul>
      {card.human && (
        <>
          <p className={dt}>人がやること（アプリに任せないこと）</p>
          <p className="m-0">{card.human}</p>
        </>
      )}
    </div>
  );
}
