import { tasuPool } from "./soukei-eigo-read";
import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";

// 学習院大学型 英語。一般選抜（コア試験）の傾向を参考にした練習用の形式。
// 確かめたこと（公式）:
//   https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf  （2027年度 一般選抜募集要項 9〜10ページ。コア試験の英語は、どの学部も90分・150点。英語コミュニケーション学科は300点）
// 確かめられなかったこと（目安として書く）: 大問の数、大問ごとの配点、解答方式（公式の要項の、読めた範囲に記載がない）。
// この模試は 大問6題（長文2・会話文・文法・語句整序・和文英訳）にした。英文・設問はすべてこの模試のための書き下ろし（人物の入った話のうち、歴史上の事実は一般に知られているもの、会話文は架空）。

const K = "gakushuin-eigo";
type St = [string, string][];

const steps = (s: St) => s.map(([title, body]) => ({ title, body }));

const CHO = "h-eng-skill-chobun";
const V2000 = "h-eng-vocab-2000";
const WABUN = "h-eng-skill-wabun";
const KAIWA = "h-eng-vocab-kaiwa";
const G = (s: string) => `h-eng-gram-${s}`;

/** 4択（正解は correct 番目。画面では順をまぜる。keep=true で固定） */
function ch(
  id: string,
  d: 1 | 2 | 3,
  unit: string,
  sec: number,
  prompt: string,
  options: string[],
  correct: number,
  why: string[],
  point: string,
  st: St,
  opt: { think?: boolean; keep?: boolean } = {},
): Question {
  return {
    id,
    type: "B",
    ...(opt.keep ? { keepOrder: true } : {}),
    difficulty: d,
    points: 5,
    seconds: sec,
    skill: opt.think ? "思考・判断・表現" : "知識・技能",
    unit,
    prompt,
    answer: { kind: "choice", options, correct, why },
    point,
    steps: steps(st),
  } as Question;
}


const bl = (id: string, d: 1 | 2 | 3, unit: string, no: number, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 45, `空所（　${no}　）に入る最も適切なものを選べ。`, options, 0, why, point, st);

function wr(id: string, d: 1 | 2 | 3, unit: string, prompt: string, model: string, rubric: [string, number, string[]][], point: string, st: St, limit?: { max?: number; min?: number; unit: "語" | "字" }): Question {
  return {
    id,
    type: "B",
    difficulty: d,
    points: rubric.reduce((s, r) => s + r[1], 0),
    seconds: 360,
    skill: "思考・判断・表現",
    unit,
    prompt,
    answer: { kind: "written", ...(limit ? { limit } : {}), model, rubric: rubric.map(([label, p, keywords]) => ({ label, points: p, keywords })) },
    point,
    steps: steps(st),
  };
}

/** 語句整序（本文の中の1か所） */
function od(id: string, d: 1 | 2 | 3, unit: string, prompt: string, tokens: string[], point: string, st: St): Question {
  return { id, type: "B", difficulty: d, points: 5, seconds: 100, skill: "思考・判断・表現", unit, prompt, answer: { kind: "order", tokens }, point, steps: steps(st) } as Question;
}

const TF = ["本文の内容に合う", "本文の内容に合わない", "本文からは判断できない"];
/** 内容の正誤（合う・合わない・判断できない） */
function tf(id: string, d: 1 | 2 | 3, statement: string, ans: 0 | 1 | 2, why: string, point: string, st: St): Question {
  return ch(id, d, CHO, 60, `次の文が本文の内容に合うかどうかを答えよ。\n${statement}`, TF, ans, TF.map((x, i) => (i === ans ? `正しい。${why}` : `誤り。正しくは「${TF[ans]}」。${why}`)), point, st, { think: true, keep: true });
}

