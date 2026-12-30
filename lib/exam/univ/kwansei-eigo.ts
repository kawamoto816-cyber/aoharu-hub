import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { pickUniv } from "./kankan-eigo-kit";
import { TALK_2 } from "./kankan-eigo-talk-2";
import { READ } from "./kankan-eigo-read";
import { GRAM_KWANSEI, SEIJO_KWANSEI, TALK } from "./kankan-eigo-talk";

// 関西学院大学型 英語（関関同立）。全学部日程の傾向を参考にした練習用の形式。
// 確かめたこと（公式）:
//   https://www.kwansei.ac.jp/admissions/assets/2027_guidebook.pdf  （2027年度 一般選抜入学試験要項。全学部日程 2/1・2/2、第Ⅰ時限 英語 10:00〜11:30＝90分）
// 確かめられなかったこと（目安として書く）: 配点、大問の数、解答方式。本番は長文読解が複数題と、文法・語法の空所補充、語句整序、会話文の空所補充が出ることが多い。
// この模試は 大問5題（長文2・文法語法・整序・会話文）にまとめた。英文・設問はすべてこの模試のための書き下ろし（人物の入った話は架空）。

const K = "kwansei-eigo";
type St = [string, string][];

const steps = (s: St) => s.map(([title, body]) => ({ title, body }));

const CHO = "h-eng-skill-chobun";
const V2000 = "h-eng-vocab-2000";
const JUKU = "h-eng-vocab-jukugo";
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

/** 空所補充（文法・語法） */
function fill(id: string, d: 1 | 2 | 3, unit: string, sentence: string, options: string[], why: string[], point: string, st: St): Question {
  return ch(id, d, unit, 30, `空所に入る最も適切なものを選べ。\n${sentence}`, options, 0, why, point, st);
}

/** 語句整序 */
function od(id: string, d: 1 | 2 | 3, unit: string, prompt: string, tokens: string[], point: string, st: St): Question {
  return {
    id,
    type: "B",
    difficulty: d,
    points: 5,
    seconds: 90,
    skill: "思考・判断・表現",
    unit,
    prompt,
    answer: { kind: "order", tokens },
    point,
    steps: steps(st),
  } as Question;
}

function P(n: number, id: string, unit: string, title: string, lead: string, ptitle: string, body: string, pick: number, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:${n}`,
    section: {
      id: `kge-${id}`,
      title,
      lead,
      style: "reading",
      examOnly: true,
      pick,
      material: [{ kind: "passage", lang: "en", title: ptitle, body }],
      questions,
    },
  };
}

function Gs(id: string, unit: string, title: string, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:3`,
    section: { id: `kge-${id}`, title, lead: "次の各問いに答えよ。", style: "mix", examOnly: true, questions },
  };
}

