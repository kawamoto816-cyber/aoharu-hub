// 漢字パーク (同じ会社が運営する漢字ゲームのサービス) の案内。
// 「覚える」はアオハル、「ゲームで鍛える」は漢字パーク、という分担。
// 2026年12月末で旧サーバー (the-alpha-order.com) の契約が終わるため、外へのリンクを外して
// 「お休み中」の案内にしている。アオハルOSの中で再開するときに、ここを入口に戻す。

const GAMES = [
  { icon: "⚫", name: "漢字オセロ", sub: "読んで陣地をとる" },
  { icon: "🏆", name: "漢字相撲", sub: "読み勝負で番付アップ" },
  { icon: "🃏", name: "漢字メクリ", sub: "神経衰弱でペアさがし" },
  { icon: "⚔️", name: "漢字斬り", sub: "読みを打って斬る" },
  { icon: "🧩", name: "漢字パズル", sub: "二字熟語のパネル" },
  { icon: "🎓", name: "漢字博士", sub: "会話しながら学ぶ" },
];

export function KanjiParkCard({ compact = false }: { compact?: boolean }) {
  return (
    <section className="mt-8 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFFBE6] p-4 sm:p-5">
      <p className="m-0 text-xs font-black tracking-wider text-[#B8461A]">KANJI PARK　ゲームで鍛える</p>
      <h2 className="m-0 mt-1 text-[20px] font-black">漢字パークは、引っ越しのためお休み中です</h2>
      <p className="mb-0 mt-2 max-w-[720px] text-[14px] leading-relaxed text-[#3A3D55]">
        覚えた漢字をゲームで鍛える「漢字パーク」を、アオハルOSの中へ移しています。再開したら、このページでお知らせします。それまでは、このページで漢字の復習を続けてください。
      </p>
      {!compact && (
        <>
          <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3">
            {GAMES.map((g) => (
              <li key={g.name} className="flex items-center gap-2 rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 py-2">
                <span aria-hidden className="text-[20px]">{g.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-black">{g.name}</span>
                  <span className="block text-[11.5px] text-[#3A3D55]">{g.sub}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-2 text-[12px] text-[#3A3D55]">再開したときに遊べる、6つのゲームです。</p>
        </>
      )}
    </section>
  );
}

// 2026-12-29：漢字パークは、アオハルラーンの学習付録として再開した。入口は components/kanji/KanjiParkEntry.tsx。このファイルは、もう使っていない。