/** 文法・語法の空所補充 */
const fill = (id: string, d: 1 | 2 | 3, unit: string, sentence: string, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 30, `空所に入る最も適切なものを選べ。\n${sentence}`, options, 0, why, point, st);
function P(n: number, id: string, unit: string, title: string, lead: string, ptitle: string, body: string, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:${n}`,
    section: {
      id: `gke-${id}`,
      title,
      lead,
      style: "reading",
      examOnly: true,
      pick: questions.length,
      material: [{ kind: "passage", lang: "en", title: ptitle, body }],
      questions,
    },
  };
}
function Gs(n: number, id: string, unit: string, title: string, questions: Question[]): ExamPoolSection {
  return { unit, tag: `${K}:${n}`, section: { id: `gke-${id}`, title, lead: "次の各問いに答えよ。", style: "mix", examOnly: true, questions } };
}

// =====================================================================
// 第1問　長文読解（内容理解）
// =====================================================================

const L1 = "次の英文を読み、問いに答えよ。";

const T1: ExamPoolSection[] = [
  P(1, "cart", CHO, "買い物カートの発明", L1, "The Cart Nobody Wanted",
    `In 1937 Sylvan Goldman, who owned a group of supermarkets in Oklahoma City, noticed something about his customers. They walked around the store with a basket on one arm, and as soon as the basket became heavy, they stopped shopping and went to pay. If they had a way to carry more, he thought, they would buy more. Looking at a folding chair in his office one night, he had an idea: put wheels on the legs and a basket on the seat.

Goldman and a mechanic built the new device, and he advertised it with great confidence. On the first morning he hurried to the store, expecting to see long lines of people waiting to use his invention. There were plenty of customers, but almost nobody was pushing a cart. When they were asked, young men answered that they were strong enough to carry a basket. Many young women felt that the carts were not fashionable. Some mothers said that they had pushed enough baby carriages already.

The carts worked perfectly well. The trouble was that nobody wanted to be the first person to look strange. Goldman understood this, and his solution was not a mechanical one. He hired several men and women of different ages to walk around the store with carts, filling them as if they were ordinary shoppers. At the entrance a young woman offered a cart to each visitor and said, "Look, everybody is using them. Why don't you?" It was not quite true when she began to say it. Before long, it was.

The story is often told as an example of clever business, and so it is. But it also says something about how new things enter our lives. We like to believe that a useful invention will be welcomed simply because it is useful. In fact, people look sideways before they look at the object itself. They want to know not only "Does it work?" but also "What will I look like if I use it?"

There is, of course, something uncomfortable about Goldman's method. The shoppers were, after all, being shown a small piece of theater. Today companies do something similar with paid reviews and famous faces, and the line between showing and deceiving is not always clear. The next time we hear that "everybody is using it," it may be worth asking who said so first.`,
    [
      ch("c1", 2, CHO, 80, "第1段落で、Goldman がカートを思いついたきっかけは何か。",
        ["He saw that customers stopped shopping when their baskets became heavy.", "He heard customers complain that the prices were too high.", "He wanted to sell the folding chairs in his office.", "He found that his customers did not like walking in the store."], 0,
        ["正しい。as soon as the basket became heavy, they stopped shopping とある。", "誤り。値段への苦情の話ではない。", "誤り。折りたたみいすは、しくみのヒントになった。", "誤り。歩くのがきらいだという話ではない。"],
        "気づき（問題）と、思いつき（解決）を分ける", [["気づき", "かごが{{重くなる}}と、買い物をやめる。"], ["ヒント", "{{折りたたみいす}}＋車輪＋かご。"]]),
      ch("c2", 2, CHO, 80, "第3段落で述べられている、カートが使われなかった本当の理由は何か。",
        ["People did not want to be the first to look unusual.", "The carts were too difficult to push.", "There were not enough carts for all the customers.", "The carts were too expensive to use."], 0,
        ["正しい。nobody wanted to be the first person to look strange とある。", "誤り。The carts worked perfectly well とある。", "誤り。数が足りなかったという話はない。", "誤り。使うのにお金がかかったという話はない。"],
        "The trouble was that ～ が答えの目印", [["問題でないこと", "カートの{{性能}}。"], ["問題", "最初の一人になる{{はずかしさ}}。"]], { think: true }),
      ch("c3", 3, CHO, 90, "第3段落の最後の \"Before long, it was.\" の意味として最も適切なものを選べ。",
        ["Soon it became true that everybody was using the carts.", "Soon the young woman stopped working at the entrance.", "Soon the customers found out that she was not telling the truth.", "Soon the store became too crowded."], 0,
        ["正しい。it was のあとに (true) が省略されている。はじめはうそに近かった言葉が、本当になった。", "誤り。女性がやめたという話ではない。", "誤り。うそがばれたという話ではない。", "誤り。混雑の話ではない。"],
        "省略された語を、直前の文からおぎなう", [["直前", "It was not quite {{true}} when she began to say it."], ["省略", "Before long, it was ({{true}})."]], { think: true }),
      ch("c4", 3, CHO, 90, "第4段落の \"people look sideways before they look at the object itself\" とは、どのようなことか。",
        ["People care about what others are doing before they judge a new thing.", "People often fail to see new things because of poor eyesight.", "People look for a cheaper product before they buy anything.", "People study how a machine works before they use it."], 0,
        ["正しい。「横を見る」＝まわりの人のようすを気にする、というたとえ。", "誤り。視力の話ではない。", "誤り。安い品をさがす話ではない。", "誤り。機械のしくみを調べる話ではない。"],
        "直後の2つの問いが言いかえ", [["横を見る", "{{まわりの人}}を見る。"], ["直後", "\"What will I {{look like}} if I use it?\""]], { think: true }),
      tf("c5", 1, "Some mothers refused the carts because they were tired of pushing baby carriages.", 0, "they had pushed enough baby carriages already とある。", "enough の含み＝もうたくさん", [["本文", "had pushed {{enough}} baby carriages {{already}}。"], ["言いかえ", "＝押すのは、もう{{うんざり}}。"]]),
      tf("c6", 2, "The people Goldman hired told the customers that they were paid by the store.", 1, "as if they were ordinary shoppers とあり、ふつうの客のふりをしていた。", "as if＝まるで～のように", [["本文", "filling them {{as if}} they were ordinary shoppers。"], ["判断", "やとわれていることは{{言っていない}}。"]]),
      tf("c7", 3, "Goldman's supermarkets doubled their sales within a year after the carts were introduced.", 2, "売り上げがどれだけふえたかは、書かれていない。", "書いていないこと＝判断できない", [["さがす", "売り上げの{{数字}}は出てこない。"], ["判断", "ありそうでも、本文からは{{判断できない}}。"]]),
      tf("c8", 2, "The writer thinks that Goldman's method had no problem at all.", 1, "something uncomfortable about Goldman's method とある。", "筆者の評価は最終段落で確かめる", [["本文", "There is … something {{uncomfortable}} about Goldman's method."], ["いまの例", "お金をもらった{{レビュー}}や有名人の起用。"]]),
    ]),

  P(1, "clock", CHO, "鉄道と時刻", L1, "Whose Noon Is It?",
    `Until the middle of the nineteenth century, noon was a local matter. In each town it was twelve o'clock when the sun stood highest, and since the sun reaches the east before the west, the clocks of England did not agree. When it was noon in London, it was still about ten minutes before noon in Bristol, a city some 170 kilometers to the west. Nobody was troubled by this. A journey between the two cities took most of a day, and a difference of ten minutes meant nothing to a tired horse.

Then came the railway. A train could cover the same distance in a few hours, and it had to leave at a certain minute. If each station followed its own sun, a printed timetable was almost impossible to understand, and two trains that used the same track might meet in a most unhappy way. In 1840 one railway company began to use London time at all of its stations, and within ten years most of the others had done the same.

The towns were not always pleased. Some citizens felt that their own time was being taken from them by a company in the capital. A number of public clocks were given two minute hands, one for local time and one for "railway time." The clock on the old Corn Exchange in Bristol still has both. It was not until 1880 that a single time became law throughout Britain. By then, most people had already changed their watches. The law only recognized what the railway had done.

In the United States the change was even more sudden. On November 18, 1883, the railroad companies divided the country into zones, and in many towns the clocks were stopped or moved forward at noon. No government had ordered it. One newspaper complained that people would now have to eat, sleep, and work by railroad time.

We may smile at such complaints. Yet they contain a serious question. An hour looks like a fact of nature, but the hour on our wrist is an agreement, and somebody proposed it for a reason. The trains needed us to share one noon, and we have shared it ever since, even on days when we have no train to catch.`,
    [
      ch("k1", 2, CHO, 80, "第1段落の \"a difference of ten minutes meant nothing to a tired horse\" によって、筆者が言おうとしていることは何か。",
        ["Before the railway, travel was so slow that small differences in time did not matter.", "Horses were able to tell the time better than people.", "People were careful to be on time when they traveled by horse.", "The clocks of Bristol were broken in those days."], 0,
        ["正しい。旅に一日近くかかるので、10分の差は問題にならなかった。", "誤り。馬が時刻を知るという話ではない。", "誤り。逆に、細かい時刻は気にしなかった。", "誤り。こわれていたのではなく、太陽に合わせていた。"],
        "ユーモアのある表現を、事実に直して読む", [["馬の旅", "{{ほぼ一日}}かかる。"], ["だから", "{{10分}}の差は意味がない。"]], { think: true }),
      ch("k2", 2, CHO, 80, "第2段落の \"meet in a most unhappy way\" は、何を遠まわしに言ったものか。",
        ["a train accident", "a quarrel between passengers", "a delay caused by rain", "a meeting between two companies"], 0,
        ["正しい。同じ線路を使う2本の列車が「不幸な出会い方をする」＝衝突する。", "誤り。乗客のけんかではない。", "誤り。雨によるおくれではない。", "誤り。会社どうしの会合ではない。"],
        "同じ線路で「出会う」＝衝突", [["主語", "two {{trains}} that used the {{same track}}。"], ["遠まわし", "meet unhappily ＝ {{collide}}。"]], { think: true }),
      ch("k3", 2, CHO, 80, "第3段落の \"The law only recognized what the railway had done.\" の意味として最も適切なものを選べ。",
        ["The law made official a change that had already happened in daily life.", "The law forced people to throw away their old watches.", "The law stopped the railway companies from using London time.", "The law gave each town the right to keep its own time."], 0,
        ["正しい。By then, most people had already changed their watches とある。", "誤り。時計をすてさせた話ではない。", "誤り。逆に、統一された時刻を認めた。", "誤り。町ごとの時刻は、終わりになった。"],
        "先に生活が変わり、法律があとから追いつく", [["1840年代", "{{鉄道会社}}が広める。"], ["1880年", "{{法律}}があとから認める。"]], { think: true }),
      ch("k4", 3, CHO, 90, "最終段落で、筆者が言おうとしていることは何か。",
        ["The time we follow is not simply natural but something people agreed on for a purpose.", "We should go back to using the sun to decide the time in each town.", "Trains are no longer important in modern life.", "People who complain about new things are always wrong."], 0,
        ["正しい。the hour on our wrist is an agreement, and somebody proposed it for a reason に合う。", "誤り。昔にもどるべきだとは述べていない。", "誤り。鉄道が重要でなくなったという話ではない。", "誤り。不満には真剣な問いがふくまれている、とある。"],
        "looks like ～, but … の but のあとが主張", [["見かけ", "a fact of {{nature}}。"], ["実際", "an {{agreement}}（取り決め）。"]], { think: true }),
      tf("k5", 1, "When it was noon in London, the clocks in Bristol already showed the afternoon.", 1, "it was still about ten minutes before noon in Bristol とある。", "西のほうが、おそい", [["太陽", "{{東}}に先に来る。"], ["Bristol", "Londonの西 → まだ正午の{{10分前}}。"]]),
      tf("k6", 2, "Some clocks showed both local time and railway time.", 0, "two minute hands, one for local time and one for \"railway time\" とある。", "minute hand＝分針", [["本文", "were given {{two minute hands}}。"], ["いまも", "Bristol の{{Corn Exchange}}に残る。"]]),
      tf("k7", 2, "In the United States, the government ordered the railroad companies to divide the country into zones.", 1, "No government had ordered it. とある。", "だれが決めたかを確かめる", [["本文", "{{the railroad companies}} divided the country into zones。"], ["否定", "{{No government}} had ordered it。"]]),
      tf("k8", 3, "Most American towns accepted railroad time more quickly than British towns did.", 2, "町が受け入れた速さを、両国でくらべた記述はない。", "sudden は「変化が急」であって、「町が早く受け入れた」ではない", [["本文", "the change was even more {{sudden}}。"], ["注意", "町の{{受け入れ}}の速さの比較は、書かれていない。"]]),
    ]),
];

// =====================================================================
// 第2問　長文読解（空所補充・指示内容）
// =====================================================================

const L2 = "次の英文を読み、空所に入る最も適切なものを選べ。また、下線部が指す内容などに関する問いに答えよ。";