function X(id: string, unit: string, title: string, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:4`,
    section: {
      id: `kge-${id}`,
      title,
      lead: "次の各日本文に合うように、与えられた語句を並べかえて英文を完成させよ。",
      style: "reading",
      examOnly: true,
      pick: 5,
      material: [{ kind: "text", body: "文頭に来る語も小文字にはしていない。語句はそのままの形で用いる。" }],
      questions,
    },
  };
}

// =====================================================================
// 第1問　長文読解（論説文）
// =====================================================================

const L1 = "次の英文を読み、問いに答えよ。";

const T1: ExamPoolSection[] = [
  P(1, "names", CHO, "名前はなぜ忘れやすいか", L1, "Why Names Slip Away",
    `Most of us have had the experience of meeting someone at a party, hearing the person's name, and losing it a few seconds later. We may remember the person's face, where he or she works, and even the story about a lost suitcase, and yet the name is gone. It is tempting to conclude that we have a bad memory. Psychologists, however, suggest that the problem lies ①{{not in us but in names themselves}}.

A well-known experiment makes the point. Two groups of people are shown the same photograph of a man. One group is told that the man is a baker. The other group is told that his name is Baker. Later, both groups are asked what they remember about him. Those who were told his job recall it far more often than those who were told his name, although the word they heard was exactly the same.

Why should this be so? When we hear that someone is a baker, the word brings a whole world with it: the smell of fresh bread, a white apron, early mornings. Each of these images is a ②{{hook}} on which the new fact can hang. A name, on the other hand, is ③{{arbitrary}}. Nothing about a man's face tells us that he should be called Baker rather than Carter or Hill. The word arrives alone, connected to nothing we already know, and so it has nowhere to stay.

This explanation also tells us what to do about the problem. People who are good at remembering names rarely have special brains. What they have is a habit. When they are introduced to someone, they repeat the name aloud, and they quickly ④{{tie}} it to something else, such as a friend with the same name, a picture suggested by its sound, or the place where the meeting happened. In other words, they give the lonely word some company.

There is one more reason for our failures, and it is a less comfortable one. At the moment of introduction, we are often busy thinking about ourselves: what to say next, and how we look. The name is spoken, but we are not really listening. Before we blame our memory, then, we might ask whether the name ever entered it at all.`,
    6,
    [
      ch("lies", 2, CHO, 80, "下線部①が表す内容として最も適切なものを選べ。",
        ["Names are a kind of information that is hard for anyone to remember.", "People with bad memories should stop going to parties.", "Psychologists themselves often forget people's names.", "Our memories become worse when we meet many people."], 0,
        ["正しい。問題は私たちの記憶力ではなく、名前という情報の性質にある、という意味。", "誤り。パーティーに行くなという話はない。", "誤り。心理学者が忘れるという話ではない。", "誤り。多くの人に会うと記憶が悪くなる、とは述べていない。"],
        "not A but B は B に主張がある", [["構文", "{{not in us but in names themselves}}：私たちの側ではなく、名前そのものの側に。"], ["あとの展開", "第3段落で、名前が覚えにくい理由（何ともつながらない）が説明される。"]], { think: true }),
      ch("exp", 2, CHO, 90, "第2段落の実験について、本文の内容に合うものを選べ。",
        ["People remembered the word better when it was given as a job than as a name.", "People remembered the man's name better than his job.", "The two groups were shown photographs of different men.", "Both groups remembered the word equally well."], 0,
        ["正しい。Those who were told his job recall it far more often に合う。", "誤り。逆。仕事として聞いたほうがよく覚えていた。", "誤り。the same photograph とある。", "誤り。差があった（far more often）。"],
        "同じ語でも、仕事か名前かで結果がちがう", [["条件", "写真も語（baker / Baker）も同じ。ちがうのは「仕事」か「名前」かだけ。"], ["結果", "仕事として聞いた人のほうが{{はるかによく}}思い出した。"]], { think: true }),
      ch("hook", 2, V2000, 60, "下線部②の hook は、ここではどのような意味で使われているか。",
        ["something that helps a new fact stay in memory", "a tool used for baking bread", "a mistake that people often make", "a question asked in the experiment"], 0,
        ["正しい。on which the new fact can hang とあり、新しい事実を引っかけておく手がかりのこと。", "誤り。パンを焼く道具ではない。たとえとして使われている。", "誤り。まちがいの意味ではない。", "誤り。実験の質問のことではない。"],
        "たとえの語は、あとの説明で読む", [["文字どおり", "hook は「かぎ・フック」。"], ["ここでは", "{{on which the new fact can hang}}：新しい事実をかけておける所 ＝ 記憶の手がかり。"]]),
      ch("arb", 3, V2000, 60, "下線部③の arbitrary の意味に最も近いものを選べ。",
        ["not based on any natural reason", "easy to pronounce", "very old and traditional", "chosen with great care"], 0,
        ["正しい。直後の Nothing about a man's face tells us … が言いかえ。理由のないつながり、ということ。", "誤り。発音しやすさの話ではない。", "誤り。古さの話ではない。", "誤り。「よく考えて選ばれた」は逆の方向。"],
        "むずかしい語は、次の文が説明している", [["次の文", "顔を見ても、Baker と呼ばれるべき理由は何もない。"], ["意味", "{{arbitrary}}＝必然的な理由のない、任意の。"]]),
      ch("habit", 2, CHO, 80, "第4段落によると、名前をよく覚えている人は何をしているか。",
        ["They say the name aloud and connect it to something they already know.", "They write every name in a notebook after the party.", "They avoid meeting more than a few people at a time.", "They ask people to show them a business card."], 0,
        ["正しい。repeat the name aloud と tie it to something else に合う。", "誤り。ノートに書く話はない。", "誤り。会う人数をへらす話はない。", "誤り。名刺の話はない。"],
        "「習慣」の中身を2つ拾う", [["1つ目", "{{repeat the name aloud}}：声に出してくり返す。"], ["2つ目", "{{tie it to something else}}：友人・音から浮かぶ絵・場所などと結びつける。"]], { think: true }),
      ch("tie", 1, V2000, 45, "下線部④の tie の意味に最も近いものを選べ。",
        ["connect", "forget", "compare", "spell"], 0,
        ["正しい。tie A to B「A を B に結びつける」＝ connect。", "誤り。「忘れる」は逆。", "誤り。「比べる」ではない。", "誤り。「つづる」ではない。"],
        "tie A to B＝A を B に結びつける", [["形", "tie it {{to}} something else。"], ["言いかえ", "最後の文の give the lonely word some company（仲間を与える）も同じ内容。"]]),
      ch("last", 3, CHO, 90, "最終段落の筆者の考えとして最も適切なものを選べ。",
        ["We sometimes fail to remember a name because we did not pay attention to it in the first place.", "We should think carefully about how we look when we meet someone.", "Forgetting a name is always the fault of the person who said it.", "A bad memory cannot be improved by any habit."], 0,
        ["正しい。we are not really listening／whether the name ever entered it at all に合う。", "誤り。自分の見え方を考えていることが、聞いていない原因として挙げられている。", "誤り。相手のせいだとは述べていない。", "誤り。第4段落で習慣によって覚えられると述べている。"],
        "最後の段落は「もう1つの理由」", [["目印", "{{one more reason}}：もう1つの理由。"], ["中身", "紹介のとき、自分のことを考えていて{{聞いていない}}。記憶に入っていないものは思い出せない。"]], { think: true }),
      ch("title", 2, CHO, 70, "本文の主旨として最も適切なものを選べ。",
        ["Names are hard to remember because they are connected to nothing, but habits of attention and association can help.", "People who forget names should see a doctor as soon as possible.", "Jobs are more important than names in modern society.", "Experiments about memory are often unreliable."], 0,
        ["正しい。名前が覚えにくい理由（第3段落）と対策（第4・5段落）をまとめている。", "誤り。医者の話はない。", "誤り。仕事と名前の重要さを比べているのではない。", "誤り。実験が信頼できないとは述べていない。"],
        "主旨は「理由」と「対策」の両方をふくむもの", [["理由", "名前は何ともつながらない。"], ["対策", "くり返す・結びつける・よく聞く。"]], { think: true }),
    ]),

  P(1, "trees", CHO, "街の木と暑さ", L1, "The Work That City Trees Do",
    `On a hot summer afternoon, anyone who walks from a wide, treeless road into a street lined with old trees feels the difference at once. The air under the leaves is cooler, the ground is no longer too hot to touch, and people who were hurrying begin to slow down. For a long time, city planners treated this pleasant effect as ①{{a kind of decoration}}. Trees were planted because they looked nice, and they were among the first things to be cut from a budget when money was short.

That attitude is changing, and the reason is heat. Cities are warmer than the countryside around them. Roads and buildings take in the sun's energy during the day and give it back slowly at night, so that a city may stay hot long after the sun has gone down. As summers grow hotter, this extra warmth is no longer just uncomfortable. For elderly people and for those who work outdoors, it can be ②{{a matter of life and death}}.

Trees fight the heat in two ways. The first is obvious: they give shade, and a surface in the shade takes in far less energy than one in direct sunlight. The second is less visible. A tree draws water up from the soil and releases it into the air through its leaves, and as the water changes into vapor, it carries heat away, much as sweat cools our skin. A large, healthy tree therefore works like an air conditioner that needs no electricity.

It would be a mistake, however, to think that planting is ③{{all there is to it}}. A young tree gives little shade, and it may take twenty or thirty years before it does the work described above. In the meantime it needs water, space for its roots, and protection from cars and construction. Many cities proudly announce the number of trees they plant each year, but the more important number, which is seldom announced, is how many of them are still alive ten years later.

There is also a question of fairness. Studies in several countries have found that wealthy neighborhoods tend to have far more trees than poor ones. The people who can least afford air conditioning are thus often the ones who live on the hottest streets. If trees are no longer decoration but protection, then where they are planted becomes a question that ④{{deserves}} serious public attention.`,
    6,
    [
      ch("deco", 2, CHO, 80, "下線部①のように考えられていた結果、どのようなことが起きていたか。",
        ["Trees were easily removed from city budgets when there was not enough money.", "Trees were planted only in the countryside.", "City planners refused to plant any trees at all.", "People stopped walking on streets with trees."], 0,
        ["正しい。they were among the first things to be cut from a budget when money was short に合う。", "誤り。いなかだけに植えたという話はない。", "誤り。見た目がよいので植えられていた。", "誤り。人が歩かなくなったとは述べていない。"],
        "「かざり」あつかいの結果は同じ段落の最後", [["かざりとは", "looked nice（見た目がよい）から植える、という考え。"], ["結果", "お金が足りないと、{{まっ先に}}けずられた。"]], { think: true }),
      ch("warm", 2, CHO, 80, "第2段落によると、都市が周りの土地より暑いのはなぜか。",
        ["Because roads and buildings store the sun's energy and release it slowly.", "Because cities are closer to the sun than the countryside.", "Because there are too many elderly people in cities.", "Because trees in cities give off heat at night."], 0,
        ["正しい。take in the sun's energy during the day and give it back slowly at night に合う。", "誤り。太陽に近いとは述べていない。", "誤り。高齢者は影響を受ける側で、原因ではない。", "誤り。熱を出すのは道路や建物。"],
        "原因は Roads and buildings の文", [["昼", "道路と建物が太陽のエネルギーを{{ためる}}。"], ["夜", "ゆっくり{{はき出す}}ので、日がしずんでも暑い。"]], { think: true }),
      ch("life", 1, JUKU, 45, "下線部②の意味に最も近いものを選べ。",
        ["extremely serious", "quite enjoyable", "hard to explain", "already solved"], 0,
        ["正しい。a matter of life and death「生死にかかわる問題」＝きわめて重大。", "誤り。楽しいことではない。", "誤り。説明しにくいという意味ではない。", "誤り。解決ずみではない。"],
        "a matter of life and death＝生死にかかわる問題", [["語句", "{{a matter of ～}}：～の問題。"], ["文脈", "no longer just uncomfortable（不快なだけではすまない）と対になっている。"]]),
      ch("two", 2, CHO, 90, "第3段落で述べられている、木が暑さをやわらげる2つ目のはたらきはどれか。",
        ["Water released from the leaves takes heat away as it turns into vapor.", "The leaves reflect sunlight back into the sky.", "The roots cool the soil by storing cold water.", "The branches block the wind from hot roads."], 0,
        ["正しい。releases it into the air through its leaves／it carries heat away に合う。", "誤り。日光をはね返すとは述べていない。", "誤り。根が冷たい水をためる話はない。", "誤り。風をさえぎる話はない。"],
        "The second is … のあとを読む", [["1つ目", "shade（かげ）。"], ["2つ目", "水を吸い上げ、葉から出す。水が{{水蒸気}}になるとき熱をうばう。あせと同じしくみ。"]], { think: true }),
      ch("all", 2, JUKU, 60, "下線部③の意味に最も近いものを選べ。",
        ["the only thing that needs to be done", "the most difficult part of the work", "something everyone already knows", "a plan that will never succeed"], 0,
        ["正しい。that's all there is to it「それだけのこと」。植えさえすればよい、と考えるのはまちがい、という文。", "誤り。いちばんむずかしい部分、という意味ではない。", "誤り。だれもが知っていること、ではない。", "誤り。失敗する計画、ではない。"],
        "all there is to it＝それですべて", [["語句", "{{all there is to it}}：それにかかわることのすべて。"], ["文脈", "あとに「若い木はかげが少ない」「世話がいる」と、植えたあとの話が続く。"]]),
      ch("number", 3, CHO, 90, "第4段落で筆者が「より大切な数字」としているものはどれか。",
        ["the number of planted trees that survive for ten years", "the number of trees planted each year", "the number of cars in the city", "the number of years a tree can live"], 0,
        ["正しい。how many of them are still alive ten years later に合う。", "誤り。これは市が発表する数字で、筆者はそれより大切な数字があると言っている。", "誤り。車の数の話ではない。", "誤り。木の寿命の話ではない。"],
        "the more important number の中身", [["発表される数字", "毎年{{植えた}}本数。"], ["大切な数字", "10年後に{{生きている}}本数。"]], { think: true }),
      ch("fair", 3, CHO, 90, "最終段落の内容に合うものを選べ。",
        ["People with less money often live in areas with fewer trees and more heat.", "Wealthy people usually dislike having trees near their houses.", "Poor neighborhoods have more trees because land is cheap.", "Air conditioning has made trees unnecessary in most cities."], 0,
        ["正しい。wealthy neighborhoods tend to have far more trees than poor ones／the hottest streets に合う。", "誤り。豊かな地域のほうが木が多い。", "誤り。逆。", "誤り。木が不要になったとは述べていない。"],
        "fairness＝公平さ。だれが暑い通りに住むか", [["調査", "豊かな地域ほど木が多い。"], ["帰結", "エアコンを買いにくい人ほど、{{いちばん暑い通り}}に住むことが多い。"]], { think: true }),
      ch("deserve", 1, V2000, 45, "下線部④の deserves の意味に最も近いものを選べ。",
        ["is worth", "avoids", "receives too much", "has lost"], 0,
        ["正しい。deserve ～「～に値する」＝ be worth。", "誤り。「さける」ではない。", "誤り。「受けすぎている」ではない。", "誤り。「失った」ではない。"],
        "deserve＝～に値する", [["語", "{{deserve}} attention：注目に値する。"], ["文脈", "どこに植えるかは、みんなで真剣に考えるべき問題だ。"]]),
    ]),
];

// =====================================================================
// 第2問　長文読解（説明文）
// =====================================================================

const T2: ExamPoolSection[] = [
  P(2, "maps", CHO, "地図はうそをつく", L1, "Every Map Tells a Small Lie",
    `Take an orange, peel it carefully, and try to press the skin flat on a table. It will not lie flat unless you tear it or stretch it. Mapmakers face the same difficulty. The earth is round and a sheet of paper is flat, and there is no way of moving the surface of one onto the other without changing something. Every flat map of the world is therefore, in a small way, ①{{untrue}}.

What a mapmaker can do is choose which kind of truth to keep. One famous method, designed in the sixteenth century for sailors, keeps directions true. On such a map, a ship's captain can draw a straight line between two ports and follow a single compass direction to arrive. For sailing, this was extremely useful. The price, however, was size. In order to keep directions correct, lands far from the equator had to be stretched, and the farther north or south they lay, the more they grew.

The results are familiar to anyone who has looked at a classroom wall map. Greenland appears to be about as large as Africa. In fact, Africa is roughly fourteen times larger. Europe seems to be much bigger than it is, while the lands near the equator look ②{{modest}} by comparison. None of this was intended to deceive. The map simply did the job it was made for, and that job was navigation, not the comparison of areas.

Other maps make a different choice. Some keep areas true, so that every country takes up exactly its fair share of the page. On these maps Africa is suddenly enormous, and many people seeing one for the first time say that it looks "wrong." What they mean, of course, is that it looks unfamiliar. The shapes of the continents are ③{{distorted}} instead, pulled long near the equator and pressed flat near the poles.

The lesson reaches beyond geography. A map is not a photograph of the world but a tool made for a purpose, and every tool is good for some jobs and poor for others. The danger begins only when we forget that a choice was made. Then we start to believe that the picture on the wall is simply the way the world is, when it is really ④{{one answer to one question}}.`,
    6,
    [
      ch("orange", 2, CHO, 80, "第1段落でオレンジの皮の話が出されているのはなぜか。",
        ["To show that a round surface cannot be made flat without changing it.", "To explain how sailors carried food on long voyages.", "To show that oranges and the earth are the same color from space.", "To suggest that maps should be printed on round paper."], 0,
        ["正しい。It will not lie flat unless you tear it or stretch it ／ Mapmakers face the same difficulty に合う。", "誤り。食べ物の話ではない。", "誤り。色の話はない。", "誤り。丸い紙の提案はない。"],
        "たとえの直後の the same difficulty が答え", [["たとえ", "皮は、やぶるかのばすかしないと平らにならない。"], ["対応", "地球（丸い）→ 紙（平ら）も同じ。何かが変わってしまう。"]], { think: true }),
      ch("untrue", 1, V2000, 45, "下線部①の untrue の意味に最も近いものを選べ。",
        ["not accurate", "not useful", "not expensive", "not popular"], 0,
        ["正しい。untrue＝正確ではない。どこかが実際とちがう、ということ。", "誤り。役に立たない、とは言っていない（第2段落で役に立つと述べている）。", "誤り。値段の話ではない。", "誤り。人気の話ではない。"],
        "un- は打ち消し", [["語", "un＋true＝真実でない。"], ["文脈", "in a small way（少しだけ）とあり、まったくのでたらめという意味ではない。"]]),
      ch("price", 2, CHO, 90, "第2段落の The price, however, was size. の説明として最も適切なものを選べ。",
        ["Keeping directions correct made lands far from the equator look larger than they are.", "The map was too large for sailors to carry on a ship.", "Sailors had to pay a lot of money to buy the map.", "The map showed only small islands and ports."], 0,
        ["正しい。lands far from the equator had to be stretched に合う。方位を正しくした代わりに、大きさがくるった。", "誤り。地図そのものの大きさの話ではない。", "誤り。price はお金ではなく「代償」。", "誤り。小さな島だけをのせた話はない。"],
        "price＝代償。何と引きかえにしたか", [["得たもの", "方位が正しい（まっすぐな線で航海できる）。"], ["失ったもの", "{{大きさ}}の正しさ。赤道から遠いほど引きのばされる。"]], { think: true }),
      ch("africa", 2, CHO, 80, "第3段落の内容に合うものを選べ。",
        ["On the wall map, Greenland looks about the same size as Africa, though Africa is far larger.", "Greenland is in fact about fourteen times larger than Africa.", "The mapmaker made Europe look bigger in order to deceive people.", "Lands near the equator look larger than they really are."], 0,
        ["正しい。Greenland appears to be about as large as Africa. In fact, Africa is roughly fourteen times larger. に合う。", "誤り。逆。大きいのはアフリカ。", "誤り。None of this was intended to deceive とある。", "誤り。赤道の近くは、くらべると小さく見える。"],
        "appears（見かけ）と In fact（実際）を分ける", [["見かけ", "グリーンランド ≒ アフリカ。"], ["実際", "アフリカは{{およそ14倍}}。"]], { think: true }),
      ch("modest", 3, V2000, 60, "下線部②の modest は、ここではどのような意味か。",
        ["rather small", "very shy", "quite cheap", "easily seen"], 0,
        ["正しい。大きく見えるヨーロッパとくらべて、ひかえめ＝小さめに見える、という意味。", "誤り。人の性格の「ひかえめ」ではない。", "誤り。値段の話ではない。", "誤り。「見えやすい」ではない。"],
        "多義語は対比で決める", [["対比", "Europe seems to be much bigger … {{while}} … look modest。"], ["意味", "bigger の反対側 ＝ 小さめ。"]]),
      ch("wrong", 3, CHO, 90, "第4段落で、面積の正しい地図を見た人が \"wrong\" と言うことについて、筆者はどう述べているか。",
        ["They really mean that the map is different from the one they are used to.", "They are right, because the areas on the map are not correct.", "They are angry because Africa has been made too small.", "They have never seen any map of the world before."], 0,
        ["正しい。What they mean, of course, is that it looks unfamiliar に合う。", "誤り。面積は正しい地図。", "誤り。アフリカはとても大きく見える。", "誤り。見なれた地図があるからこそ、ちがって見える。"],
        "What they mean is … が筆者の読み", [["人々のことば", "\"wrong\"（まちがっている）。"], ["筆者の読み", "{{unfamiliar}}（見なれない）というだけのこと。"]], { think: true }),
      ch("dist", 2, V2000, 60, "下線部③の distorted の意味に最も近いものを選べ。",
        ["changed out of their true shape", "painted in bright colors", "removed from the map", "measured very carefully"], 0,
        ["正しい。直後の pulled long … pressed flat（引きのばされ、おしつぶされる）が説明。形がゆがむこと。", "誤り。色の話ではない。", "誤り。地図から消されるのではない。", "誤り。「ていねいに測る」ではない。"],
        "直後の分詞が言いかえ", [["直後", "{{pulled long}} near the equator and {{pressed flat}} near the poles。"], ["意味", "distort＝ゆがめる。面積を守ると、こんどは形がくるう。"]]),
      ch("answer", 3, CHO, 90, "下線部④が表す内容として最も適切なものを選べ。",
        ["A map is made for a particular purpose and shows the world in only one of many possible ways.", "A map gives the final answer to every question about the world.", "Each country should make only one map of the world.", "Students should answer one question about maps in class."], 0,
        ["正しい。a tool made for a purpose／a choice was made に合う。1つの目的のための、1つの見せ方ということ。", "誤り。逆。すべての問いに答えるものではない。", "誤り。国ごとに1つ、という話ではない。", "誤り。授業の話ではない。"],
        "question＝目的、answer＝その目的のための地図", [["前の文", "地図は写真ではなく、{{目的のための道具}}。"], ["言いかえ", "1つの問い（何を正しく保つか）への、1つの答え。"]], { think: true }),
    ]),

  P(2, "sleep", CHO, "10代の体内時計", L1, "The Teenage Clock",
    `Parents have long complained that teenagers stay up too late and cannot get out of bed in the morning. The usual explanation is laziness, or too much time spent looking at a screen. Researchers who study sleep, however, have reached ①{{a rather different conclusion}}. A large part of the problem, they say, is not a matter of attitude at all. It is a matter of biology.

Each of us has an internal clock that tells the body when to feel sleepy and when to wake. During the teenage years, this clock shifts later. A fourteen-year-old who used to feel tired at nine in the evening may, two years later, feel wide awake until eleven or twelve, without having decided anything. The change appears in young people in many different countries and cultures, which suggests that it is ②{{not simply a product of modern habits}}.

The trouble is that the school day has not moved with the clock. A student who cannot fall asleep before midnight and must get up at six is sleeping for only six hours, at an age when the body is thought to need eight to ten. The loss ③{{adds up}}. By the end of the week, many teenagers are carrying a "sleep debt" of several hours, and they try to pay it back by sleeping until noon on Sunday, which pushes the clock even later.

Some schools have tried an experiment: starting the first class an hour or so later. The fear was that students would simply go to bed later still and gain nothing. In many of the schools that have reported results, this did not happen. Bedtimes stayed about the same, students slept longer, and teachers noticed that fewer of them were absent or fell asleep in the first lesson.

A later start is not easy to arrange. Bus timetables, club activities, and parents' working hours all depend on the school day, and ④{{moving one piece means moving the others}}. Nor does biology excuse everything; bright screens late at night do make it harder to fall asleep. Still, the research offers adults a useful reminder. The teenager who cannot wake up at six is not necessarily being difficult. He or she may simply be living in a different time zone from the rest of the house.`,
    6,
    [
      ch("concl", 2, CHO, 80, "下線部①の内容として最も適切なものを選べ。",
        ["Teenagers' late sleeping is largely caused by changes in their bodies.", "Teenagers sleep late mainly because they are lazy.", "Parents should take screens away from teenagers.", "Teenagers need less sleep than adults do."], 0,
        ["正しい。not a matter of attitude at all. It is a matter of biology. に合う。", "誤り。これは「ふつうの説明」で、研究者の結論ではない。", "誤り。画面を取り上げよという結論ではない。", "誤り。第3段落では8〜10時間必要とされている。"],
        "ふつうの説明と、研究者の結論を分ける", [["ふつうの説明", "なまけ・画面の見すぎ。"], ["研究者", "{{attitude}}（心がまえ）ではなく {{biology}}（体のしくみ）。"]], { think: true }),
      ch("shift", 2, CHO, 80, "第2段落によると、10代の体内時計には何が起こるか。",
        ["It moves later, so that teenagers feel sleepy later at night.", "It stops working for about two years.", "It moves earlier, so that teenagers wake up before sunrise.", "It becomes the same as that of a small child."], 0,
        ["正しい。this clock shifts later に合う。", "誤り。止まるとは述べていない。", "誤り。逆。", "誤り。小さな子と同じになるのではない。"],
        "shifts later＝おそい方へずれる", [["例", "9時にねむかった14歳が、2年後は11〜12時まで目がさえている。"], ["ポイント", "{{without having decided anything}}：自分で決めたわけではない。"]]),
      ch("product", 3, CHO, 90, "下線部②のように筆者が考える根拠は何か。",
        ["The same change is seen in young people in many countries and cultures.", "Teenagers in the past did not have any clocks.", "Modern habits are the same all over the world.", "Researchers have studied only one country."], 0,
        ["正しい。The change appears in young people in many different countries and cultures に合う。", "誤り。時計のない時代の話はない。", "誤り。習慣が世界中で同じだとは述べていない。", "誤り。多くの国で見られる、とある。"],
        "which suggests that … の前が根拠", [["根拠", "国や文化がちがっても同じ変化が見られる。"], ["結論", "だから、いまの生活習慣{{だけ}}のせいではない。"]], { think: true }),
      ch("adds", 1, JUKU, 45, "下線部③の adds up の意味に最も近いものを選べ。",
        ["becomes larger little by little", "disappears quickly", "is easy to understand", "is counted by teachers"], 0,
        ["正しい。add up「積み重なる」。毎日の不足が週末には数時間になる。", "誤り。消えるのではない。", "誤り。「わかりやすい」ではない。", "誤り。先生が数える話ではない。"],
        "add up＝積み重なる", [["語句", "{{add up}}：足していくと大きな量になる。"], ["次の文", "週の終わりには数時間の sleep debt（すいみんの借り）。"]]),
      ch("sunday", 3, CHO, 90, "第3段落によると、日曜日に昼までねることにはどのような問題があるか。",
        ["It moves the internal clock even later.", "It makes teenagers forget what they learned.", "It causes parents to complain to the school.", "It reduces the sleep that the body needs."], 0,
        ["正しい。which pushes the clock even later に合う。", "誤り。学んだことを忘れる話はない。", "誤り。学校への苦情の話はない。", "誤り。必要なすいみん時間がへるとは述べていない。"],
        "which は前の内容全体を受ける", [["前の内容", "日曜の昼までねて借りを返そうとする。"], ["結果", "体内時計が{{さらにおそく}}なる。"]], { think: true }),
      ch("later", 2, CHO, 90, "第4段落の、始業をおそくした学校の結果として本文に合うものを選べ。",
        ["Students went to bed at about the same time and slept longer.", "Students went to bed much later and slept less.", "More students were absent from the first lesson.", "Teachers found no difference at all."], 0,
        ["正しい。Bedtimes stayed about the same, students slept longer に合う。", "誤り。これは心配されていたことで、多くの学校では起こらなかった。", "誤り。欠席はへった。", "誤り。先生はちがいに気づいた。"],
        "心配（fear）と結果（did not happen）を分ける", [["心配", "ねる時刻がさらにおそくなるだけでは。"], ["結果", "ねる時刻は同じ、すいみんは{{長く}}、欠席や居ねむりは{{少なく}}。"]], { think: true }),
      ch("piece", 2, CHO, 80, "下線部④が表す内容として最も適切なものを選べ。",
        ["Changing the school's starting time requires changing many other schedules as well.", "Students must move from one classroom to another.", "Schools should move to a different part of the town.", "Parents must change their jobs when their children enter school."], 0,
        ["正しい。Bus timetables, club activities, and parents' working hours all depend on the school day に合う。", "誤り。教室の移動の話ではない。", "誤り。学校の場所の話ではない。", "誤り。仕事を変える話ではない。"],
        "one piece と the others が何を指すか", [["one piece", "始業の時刻。"], ["the others", "バスの時刻・部活動・保護者の仕事の時間。"]], { think: true }),
      ch("zone", 3, CHO, 90, "最終文の living in a different time zone は、何をたとえているか。",
        ["The teenager's body clock runs later than that of the rest of the family.", "The teenager wants to study in a foreign country.", "The teenager's room is far from the rest of the house.", "The teenager often travels during the night."], 0,
        ["正しい。体内時計が家族よりおそくずれていることを、時差にたとえている。", "誤り。留学の話ではない。", "誤り。部屋の場所の話ではない。", "誤り。旅行の話ではない。"],
        "time zone＝時間帯。時差のたとえ", [["本文の主題", "10代の体内時計は{{おそい方}}へずれる。"], ["たとえ", "同じ家にいても、体は別の時間帯で動いている。"]], { think: true }),
    ]),
];

