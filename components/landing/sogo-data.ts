import { APP_URLS } from "@/lib/segments";

// 表紙（/）の「総合型選抜・学校推薦型選抜」の欄で使う、3つのステップと11のAI。
// いまの表紙（HomeTop.tsx）と、前の表紙（Landing.tsx。確認用の /top/v2 に残してある）の両方から読む。

const VIDEO_BASE = "https://bluespring.co.jp/videos";
const BLUE = "#1533B8";

/** 出願までの3ステップ（書く → 直す → 話す） */
export const SOGO_STEPS = [
  { no: "01", color: BLUE, title: "書く ― しぼりゆ", text: "質問に答えていくだけで、志望理由書の「核」と構成案ができます。何を書けばいいか分からない夜に。", cta: "構成案をつくる", href: APP_URLS.shiboriyu, app: "shiboriyu", name: "しぼりゆ", video: `${VIDEO_BASE}/narrative-app2.mp4` },
  { no: "02", color: "#D9341F", title: "直す ― テンサクン", text: "志望理由書・小論文を貼り付けると、観点別のふり返りと直す場所が返ってきます。何度でも書き直せます。", cta: "添削してもらう", href: APP_URLS.tensakun, app: "tensakun", name: "テンサクン", video: `${VIDEO_BASE}/tensakun.mp4` },
  { no: "03", color: "#15172B", title: "話す ― メンサツ", text: "AI面接官が、大学のアドミッション・ポリシーをふまえて質問し、答えへのフィードバックを返します。", cta: "1問だけ試す", href: APP_URLS.mensatsu, app: "mensatsu", name: "メンサツ", video: `${VIDEO_BASE}/mensatsu_ao.mp4` },
] as const;

/** 11のAI（自分を知るところから、本番まで） */
export const AI_STAGES = [
  {
    title: "01 自己理解",
    color: "#15172B",
    labelColor: "#5A5D73",
    apps: [
      { name: "ジココーテー", text: "過去の棚卸しで自分を知る", url: "https://kotei.bluespring.co.jp" },
      { name: "16カラー診断", text: "色で見える、隠れた強み", url: "https://color.bluespring.co.jp" },
      { name: "ジコアピ", text: "対話で自己PR文をつくる", url: "https://jkap.bluespring.co.jp" },
    ],
  },
  {
    title: "02 進路設計",
    color: "#15172B",
    labelColor: "#5A5D73",
    apps: [
      { name: "キャリキャラ", text: "12問で推し学部診断（登録不要）", url: APP_URLS.careerChara },
      { name: "edufit", text: "相性で選ぶ大学", url: "https://edufit.bluespring.co.jp" },
      { name: "キャンパスコープ", text: "クイズで大学研究", url: "https://campus.bluespring.co.jp" },
      { name: "キャリデザ", text: "合う業界を見つける", url: "https://cd.bluespring.co.jp" },
      { name: "コーポレートスコープ", text: "企業との相性", url: "https://corporate-scope.bluespring.co.jp" },
    ],
  },
  {
    title: "03 出願書類",
    color: BLUE,
    labelColor: BLUE,
    apps: [
      { name: "しぼりゆ", text: "志望理由書の核と構成", url: APP_URLS.shiboriyu },
      { name: "テンサクン", text: "小論文・ESの添削", url: APP_URLS.tensakun },
    ],
  },
  {
    title: "04 面接本番",
    color: "#D9341F",
    labelColor: "#B52A17",
    apps: [{ name: "メンサツ", text: "AI面接官と模擬面接", url: APP_URLS.mensatsu }],
  },
];

/** AIの数（見出しの「11のAI」は、ここから数える） */
export const AI_COUNT = AI_STAGES.reduce((n, s) => n + s.apps.length, 0);
