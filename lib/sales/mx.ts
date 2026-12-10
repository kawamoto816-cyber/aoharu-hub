import { promises as dns } from "node:dns";

// メールアドレスのドメインに、メールの受け口があるかを確かめる（2026-12-10 じゅんさん「量で圧倒する営業」の安全策）。
// 送る量をふやすと、届かないアドレス（バウンス）がふえやすい。バウンスが多いと、送り手の信用が落ちて、
// ほかのメールまで届きにくくなる（lib/sales/outreach.ts の自動停止もはたらく）。
// ここでは「ドメインそのものがない」「メールを受けない」とはっきりわかるものだけを、だめとする。
// DNS が一時的に答えないなど、わからないときは、だめにしない（送れる先を取りこぼさない）。

const cache = new Map<string, Promise<boolean>>();

async function lookup(domain: string): Promise<boolean> {
  try {
    const mx = await dns.resolveMx(domain);
    if (mx.length === 0) return true; // 答えはあるが空：MX がなくても A で受けることがあるので、だめにしない
    // 「null MX」（優先度0で中身が「.」）は、メールを受けないという宣言
    if (mx.length === 1 && (mx[0].exchange === "" || mx[0].exchange === ".")) return false;
    return true;
  } catch (e) {
    const code = (e as NodeJS.ErrnoException).code;
    if (code === "ENOTFOUND") return false; // ドメインがない
    if (code === "ENODATA") {
      // MX はないが、ドメインはある。A（または AAAA）があれば、そこで受けることがある
      try {
        const a = await dns.resolve4(domain).catch(() => [] as string[]);
        if (a.length) return true;
        const a6 = await dns.resolve6(domain).catch(() => [] as string[]);
        return a6.length > 0;
      } catch {
        return true;
      }
    }
    return true; // タイムアウトなど、わからないときは、だめにしない
  }
}

// DNS そのものが使えない環境（ネットワークの制限など）では、どのドメインも「ない」に見えてしまう。
// まず、まちがいなくある gmail.com の受け口を引けるかを確かめ、引けないときは何もだめにしない。
let dnsWorks: Promise<boolean> | null = null;
function checkDnsWorks(): Promise<boolean> {
  if (!dnsWorks) {
    dnsWorks = Promise.race([
      dns.resolveMx("gmail.com").then((r) => r.length > 0).catch(() => false),
      new Promise<boolean>((r) => setTimeout(() => r(false), 4000)),
    ]);
  }
  return dnsWorks;
}

/** そのアドレスのドメインが、メールを受けられるか（はっきり受けられないときだけ false） */
export async function emailDomainAcceptsMail(email: string): Promise<boolean> {
  const domain = email.trim().toLowerCase().split("@")[1];
  if (!domain) return false;
  if (!(await checkDnsWorks())) return true; // DNS が使えないときは判断しない
  let p = cache.get(domain);
  if (!p) {
    p = Promise.race([lookup(domain), new Promise<boolean>((r) => setTimeout(() => r(true), 4000))]);
    cache.set(domain, p);
  }
  return p;
}
