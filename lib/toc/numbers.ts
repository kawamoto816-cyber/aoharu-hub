import { donyuNumbers, type DonyuNumbers } from "@/lib/donyu/numbers";

// 「このサイトでできること」に出す数（図解の授業・単元模試の単元の数）。手で書かずに教材のデータから数える（/donyu と同じ数え方）。
// 単元ページごとに数え直さないように、1回数えたら覚えておく。サーバー側だけで使う。
let cache: DonyuNumbers | undefined;
export const siteNumbers = (): DonyuNumbers => (cache ??= donyuNumbers());