const T2: ExamPoolSection[] = [
  P(2, "can", CHO, "かんづめと、かん切り", L2, "The Can and the Opener",
    `Food in metal cans was first sold in Britain in the early years of the nineteenth century. It was made mainly for sailors and soldiers, who had to live for months far from any farm. The food kept well. The only trouble was getting it out. The cans were thick and heavy, and the instructions on some of them told the reader to cut around the top with a hammer and a chisel. Soldiers used knives, stones, and even their guns.

It seems natural to us that a can and a can opener should be born together. (　1　), the first practical openers did not appear until the middle of the century, more than forty years after the first cans. How could people have waited so long for ①{{such a simple tool}}?

One answer is that there was nothing simple to open. As long as cans were made of thick iron, no small tool would have been of much use. It was only when factories learned to make thinner cans that a hand-held opener became (　2　). Another answer is that the first users were not cooks in a kitchen. A soldier with a knife does not ask for a better way; he opens the can, eats, and marches on. Only when canned food reached ordinary families did enough people begin to (　3　) that something was missing.

The history of invention is full of ②{{such gaps}}. Suitcases were carried by hand for many years before someone thought of selling them with wheels. Looking back, we ask why nobody saw the answer. But the answer is easy to see only (　4　) we already know the question. For the people of the time, a can that was hard to open was not a problem waiting for a solution. It was just what a can was like.

Perhaps, then, the most valuable skill is not finding answers but noticing the small troubles that we have grown used to. Somewhere in our own kitchens there must be a hammer and a chisel that we do not see. Our grandchildren will find ③{{it}} very hard to believe that we put up with them.`,
    [
      bl("n1", 2, CHO, 1, ["In fact", "For example", "In the same way", "As a result"],
        ["正しい。「自然に思える」という見かけに対して、実際はちがった、とつなぐ。", "誤り。「たとえば」。例ではない。", "誤り。「同じように」。前後は反対の内容。", "誤り。「その結果」。因果ではない。"],
        "seems ～. In fact, … ＝見かけと実際", [["見かけ", "It {{seems}} natural to us that …"], ["実際", "かん切りは、{{40年以上}}おくれて登場。"]]),
      bl("n2", 2, V2000, 2, ["possible", "dangerous", "expensive", "unnecessary"],
        ["正しい。かんがうすくなって、はじめて手で持つかん切りが可能になった。", "誤り。「危険な」では、つながらない。", "誤り。「高価な」という話はない。", "誤り。「不要な」では逆になる。"],
        "It was only when ～ that …＝～して、はじめて…", [["前", "{{厚い}}かんには、小さな道具は役に立たない。"], ["後", "{{うすい}}かん → 手で持つ道具が可能に。"]]),
      bl("n3", 2, V2000, 3, ["feel", "forget", "deny", "prevent"],
        ["正しい。「何かが足りない、と感じはじめた」。", "誤り。「忘れる」では逆。", "誤り。「否定する」では逆。", "誤り。prevent は that 節をとらない。"],
        "Only when ～ did … の倒置", [["語順", "Only when S V, {{did}} enough people begin …。"], ["意味", "ふつうの{{家庭}}に届いて、はじめて不便だと感じた。"]]),
      bl("n4", 2, G("setsuzokushi"), 4, ["because", "although", "unless", "until"],
        ["正しい。only because ～「～だからこそにすぎない」。問いをすでに知っているから、答えが見える。", "誤り。「～だけれども」。only とつながらない。", "誤り。「～でないかぎり」では、意味が逆になる。", "誤り。「～するまで」では、意味が通らない。"],
        "only because ～＝～だからにすぎない", [["かたまり", "{{only because}} we already know the question。"], ["意味", "あとから見るから、{{かんたん}}に見える。"]]),
      ch("n5", 2, CHO, 60, "下線部①の such a simple tool がさすものは何か。",
        ["a can opener", "a hammer", "a metal can", "a gun"], 0,
        ["正しい。直前の文の the first practical openers を受ける。", "誤り。ハンマーは、かん切りがないときに使ったもの。", "誤り。かんは先に登場している。", "誤り。銃は、兵士があけるのに使ったもの。"],
        "such a ～＝直前に出たもの", [["直前", "the first practical {{openers}}。"], ["待っていたもの", "人々が長く{{待った}}道具。"]]),
      ch("n6", 3, CHO, 80, "下線部②の such gaps の説明として最も適切なものを選べ。",
        ["the long time between a product and the tool or improvement that makes it easy to use", "the difference in price between old products and new ones", "the holes that were made in cans with a knife", "the lack of communication between soldiers and factories"], 0,
        ["正しい。かん→かん切り、スーツケース→車輪つき、のように、間があいたこと。", "誤り。値段の差の話ではない。", "誤り。gap は「穴」ではなく「時間のへだたり」。", "誤り。連絡の不足の話ではない。"],
        "前の話と、あとの例の両方に合う説明を選ぶ", [["前の例", "かん → {{40年以上}} → かん切り。"], ["あとの例", "スーツケース → {{長い年月}} → 車輪つき。"]], { think: true }),
      ch("n7", 2, G("bunkei"), 60, "下線部③の it と同じ用法の it をふくむ文を選べ。",
        ["I found it difficult to answer the question.", "It is raining very hard outside.", "I lost my umbrella and could not find it.", "It was Tom that broke the window."], 0,
        ["正しい。find it ＋ 形容詞 ＋ to do の形式目的語。本文では that 節を受ける。", "誤り。天候を表す it。", "誤り。my umbrella を受ける代名詞。", "誤り。強調構文の It。"],
        "形式目的語 it＝あとの to do・that 節を先どりする", [["本文", "find {{it}} very hard to believe that …（to believe 以下）。"], ["同じ形", "found {{it}} difficult to answer。"]]),
      ch("n8", 3, CHO, 90, "最終段落の \"there must be a hammer and a chisel that we do not see\" の意味として最も適切なものを選べ。",
        ["We probably have inconveniences that we no longer notice.", "We should look for old tools and sell them.", "We need heavier tools to cook modern food.", "We are not good at keeping our kitchens clean."], 0,
        ["正しい。ハンマーとのみは、「慣れてしまって、気づかない不便さ」のたとえ。", "誤り。古い道具を売る話ではない。", "誤り。重い道具が必要だという話ではない。", "誤り。そうじの話ではない。"],
        "第1段落の具体物が、たとえとしてもどってくる", [["第1段落", "かんをあける{{ハンマーとのみ}}＝不便さ。"], ["最終段落", "いまの私たちが{{慣れてしまった}}不便さ。"]], { think: true }),
    ]),

  P(2, "smell", CHO, "においと記憶", L2, "What the Nose Remembers",
    `You open an old box, and before you have looked inside, you are eight years old again, sitting on the floor of your grandfather's workshop. Nothing you have seen has done this. It is the smell: wood, oil, and a little dust. Many people have had ①{{this experience}}, and most of them say that the memory came not only suddenly but with a strong feeling.

Scientists offer several explanations. Information from the eyes and ears passes through a number of stations before it reaches the parts of the brain that deal with memory and emotion. Information from the nose takes a (　1　) road; it arrives at those parts almost directly. This may be one reason why a smell can bring back a feeling before we can even say what the smell is.

Another explanation has to do with (　2　). We see and hear thousands of things every day, and most of them we have met many times in many places. A particular smell, (　3　), is often tied to a single place or period in our lives. If you smelled a certain soap only at your aunt's house, that soap can lead you to only one door.

It would be wrong, however, to think that memories brought back by smells are more correct than others. Studies suggest that ②{{they}} are not remembered in greater detail. What is special about them is that they are more emotional, and that they often come from early childhood. A smell does not give us a clearer photograph of the past. It gives us the feeling of (　4　) there.

Some museums and hospitals have begun to make use of this. In one kind of program, older people who find it hard to talk about the past are invited to smell tea, grass, or old books, and then to talk about whatever comes to mind. The purpose is not to test them. ③{{There are no wrong answers}}, for nobody else can say what a smell should remind you of. Of all the keys to the past, this one is the most private: each of us carries a set that fits no other door.`,
    [
      bl("s1", 2, V2000, 1, ["shorter", "longer", "wider", "safer"],
        ["正しい。あとに it arrives at those parts almost directly とある。", "誤り。「より長い」では逆。", "誤り。「より広い」は文脈に合わない。", "誤り。「より安全な」は文脈に合わない。"],
        "セミコロンのあとの言いかえを見る", [["目と耳", "{{いくつもの中継点}}を通る。"], ["鼻", "almost {{directly}} ＝ 短い道。"]]),
      bl("s2", 3, CHO, 2, ["how rarely we meet a particular smell", "how strong our eyes are", "how expensive good soap is", "how quickly we forget our aunts"],
        ["正しい。見聞きするものは何度も出あうが、特定のにおいは、一つの場所に結びついている、と続く。", "誤り。目の強さの話ではない。", "誤り。せっけんの値段の話ではない。", "誤り。おばを忘れる話ではない。"],
        "段落の最初の文は、段落のまとめ", [["見る・聞く", "{{many times}} in many places。"], ["におい", "a {{single}} place or period。"]]),
      bl("s3", 2, CHO, 3, ["on the other hand", "for instance", "in addition", "in short"],
        ["正しい。見聞きするものと、においを対比している。", "誤り。「たとえば」。例ではない。", "誤り。「そのうえ」。つけ加えではない。", "誤り。「要するに」。まとめではない。"],
        "many と single の対比", [["前", "{{many}} times in {{many}} places。"], ["後", "a {{single}} place。"]]),
      bl("s4", 2, G("domeishi"), 4, ["being", "be", "to be", "been"],
        ["正しい。前置詞 of のあとは動名詞。the feeling of being there「そこにいる感じ」。", "誤り。前置詞のあとに原形は置けない。", "誤り。of のあとに to 不定詞は置けない。", "誤り。過去分詞だけでは置けない。"],
        "前置詞＋動名詞", [["形", "of ＋ {{being}} there。"], ["意味", "写真のような正確さではなく、{{そこにいる感じ}}。"]]),
      ch("s5", 2, CHO, 60, "下線部① this experience の内容として最も適切なものを選べ。",
        ["A smell suddenly brings back a memory from the past.", "An old box is found in a grandfather's workshop.", "A person forgets what he or she has just seen.", "Dust makes a person feel sick."], 0,
        ["正しい。箱をあけたにおいで、8歳の自分にもどる、という体験。", "誤り。箱を見つけること自体ではない。", "誤り。忘れる話ではない。", "誤り。気分が悪くなる話ではない。"],
        "具体例を一般化する", [["具体例", "木・油・ほこりの{{におい}} → 8歳の自分。"], ["一般化", "においが、{{急に}}記憶をよびもどす。"]]),
      ch("s6", 2, CHO, 60, "下線部② they がさすものは何か。",
        ["memories brought back by smells", "studies about the brain", "older people in hospitals", "photographs of the past"], 0,
        ["正しい。直前の文の主語を受ける。", "誤り。研究が、くわしく思い出されるのではない。", "誤り。高齢者は次の段落に出てくる。", "誤り。写真は、あとのたとえ。"],
        "代名詞は、直前の文の主語からさがす", [["直前", "{{memories brought back by smells}} are more correct than others。"], ["代入", "その記憶が、よりくわしいわけではない。"]]),
      ch("s7", 3, CHO, 80, "下線部③のように言えるのはなぜか。",
        ["Because the connection between a smell and a memory is different for each person.", "Because the older people are never asked any questions.", "Because the smells used in the program are very weak.", "Because the doctors already know all the answers."], 0,
        ["正しい。nobody else can say what a smell should remind you of とある。", "誤り。話すようにすすめられている。", "誤り。においの強さの話ではない。", "誤り。医師が答えを知っているのではない。"],
        "理由の for（というのは～だから）", [["for", "nobody else can say {{what a smell should remind you of}}。"], ["まとめ", "鍵は、人によって{{ちがう}}ドアに合う。"]], { think: true }),
      ch("s8", 3, CHO, 90, "本文の内容に合うものを選べ。",
        ["Memories connected with smells are often emotional but not necessarily exact.", "Smells always help us remember facts better than pictures do.", "People can usually name a smell before they feel anything.", "The programs in museums are designed to test older people's memory."], 0,
        ["正しい。第4段落の内容に合う。", "誤り。よりくわしく思い出せるわけではない、とある。", "誤り。何のにおいか言えるより先に、感情がよみがえることがある。", "誤り。The purpose is not to test them. とある。"],
        "always・better などの言い切りに注意", [["特別な点", "more {{emotional}}・{{early childhood}} の記憶。"], ["特別でない点", "{{くわしさ・正確さ}}。"]], { think: true }),
    ]),
];

