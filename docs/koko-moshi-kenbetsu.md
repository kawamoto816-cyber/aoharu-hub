# 公立高校入試模試：県別の型（2026-12-30〜）

- 決定：2026-12-30 じゅんさん「47都道府県ぶん作る」。47県×5教科＝235本。地図（/learn/koko-nyushi）を埋める。
- ページ：/learn/koko-moshi/<県>。入口は 地図・/learn/koko-moshi・県別ガイド。切りかえは `TOC_LIVE.kokoPrefMoshi`。
- データ：`lib/exam/koko/data-*.ts`。県ごとに [時間, [[部品, 配点, 小問の数], …]]。部品は `parts.ts`。検査は `npx tsx scripts/check-koko.ts [県]` と `npx tsx scripts/check-exam.ts --only koritsu --seeds 2`。
- 時間・満点は公式の要項。大問の並びと配点は、公開されている問題・正答表・分析で確かめたら `kosei: "official"`、確かめられないものは `"meyasu"`（画面にも「目安」と書く）。
- 問題は単元模試＋試験モードだけの問題：k-listen（聞き取り38）・k-taiwa・k-chobun・k-eisaku（英作文8）・k-sakubun（作文10）。
