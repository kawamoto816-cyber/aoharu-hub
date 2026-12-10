// 営業の連絡先さがしの検査（2026-12-11 S106）。npx tsx scripts/check-sales-contact.ts
// 12/10〜11 の夜に足した決まりが、あとで直したときにこわれていないかを確かめる。ネットにはつながない。
//   メールの拾い方（全角・タグで分けた書き方・★・(at)・アット・Cloudflare・@・文字のつなぎ合わせ）、代表のアドレスを先に、
//   SNS・リンク集の見分け、住所からの都道府県、「準備中」のページ、閉業の名前、組み合わせの選び方
// 例のアドレスは rei-juku.jp（例の塾）を使う。example.jp などは「記入例」として拾わない決まりなので使えない。

import { __pickEmailForTest as pick, isSnsOrHubUrl, looksParkedPage, movedToOtherSite, pickRealSiteLink, prefFromAddress } from "@/lib/sales/leads";
import { looksClosedByName } from "@/lib/sales/places";
import { comboKey, keywordYield, pickNextCombo } from "@/lib/sales/combo-log";

let fail = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail += 1;
  console.log(`${ok ? "OK " : "NG "} ${name}${ok ? "" : ` → ${JSON.stringify(got)}（期待 ${JSON.stringify(want)}）`}`);
};

// Cloudflare の email-protection の書き方を作る
const cf = (e: string) => {
  const k = 0x2a;
  return k.toString(16).padStart(2, "0") + [...e].map((c) => (c.charCodeAt(0) ^ k).toString(16).padStart(2, "0")).join("");
};

// メールの拾い方
eq("全角", pick("<p>info＠ｒｅｉ－ｊｕｋｕ．ｊｐ</p>"), "info@rei-juku.jp");
eq("タグで分けた書き方", pick("<p>info<span>@</span>rei-juku.jp</p>"), "info@rei-juku.jp");
eq("★（説明あり）", pick("<p>info★rei-juku.jp（★を@に変えてください）</p>"), "info@rei-juku.jp");
eq("★（説明なし）は拾わない", pick("<p>info★rei-juku.jp</p>"), null);
eq("(at) (dot)", pick("<p>juku (at) rei-juku (dot) jp</p>"), "juku@rei-juku.jp");
eq("Cloudflare", pick(`<a data-cfemail="${cf("info@rei-juku.jp")}">[email protected]</a>`), "info@rei-juku.jp");
eq("かっこなしのアット", pick("info アット rei-juku.jp"), "info@rei-juku.jp");
eq("（アットマーク）", pick("info（アットマーク）rei-juku.co.jp"), "info@rei-juku.co.jp");
eq("[atmark]", pick("contact[atmark]rei-juku.jp"), "contact@rei-juku.jp");
eq("アットホームは取りちがえない", pick("アットホームな塾です info@rei-juku.jp"), "info@rei-juku.jp");
eq("英語の at は拾わない", pick("see you at 5pm"), null);
eq("JSON-LD", pick('<script type="application/ld+json">{"email":"info@rei-juku.jp"}</script>'), "info@rei-juku.jp");
eq("\\u0040", pick('<script>{"email":"info\\u0040rei-juku.jp"}</script>'), "info@rei-juku.jp");
eq("文字のつなぎ合わせ", pick('<script>var m = "info" + "@" + "rei-juku.jp"</script>'), "info@rei-juku.jp");
eq("URL のつなぎ合わせは拾わない", pick('<script>u = "https://" + "rei-juku.jp"</script>'), null);
eq("代表のアドレスを先に", pick("<p>採用 recruit@rei-juku.jp</p><p>お問い合わせ info@rei-juku.jp</p>"), "info@rei-juku.jp");
eq("採用用しかなければ採用用", pick("saiyo@rei-juku.jp"), "saiyo@rei-juku.jp");

// SNS・リンク集・引っ越し
eq("Instagram は SNS", isSnsOrHubUrl("https://www.instagram.com/abc/"), true);
eq("ふつうのサイトは SNS ではない", isSnsOrHubUrl("https://example.jp/"), false);
eq("リンク集から本当のサイト", pickRealSiteLink('<a href="https://www.instagram.com/x">ig</a><a href="https://example.jp/">HP</a>'), "https://example.jp/");
eq("www のあるなしは引っ越しではない", movedToOtherSite("https://example.jp/", "https://www.example.jp/"), false);
eq("別のドメインは引っ越し", movedToOtherSite("http://example.jp", "https://example.com/top"), true);

// 住所・準備中・閉業
eq("住所の県", prefFromAddress("日本、〒700-0826 岡山県岡山市北区", "広島県"), "岡山県");
eq("住所がなければ検索した県", prefFromAddress(null, "大阪府"), "大阪府");
eq("売り出し中のドメイン", looksParkedPage("<h1>このドメインは売却中です</h1>"), true);
eq("ふつうのページは準備中ではない", looksParkedPage("<p>個別指導 お問い合わせはこちら</p>"), false);
eq("閉校の名前", looksClosedByName("〇〇塾（閉校）"), true);
eq("ふつうの名前", looksClosedByName("〇〇個別指導 本校"), false);

// 組み合わせの選び方（調べた割合が低い県を先に）
{
  const mk = (pref: string, kw: string) => ({ pref, area: pref, query: { keyword: kw } });
  const combos = [mk("東京", "a"), mk("東京", "b"), mk("大阪", "a"), mk("鳥取", "a")];
  const today = new Date().toISOString().slice(0, 10);
  const log = { [comboKey(combos[0])]: { d: today, f: 1, a: 1 }, [comboKey(combos[3])]: { d: today, f: 1, a: 1 } };
  eq("調べた割合が低い県を先に", combos[pickNextCombo(combos, 0, log, new Set())].pref, "大阪");
  eq("キーワードごとの数", keywordYield(log).length, 1);
}

console.log(fail ? `\n${fail}件 NG` : "\nすべて OK");
process.exit(fail ? 1 : 0);