// =====================================================================
// 第3問　会話文
// =====================================================================

const L3 = "次の対話文を読み、空所に入る最も適切なものを選べ。";

const T3: ExamPoolSection[] = [
  P(3, "bakery", KAIWA, "パン屋の売り切れ・自転車の修理", L3, "Two Conversations",
    `[A] (At a bakery, just before closing time)
Clerk: Good evening. I'm afraid we don't have much left.
Mio: Oh, no. Is the walnut bread sold out?
Clerk: (　1　) A gentleman bought the last two a few minutes ago.
Mio: That's too bad. My mother loves it, and it's her birthday today.
Clerk: I see. We'll have more tomorrow morning. (　2　)
Mio: That's kind of you, but I need something tonight.
Clerk: Then how about this raisin bread? It's made from the same dough, and it's still warm.
Mio: It smells wonderful. (　3　) And could you put a ribbon on the bag?
Clerk: Of course. Please wish her a happy birthday from us.

[B] (At a bicycle shop)
Leo: Excuse me. My back tire goes flat every two or three days.
Repairer: Let me have a look. Hmm, there's a tiny piece of glass here. (　4　)
Leo: So that's why! I've been pumping air into it every morning.
Repairer: Pumping won't help as long as the glass is there. I can repair it in about twenty minutes.
Leo: Great. (　5　)
Repairer: Eight hundred yen. But to be honest, the tire itself is quite worn. You'll need a new one before winter.
Leo: Would it be better to change it now?
Repairer: (　6　) It's safe for another couple of months. Save your money, and come back in November.
Leo: Thanks for telling me. I'll wait over there, then.`,
    [
      bl("b1", 1, KAIWA, 1, ["I'm sorry, it is.", "Yes, please.", "No, you can't.", "Here you are."],
        ["正しい。「あいにく売り切れです」。すぐあとで、最後の2つが売れたと説明している。", "誤り。申し出を受けるときの返事。", "誤り。許可を断る返事。", "誤り。品物をわたすときの言い方。"],
        "Is ～ sold out? への返事", [["質問", "{{Is}} the walnut bread sold out?"], ["あと", "bought {{the last two}} → 売り切れ。"]]),
      bl("b2", 2, KAIWA, 2, ["Shall I keep some for you?", "Would you like to bake it yourself?", "Can you come back a few minutes ago?", "Do you know who bought it?"],
        ["正しい。取り置きの申し出。Mio が That's kind of you, but ～ と断っている。", "誤り。自分で焼く話ではない。", "誤り。「数分前にもどってくる」は意味をなさない。", "誤り。買った人をたずねる場面ではない。"],
        "That's kind of you, but ～＝申し出をていねいに断る", [["あと", "That's {{kind}} of you, but …"], ["前", "明日の分がある → {{取り置き}}の申し出。"]]),
      bl("b3", 1, KAIWA, 3, ["I'll take it.", "I'll take it back.", "I don't think so.", "I'll be right back."],
        ["正しい。買うと決めたときの言い方。続けてリボンをたのんでいる。", "誤り。「返品します」。", "誤り。「そうは思いません」。", "誤り。「すぐもどります」。"],
        "I'll take it.＝それをください", [["前", "It smells {{wonderful}}."], ["あと", "And could you put a {{ribbon}} on the bag? → 買う。"]]),
      bl("b4", 2, KAIWA, 4, ["It's making a small hole in the tube.", "It makes your bicycle look nice.", "You should put some more in.", "I've never seen a flat tire before."],
        ["正しい。空気がぬける原因を説明し、So that's why!「それでか」につながる。", "誤り。見た目の話ではない。", "誤り。ガラスをふやす、では意味をなさない。", "誤り。修理店の人の発言として合わない。"],
        "So that's why! の直前には、原因が来る", [["あと", "So {{that's why}}!（それが理由か）"], ["原因", "ガラスが、チューブに{{穴}}をあけている。"]]),
      bl("b5", 1, KAIWA, 5, ["How much will it be?", "How long does it take?", "How often do you repair it?", "How far is it from here?"],
        ["正しい。Eight hundred yen. と答えている。", "誤り。時間は、約20分とすでに聞いている。", "誤り。回数の話ではない。", "誤り。距離の話ではない。"],
        "答えから質問を決める", [["答え", "Eight hundred {{yen}}."], ["すでに出た情報", "時間＝about {{twenty minutes}}。"]]),
      bl("b6", 2, KAIWA, 6, ["Not necessarily.", "Yes, right now.", "I'm afraid it's too late.", "It depends on your mother."],
        ["正しい。「必ずしもそうではありません」。あと2か月は安全だと続く。", "誤り。すぐかえるべきなら、あとの助言と合わない。", "誤り。「手おくれです」では、あとと合わない。", "誤り。母親の話ではない。"],
        "Not necessarily.＝必ずしもそうとはかぎらない", [["質問", "いま{{かえた}}ほうがいい？"], ["あと", "It's {{safe}} for another couple of months."]]),
    ]),

  P(3, "library", KAIWA, "本の又貸し・駅のホーム", L3, "Two Conversations",
    `[A] (In a classroom)
Hana: Ben, do you still have the history book I lent you?
Ben: Oh. Well, (　1　)
Hana: What do you mean?
Ben: Yuki asked if she could read it for the weekend, so I gave it to her.
Hana: Ben! It isn't mine. It belongs to the city library, and it's due tomorrow.
Ben: I had no idea. (　2　)
Hana: I should have told you, I suppose. But next time, please ask me first.
Ben: I will. I'll call Yuki right now and return the book to the library myself.
Hana: (　3　) The library closes at seven.
Ben: Then I'd better run.

[B] (On a station platform)
Woman: Excuse me, does this train stop at Minami?
Student: No, it's an express. (　4　)
Woman: Oh dear. I have to be there by three.
Student: Don't worry. The local train on the other side leaves in four minutes, and it gets there at ten to three.
Woman: Are you sure? The sign over there says something different.
Student: (　5　) I take that train every day, but today is Saturday. Let me check. … Yes, on Saturdays it leaves two minutes later, but you'll still be there by three.
Woman: Thank you so much for checking.
Student: Not at all. (　6　) The stairs are just behind you, and there's an elevator at the far end.
Woman: With this suitcase, I think I'll take the elevator.`,
    [
      bl("l1", 2, KAIWA, 1, ["I don't have it with me, exactly.", "I've never borrowed a book.", "I bought it yesterday.", "I like history very much."],
        ["正しい。言いにくそうに、手もとにないことを伝え、What do you mean? と聞き返されている。", "誤り。借りている。", "誤り。買ったのではない。", "誤り。質問の答えになっていない。"],
        "言葉をにごす Well, … not exactly", [["あと", "{{What do you mean?}} → はっきりしない答えだった。"], ["事実", "Yuki に{{わたした}}。"]]),
      bl("l2", 1, KAIWA, 2, ["I'm really sorry.", "You're welcome.", "Congratulations!", "That sounds like fun."],
        ["正しい。知らなかったとはいえ、又貸しをしたことをあやまっている。", "誤り。お礼への返事。", "誤り。お祝いの言葉。", "誤り。さそいに賛成する言葉。"],
        "I had no idea.＝知らなかった → 謝罪", [["前", "図書館の本で、{{明日}}が期限。"], ["あと", "Hana も「{{言っておくべきだった}}」と受ける。"]]),
      bl("l3", 2, KAIWA, 3, ["You'd better hurry.", "Take your time.", "There's no need to go.", "It opens at nine."],
        ["正しい。7時に閉まる、と続く。Ben も I'd better run と答えている。", "誤り。「ゆっくりでいい」では逆。", "誤り。「行く必要はない」では、合わない。", "誤り。開く時刻の話ではない。"],
        "had better＝～したほうがいい（しないと困る）", [["あと", "The library {{closes}} at seven."], ["返事", "Then I'd better {{run}}."]]),
      bl("l4", 2, KAIWA, 4, ["It goes straight past Minami.", "It is always on time.", "It stops there twice.", "It leaves from Minami."],
        ["正しい。急行なので、Minami を通過する。", "誤り。時刻どおりかどうかの話ではない。", "誤り。止まらない、と答えている。", "誤り。始発駅の話ではない。"],
        "express（急行）⇔ local（各駅停車）", [["答え", "{{No}}, it's an express. → 止まらない。"], ["言いかえ", "go {{past}} ～＝～を通りすぎる。"]]),
      bl("l5", 3, KAIWA, 5, ["You may be right.", "You must be joking.", "That has nothing to do with me.", "I told you so."],
        ["正しい。相手の指摘を受け入れ、土曜日なので確かめる、と続く。", "誤り。「ご冗談でしょう」では、確かめる流れに合わない。", "誤り。「私には関係ない」では、失礼で合わない。", "誤り。「だから言ったでしょう」では合わない。"],
        "指摘を受け入れる → 確かめる", [["あと", "but today is {{Saturday}}. Let me {{check}}."], ["気持ち", "自分のほうが、まちがっているかもしれない。"]]),
      bl("l6", 2, KAIWA, 6, ["You need to change platforms.", "You should buy a new suitcase.", "You have to wait for an hour.", "You can stay on this train."],
        ["正しい。反対側のホームへ、階段かエレベーターで行く説明が続く。", "誤り。スーツケースを買う話ではない。", "誤り。電車は数分後に出る。", "誤り。この電車は Minami に止まらない。"],
        "あとの stairs・elevator がかぎ", [["あと", "The {{stairs}} are just behind you …"], ["つまり", "{{反対側}}のホームへ移る。"]]),
    ]),
];