// =====================================================================
// 第3問　文法・語法（空所補充）
// =====================================================================

const T3: ExamPoolSection[] = [
  Gs("gram-a", G("jisei"), "時制・助動詞・準動詞", [
    fill("by", 2, G("kanryo"), "By the time we reached the station, the last train (　　).", ["had already left", "has already left", "already leaves", "would already leave"],
      ["正しい。過去（reached）より前に完了したことは過去完了 had left。", "誤り。現在完了は過去の一時点より前のことには使えない。", "誤り。現在形は合わない。", "誤り。「出るだろう」では意味が通らない。"],
      "By the time S 過去, S had p.p.", [["時の基準", "reached（過去）。"], ["それより前", "{{had already left}}（過去完了）。"]]),
    fill("since", 1, G("kanryo"), "My grandparents (　　) in Kobe since they got married.", ["have lived", "live", "are living", "lived"],
      ["正しい。since ～（～以来）は現在完了の継続。", "誤り。現在形は since と使わない。", "誤り。現在進行形は since と使わない。", "誤り。過去形は「いまも住んでいる」を表せない。"],
      "since＋過去の時点 → 現在完了", [["目印", "{{since}} they got married。"], ["形", "have lived：結婚してからずっと住んでいる。"]]),
    fill("should", 2, G("jodoshi"), "You (　　) me earlier. I could have helped you with the report.", ["should have told", "must have told", "should tell", "had to tell"],
      ["正しい。should have p.p.「～すべきだったのに（しなかった）」。", "誤り。must have p.p. は「～したにちがいない」。", "誤り。should tell は今後のことで earlier と合わない。", "誤り。had to tell「言わなければならなかった」では、あとの文と合わない。"],
      "should have p.p.＝～すべきだったのに", [["あとの文", "could have helped：手伝えたのに（実際は手伝えなかった）。"], ["形", "{{should have told}}：言ってくれればよかったのに。"]]),
    fill("used", 2, G("jodoshi"), "There (　　) a small bookstore on this corner, but it closed five years ago.", ["used to be", "was used to be", "would be", "is used to being"],
      ["正しい。used to be「以前は～があった（いまはない）」。", "誤り。was used to be という形はない。", "誤り。would は過去の状態（be）には使わない。", "誤り。be used to ～ing は「～に慣れている」。"],
      "used to＋原形＝以前は～だった", [["状態", "be は状態 → would ではなく {{used to}}。"], ["文脈", "but it closed：いまはない。"]]),
    fill("worth", 2, G("domeishi"), "This museum is well worth (　　) if you are interested in local history.", ["visiting", "to visit", "visit", "visited"],
      ["正しい。be worth ～ing「～する価値がある」。", "誤り。worth のあとに to 不定詞は来ない。", "誤り。原形は来ない。", "誤り。過去分詞は来ない。"],
      "be worth ～ing", [["語法", "worth は前置詞のように働き、あとは{{動名詞}}。"], ["意味", "たずねる価値が十分にある。"]]),
    fill("remember", 2, G("domeishi"), "I clearly remember (　　) the door when I left, but it was open when I came back.", ["locking", "to lock", "lock", "to have locked"],
      ["正しい。remember ～ing「～したことを覚えている」。", "誤り。remember to do は「忘れずに～する」。", "誤り。原形は来ない。", "誤り。to have locked は使わない。過去のことは動名詞で表す。"],
      "remember ～ing（過去）／remember to do（これから）", [["文脈", "出かけるときにかぎをかけた＝{{過去}}のこと。"], ["形", "remember {{locking}}。"]]),
    fill("made", 2, G("futeishi"), "The coach made the players (　　) around the field three times.", ["run", "to run", "running", "ran"],
      ["正しい。使役 make＋人＋原形。", "誤り。make は to をとらない。", "誤り。～ing はとらない。", "誤り。過去形は来ない。"],
      "make 人 原形＝人に～させる", [["使役動詞", "make / have / let は{{原形}}。"], ["比べる", "get 人 to do は to が要る。"]]),
    fill("seen", 3, G("bunshi"), "(　　) from the top of the tower, the cars on the street looked like toys.", ["Seen", "Seeing", "To see", "Having seen"],
      ["正しい。主語 the cars は「見られる」側なので過去分詞 Seen。", "誤り。Seeing だと車が見ることになる。", "誤り。目的を表す to 不定詞では意味が通らない。", "誤り。Having seen も車が見たことになる。"],
      "分詞構文は、文の主語との関係で決める", [["主語", "the cars。"], ["関係", "車は{{見られる}} → 受け身 → Seen。"]]),
    fill("with", 3, G("bunshikobun"), "She sat on the bench with her eyes (　　), listening to the birds.", ["closed", "closing", "close", "to close"],
      ["正しい。with＋名詞＋過去分詞。目は「閉じられる」。", "誤り。closing だと目が何かを閉じることになる。", "誤り。原形は来ない。", "誤り。to 不定詞は来ない。"],
      "with O＋分詞（付帯状況）", [["O と分詞", "her eyes は{{閉じられている}} → closed。"], ["比べる", "with tears running（なみだが流れる）は能動。"]]),
    fill("until", 2, G("setsuzokushi"), "Please wait here until the meeting (　　).", ["is over", "will be over", "was over", "would be over"],
      ["正しい。時を表す副詞節の中では、未来のことも現在形。", "誤り。until 節の中で will は使わない。", "誤り。過去形は合わない。", "誤り。would は合わない。"],
      "時・条件の副詞節は現在形", [["接続詞", "{{until}}：時の副詞節。"], ["形", "未来のことでも is。"]]),
  ]),
  Gs("gram-b", G("kandai"), "関係詞・比較・仮定法・語法", [
    fill("which", 2, G("kandai"), "This is the house (　　) the poet spent his childhood.", ["in which", "which", "that", "what"],
      ["正しい。spent his childhood in the house。前置詞＋関係代名詞。", "誤り。which だけだと in が足りない。", "誤り。that も in が足りない。", "誤り。what は先行詞をとらない。"],
      "元の文にもどして前置詞を確かめる", [["元の文", "The poet spent his childhood {{in}} the house。"], ["形", "in which（＝where）。"]]),
    fill("what", 2, G("kandai"), "(　　) surprised me most was how quiet the city was at night.", ["What", "That", "Which", "It"],
      ["正しい。What ～ は「～すること・もの」。先行詞をふくむ関係代名詞。", "誤り。That 節は完全な文が続く。ここは主語がない。", "誤り。Which は先行詞が要る。", "誤り。It では was が2つあって文にならない。"],
      "what＝the thing which", [["あとの形", "surprised me most：主語が欠けている。"], ["what", "「私をいちばんおどろかせたこと」。"]]),
    fill("whose", 2, G("kandai"), "I have a friend (　　) father runs a small hotel in Nagano.", ["whose", "who", "whom", "that"],
      ["正しい。friend's father の関係。所有格 whose。", "誤り。who だと father の前に所有格がなくなる。", "誤り。whom は目的格。", "誤り。that に所有格の用法はない。"],
      "あとに無冠詞の名詞 → whose", [["関係", "a friend ＋ his father。"], ["形", "{{whose}} father。"]]),
    fill("twice", 2, G("hikaku"), "The new stadium is (　　) the old one.", ["twice as large as", "as twice large as", "twice larger as", "as large twice as"],
      ["正しい。倍数＋as 原級 as。", "誤り。twice は as の前。", "誤り。larger と as は合わない。", "誤り。語順がちがう。"],
      "倍数表現：X times as ～ as", [["語順", "{{twice}} as large as。"], ["意味", "2倍の大きさ。"]]),
    fill("less", 3, G("hikaku"), "He is not a singer, still (　　) an actor.", ["less", "more", "better", "worse"],
      ["正しい。否定文＋still less ～「まして～ではない」。", "誤り。still more は肯定文のあと。", "誤り。better は使わない。", "誤り。worse は使わない。"],
      "否定文, still less ～＝まして～ない", [["前の文", "not a singer（否定）。"], ["形", "{{still less}} an actor：まして俳優ではない。"]]),
    fill("had", 2, G("kateiho"), "If I (　　) the truth then, I would have acted differently.", ["had known", "knew", "have known", "would know"],
      ["正しい。仮定法過去完了。If S had p.p., S would have p.p.。", "誤り。knew は現在の事実に反する仮定。", "誤り。現在完了は使わない。", "誤り。if 節に would は入れない。"],
      "過去の事実に反する仮定＝had p.p.", [["主節", "would have acted。"], ["if 節", "{{had known}}。"]]),
    fill("wish", 2, G("kateiho"), "I wish I (　　) speak French as well as you do.", ["could", "can", "will", "am able to"],
      ["正しい。I wish＋仮定法過去。実際は話せない。", "誤り。wish のあとは直説法の現在形を使わない。", "誤り。will は使わない。", "誤り。現在形は使わない。"],
      "I wish＋過去形（仮定法）", [["事実", "話せない。"], ["願い", "{{could}} speak：話せたらなあ。"]]),
    fill("without", 3, G("kateiho"), "(　　) your advice, I would have made a serious mistake.", ["Without", "Unless", "Except", "If not"],
      ["正しい。Without ～「～がなかったら」。仮定法の条件を表す。", "誤り。Unless は接続詞で、名詞だけを続けられない。", "誤り。Except は「～を除いて」で条件にならない。", "誤り。If not のあとに名詞だけは続かない。"],
      "Without ～＝If it had not been for ～", [["主節", "would have made：仮定法過去完了。"], ["条件", "{{Without}} your advice：あなたの助言がなかったら。"]]),
    fill("matter", 2, G("setsuzokushi"), "(　　) hard he tried, he could not open the old box.", ["However", "Whatever", "Whenever", "Whichever"],
      ["正しい。However＋形容詞・副詞＋S V「どんなに～しても」。", "誤り。Whatever は名詞の働き。hard を続けられない。", "誤り。Whenever は「いつ～しても」。", "誤り。Whichever は「どちらを～しても」。"],
      "However＋副詞＋S V", [["直後", "hard（副詞）。"], ["形", "{{However hard}} he tried＝No matter how hard …。"]]),
    fill("prevent", 2, G("zenchishi"), "The heavy snow prevented us (　　) leaving the village.", ["from", "of", "to", "for"],
      ["正しい。prevent O from ～ing「O が～するのをさまたげる」。", "誤り。of は使わない（rob A of B は別の形）。", "誤り。to は使わない。", "誤り。for は使わない。"],
      "prevent / keep / stop O from ～ing", [["語法", "prevent 人 {{from}} ～ing。"], ["意味", "大雪で村を出られなかった。"]]),
  ]),
];

