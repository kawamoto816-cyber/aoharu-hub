import { PLUS } from "./config";
import { PAY_PLANS, planPrice, untilLabel, type PlusSub } from "./rules";

// アオハル プラスルームの、保護者の方へのメールの文（純粋な関数。送るのは lib/plus/stripe.ts の sendPlusMail）。
// 書くのは、事実と手続きだけ。お子さんの名前は書かない。成績や合格について、約束する言葉は書かない。

export interface Mail {
  subject: string;
  text: string;
}

/** 保護者の方の設定ページへのリンク（鍵つき）。開くと、鍵を2時間だけクッキーに入れて、鍵の無いURLに移る（app/plus/hogosha/k/[key]/route.ts） */
export const manageUrl = (key: string) => `${PLUS.site}${PLUS.parentPath}/k/${encodeURIComponent(key)}`;

const day = (iso: string | null) => untilLabel(iso).replace(/まで$/, "");

function foot(key: string | undefined): string {
  return [
    "",
    "――――――――",
    ...(key ? [`設定ページ（解約・カードの変更・報告の設定）：${manageUrl(key)}`, "このリンクは、ほかの人に見せないでください。"] : []),
    `${PLUS.full} 利用規約：${PLUS.site}${PLUS.path}/terms`,
    `特定商取引法に基づく表記：${PLUS.site}/legal/tokushoho`,
    `お問い合わせ：${PLUS.replyTo}`,
    "株式会社ブルースプリング",
  ].join("\n");
}

const COMMON = ["授業・ドリル・模試は、これまでどおり、申し込みがなくても使えます。", "教科を教える先生はいません。成績の向上は、お約束していません。"];

/** 月払い（月払い・家族プラン）の申し込みの控え */
export function welcomeMail(plan: "monthly" | "family", sub: PlusSub, key: string | undefined): Mail {
  return {
    subject: `【${PLUS.full}】お申し込みを受けつけました`,
    text: [
      `${PLUS.full}にお申し込みいただき、ありがとうございます。`,
      "",
      `プラン：${PAY_PLANS[plan].name}`,
      `料金：${planPrice(plan)}。毎月、自動で更新します${sub.periodEnd ? `（次のお支払いは${day(sub.periodEnd)}）` : ""}。`,
      "使えるもの：学習の記録がどの端末でも残る「セーブ」、めあてと作戦の部屋、週のまとめ。",
      ...(plan === "family" ? [`ごきょうだいの分は、設定ページで「きょうだい用のコード」を出して、それぞれのアカウントの ${PLUS.site}${PLUS.path} で入れてください（お子さん${PLUS.familyKids}人まで）。`] : []),
      "",
      "解約：いつでも、下の設定ページからできます。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。日割りの返金は、ありません。",
      ...COMMON,
      foot(key),
    ].join("\n"),
  };
}

/** 1年パスの控え */
export function yearMail(passEnds: string, key: string | undefined): Mail {
  return {
    subject: `【${PLUS.full}】1年パスのお支払いを確認しました`,
    text: [
      `${PLUS.full}の1年パスをお買い上げいただき、ありがとうございます。`,
      "",
      `料金：${planPrice("year")}。1回払いです。自動では更新しません。`,
      `使える期間：${day(passEnds)}まで`,
      "使えるもの：学習の記録がどの端末でも残る「セーブ」、めあてと作戦の部屋、週のまとめ。",
      "",
      "期間が終わっても、自動でお支払いが発生することはありません。記録は、終わったあとも90日とっておきます。",
      ...COMMON,
      foot(key),
    ].join("\n"),
  };
}

export type NoticeKind = "past_due" | "ended" | "cancel" | "resume" | "family";

export function noticeMail(kind: NoticeKind, sub: PlusSub, key: string | undefined): Mail {
  const end = day(sub.periodEnd);
  const body: Record<NoticeKind, { subject: string; lines: string[] }> = {
    past_due: {
      subject: `【${PLUS.full}】お支払いが確認できませんでした`,
      lines: [`${PLUS.full}の今月分のお支払いが、確認できませんでした。`, "下の設定ページから、カードをご確認ください。確認できるまでのあいだも、しばらくは、これまでどおり使えます。"],
    },
    ended: {
      subject: `【${PLUS.full}】ご契約が終わりました`,
      lines: [`${PLUS.full}のご契約が終わりました。これからのお支払いは、ありません。`, `これまでの記録は、${PLUS.keepDays}日とっておきます。もう一度お申し込みいただくと、続きから使えます。`, COMMON[0]],
    },
    cancel: {
      subject: `【${PLUS.full}】解約の手続きを受けつけました`,
      lines: [`${PLUS.full}の解約を受けつけました。${end ? `${end}まで` : "お支払いずみの期間の終わりまで"}、これまでどおり使えます。そのあとのお支払いは、ありません。`, "解約の取り消しは、期間の終わりまで、下の設定ページからできます。"],
    },
    resume: {
      subject: `【${PLUS.full}】解約を取り消しました`,
      lines: [`${PLUS.full}の解約を取り消しました。${end ? `次のお支払いは${end}（${planPrice(sub.plan)}）です。` : ""}`],
    },
    family: {
      subject: `【${PLUS.full}】家族プランに変更しました`,
      lines: [
        `${PLUS.full}を、家族プランに変更しました。`,
        `料金：${end ? `次のお支払い（${end}）から、` : "次のお支払いから、"}${planPrice("family")}になります。それまでの追加のお支払いは、ありません。毎月、自動で更新します。`,
        `ごきょうだいの分は、下の設定ページで「きょうだい用のコード」を出して、それぞれのアカウントの ${PLUS.site}${PLUS.path} で入れてください（お子さん${PLUS.familyKids}人まで）。`,
        "解約：いつでも、設定ページからできます。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。日割りの返金は、ありません。",
      ],
    },
  };
  return { subject: body[kind].subject, text: [...body[kind].lines, foot(key)].join("\n") };
}

/** 設定ページのリンクの送り直し */
export function linkMail(key: string): Mail {
  return { subject: `【${PLUS.full}】設定ページのリンク`, text: [`${PLUS.full}の設定ページのリンクを、お送りします。`, foot(key)].join("\n") };
}

/** メールアドレスを、画面に出すために伏せる（例 a***@example.com） */
export function maskMail(mail: string | undefined): string {
  if (!mail) return "";
  const [name, domain] = mail.split("@");
  return domain ? `${name.slice(0, 1)}***@${domain}` : "";
}
