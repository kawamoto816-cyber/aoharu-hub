// 画面の見本（小さな絵）。本物の画面と同じ言葉・同じ形を、押せない絵として出す（2026-12-28）。
// 写真（スクリーンショット）にしないのは、軽くするためと、文字をページと同じ書体で出すため。
// 中身（単元の名前・問い）は、呼ぶ側が単元のデータから渡す。ここに問題を書かない。

/** 単元ページの「1 ためす」 */
export function MiniTry({ level, name, q, className = "" }: { level: string; name: string; q: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`画面の見本。${level}「${name}」の単元ページ。読む前に、確認の問いを3問ためす。1問め：${q}`}
      className={`select-none rounded-[14px] border border-[#C9C7BC] bg-[#F7F6F1] p-2.5 ${className}`}
    >
      <div aria-hidden="true">
        <p className="m-0 text-[10.5px] font-black text-[#1533B8]">{level}</p>
        <p className="m-0 text-[15px] font-black leading-snug text-[#15172B]">{name}</p>
        <div className="mt-1.5 flex gap-1">
          {["1 ためす", "2 わかる", "3 教える"].map((t, i) => (
            <span
              key={t}
              className={`rounded-[8px] border border-[#15172B] px-1.5 py-0.5 text-[10px] font-black ${i === 0 ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-2.5 shadow-[3px_3px_0_#15172B]">
          <p className="m-0 flex items-center justify-between text-[12.5px] font-black text-[#15172B]">
            <span className="flex items-center gap-1.5">
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#1533B8] text-[10px] text-white">1</span>
              ためす
            </span>
            <span className="text-[10px] text-[#5A5D75]">1/3</span>
          </p>
          <p className="m-0 mt-1.5 text-[12.5px] font-bold leading-snug text-[#15172B]">
            <span className="mr-1 text-[#1533B8]">Q1.</span>
            {q}
          </p>
          <p className="m-0 mt-2 rounded-full border border-[#15172B] bg-[#FFE45C] px-2 py-1 text-center text-[11px] font-black text-[#15172B]">頭の中で答えたら、答えを見る</p>
        </div>
      </div>
    </div>
  );
}

/** 家の人に見せるカード（きょうの成果） */
export function MiniReport({
  level,
  name,
  pre,
  post,
  total,
  className = "",
}: {
  level: string;
  name: string;
  pre: number;
  post: number;
  total: number;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`画面の見本。きょうの成果のカード。${level}「${name}」。確認の問いは、読む前 ${total}問中${pre}問、読んだあと ${total}問中${post}問。`}
      className={`select-none rounded-[14px] border border-[#C9C7BC] bg-[#F7F6F1] p-2.5 ${className}`}
    >
      <div aria-hidden="true">
        <p className="m-0 text-[10.5px] font-black text-[#1533B8]">アオハルラーン　学習の記録</p>
        <p className="m-0 text-[15px] font-black leading-snug text-[#15172B]">きょうの成果</p>
        <div className="mt-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white p-2.5 shadow-[3px_3px_0_#15172B]">
          <p className="m-0 text-[10.5px] font-black text-[#1533B8]">{level}</p>
          <p className="m-0 text-[14px] font-black leading-snug text-[#15172B]">{name}</p>
          <p className="m-0 mt-1.5 text-[12px] font-bold text-[#15172B]">
            確認の問い　読む前 {pre}/{total}
            <span className="mx-1 text-[#1533B8]">→</span>
            <span className="text-[#1533B8]">読んだあと {post}/{total}</span>
          </p>
          <p className="m-0 mt-1 text-[11px] text-[#5A5D75]">AIの生徒に教える　教え方 ○ ／ 言い直しを見ぬく ○</p>
        </div>
        <p className="m-0 mt-1.5 text-[10px] leading-snug text-[#5A5D75]">名前・学校・メールアドレスは入りません</p>
      </div>
    </div>
  );
}