// =====================================================================
// 第4問　文法・語法
// =====================================================================

const T4: ExamPoolSection[] = [
  Gs(4, "gram-a", G("jisei"), "文法・語法（1）", [
    fill("g1", 2, G("kanryo"), "When I arrived at the hall, the concert (　　) already.", ["had begun", "has begun", "begins", "will have begun"],
      ["正しい。着いた時点より前に始まっていた → 過去完了。", "誤り。過去の時点が基準なので、現在完了は使えない。", "誤り。現在形では時が合わない。", "誤り。未来完了では時が合わない。"],
      "過去のある時点までの完了＝had＋過去分詞", [["基準", "When I {{arrived}}（過去）。"], ["それより前", "{{had begun}}。"]]),
    fill("g2", 2, G("jodoshi"), "You (　　) have brought lunch. They served us a free meal.", ["needn't", "mustn't", "can't", "shouldn't be"],
      ["正しい。needn't have done「～する必要はなかったのに（した）」。", "誤り。must not は禁止で、この文脈に合わない。", "誤り。can't have done は「～したはずがない」。", "誤り。be のあとに have は続かない。"],
      "needn't have done＝しなくてもよかったのに", [["事実", "昼食を{{持ってきた}}が、食事が出た。"], ["形", "{{needn't have}}＋過去分詞。"]]),
    fill("g3", 2, G("futeishi"), "It was careless (　　) you to leave the door unlocked.", ["of", "for", "to", "with"],
      ["正しい。人の性質を表す形容詞（careless・kind など）のあとは of ＋人。", "誤り。for は easy・important など、性質を表さない形容詞のとき。", "誤り。to では意味上の主語を表せない。", "誤り。with では意味上の主語を表せない。"],
      "It is careless of 人 to do", [["of", "{{kind・careless・foolish}} など、人の性質。"], ["for", "{{easy・necessary・important}} など。"]]),
    fill("g4", 2, G("bunshi"), "With his eyes (　　), he was listening to the music.", ["closed", "closing", "close", "to close"],
      ["正しい。「目が閉じられた状態で」→ 過去分詞。", "誤り。目は「閉じられる」側なので、現在分詞は合わない。", "誤り。動詞の原形は置けない。", "誤り。不定詞では「これから閉じる」の意味になる。"],
      "付帯状況の with＋O＋分詞", [["関係", "eyes {{are closed}}（受け身）。"], ["似た例", "with his arms {{folded}}（腕を組んで）。"]]),
    fill("g5", 2, G("kandai"), "The town (　　) I spent my childhood has changed completely.", ["where", "which", "that it", "what"],
      ["正しい。I spent my childhood in the town → where。", "誤り。which なら、in which とする必要がある。", "誤り。it が余分。", "誤り。先行詞 the town があるので、what は使えない。"],
      "先行詞が場所でも、うしろの文が完全なら where", [["うしろ", "I spent my childhood（{{完全な文}}）。"], ["言いかえ", "where ＝ {{in which}}。"]]),
    fill("g6", 2, G("hikaku"), "The more you practice, (　　) you will become.", ["the better", "better", "the best", "the more better"],
      ["正しい。The＋比較級 ～, the＋比較級 …「～すればするほど、ますます…」。", "誤り。the が必要。", "誤り。最上級ではない。", "誤り。more better と、比較級を重ねない。"],
      "The 比較級 ～, the 比較級 …", [["形", "{{The more}} …, {{the better}} …。"], ["意味", "練習すればするほど、{{上手に}}なる。"]]),
    fill("g7", 2, G("kateiho"), "If I (　　) you, I would tell her the truth.", ["were", "am", "have been", "will be"],
      ["正しい。現在の事実に反する仮定 → 仮定法過去。", "誤り。am では、仮定法にならない。", "誤り。現在完了は、仮定法過去に使わない。", "誤り。if 節に will は、ふつう使わない。"],
      "If I were you, I would ～", [["if 節", "{{過去形}}（were）。"], ["主節", "{{would}}＋原形。"]]),
    fill("g8", 3, G("judo"), "The old bridge is said (　　) in the eighteenth century.", ["to have been built", "to be built", "to build", "having built"],
      ["正しい。述語の is said（現在）より前のことなので、完了不定詞。しかも受け身。", "誤り。to be built では、時のずれを表せない。", "誤り。橋は「建てられる」側。", "誤り。be said のあとは不定詞。"],
      "be said to have been done＝～されたと言われている", [["時", "建てられた＝{{過去}}、言われている＝{{現在}}。"], ["形", "to {{have been}}＋過去分詞。"]]),
  ]),
  Gs(4, "gram-b", G("kandai"), "文法・語法（2）", [
    fill("h1", 2, G("domeishi"), "Would you mind (　　) the window? It's cold in here.", ["closing", "to close", "close", "closed"],
      ["正しい。mind は動名詞を目的語にとる。", "誤り。mind は to 不定詞をとらない。", "誤り。原形は置けない。", "誤り。過去分詞は置けない。"],
      "mind doing", [["動名詞だけ", "{{mind・enjoy・finish・avoid・give up}}。"], ["返事", "閉めてもよいなら {{No, not at all.}}"]]),
    fill("h2", 2, G("jisei"), "I'll call you as soon as I (　　) at the airport.", ["arrive", "will arrive", "arrived", "would arrive"],
      ["正しい。時を表す副詞節では、未来のことも現在形。", "誤り。as soon as の節に will は使わない。", "誤り。過去形では時が合わない。", "誤り。would では時が合わない。"],
      "時・条件の副詞節＝未来のことも現在形", [["目印", "{{as soon as・when・until・if}} など。"], ["形", "主節は {{will}}、副詞節は現在形。"]]),
    fill("h3", 2, G("bunkei"), "The news made everyone in the room (　　).", ["happy", "happily", "happiness", "to be happy"],
      ["正しい。make＋O＋C。C には形容詞が来る。", "誤り。副詞は C になれない。", "誤り。「みんなを幸福というものにした」では不自然。", "誤り。make は O のあとに to 不定詞をとらない。"],
      "第5文型 make＋O＋形容詞", [["関係", "everyone = {{happy}}。"], ["注意", "副詞の {{happily}} にしない。"]]),
    fill("h4", 2, G("setsuzokushi"), "Speak clearly (　　) everyone can hear you.", ["so that", "in order to", "because of", "even if"],
      ["正しい。so that S can ～「Sが～できるように」。", "誤り。in order to のあとは動詞の原形。", "誤り。because of のあとは名詞。", "誤り。「たとえ～でも」では意味が通らない。"],
      "目的の so that S can ～", [["うしろ", "S＋V（{{文}}）→ 接続詞。"], ["書きかえ", "in order {{for everyone to hear}} you。"]]),
    fill("h5", 3, G("tokushu"), "Hardly (　　) the house when it began to rain.", ["had I left", "I had left", "did I left", "I left"],
      ["正しい。否定の副詞 Hardly が文頭に出たので、倒置。Hardly had S done when ～。", "誤り。倒置になっていない。", "誤り。did のあとは原形。", "誤り。倒置になっていない。"],
      "Hardly had S done when ～＝～するとすぐに", [["語順", "Hardly ＋ {{had}} ＋ S ＋ 過去分詞。"], ["同じ意味", "{{No sooner}} had I left the house {{than}} …。"]]),
    fill("h6", 2, G("daimeishi"), "I have two brothers. One lives in Osaka, and (　　) lives in Sapporo.", ["the other", "another", "other", "the others"],
      ["正しい。2人のうち、残りの1人 → the other。", "誤り。another は、3つ以上のうちの「別の1つ」。", "誤り。other だけでは、代名詞として使えない。", "誤り。the others は、残りが2つ以上のとき。"],
      "2つのうち、一方 one ― もう一方 the other", [["2つ", "one ― {{the other}}。"], ["3つ以上", "one ― {{another}} ― the others / the other。"]]),
    fill("h7", 2, G("kandai"), "This is the only dictionary (　　) I have ever found useful.", ["that", "what", "whose", "where"],
      ["正しい。先行詞に the only がつくときは、that が好まれる。found の目的語の関係代名詞。", "誤り。先行詞があるので what は使えない。", "誤り。whose は所有格。", "誤り。found の目的語が欠けているので、関係副詞は使えない。"],
      "the only・the first・最上級 ＋ that", [["欠けているもの", "found {{( )}} useful（目的語）。"], ["先行詞", "{{the only}} dictionary → that。"]]),
    fill("h8", 2, G("zenchishi"), "We have to finish this report (　　) Friday at the latest.", ["by", "until", "since", "during"],
      ["正しい。期限「～までに」。", "誤り。until は「～までずっと」と、続く動作に使う。", "誤り。since は「～以来」。", "誤り。during は「～の間に」。"],
      "by（期限）⇔ until（継続）", [["finish", "一回で終わる動作 → {{by}}。"], ["wait", "続く動作 → wait {{until}} Friday。"]]),
  ]),
  // 2026-12-31 に足した2組（書き下ろし）
  Gs(4, "gram-c", G("kanryo"), "文法・語法（3）", [
    fill("i1", 1, G("kanryo"), "My grandfather (　　) in this town since he was born.", ["has lived", "lives", "is living", "lived"],
      ["正しい。生まれてから今まで → 現在完了（継続）。", "誤り。since があるので、現在形は使えない。", "誤り。現在進行形では「以来ずっと」を表せない。", "誤り。過去形では、今も住んでいることを表せない。"],
      "since ～（～以来）＋現在完了", [["目印", "{{since}} he was born。"], ["形", "{{has lived}}。"]]),
    fill("i2", 2, G("jodoshi"), "He (　　) have seen me at the station yesterday. I was in Hokkaido all day.", ["cannot", "must", "should", "may"],
      ["正しい。cannot have done「～したはずがない」。", "誤り。must have done は「～したにちがいない」で、逆になる。", "誤り。should have done は「～すべきだったのに」。", "誤り。may have done は「～したかもしれない」。一日じゅう北海道にいたので合わない。"],
      "cannot have done＝～したはずがない", [["事実", "一日じゅう{{北海道}}にいた。"], ["だから", "駅で見た{{はずがない}}。"]]),
    fill("i3", 2, G("futeishi"), "The teacher told us (　　) late for the exam.", ["not to be", "to not being", "not being", "don't be"],
      ["正しい。tell 人 not to do「人に～しないように言う」。", "誤り。to のあとは動詞の原形。", "誤り。tell 人 のあとは to 不定詞。", "誤り。命令文の形は、そのままでは置けない。"],
      "不定詞の否定は not to do", [["もとの形", "tell us {{to be}} …。"], ["語順", "{{not}} を to の前に置く。"]]),
    fill("i4", 3, G("domeishi"), "This old watch needs (　　).", ["repairing", "to repair", "repaired", "being repaired"],
      ["正しい。need doing「～される必要がある」。動名詞が受け身の意味になる。", "誤り。to 不定詞なら needs to be repaired。", "誤り。need のあとに過去分詞だけを置く形は、ふつう使わない。", "誤り。need being done とは言わない。"],
      "need doing＝need to be done", [["主語", "時計は{{修理される}}側。"], ["2つの形", "needs {{repairing}}＝needs {{to be repaired}}。"]]),
    fill("i5", 2, G("kandai"), "(　　) surprised me most was the size of the room.", ["What", "That", "Which", "It"],
      ["正しい。What ～「～するもの・こと」が主語になる。", "誤り。That では、surprised の主語が欠ける。", "誤り。Which は、先行詞か、たずねる文が必要。", "誤り。It を入れると、動詞が surprised と was の2つになってしまう。"],
      "先行詞をふくむ関係代名詞 what", [["主語", "{{What surprised me most}}（私をいちばんおどろかせたもの）。"], ["動詞", "{{was}}。"]]),
    fill("i6", 2, G("hikaku"), "This is by far (　　) interesting book I have ever read.", ["the most", "more", "most of", "the more"],
      ["正しい。by far ＋最上級「ずばぬけて」。I have ever read も最上級の目印。", "誤り。比較級なら than が必要。", "誤り。most of のあとには the などのついた名詞が来る。", "誤り。the more は、2つのうちの一方などに使う。"],
      "by far＋最上級", [["強める語", "{{by far}}・much＋最上級。"], ["目印", "I have {{ever}} read。"]]),
    fill("i7", 2, G("kateiho"), "(　　) your help, I could not have finished the work in time.", ["Without", "Unless", "Except", "If not"],
      ["正しい。Without ～「～がなかったら」。仮定法過去完了の文。", "誤り。Unless のあとには文が来る。", "誤り。Except では「～をのぞいて」になる。", "誤り。If not だけでは、名詞を続けられない。"],
      "Without ～＝If it had not been for ～", [["主節", "{{could not have finished}}（仮定法過去完了）。"], ["言いかえ", "{{But for}} your help。"]]),
    fill("i8", 2, G("setsuzokushi"), "(　　) you have finished your homework, you may watch TV.", ["Now that", "Unless", "Although", "So that"],
      ["正しい。Now that S V「もう～したのだから」。", "誤り。Unless は「～しないかぎり」。終えたのに見てよい、とつながらない。", "誤り。Although は「～だけれども」。逆の関係ではない。", "誤り。So that は「～するように」と目的を表す。"],
      "now that S V＝今や～なので", [["前半", "宿題を{{終えた}}（理由）。"], ["後半", "テレビを{{見てよい}}（結果）。"]]),
  ]),
  Gs(4, "gram-d", G("judo"), "文法・語法（4）", [
    fill("j1", 2, G("judo"), "A new stadium (　　) near the station now.", ["is being built", "is building", "has built", "builds"],
      ["正しい。進行形の受け身 be being done「～されているところだ」。", "誤り。スタジアムが建てていることになる。", "誤り。スタジアムが建てたことになる。", "誤り。スタジアムが建てることになる。"],
      "進行形の受け身＝be being＋過去分詞", [["関係", "スタジアムは{{建てられる}}側。"], ["時", "{{now}} → 進行形。"]]),
    fill("j2", 1, G("bunshi"), "The girl (　　) the piano on the stage is my cousin.", ["playing", "played", "plays", "to be played"],
      ["正しい。The girl を、現在分詞がうしろから説明する。", "誤り。過去分詞では、女の子がひかれることになる。", "誤り。plays を入れると、動詞が2つになる。", "誤り。女の子がひかれることになる。"],
      "名詞＋現在分詞（～している）", [["関係", "女の子が{{ひいている}}。"], ["文の動詞", "{{is}}。"]]),
    fill("j3", 2, G("bunshikobun"), "(　　) what to say, I remained silent.", ["Not knowing", "Knowing not", "Not known", "Don't knowing"],
      ["正しい。分詞構文の否定は、分詞の前に not を置く。", "誤り。not の位置がちがう。", "誤り。過去分詞では「知られていなくて」になる。", "誤り。この形はない。"],
      "分詞構文の否定＝Not ～ing", [["もとの文", "As I did {{not know}} what to say, …。"], ["形", "{{Not knowing}} …。"]]),
    fill("j4", 2, G("meishi"), "There is (　　) furniture in this room.", ["too much", "too many", "a few", "several"],
      ["正しい。furniture は数えられない名詞 → much。", "誤り。many は、数えられる名詞に使う。", "誤り。a few は、数えられる名詞に使う。", "誤り。several は、数えられる名詞に使う。"],
      "数えられない名詞：furniture・advice・information・baggage", [["動詞", "There {{is}}（単数あつかい）。"], ["数えるとき", "a {{piece}} of furniture。"]]),
    fill("j5", 2, G("waho"), "She asked me (　　) I had ever been to Kyoto.", ["whether", "that", "what", "unless"],
      ["正しい。Yes / No でこたえる質問を伝えるときは、whether か if。", "誤り。ask のあとの that 節では、質問の内容にならない。", "誤り。what では、うしろの文に欠けた所が必要。", "誤り。unless は「～でないかぎり」。"],
      "ask 人 whether / if ～", [["もとの文", "{{Have you ever been}} to Kyoto?"], ["伝える形", "asked me {{whether}} I had ever been …。"]]),
    fill("j6", 3, G("tokushu"), "It was in this room (　　) the treaty was signed.", ["that", "which", "what", "there"],
      ["正しい。It was ～ that …（強調構文）。in this room を強めている。", "誤り。in this room（前置詞＋名詞）を強めるときは that。", "誤り。what は使えない。", "誤り。there では、2つの文をつなげない。"],
      "強調構文 It is ～ that …", [["もとの文", "The treaty was signed {{in this room}}."], ["確かめ方", "It was と that を取ると、文が成り立つ。"]]),
    fill("j7", 1, G("zenchishi"), "The train was delayed (　　) the heavy snow.", ["because of", "because", "although", "in spite"],
      ["正しい。because of ＋名詞「～のために」。", "誤り。because のあとには文が来る。", "誤り。although のあとには文が来る。", "誤り。in spite of ～ の形で使う。意味も合わない。"],
      "because of＋名詞 ⇔ because＋文", [["うしろ", "the heavy snow（{{名詞}}）。"], ["同じ意味", "{{due to}}・owing to。"]]),
    fill("j8", 3, G("kandai"), "(　　) hard you try, you cannot finish it in a day.", ["However", "Whatever", "Whenever", "No matter"],
      ["正しい。However ＋形容詞・副詞＋S V「どんなに～しても」。", "誤り。Whatever は「何を～しても」。hard を続けられない。", "誤り。Whenever は「いつ～しても」。", "誤り。No matter how hard なら正しい。how が足りない。"],
      "However＋副詞＋S V＝No matter how ～", [["語順", "However {{hard}} you try。"], ["言いかえ", "{{No matter how}} hard you try。"]]),
  ]),
];