// =====================================================================
// 第4問　語句整序
// =====================================================================

const T4: ExamPoolSection[] = [
  X("seijo-a", G("futeishi"), "語句整序（1）", [
    od("kind", 1, G("futeishi"), "「道を教えてくださって、ご親切にありがとうございます。」", ["It", "is", "kind", "of you", "to show", "me", "the way"],
      "It is 性質の形容詞 of 人 to do", [["形式主語", "{{It}} is kind …。"], ["of 人", "人の性質（kind）には for ではなく {{of}}。"]]),
    od("enough", 2, G("futeishi"), "「彼は親切にも駅まで私を車で送ってくれた。」", ["He", "was", "kind", "enough", "to drive", "me", "to the station"],
      "形容詞 enough to do", [["語順", "kind {{enough}}：enough は形容詞のあと。"], ["意味", "～するほど親切だった＝親切にも～してくれた。"]]),
    od("takes", 2, G("bunkei"), "「この仕事を終えるのに、私は3時間かかった。」", ["It", "took", "me", "three hours", "to finish", "this work"],
      "It takes 人 時間 to do", [["形式主語", "{{It}} took …。"], ["語順", "took {{me}} {{three hours}}：人 → 時間。"]]),
    od("help", 2, G("domeishi"), "「その知らせを聞いて、私は笑わずにはいられなかった。」", ["I", "could not", "help", "laughing", "when", "I heard", "the news"],
      "cannot help ～ing＝～せずにはいられない", [["語法", "cannot help のあとは{{動名詞}}。"], ["後半", "when I heard the news。"]]),
    od("found", 2, G("bunkei"), "「私は、その問題を1人で解くのはむずかしいとわかった。」", ["I", "found", "it", "difficult", "to solve", "the problem", "alone"],
      "find it 形容詞 to do（形式目的語）", [["形式目的語", "found {{it}} difficult。"], ["本当の目的語", "{{to solve}} the problem alone。"]]),
    od("soon", 3, G("tokushu"), "「家に着くとすぐに、雨が降りはじめた。」", ["No sooner", "had", "I", "reached", "home", "than", "it began to rain"],
      "No sooner had S p.p. than S 過去", [["倒置", "否定語 No sooner が前 → {{had I}} reached。"], ["than", "than のあとは過去形。"]]),
  ]),
  X("seijo-b", G("kandai"), "語句整序（2）", [
    od("reason", 2, G("kandai"), "「これが、私がその申し出をことわった理由です。」", ["This", "is", "the reason", "why", "I", "turned down", "the offer"],
      "the reason why S V", [["関係副詞", "the reason {{why}} …。"], ["熟語", "turn down＝ことわる。"]]),
    od("all", 2, G("kandai"), "「あなたは、ここに名前を書くだけでよい。」", ["All", "you", "have to do", "is", "write", "your name", "here"],
      "All you have to do is (to) do", [["主語", "{{All}} you have to do：あなたがしなければならないすべて。"], ["補語", "is のあとは原形でよい。"]]),
    od("more", 2, G("hikaku"), "「本を読めば読むほど、知りたいことがふえる。」", ["The more", "books", "you read,", "the more", "you", "want", "to know"],
      "The 比較級 S V, the 比較級 S V", [["前半", "{{The more books}} you read。"], ["後半", "{{the more}} you want to know。"]]),
    od("were", 3, G("kateiho"), "「もし水がなければ、どんな生き物も生きられないだろう。」", ["If", "it", "were not", "for water,", "no living thing", "could", "survive"],
      "If it were not for ～＝～がなければ", [["決まった形", "{{If it were not for}} ～。"], ["主節", "could survive（仮定法過去）。"]]),
    od("said", 2, G("judo"), "「その寺は、600年前に建てられたと言われている。」", ["The temple", "is", "said", "to have been", "built", "six hundred years", "ago"],
      "S is said to have p.p.", [["受け身", "The temple {{is said}} …。"], ["時のずれ", "建てられたのは前 → {{to have been built}}。"]]),
    od("mind", 2, G("domeishi"), "「窓を開けてもかまいませんか。」", ["Would", "you", "mind", "my", "opening", "the window"],
      "Would you mind my ～ing?", [["語法", "mind のあとは{{動名詞}}。"], ["意味上の主語", "{{my}} opening：私が開けること。"]]),
  ]),
];

