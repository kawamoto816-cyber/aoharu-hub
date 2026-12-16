// 見込み先の連絡先が「本当に送れる宛先か」を判定する。
// 公式サイトのトップページから機械的に拾っているため、次のような誤検出が混ざる:
//   - xxxx@example.com / info@sample.jp のような、サイトに置かれた記入例
//   - logo@2x.png のような、画像ファイル名がメールアドレスの形に見えたもの
//   - javascript:void(0) / # / mailto: のような、フォームではないリンク
// これらは送っても届かない (または送るべきでない) ので、収集・提案・送信のすべての段階ではじく。

const PLACEHOLDER_DOMAINS = /(^|\.)(example|sample|test|dummy|domain|yourdomain|xxx+)\.(com|jp|co\.jp|ne\.jp|org|net)$/i;
// ※ mail@ / info@ は実在の宛先として普通に使われるので、ここには入れない
const PLACEHOLDER_LOCAL = /^(x{2,}|sample|example|exsample|test|dummy|your[-_.]?(name|mail|email|address)|aaa+|abc|abcd|abcde|ex[._-][a-z]+)$/i;
// 「info@mail.jp」「waseda@mail.co.jp」のように、ドメインがメールの汎用語だけのもの（記入例）。2026-12-16
const PLACEHOLDER_BARE_DOMAINS = /^(mail|email|e-mail)\.(jp|co\.jp|ne\.jp|com)$/i;
// 「、」(\u3001) などの全角記号が、エスケープの文字のまま頭についたもの（例: u3001info@…）。2026-12-16
const ESCAPED_PREFIX = /^u30[0-9a-f]{2}/i;
// 埋め込みのカレンダー・計測サービスなど、サイトのしくみが持っているアドレス（人に届かない）。
// 例: japanese__ja@holiday.calendar.google.com（Googleカレンダーの祝日表示）に送っていた（2026-11-13）
const SERVICE_DOMAINS = /(^|\.)(calendar\.google\.com|group\.calendar\.google\.com|sentry\.io|sentry-next\.wixpress\.com|wixpress\.com|googlegroups\.com)$/i;
const FILE_TLD = /\.(png|jpe?g|gif|svg|webp|avif|ico|bmp|css|js|json|pdf|mp4|webm)$/i;

export function isUsableEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const addr = email.trim().toLowerCase();
  const m = addr.match(/^([^\s@]+)@([^\s@]+\.[a-z]{2,})$/i);
  if (!m) return false;
  const [, local, domain] = m;
  if (FILE_TLD.test(domain)) return false; // logo@2x.png など
  if (PLACEHOLDER_DOMAINS.test(domain)) return false;
  if (SERVICE_DOMAINS.test(domain)) return false; // カレンダー埋め込みなど
  if (PLACEHOLDER_LOCAL.test(local)) return false;
  if (PLACEHOLDER_BARE_DOMAINS.test(domain)) return false;
  if (ESCAPED_PREFIX.test(local)) return false;
  return true;
}

export function isUsableFormUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  const u = url.trim();
  if (!/^https?:\/\//i.test(u)) return false; // javascript:void(0), mailto:, # など
  try {
    const parsed = new URL(u);
    if (PLACEHOLDER_DOMAINS.test(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

/**
 * 同じフォームかどうかを見分けるための、くらべる用の形（2026-12-10）。
 * チェーン塾の各教室が、同じお問い合わせフォームを「#教室ごとの印」や末尾の「/」だけ変えてのせていることがあるので、
 * 印（#…）・末尾の「/」・http と https のちがい・「www.」・大文字小文字をそろえる。? のあと（クエリ）は残す（別のフォームのことがあるため）。
 */
export function formKey(url: string): string {
  const raw = url.trim();
  try {
    const u = new URL(raw);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    const path = u.pathname.replace(/\/+$/, "") || "/";
    return `${host}${path}${u.search}`.toLowerCase();
  } catch {
    return raw.toLowerCase().replace(/#.*$/, "").replace(/\/+$/, "");
  }
}

// ------------------------------------------------------------------
// 名前から「学習塾ではなさそう」な先を見分ける（2026-12-11 S30）。
//   「塾」で探しても、ピアノ教室・スイミング・そろばんだけの教室などが混ざるため。
//   外すのではなく、目印をつけて数を出すだけ（押す前に見られるように）。
//   名前に「塾・学習・進学・個別・予備校・ゼミ・家庭教師」があれば、塾とみなして印をつけない。
// ------------------------------------------------------------------
const NON_JUKU =
  /ピアノ|音楽教室|リトミック|バレエ|ダンス|スイミング|水泳|体操|サッカー|野球|テニス|空手|柔道|剣道|合気道|書道|習字|そろばん|珠算|絵画|アトリエ|造形|料理|ヨガ|ピラティス|英会話|プログラミング教室|ロボット教室|美容|ネイル|自動車学校|教習所|保育園|幼稚園|こども園|整体|カイロ|ジム|フィットネス/;
const JUKU_WORD = /塾|学習|進学|個別|予備校|ゼミ|家庭教師|補習|受験/;

export function looksNonJuku(name: string | null | undefined): boolean {
  const n = (name ?? "").normalize("NFKC");
  return NON_JUKU.test(n) && !JUKU_WORD.test(n);
}

// ------------------------------------------------------------------
// フォームの URL から「問い合わせではなく、資料請求・体験申込・入塾申込だけのフォーム」らしい先を見分ける（2026-12-11 S36）。
//   送信のとき（scripts/sales-forms/submit.mjs）は、ページの見出しを見て「問い合わせ以外が目的のフォーム」を見送っている。
//   ここでは URL だけを見て、並べる前に目印をつける（外さない。数を出すだけ）。URL に contact・inquiry などがあれば印をつけない。
// ------------------------------------------------------------------
const NON_CONTACT_FORM_URL =
  /(shiryo|siryo|document|request|taiken|trial|experience|entry|apply|application|moushikomi|mosikomi|nyujuku|nyukai|reserve|reservation|yoyaku|booking|seminar|event|setsumeikai|資料請求|体験|申込|申し込み|予約)/i;
const CONTACT_FORM_URL = /(contact|inquiry|toiawase|otoiawase|問い合わせ|問合せ)/i;

export function looksNonContactFormUrl(url: string | null | undefined): boolean {
  let u = url ?? "";
  try {
    u = decodeURIComponent(u);
  } catch {
    // そのまま見る
  }
  return NON_CONTACT_FORM_URL.test(u) && !CONTACT_FORM_URL.test(u);
}