// =====================================================================
// 第5問　語句整序
// =====================================================================

const T5: ExamPoolSection[] = [
  Gs(5, "saku-a", G("bunkei"), "語句整序（1）", [
    od("o1", 2, G("futeishi"), "「この箱は、一人で運ぶには重すぎる。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["This box", "is", "too heavy", "for", "me", "to carry", "by myself"],
      "too ～ for 人 to do＝人が…するには～すぎる", [["骨組み", "{{too}} heavy {{for me to}} carry。"], ["注意", "carry のうしろに {{it}} は置かない。"]]),
    od("o2", 3, G("tokushu"), "「彼女がどこの出身か、知っていますか。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["Do", "you", "know", "where", "she", "comes", "from"],
      "間接疑問＝疑問詞＋S＋V", [["語順", "where {{she comes}} from（does は使わない）。"], ["前置詞", "come {{from}} の from を残す。"]]),
    od("o3", 3, G("kateiho"), "「もっと早く起きていたら、その電車に乗れたのに。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["If", "I", "had gotten up", "earlier,", "I", "could have", "caught", "the train"],
      "仮定法過去完了 If S had done, S could have done", [["if 節", "{{had}}＋過去分詞。"], ["主節", "{{could have}}＋過去分詞。"]]),
  ]),
  Gs(5, "saku-b", G("tokushu"), "語句整序（2）", [
    od("q1", 2, G("hikaku"), "「この川は、あの川の3倍の長さだ。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["This river", "is", "three times", "as long as", "that one"],
      "倍数＋as ～ as …", [["語順", "{{three times}} ＋ as long as。"], ["別解", "three times the {{length}} of that one。"]]),
    od("q2", 3, G("tokushu"), "「私が彼に会ったのは、図書館でだった。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["It", "was", "in the library", "that", "I", "met", "him"],
      "強調構文 It was ～ that …", [["強調するもの", "{{in the library}}（副詞句）。"], ["もとの文", "I met him in the library。"]]),
    od("q3", 3, G("domeishi"), "「何度も失敗したことは、彼をいっそう注意深くした。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["Having failed", "many times", "made", "him", "even", "more careful"],
      "動名詞の主語＋make O C", [["主語", "{{Having failed}} many times（完了形の動名詞）。"], ["述語", "made him {{even more careful}}。"]]),
  ]),
];

