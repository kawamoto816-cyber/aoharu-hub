import { getLecture } from "@/lib/lecture";
import { hasUnitMoshi } from "@/lib/moshi/unit";

/**
 * 課題に出せる単元か（図解のページと単元模試の両方がある。単元模試が無い単元は、できたかどうかが分からない）。
 * 単元模試の全データを読むので、課題を出すところ（/juku/kadai と API）だけで使う。
 */
export const canAssign = (unit: string) =>
  !!getLecture(unit) && hasUnitMoshi(unit);
