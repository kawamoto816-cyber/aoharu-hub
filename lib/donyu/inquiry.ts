// 教育機関向け「導入のご案内」（/donyu）の、お試しの申し込み・導入のご相談（2026-12-27）。
// 画面（components/donyu/DonyuForm.tsx）とサーバー（app/api/donyu/route.ts）の両方で使う、純粋な部分だけ。
//  - 受けるのは、塾・教室・学校などの先生・運営の方から。生徒本人からは受けない（未成年の個人情報を集めない）。
//  - 受けたら、app_settings の "donyu_inquiries" に新しい順で残し（300件まで）、社内にメールで知らせ、送った人に受けつけのメールを返す。
//  - 招待コードは、ここでは出さない。社内の人が中身を確かめてから、/admin/team-pass で出す。
//  - 返事までの日数・請求書でのお支払い・お試しの人数は、ここでは約束しない（その都度、社内で決める）。

// 画面からも読むファイルなので、読みこむのは、場所の名前だけの小さなファイルにする
import { SHIRYO_HREF } from "@/lib/juku/hrefs";

export const KINDS = [
  { key: "juku", label: "学習塾・個別指導教室" },
  { key: "school", label: "中学校・高校" },
  { key: "support", label: "通信制高校サポート校・フリースクール" },
  { key: "gakudo", label: "学童・放課後の教室" },
  { key: "other", label: "そのほか" },
] as const;
export type KindKey = (typeof KINDS)[number]["key"];

export const WANTS = [
  { key: "trial", label: "30日の無料お試しを申し込む" },
  { key: "shiryo", label: "資料や説明がほしい" },
  { key: "keiyaku", label: "お見積もり・ご契約・お支払いの相談" },
  { key: "other", label: "そのほかの相談" },
] as const;
export type WantKey = (typeof WANTS)[number]["key"];

export const SIZES = [
  { key: "", label: "まだ決めていない" },
  { key: "s", label: "1〜10人" },
  { key: "m", label: "11〜40人" },
  { key: "l", label: "41〜100人" },
  { key: "xl", label: "101人以上" },
] as const;
export type SizeKey = (typeof SIZES)[number]["key"];

export const ORG_MAX = 80;
export const NAME_MAX = 40;
export const NOTE_MAX = 600;

export interface DonyuInquiry {
  id: string;
  at: string;
  kind: KindKey;
  org: string;
  /** ご担当の方のお名前（なくてもよい） */
  name: string;
  email: string;
  wants: WantKey[];
  size: SizeKey;
  note: string;
}

export const kindLabel = (k: string) => KINDS.find((x) => x.key === k)?.label ?? k;
export const wantLabel = (k: string) => WANTS.find((x) => x.key === k)?.label ?? k;
export const sizeLabel = (k: string) => SIZES.find((x) => x.key === k)?.label ?? k;

export type InquiryError = "kind" | "org" | "email" | "wants";
export const INQUIRY_ERROR_TEXT: Record<InquiryError, string> = {
  kind: "教室・学校の種類をえらんでください。",
  org: "教室・学校のお名前を入れてください。",
  email: "メールアドレスの形を確かめてください。",
  wants: "ご希望を1つ以上えらんでください。",
};

const text = (v: unknown, max: number) =>
  typeof v === "string"
    ? v
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
        .trim()
        .slice(0, max)
    : "";
/** 1行の欄（改行を空白にする） */
const line = (v: unknown, max: number) => text(v, max * 2).replace(/\s+/g, " ").slice(0, max);

export const okEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 200;

/** フォームから来たものを、決めた形だけにする（純粋な関数）。足りないときは、どの欄かを返す */
export function cleanInquiry(
  body: unknown,
): { ok: true; value: Omit<DonyuInquiry, "id" | "at"> } | { ok: false; error: InquiryError } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const kind = KINDS.find((x) => x.key === b.kind)?.key;
  if (!kind) return { ok: false, error: "kind" };
  const org = line(b.org, ORG_MAX);
  if (!org) return { ok: false, error: "org" };
  const email = line(b.email, 200);
  if (!okEmail(email)) return { ok: false, error: "email" };
  const wants = WANTS.map((x) => x.key).filter((k) => Array.isArray(b.wants) && b.wants.includes(k));
  if (!wants.length) return { ok: false, error: "wants" };
  const size = SIZES.find((x) => x.key === b.size)?.key ?? "";
  return {
    ok: true,
    value: { kind, org, name: line(b.name, NAME_MAX), email, wants, size, note: text(b.note, NOTE_MAX) },
  };
}