// =====================================================================
// 第5問　会話文（空所補充）
// =====================================================================

const L5 = "次の対話文を読み、空所に入る最も適切なものを選べ。また、対話の内容に関する問いに答えよ。";

const bl = (id: string, d: 1 | 2 | 3, no: string, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, KAIWA, 45, `空所（${no}）に入る最も適切なものを選べ。`, options, 0, why, point, st, { think: true });

const T5: ExamPoolSection[] = [
  P(5, "library", KAIWA, "図書館のカウンターで", L5, "At the Library Desk",
    `Student: Excuse me. I'm looking for a book on the history of tea, but I can't find it on the shelf.
Librarian: Let me check. Do you have the title?
Student: ( 1 ) It's called "Leaves across the Sea."
Librarian: I see. The computer says we have one copy, but it's checked out at the moment.
Student: Oh, no. ( 2 )
Librarian: It's due back next Tuesday. Would you like me to put a hold on it for you?
Student: Yes, please. ( 3 )
Librarian: We'll send you an e-mail as soon as it's returned. You'll have three days to pick it up.
Student: That's perfect. By the way, is there anything else on the same subject?
Librarian: ( 4 ) There are several books on the history of trade on the second floor. Some of them have chapters on tea.
Student: Great. I'll take a look while I'm here.
Librarian: ( 5 ) The second floor closes thirty minutes earlier than the rest of the building.
Student: Thanks for telling me. I'll go right now.`,
    6,
    [
      bl("b1", 1, "1", ["Yes, I wrote it down.", "No, I've already read it.", "Yes, I'd like to return it.", "No, it's not mine."],
        ["正しい。題名があるかと聞かれ、次に題名を言っている。", "誤り。もう読んだ本をさがすのは合わない。", "誤り。返す話ではない。", "誤り。だれの本かは聞かれていない。"],
        "次の発言とつながるものを選ぶ", [["質問", "Do you have the title?"], ["次の発言", "It's called …：題名を答えている → Yes。"]]),
      bl("b2", 2, "2", ["When will it be available?", "Where did you buy it?", "How much does it cost?", "Who wrote the book?"],
        ["正しい。司書が「火曜日に返ってくる」と答えている。", "誤り。買った場所は答えと合わない。", "誤り。値段の話ではない。", "誤り。著者は答えと合わない。"],
        "答えから質問を決める", [["答え", "It's due back next Tuesday."], ["質問", "いつ借りられるか。"]]),
      bl("b3", 2, "3", ["How will I know when it comes in?", "How long can I keep it?", "Can I pay by card?", "Do I have to come every day?"],
        ["正しい。司書が「返ってきたらメールを送る」と答えている。", "誤り。借りられる期間の答えではない（3日は受け取りの期限）。", "誤り。支払いの話はない。", "誤り。毎日来る話ではない。"],
        "send you an e-mail に合う質問", [["答え", "We'll send you an e-mail as soon as it's returned."], ["質問", "返ってきたことを、どうやって知るか。"]]),
      bl("b4", 2, "4", ["Not exactly, but something close.", "No, we have nothing at all.", "Yes, it's the same book.", "I'm afraid I'm new here."],
        ["正しい。茶そのものの本ではないが、貿易の歴史の本に茶の章がある。", "誤り。あとで本をしょうかいしている。", "誤り。同じ本ではない。", "誤り。あとでくわしく案内している。"],
        "あとの説明と合うものを選ぶ", [["あとの説明", "貿易の歴史の本。茶の章があるものもある。"], ["つまり", "ぴったりではないが、近いものがある。"]]),
      bl("b5", 3, "5", ["You'd better hurry, then.", "Take your time, then.", "You can come back tomorrow night.", "Please be quiet up there."],
        ["正しい。2階は早く閉まるので、急いだほうがよい。", "誤り。「ごゆっくり」は、早く閉まる話と合わない。", "誤り。あしたの夜の話はない。", "誤り。静かにする話は、あとの説明と合わない。"],
        "あとの理由と合う助言", [["理由", "2階は30分早く閉まる。"], ["学生の返事", "I'll go right now. → 急ぐ。"]]),
      ch("lib", 2, KAIWA, 60, "対話の内容に合うものを選べ。",
        ["The student will be told by e-mail when the book is returned.", "The student can borrow the book today.", "The library does not have the book the student wants.", "The second floor is open later than the other floors."], 0,
        ["正しい。We'll send you an e-mail as soon as it's returned に合う。", "誤り。貸し出し中で、きょうは借りられない。", "誤り。1冊あるが貸し出し中。", "誤り。逆。2階は30分早く閉まる。"],
        "「ない」と「貸し出し中」を分ける", [["本", "we have one copy, but it's checked out。"], ["知らせ", "返ってきたらメール。"]], { think: true }),
    ]),

  P(5, "club", KAIWA, "新入生歓迎のしたく", L5, "Planning the Welcome Event",
    `Emma: Hi, Daiki. Do you have a minute? I'd like to talk about the welcome event for new members.
Daiki: Sure. ( 1 )
Emma: Next Friday, after the fourth class. The problem is the room. The one we usually use is being repaired.
Daiki: That's a pity. ( 2 )
Emma: I already did. They said the music room is free, but only until six.
Daiki: Six should be fine if we start on time. How many people are coming?
Emma: ( 3 ) About twenty have signed up so far, but a few more may join.
Daiki: Then we'd better buy drinks for twenty-five, just in case.
Emma: Good idea. Could you take care of that?
Daiki: ( 4 ) I pass the supermarket on my way to school anyway.
Emma: Thanks. I'll make a poster tonight and put it up tomorrow morning.
Daiki: ( 5 ) I'm free after dinner, and I'm not bad at drawing.
Emma: That would be a great help. Let's meet online at eight.`,
    6,
    [
      bl("c1", 1, "1", ["When is it going to be held?", "Why was it canceled?", "Who told you about it?", "How was the event?"],
        ["正しい。Emma が「来週の金曜」と答えている。", "誤り。中止にはなっていない。", "誤り。だれから聞いたかの答えではない。", "誤り。まだ開かれていない。"],
        "答えの「いつ」に合わせる", [["答え", "Next Friday, after the fourth class."], ["質問", "いつ開くか。"]]),
      bl("c2", 2, "2", ["Why don't you ask the office about another room?", "Why don't we repair it ourselves?", "Shall we cancel the event, then?", "Did you break something in the room?"],
        ["正しい。Emma が「もう聞いた。音楽室が空いている」と答えている。", "誤り。自分たちで直す話は、返事と合わない。", "誤り。中止の話ではない。", "誤り。こわした話ではない。"],
        "I already did. の did が何を指すか", [["返事", "I already did. They said the music room is free。"], ["did", "＝ asked the office。"]]),
      bl("c3", 2, "3", ["It's hard to say exactly.", "Nobody is interested.", "Exactly twenty-five people.", "I haven't asked anyone yet."],
        ["正しい。「いまは約20人、もう少しふえるかも」と続く。はっきりとは言えない。", "誤り。約20人が申しこんでいる。", "誤り。25は飲み物の数で、人数は約20。", "誤り。すでに申しこみを受けている。"],
        "あとの説明と合うものを選ぶ", [["あとの説明", "About twenty … but a few more may join。"], ["つまり", "正確にはまだわからない。"]]),
      bl("c4", 1, "4", ["No problem.", "I'm afraid I can't.", "It's none of my business.", "I'd rather not."],
        ["正しい。あとで「どうせスーパーの前を通る」と言っている。引き受けている。", "誤り。ことわると、あとの文と合わない。", "誤り。「私には関係ない」は合わない。", "誤り。「やりたくない」は合わない。"],
        "あとの理由が、引き受けの理由", [["たのみ", "Could you take care of that?"], ["理由", "I pass the supermarket … anyway. → 引き受ける。"]]),
      bl("c5", 3, "5", ["Do you want me to give you a hand?", "Do you want me to stay away?", "Have you finished it already?", "Shall I take it down tomorrow?"],
        ["正しい。「夕食のあとは空いている。絵は苦手ではない」と続き、Emma が「助かる」と答えている。", "誤り。「はなれていようか」は合わない。", "誤り。まだ作っていない。", "誤り。はがす話ではない。"],
        "give 人 a hand＝手伝う", [["あとの文", "I'm free after dinner, and I'm not bad at drawing."], ["Emma", "That would be a great help. → 手伝いの申し出。"]]),
      ch("club", 2, KAIWA, 60, "対話の内容に合うものを選べ。",
        ["The event will be held in the music room, which they can use until six.", "The event has been moved to the following month.", "Daiki will make the poster alone.", "Emma will buy the drinks on her way to school."], 0,
        ["正しい。the music room is free, but only until six に合う。", "誤り。来週の金曜に開く。", "誤り。ポスターは Emma が作り、Daiki が手伝う。", "誤り。飲み物を買うのは Daiki。"],
        "だれが何をするかを整理する", [["Emma", "ポスターを作る。"], ["Daiki", "飲み物を買う。ポスターも手伝う。"]], { think: true }),
    ]),
];