// =====================================================================
// 第6問　和文英訳
// =====================================================================

const T6: ExamPoolSection[] = [
  Gs(6, "wabun-a", WABUN, "和文英訳（1）", [
    wr("w1", 3, WABUN, "次の日本文を英語に訳せ。\n「言葉が通じなくても、笑顔は人と人との距離を近づけてくれる。」",
      "Even if we do not speak the same language, a smile can bring us closer to each other.",
      [["「言葉が通じなくても」を even if ／ even when ／ although などの節で表している", 5, ["even if", "even when", "although", "though", "even though"]], ["「笑顔は」を a smile ／ smiles ／ smiling を主語にして表している", 3, ["smile", "smiling"]], ["「距離を近づける」を bring ～ closer などで表している", 5, ["closer", "close", "distance", "together"]], ["語順・数の一致などが正しい", 3, []]],
      "日本語を、英語にしやすい日本語に直してから訳す", [["言葉が通じない", "do not speak the {{same language}} ／ cannot understand each other's language。"], ["近づける", "{{bring}} people {{closer}}（together）。"], ["別解", "Even when people don't share a language, smiling brings them closer together."]], { max: 40, unit: "語" }),
  ]),
  Gs(6, "wabun-b", WABUN, "和文英訳（2）", [
    wr("w2", 3, WABUN, "次の日本文を英語に訳せ。\n「旅先で道に迷ったおかげで、地図にはのっていない小さな店を見つけることができた。」",
      "Because I got lost on my trip, I was able to find a small shop that was not on the map.",
      [["「道に迷った」を got lost ／ lost my way で表している", 4, ["got lost", "lost my way", "getting lost"]], ["「おかげで」を because ／ thanks to などで表している", 4, ["because", "thanks to", "since", "as "]], ["「地図にはのっていない小さな店」を関係代名詞などで表している", 5, ["not on the map", "not shown", "wasn't on", "not on my map"]], ["時制・冠詞などが正しい", 3, []]],
      "「～のおかげで」は、理由の節か thanks to で", [["迷う", "{{get lost}} ／ lose one's way。"], ["のっていない", "a small shop {{that was not on the map}}。"], ["別解", "Thanks to getting lost during my trip, I found a small shop which was not shown on the map."]], { max: 40, unit: "語" }),
  ]),
  Gs(6, "wabun-c", WABUN, "和文英訳（3）", [
    wr("w3", 3, WABUN, "次の日本文を英語に訳せ。\n「新しいことを学ぶのに、遅すぎるということはないと祖父はいつも言っていた。」",
      "My grandfather always used to say that it is never too late to learn something new.",
      [["「遅すぎるということはない」を never too late などで表している", 5, ["never too late", "not too late", "no such thing as too late"]], ["「新しいことを学ぶ」を to learn something new ／ new things で表している", 4, ["something new", "new things"]], ["「祖父はいつも言っていた」を過去の習慣として表している", 4, ["used to say", "always said", "would always say", "would say"]], ["語順・数の一致などが正しい", 3, []]],
      "「～するのに遅すぎない」は It is never too late to ～", [["骨組み", "It is {{never too late}} to learn ～。"], ["新しいこと", "something {{new}}（形容詞は後ろ）。"], ["過去の習慣", "always {{used to say}} ／ always said。"]], { max: 40, unit: "語" }),
  ]),
  Gs(6, "wabun-d", WABUN, "和文英訳（4）", [
    wr("w4", 3, WABUN, "次の日本文を英語に訳せ。\n「駅に着いてはじめて、かさを電車に置き忘れたことに気がついた。」",
      "It was not until I got to the station that I realized I had left my umbrella on the train.",
      [["「着いてはじめて」を not until ／ only when などで表している", 5, ["not until", "only when", "only after", "didn't realize", "did not realize"]], ["「置き忘れた」を left ＋ 物 ＋ 場所で表し、過去完了などで前のことだと示している", 5, ["had left", "left my umbrella"]], ["「気がついた」を realized ／ noticed などで表している", 3, ["realize", "notice"]], ["前置詞・冠詞などが正しい", 3, []]],
      "「～してはじめて」は It was not until ～ that …", [["骨組み", "It was {{not until}} ～ {{that}} …。"], ["時のずれ", "気づくより前に置き忘れた → {{had left}}。"], ["まちがい", "場所といっしょのときは forget ではなく {{leave}}。"]], { max: 40, unit: "語" }),
  ]),
  Gs(6, "wabun-e", WABUN, "和文英訳（5）", [
    wr("w5", 3, WABUN, "次の日本文を英語に訳せ。\n「人の話を最後まで聞くことは、自分の意見を言うことと同じくらい大切だ。」",
      "Listening to others until they finish speaking is as important as expressing your own opinion.",
      [["「最後まで聞くこと」を動名詞や不定詞の主語で表している", 5, ["listening", "to listen"]], ["「最後まで」を until they finish ／ to the end などで表している", 4, ["until", "to the end", "finish"]], ["「同じくらい大切」を as important as で表している", 4, ["as important as"]], ["くらべる2つの形（動名詞どうしなど）がそろっている", 3, []]],
      "as ～ as でくらべる2つは、同じ形にそろえる", [["主語", "{{Listening}} to others ～ is …。"], ["最後まで", "{{until}} they finish speaking。"], ["くらべる", "as important as {{expressing}} ～。"]], { max: 40, unit: "語" }),
  ]),
  // 2027-01-02：6回のうちに同じ題がもう一度出ないように、1つ足す（書き下ろし）
  Gs(6, "wabun-f", WABUN, "和文英訳（6）", [
    wr("w6", 3, WABUN, "次の日本文を英語に訳せ。\n「本を読めば読むほど、自分がどれほどものを知らないかがわかってくる。」",
      "The more books I read, the more clearly I realize how little I know.",
      [["「読めば読むほど」を the more … , the more … で表している", 5, ["the more"]], ["「本を読む」を the more books I read ／ the more I read で、正しい語順にしている", 4, ["the more books", "the more I read", "the more we read"]], ["「どれほど知らないか」を how little I know などで表している", 4, ["how little", "how much I do not know", "how much I don't know"]], ["語順・時制などが正しい", 3, []]],
      "the 比較級 S V, the 比較級 S V＝～するほど…", [["骨組み", "{{The more}} ～, {{the more}} …。"], ["知らない", "{{how little}} I know（疑問文の語順にしない）。"], ["別解", "The more I read, the better I understand how little I know."]], { max: 40, unit: "語" }),
  ]),
];

