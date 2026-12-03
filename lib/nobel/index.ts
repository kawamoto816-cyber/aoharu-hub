import { FUKUI } from "./laureates/fukui";
import { TOMONAGA } from "./laureates/tomonaga";
import { YUKAWA } from "./laureates/yukawa";
import type { NobelLaureate } from "./types";

// 沼るシリーズ「ノーベル賞（理科）」。試作のあいだ（じゅんさんの確認まで）は検索にのせない。
export const NOBEL_HOME = "/learn/nobel";
export const NOBEL: NobelLaureate[] = [YUKAWA, TOMONAGA, FUKUI];
export const getNobel = (id: string) => NOBEL.find((l) => l.id === id);
export const nobelHref = (id: string) => `${NOBEL_HOME}/${id}`;