const BASE = "https://app.bluespring.co.jp";

/** 社内に知らせるメール */
export function staffMail(i: DonyuInquiry): { subject: string; text: string } {
  const trial = i.wants.includes("trial");
  return {
    subject: `【アオハルOS 導入】${trial ? "お試しの申し込み" : "ご相談"}：${i.org}（${kindLabel(i.kind)}）`,
    text: [
      `導入のご案内（${BASE}/donyu）のフォームから届きました。`,
      "",
      `種類：${kindLabel(i.kind)}`,
      `教室・学校：${i.org}`,
      `お名前：${i.name || "（なし）"}`,
      `メール：${i.email}`,
      `ご希望：${i.wants.map(wantLabel).join("／")}`,
      `生徒の人数の目安：${sizeLabel(i.size)}`,
      "",
      "ひとこと：",
      i.note || "（なし）",
      "",
      `受けつけ：${i.at}`,
      "",
      trial
        ? `お試しのコードは、中身を確かめてから ${BASE}/admin/team-pass で出してください（自動では出していません）。`
        : "このメールへの返信では、相手に届きません。上のメールアドレスあてに、pr@bluespring.co.jp からご連絡ください。",
    ].join("\n"),
  };
}

/**
 * 送った人に返す、受けつけのメール。返事までの日数や、お試しの人数・お支払いの方法は約束しない。
 * フォームに入れた文（教室の名前・お名前・ひとこと）は、ここに写さない：
 * 他人のメールアドレスを入れて、好きな文をこのアドレスから送らせる使い方をさせないため。
 */
export function autoReply(wants: WantKey[]): { subject: string; text: string } {
  const lines = [
    "アオハルOS（株式会社ブルースプリング）です。",
    "導入のご案内のページから、お申し込み・ご相談を受けつけました。ありがとうございます。",
    "内容を確かめて、担当から、このメールアドレスあてにご連絡します。",
    "",
    `■ いただいたご希望\n${wants.map((w) => `・${wantLabel(w)}`).join("\n")}`,
  ];
  if (wants.includes("trial"))
    lines.push(
      "",
      "■ 無料お試しについて",
      "招待コードと先生用のページは、担当が内容を確かめてから、メールでお送りします。",
      "お支払いの登録は要りません。お試しの期限のあとに、自動で請求することもありません。",
    );
  lines.push(
    "",
    "■ お待ちのあいだに、ご覧いただけるもの",
    `・導入のご案内（できること・料金・導入の流れ）\n  ${BASE}/donyu`,
    `・教室版のご案内（PDF・2ページ）\n  ${BASE}/docs/aoharu-os-kyoshitsu.pdf`,
    // 2027-01-02：ご案内・しおり・配るものを、使う人ごとにならべたページ
    `・資料・しおりの一覧（スライド・チラシ・コースのしおり・使い方）\n  ${BASE}${SHIRYO_HREF}`,
    `・お見積もり（席の数と開始日から、月額が出ます）\n  ${BASE}/juku/mitsumori`,
    `・全単元の一覧（登録なしで開けます）\n  ${BASE}/learn/school`,
    "",
    "教科の教材は、どなたでも無料でお使いいただけます（一部の機能は有料です）。",
    "",
    "このメールは送信専用です。ご返信の際は pr@bluespring.co.jp へお送りください。",
    "お心当たりのない場合は、このメールは破棄してください。こちらからのご連絡が不要なときは、pr@bluespring.co.jp までお知らせください。",
    "",
    "株式会社ブルースプリング　アオハルOS担当",
    "pr@bluespring.co.jp",
  );
  return { subject: "【アオハルOS】お申し込み・ご相談を受けつけました", text: lines.join("\n") };
}
