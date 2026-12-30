# 公立高校入試模試：県別の型（2026-12-30〜）

- 決定：2026-12-30 じゅんさん「47都道府県ぶん作る」。47県×5教科＝235本。地図（/learn/koko-nyushi）を埋める。
- ページ：/learn/koko-moshi/<県>。入口は 地図・/learn/koko-moshi・県別ガイド。切りかえは `TOC_LIVE.kokoPrefMoshi`。
- データ：`lib/exam/koko/data-*.ts`。県ごとに [時間, [[部品, 配点, 小問の数], …]]。部品は `parts.ts`。検査は `npx tsx scripts/check-koko.ts [県]` と `npx tsx scripts/check-exam.ts --only koritsu --seeds 2`。
- 時間・満点は公式の要項。大問の並びと配点は、公開されている問題・正答表・分析で確かめたら `kosei: "official"`、確かめられないものは `"meyasu"`（画面にも「目安」と書く）。
- 問題は単元模試＋試験モードだけの問題：k-listen（聞き取り38）・k-taiwa・k-chobun・k-eisaku（英作文8）・k-sakubun（作文10）・k-setsumei（説明文4）・k-bungaku（小説4）・k-koten（宇治拾遺物語3）。文章は koritsu-yomu.ts と koritsu-eigo-2.ts。
- 2026-12-30：47都道府県がそろった。`data-r8.ts`＝過去問のある17都府県／`data-seito.ts`＝公式の正答表・正答率の表で配点を確かめた10道県のうち9（北海道・宮城・福島・茨城・千葉・新潟・長野・福岡・高知）／`data-meyasu.ts`＝時間と満点は公式で、大問の配点は目安の21府県。
- 確かめたいこと（1月以降）：兵庫の時間・満点（要綱のPDFは自動の取得が不可）、新潟の検査時間、京都の中期選抜の配点、宮城の英語の時間。
- 新潟の「教科別の解説」PDFは、解説と正答率だけで問題は載っていない＝過去問チャレンジにはできない。
- 2026-12-31：回をまたいだ重なりをはかり、多い大問に書き下ろしの問題を足した。確率6題（k-kakuritsu）・一次関数の利用6題（k-ichiji）・空間図形8題（k-kukan）＝`lib/exam/pool/koritsu-math.ts`、聞き取り16問＝`koritsu-listen-2.ts`、話し合い・発表5題（k-hanashi）＝`koritsu-hanashi.ts`。第1〜6回の中で同じ問題がまた出る割合：確率83%→0%、一次関数70%→0%、空間図形51%→0%、話し合い26%→0%、聞き取り20%→1%。あわせて、試験モードの大問の頭に「次の文章を読んで。」と途中で切れた文が出ていたのを直した（`lib/exam/quality.ts` の carriedLead）。数学の答えは check-koko.ts が計算式で確かめる。