export const U_GAKUSHUIN_EIGO: UnivExam = {
  key: K,
  univ: "学習院大学",
  kamoku: "英語",
  tier: "学習院・東京理科",
  order: 150,
  basis: "一般選抜（コア試験）の傾向を参考（90分・150点は2027年度の募集要項で確認。英語コミュニケーション学科は300点。大問の数・大問ごとの配点・解答方式は目安）",
  format: "大問6題・90分・150点。長文2題（内容の正誤・空所補充・指示内容）、会話文、文法・語法、語句整序、和文英訳。",
  minutes: 90,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　長文読解（内容理解）", lead: L1, count: [8, 8], mix: [0.2, 0.5, 0.3], points: 40, prefer: "material", poolTag: `${K}:1` },
    { title: "第2問　長文読解（空所補充・指示内容）", lead: L2, count: [8, 8], mix: [0.2, 0.5, 0.3], points: 40, prefer: "material", poolTag: `${K}:2` },
    { title: "第3問　会話文（空所補充）", lead: L3, count: [6, 6], mix: [0.3, 0.5, 0.2], points: 24, prefer: "material", poolTag: `${K}:3` },
    { title: "第4問　文法・語法", lead: "次の各問いに答えよ。", count: [8, 8], mix: [0.2, 0.6, 0.2], points: 16, prefer: "single", poolTag: `${K}:4` },
    { title: "第5問　語句整序", lead: "次の各問いに答えよ。", count: [3, 3], mix: [0, 0.4, 0.6], points: 15, prefer: "single", poolTag: `${K}:5` },
    { title: "第6問　和文英訳", lead: "次の問いに答えよ。", count: [1, 1], mix: [0, 0, 1], points: 15, prefer: "single", poolTag: `${K}:6` },
  ],
  pool: [...T1, ...T2, ...T3, ...T4, ...T5, ...T6, ...tasuPool("gakushuin-eigo")],
};