export const U_KWANSEI_EIGO: UnivExam = {
  key: K,
  univ: "関西学院大学",
  kamoku: "英語",
  tier: "関関同立",
  order: 201,
  basis: "全学部日程の傾向を参考（90分は2027年度の入学試験要項で確認。配点と大問の数は目安で、本番は長文読解がもう1題多いことが多い）",
  format: "大問5題・90分・すべて選択式。長文2題、文法・語法の空所補充、語句整序、会話文の空所補充。",
  minutes: 90,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　長文読解（論説文）", lead: L1, count: [5, 6], mix: [0.2, 0.5, 0.3], points: 55, prefer: "material", poolTag: `${K}:1` },
    { title: "第2問　長文読解（説明文）", lead: L1, count: [5, 6], mix: [0.2, 0.5, 0.3], points: 55, prefer: "material", poolTag: `${K}:2` },
    { title: "第3問　文法・語法（空所補充）", lead: "次の各問いに答えよ。", count: [8, 10], mix: [0.2, 0.5, 0.3], points: 30, prefer: "single", poolTag: `${K}:3` },
    { title: "第4問　語句整序", lead: "次の各日本文に合うように、語句を並べかえよ。", count: [4, 5], mix: [0.2, 0.5, 0.3], points: 30, prefer: "material", poolTag: `${K}:4` },
    { title: "第5問　会話文（空所補充）", lead: L5, count: [6, 6], mix: [0.2, 0.5, 0.3], points: 30, prefer: "material", poolTag: `${K}:5` },
  ],
  pool: [...T1, ...T2, ...T3, ...T4, ...T5, ...pickUniv([...READ, ...TALK, ...TALK_2], K), ...GRAM_KWANSEI, ...SEIJO_KWANSEI],
};
