import type { ExamPoolSection } from "./types";
import { ENG_READING_POOL } from "./eng-reading";
import { ENG_LISTENING_POOL } from "./eng-listening";
import { ENG_READING_POOL_2 } from "./eng-reading-2";
import { ENG_LISTENING_POOL_2 } from "./eng-listening-2";
import { ENG_READING_POOL_3 } from "./eng-reading-3";
import { ENG_READING_POOL_4 } from "./eng-reading-4";
import { ENG_READING_POOL_5 } from "./eng-reading-5";
import { ENG_POOL_6 } from "./eng-reading-6";
import { ENG_POOL_7 } from "./eng-reading-7";
import { ENG_LISTENING_POOL_3 } from "./eng-listening-3";
import { KOBUN_POOL } from "./kobun";
import { KANBUN_POOL } from "./kanbun";
import { SHOSETSU_POOL } from "./shosetsu";
import { KYOTSU_TASU_POOL } from "./kyotsu-tasu";
import { KYOTSU_TASU_POOL_2 } from "./kyotsu-tasu-2";
import { KYOTSU_TASU_POOL_3, KYOTSU_TASU_POOL_3B } from "./kyotsu-tasu-3";
import { KORITSU_EIGO_POOL } from "./koritsu-eigo";
import { KORITSU_LISTEN_POOL } from "./koritsu-listen";
import { KORITSU_KAKU_POOL } from "./koritsu-kaku";
import { KORITSU_YOMU_POOL } from "./koritsu-yomu";
import { KORITSU_EIGO_POOL_2 } from "./koritsu-eigo-2";
import { KORITSU_MATH_POOL } from "./koritsu-math";
import { KORITSU_LISTEN_POOL_2 } from "./koritsu-listen-2";
import { KORITSU_HANASHI_POOL } from "./koritsu-hanashi";
import { UNIV_POOL } from "../univ";

export type { ExamPoolSection } from "./types";

/** 試験モードだけの問題 (lib/exam/build.ts の allBlocks が読む) */
export const EXAM_POOL: ExamPoolSection[] = [...ENG_READING_POOL, ...ENG_READING_POOL_2, ...ENG_READING_POOL_3, ...ENG_READING_POOL_4, ...ENG_READING_POOL_5, ...ENG_POOL_6, ...ENG_POOL_7, ...ENG_LISTENING_POOL, ...ENG_LISTENING_POOL_2, ...ENG_LISTENING_POOL_3, ...KOBUN_POOL, ...KANBUN_POOL, ...SHOSETSU_POOL, ...KYOTSU_TASU_POOL, ...KYOTSU_TASU_POOL_2, ...KYOTSU_TASU_POOL_3, ...KYOTSU_TASU_POOL_3B, ...KORITSU_EIGO_POOL, ...KORITSU_LISTEN_POOL, ...KORITSU_KAKU_POOL, ...KORITSU_YOMU_POOL, ...KORITSU_EIGO_POOL_2, ...KORITSU_MATH_POOL, ...KORITSU_LISTEN_POOL_2, ...KORITSU_HANASHI_POOL, ...UNIV_POOL];
