import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { pickUniv } from "./kankan-eigo-kit";
import { TALK_2 } from "./kankan-eigo-talk-2";
import { READ } from "./kankan-eigo-read";
import { READ_2 } from "./kankan-eigo-read-2";
import { GRAM_RITSUMEI, TALK } from "./kankan-eigo-talk";
import { TASU_GRAM_RITSUMEI } from "./eigo-tasu-2027";

// 立命館大学型 英語（関関同立）。全学統一方式（文系）の傾向を参考にした練習用の形式。
// 確かめたこと（公式）:
//   https://admission.ritsumei.ac.jp/assets/file/2027/admission/general/guidelines/guidelines-02.pdf  （2027年度 一般選抜入学試験要項。全学統一方式（文系）：英語 80分・120点、国語 80分・100点、選択科目 80分・100点。学部・学域により英語150点）
//   https://admission.ritsumei.ac.jp/assets/file/2027/application/guide/04-19.pdf  （試験日・試験地・学部がちがっても、出題形式・問題傾向は統一しているという説明）
// 確かめられなかったこと（目安として書く）: 大問の数、大問ごとの配点、解答方式（公式の資料に記載がない）。
// この模試は 大問5題（長文2・会話文・文法・語彙）・すべて選択式にした。英文・設問はすべてこの模試のための書き下ろし（人物の入った話は架空）。

const K = "ritsumei-eigo";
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


const bl = (id: string, d: 1 | 2 | 3, unit: string, no: number, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 45, `空所（　${no}　）に入る最も適切なものを選べ。`, options, 0, why, point, st);

const TF = ["本文の内容に合う", "本文の内容に合わない", "本文からは判断できない"];
/** 内容の正誤（合う・合わない・判断できない） */
function tf(id: string, d: 1 | 2 | 3, statement: string, ans: 0 | 1 | 2, why: string, point: string, st: St): Question {
  return ch(id, d, CHO, 60, `次の文が本文の内容に合うかどうかを答えよ。\n${statement}`, TF, ans, TF.map((x, i) => (i === ans ? `正しい。${why}` : `誤り。正しくは「${TF[ans]}」。${why}`)), point, st, { think: true, keep: true });
}

/** 文法・語法の空所補充 */
const fill = (id: string, d: 1 | 2 | 3, unit: string, sentence: string, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 30, `空所に入る最も適切なものを選べ。\n${sentence}`, options, 0, why, point, st);
/** 同じ意味の語 */
const syn = (id: string, d: 1 | 2 | 3, unit: string, sentence: string, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 30, `下線部の意味に最も近いものを選べ。\n${sentence}`, options, 0, why, point, st);

function P(n: number, id: string, unit: string, title: string, lead: string, ptitle: string, body: string, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:${n}`,
    section: {
      id: `rme-${id}`,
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
  return { unit, tag: `${K}:${n}`, section: { id: `rme-${id}`, title, lead: "次の各問いに答えよ。", style: "mix", examOnly: true, questions } };
}

// =====================================================================
// 第1問　長文読解（内容理解）
// =====================================================================

const L1 = "次の英文を読み、問いに答えよ。";

const T1: ExamPoolSection[] = [
  P(1, "things", CHO, "物を借りる図書館", L1, "A Library without Books",
    `How often does a family use an electric drill? In many homes the answer is a few minutes a year. For the rest of the time the drill lies in a dark cupboard, together with a tent, a sewing machine, and a pan for making a very large cake. We own such things not because we need them every day but because, when we do need them, we need them at once.

A growing number of towns are offering another answer. In a "library of things," people can borrow tools, camping equipment, musical instruments, and toys in much the same way as they borrow novels. Some of these libraries are run by the city and share a building with an ordinary library. Others are started by a few neighbors in an empty shop. Members usually pay a small yearly fee, reserve what they want online, and bring it back within a week.

The advantages are easy to see. Borrowing costs far less than buying, and a well-made tool that is used by a hundred families does more good than a hundred cheap ones that are used once and thrown away. There are advantages that are less obvious, too. People who come to return a ladder stay to ask how to use a saw, and those who know the answer are usually happy to give it. The manager of one such library says that what people really take home is confidence.

Running such a place is not simple. Books rarely break, but machines do, and someone has to check every item when it comes back. The things that people want most, they tend to want at the same moment: everybody would like the tent in August and nobody in November. And the libraries that depend on volunteers often find it hard to stay open once the first excitement has passed.

Will the idea spread? Some experts point out that sharing has always been normal in human life, and that it is the age of private cupboards that is unusual. Our grandparents borrowed ladders from the house next door without calling it anything at all. What has changed is that many of us no longer know who lives next door. A library of things may be, in the end, a way of putting a neighbor back where a cupboard used to be.`,
    [
      ch("t1", 2, CHO, 80, "第1段落で、筆者が電動ドリルの例を挙げているのはなぜか。",
        ["To show that we own many things that we hardly ever use.", "To show that electric drills are dangerous for families.", "To explain how to choose a good drill.", "To argue that every home should have a sewing machine."], 0,
        ["正しい。a few minutes a year ／ lies in a dark cupboard に合う。", "誤り。危険だという話はない。", "誤り。えらび方の話ではない。", "誤り。どの家にも必要だとは述べていない。"],
        "例は、段落の最後の文につながる", [["例", "ドリル＝年に{{数分}}しか使わない。"], ["まとめ", "毎日いるからではなく、いるときに{{すぐ}}いるから持っている。"]], { think: true }),
      ch("t2", 2, CHO, 80, "第3段落の \"what people really take home is confidence\" の意味として、最も適切なものを選べ。",
        ["People become more sure that they can make and repair things by themselves.", "People secretly take tools home without paying for them.", "People learn to trust the machines that they buy at shops.", "People feel proud because they have more tools than their neighbors."], 0,
        ["正しい。はしごを返しに来て、のこぎりの使い方をたずね、教えてもらう。自分でできるという自信を得る。", "誤り。ぬすむ話ではない。", "誤り。店で買う機械の話ではない。", "誤り。持ち物の多さをほこる話ではない。"],
        "直前の具体例を言いかえる", [["直前", "使い方を{{たずね}}、知っている人が教える。"], ["confidence", "「自分にも{{できる}}」という自信。"]], { think: true }),
      ch("t3", 3, CHO, 90, "最終段落の最後の文の意味として、最も適切なものを選べ。",
        ["Such libraries can restore the kind of help that neighbors used to give one another.", "Such libraries will make cupboards more expensive.", "People should move to houses with larger cupboards.", "Neighbors should be asked to keep our things in their houses."], 0,
        ["正しい。cupboard＝自分だけで持つこと、neighbor＝貸し借りできる相手、というたとえ。", "誤り。戸だなの値段の話ではない。", "誤り。引っこしの話ではない。", "誤り。近所の人に物をあずける話ではない。"],
        "cupboard と neighbor のたとえを読みとく", [["昔", "{{隣の家}}からはしごを借りた。"], ["いま", "隣の人を{{知らない}} → 自分の戸だなに持つ。図書館が、その「隣の人」の代わりになる。"]], { think: true }),
      tf("t4", 1, "The things in these libraries can be reserved on the Internet.", 0, "reserve what they want online とある。", "online＝インターネットで", [["本文", "{{reserve what they want online}}。"], ["言いかえ", "online ＝ on the Internet。"]]),
      tf("t5", 2, "All libraries of things are run by the city.", 1, "Others are started by a few neighbors とあり、市民が始めるものもある。", "All・only・never に注意", [["本文", "{{Some}} … run by the city. {{Others}} … by a few neighbors。"], ["判断", "All は言いすぎ。"]]),
      tf("t6", 3, "Libraries of things lend more items in total than ordinary libraries.", 2, "貸し出しの数を、ふつうの図書館とくらべた記述はない。", "書いていないこと＝判断できない", [["さがす", "貸し出しの{{数}}の比較は出てこない。"], ["判断", "合うとも、合わないとも{{言えない}}。"]]),
      tf("t7", 2, "Tents are requested about equally often throughout the year.", 1, "everybody would like the tent in August and nobody in November とある。", "具体例で確かめる", [["本文", "8月は{{みんな}}、11月は{{だれも}}。"], ["判断", "1年じゅう同じ、ではない。"]]),
      tf("t8", 2, "According to some experts, owning everything privately is not the usual way in human history.", 0, "it is the age of private cupboards that is unusual とある。", "強調構文を言いかえで読む", [["本文", "sharing has always been normal ／ it is {{the age of private cupboards}} that is unusual。"], ["言いかえ", "自分だけで持つほうが、{{めずらしい}}。"]]),
    ]),

  P(1, "rain", CHO, "雨をはかる人たち", L1, "The People Who Measure Rain",
    `Every morning at nine o'clock, whatever the weather, a retired teacher named Margaret walks to the end of her garden with a notebook. There, on a short post, stands a simple metal tube. She reads how much rain has fallen since the day before, writes the number down, and goes back to her tea. She has done this for thirty-one years.

Margaret is not a scientist, but scientists depend on her. In many countries, thousands of volunteers send in records of rain, temperature, birds, or flowers. The practice is an old one. In Britain, a national network of rain watchers was already at work in the nineteenth century, and farmers, clergymen, and schoolchildren took part. The word "citizen science" is new; the thing itself is not.

Why should researchers rely on amateurs when there are satellites and computers? One reason is number. Rain is surprisingly local. A storm may flood one village and leave the next one dry, and no government could afford to place a professional in every garden. Another reason is time. A machine may be replaced after ten years, and the new one may give slightly different results. A careful person with a simple tube, measuring in the same place in the same way, offers something that is rare in modern research: a long, unbroken line.

Of course, volunteers make mistakes. They write a seven that looks like a one, or go on holiday and forget to tell anyone. For this reason the numbers are compared with those from nearby gardens, and strange ones are checked. When this is done, studies have often found that the records of trained volunteers are about as reliable as those of professionals.

There is one more result, which does not appear in any table. People who measure something every day begin to notice it. Margaret can tell you which years the spring came early and which summers were truly dry, and she is careful when others say that the weather "used to be better." "People remember the storms," she says. "They don't remember the ordinary days. The notebook does." When she is asked how long she intends to go on, she seems not to understand the question. The rain, after all, has not said when it will stop.`,
    [
      ch("r1", 2, CHO, 80, "第2段落の \"The word 'citizen science' is new; the thing itself is not.\" の説明として、最も適切なものを選べ。",
        ["Ordinary people were helping science long before the name was invented.", "The rain in the nineteenth century was different from the rain today.", "Citizen science was invented by modern computer engineers.", "People today are no longer interested in helping scientists."], 0,
        ["正しい。19世紀には、すでに雨をはかる人々の全国的なつながりがあった。", "誤り。雨のちがいの話ではない。", "誤り。昔からあった、と述べている。", "誤り。いまも何千人もいる。"],
        "word と thing の対比", [["新しい", "{{ことば}}（名前）。"], ["古い", "{{していること}}そのもの。19世紀から。"]], { think: true }),
      ch("r2", 2, CHO, 90, "第3段落で、一般の人の記録が役に立つ理由として挙げられているものはどれか。",
        ["They can cover many places and continue in the same way for a long time.", "They are always more exact than records made by satellites.", "They are paid less than professional scientists.", "They can stop floods from happening in villages."], 0,
        ["正しい。One reason is number.／Another reason is time. に合う。", "誤り。衛星より正確だとは述べていない。", "誤り。給料の比較の話ではない。", "誤り。洪水を止める話ではない。"],
        "One reason … Another reason …", [["数", "雨は{{場所}}によってちがう → たくさんの地点が必要。"], ["時間", "同じ所で同じやり方 → {{とぎれない記録}}。"]], { think: true }),
      ch("r3", 3, CHO, 90, "最後の2文が表しているマーガレットの気持ちとして、最も適切なものを選べ。",
        ["She thinks it natural to go on measuring as long as it rains.", "She is tired of the work and hopes that the rain will stop soon.", "She did not hear the question because of the rain.", "She is worried that nobody will read her notebook."], 0,
        ["正しい。いつまで続けるかを聞かれても、質問の意味がわからない。雨が続くかぎり、はかるのが当たり前だから。", "誤り。やめたがってはいない。", "誤り。聞こえなかったのではない。", "誤り。読まれるかどうかの心配は書かれていない。"],
        "ユーモアのある結び", [["質問", "いつまで続けるつもり？"], ["答え", "雨は、いつ{{やむ}}とも言っていない → だから、やめる理由もない。"]], { think: true }),
      tf("r4", 1, "Margaret measures the rain only on days when the weather is good.", 1, "whatever the weather（どんな天気でも）とある。", "whatever ～＝どんな～でも", [["本文", "Every morning …, {{whatever the weather}}。"], ["判断", "天気のよい日だけ、ではない。"]]),
      tf("r5", 2, "A single storm can affect two neighboring villages very differently.", 0, "A storm may flood one village and leave the next one dry とある。", "具体例の言いかえ", [["本文", "1つの村は{{洪水}}、となりの村は{{かわいたまま}}。"], ["言いかえ", "very differently。"]]),
      tf("r6", 2, "Records made by volunteers are used without being checked.", 1, "近くの庭の記録とくらべ、変なものは確かめる、とある。", "For this reason のあと", [["本文", "compared with those from nearby gardens, and strange ones are {{checked}}。"], ["判断", "確かめずに使う、ではない。"]]),
      tf("r7", 3, "Margaret was a science teacher before she retired.", 2, "a retired teacher とあるが、何を教えていたかは書かれていない。", "教科は書かれていない", [["本文", "a {{retired teacher}}。"], ["判断", "理科の先生だったかどうかは{{わからない}}。"]]),
      tf("r8", 2, "Margaret believes that people's memories of the weather are not always accurate.", 0, "People remember the storms. They don't remember the ordinary days. とある。", "発言から考えを読む", [["発言", "人は{{あらし}}を覚えていて、ふつうの日は覚えていない。"], ["つまり", "「昔の天気はよかった」という記憶は、{{当てにならない}}ことがある。"]]),
    ]),
];

// =====================================================================
// 第2問　長文読解（空所補充・指示内容）
// =====================================================================

const L2 = "次の英文を読み、空所に入る最も適切なものを選べ。また、下線部が指す内容などに関する問いに答えよ。";

const T2: ExamPoolSection[] = [
  P(2, "walk", CHO, "歩くことと考えること", L2, "Thinking on Two Feet",
    `Many writers and scientists have claimed that their best ideas came to them on foot. For a long time such stories were enjoyed ( 1 ) not taken very seriously. In recent years, however, psychologists have begun to test them.

In one set of experiments, people were asked to think of as many new uses as possible for a common object, such as a button. Some did ①{{this}} while sitting, and others while walking. Most of them produced more ideas when they walked. It might be thought that fresh air and trees were the reason, but the effect appeared ( 2 ) people were walking on a machine in a room, facing a blank wall. Nor did it disappear at once. Those who sat down after a walk went on having more ideas for a while.

②{{This}} does not mean that walking makes us better at everything. When the task had only one correct answer, walkers did no better than sitters, and in some cases slightly ( 3 ). Walking seems to loosen our thoughts, which is helpful when we want many ideas but not when we must follow a single line to its end. A sensible person might therefore walk to find a plan and sit down to check ③{{it}}.

Nobody yet knows exactly why this should be so. One suggestion is that walking at a natural speed takes just enough of our attention to keep the rest of the mind from trying too hard. ( 4 ) the reason, the lesson is a cheap one. Offices spend a good deal of money on colorful chairs that are supposed to make people creative. It may be that the best thing to do with a chair, from time to time, is to ( 5 ).`,
    [
      bl("w1", 1, G("setsuzokushi"), 1, ["but", "because", "if", "until"],
        ["正しい。「おもしろがられたが、まじめには受けとられなかった」という逆接。", "誤り。理由の関係ではない。", "誤り。条件の関係ではない。", "誤り。「～まで」は合わない。"],
        "enjoyed と not taken seriously の対比", [["前", "{{楽しまれた}}。"], ["あと", "まじめには{{受けとられなかった}} → but。"]]),
      bl("w2", 2, G("setsuzokushi"), 2, ["even when", "only if", "as soon as", "so that"],
        ["正しい。「～のときでさえ」。外の空気や木のせいではない、という証拠になる。", "誤り。「～のときだけ」では、外を歩くときは効果がないことになる。", "誤り。「～するとすぐに」は合わない。", "誤り。「～するように」は合わない。"],
        "but the effect appeared even when …", [["予想", "空気や木の{{おかげ}}かもしれない。"], ["事実", "部屋の中で壁に向かって歩いた{{ときでさえ}}、効果があった。"]]),
      bl("w3", 2, G("hikaku"), 3, ["worse", "more", "better", "less than"],
        ["正しい。「少しわるいことさえあった」。no better（よくはなかった）より、さらに下。", "誤り。「より多く」では、何が多いのかわからない。", "誤り。no better と、くいちがってしまう。", "誤り。比べる相手が書かれていないので、than で終わることはできない。"],
        "did no better, and in some cases slightly worse", [["答えが1つの問題", "歩いた人は{{よくならない}}。"], ["さらに", "少し{{わるい}}ことも。"]]),
      bl("w4", 2, G("setsuzokushi"), 4, ["Whatever", "However", "Although", "Despite"],
        ["正しい。Whatever the reason (may be)「理由が何であれ」。", "誤り。However のあとは形容詞・副詞が来る。", "誤り。Although のあとは S V が必要。", "誤り。Despite the reason は「その理由にもかかわらず」で、意味が合わない。"],
        "Whatever the reason (is)＝理由が何であれ", [["前", "理由は、まだだれにも{{わからない}}。"], ["意味", "理由が{{何であっても}}、教訓は安上がりだ。"]]),
      bl("w5", 3, JUKU, 5, ["get up from it", "buy a new one", "paint it red", "sit on it longer"],
        ["正しい。いすからできる、いちばんよいこと＝立ち上がって歩くこと、というユーモア。", "誤り。お金をかける話への皮肉なので、逆になる。", "誤り。色の話は、前の文の皮肉の対象。", "誤り。歩くことをすすめる文章と逆になる。"],
        "文章全体の主旨から結びを決める", [["主旨", "{{歩く}}とアイデアが出やすい。"], ["結び", "いすの、いちばんよい使い方は、そこから{{立つ}}こと。"]]),
      ch("w6", 2, CHO, 60, "下線部① this が指す内容として最も適切なものを選べ。",
        ["thinking of new uses for a common object", "walking in a park with trees", "writing a story about a scientist", "sitting on a comfortable chair"], 0,
        ["正しい。前の文の、ありふれた物の新しい使い道を考えること。", "誤り。歩く場所の話ではない。", "誤り。物語を書く話ではない。", "誤り。すわることは、「どのように」したかのほう。"],
        "did this の this ＝ 前の文の動作", [["前の文", "think of as many {{new uses}} as possible for a common object。"], ["あと", "すわって／歩きながら、{{それ}}をした。"]], { think: true }),
      ch("w7", 2, CHO, 70, "下線部② This が指す内容として最も適切なものを選べ。",
        ["the result that people had more ideas during and after walking", "the claim that trees and fresh air are necessary", "the fact that some people refused to walk", "the idea that sitting is bad for one's health"], 0,
        ["正しい。第2段落の実験の結果をさす。だからといって、何でも得意になるわけではない、と続く。", "誤り。空気や木は必要なかった。", "誤り。ことわった人の話はない。", "誤り。健康の話はない。"],
        "This does not mean that ～＝だからといって～ではない", [["前の段落", "歩くと、アイデアが{{ふえる}}。すわったあとも、しばらく続く。"], ["続き", "だからといって、{{何でも}}よくなるわけではない。"]], { think: true }),
      ch("w8", 1, CHO, 50, "下線部③ it が指すものとして最も適切なものを選べ。",
        ["the plan", "the walk", "the machine", "the wall"], 0,
        ["正しい。歩いて計画を見つけ、すわってそれを確かめる。", "誤り。歩くことを確かめるのではない。", "誤り。機械は前の段落の話。", "誤り。壁は前の段落の話。"],
        "walk to find a plan and sit down to check it", [["並び", "{{find a plan}} → {{check it}}。"], ["内容", "アイデアは歩いて、確かめるのはすわって。"]], { think: true }),
    ]),

  P(2, "color", CHO, "色の名前", L2, "Where Does Blue Begin?",
    `Look at a rainbow and try to say where the blue begins. There is no line in the sky. The colors run ( 1 ) one another without a break, and it is our languages that cut them into pieces. What is interesting is that different languages do not cut in the same places.

Russian, for example, has two everyday words for what English calls "blue," one for the light kind and one for the dark. A Russian speaker can no more call them the same color ( 2 ) an English speaker can call pink "light red" and feel satisfied. Other languages use a single word for both green and blue. In Japanese, a traffic light that looks green to visitors is commonly called by a word that usually means blue, and ①{{this}} often puzzles them.

Do people who have different words see different colors? Early researchers were tempted to say yes. The truth appears to be more modest. Our eyes work in much the same way ( 3 ) language we speak, and people can see a difference between two shades even if they have no name for ②{{it}}. But names do seem to help a little with speed. In one experiment, Russian speakers were slightly quicker to notice the difference between two blues when the colors had different names in Russian. For English speakers, who had only one name, there was no such ( 4 ).

A word for a color, then, is not a pair of glasses that changes the world. It is more like a small flag planted on a wide field, which makes it easier to find the same place again. Painters and sailors, who have needed to find certain places often, have planted many flags. ③{{The rest of us}} walk across the same field, seeing everything and ( 5 ) very little of it.`,
    [
      bl("k1", 2, G("zenchishi"), 1, ["into", "for", "off", "against"],
        ["正しい。run into one another「たがいに溶け合う」。切れ目なく続くようすを表す。", "誤り。run for は「～を求めて走る」。", "誤り。run off は「走り去る」。", "誤り。run against は「～に逆らう」。"],
        "run into one another＝溶け合う", [["目印", "{{without a break}}（切れ目なく）。"], ["意味", "色がたがいに{{入りこんで}}いく。"]]),
      bl("k2", 3, G("hikaku"), 2, ["than", "as", "that", "but"],
        ["正しい。A can no more ～ than B can …「B が…できないのと同様、A も～できない」。", "誤り。no more のあとは than。", "誤り。that では比較にならない。", "誤り。but では比較にならない。"],
        "no more ～ than …＝…でないのと同様に～でない", [["形", "can {{no more}} call … {{than}} an English speaker can …。"], ["意味", "どちらも「同じ色」とは{{言えない}}。"]]),
      bl("k3", 2, G("setsuzokushi"), 3, ["whichever", "however", "whoever", "whenever"],
        ["正しい。whichever language we speak「どの言語を話すにせよ」。", "誤り。however のあとは形容詞・副詞。", "誤り。whoever は「だれが～しても」で、名詞の前には置けない。", "誤り。whenever は「いつ～しても」。"],
        "whichever＋名詞＋S V", [["直後", "{{language}}（名詞）。"], ["意味", "どの言語を話していても、目のはたらきは{{ほぼ同じ}}。"]]),
      bl("k4", 2, V2000, 4, ["advantage", "color", "language", "mistake"],
        ["正しい。名前がちがうと少し速くなる、という有利さが、英語を話す人にはなかった。", "誤り。色がなかったのではない。", "誤り。言語がなかったのではない。", "誤り。まちがいの話ではない。"],
        "no such ～＝そのような～はない", [["ロシア語", "名前がちがう → 少し{{速い}}。"], ["英語", "名前が1つ → そのような{{有利さ}}はない。"]]),
      bl("k5", 3, V2000, 5, ["naming", "losing", "painting", "hearing"],
        ["正しい。旗＝色の名前。すべてを見ているが、名前をつけているのはごくわずか。", "誤り。「失う」では、たとえと合わない。", "誤り。色をぬる話ではない。", "誤り。「聞く」は合わない。"],
        "flag ＝ 色の名前", [["たとえ", "広い野原＝色、{{旗}}＝名前。"], ["結び", "見ているのは全部、{{名づけて}}いるのはわずか。"]]),
      ch("k6", 2, CHO, 70, "下線部① this が指す内容として最も適切なものを選べ。",
        ["the fact that a green-looking light is called by a word for blue in Japanese", "the fact that Russian has two words for blue", "the fact that traffic lights have three colors", "the fact that visitors cannot see the traffic lights"], 0,
        ["正しい。緑に見える信号を「青」とよぶことに、外国から来た人はとまどう。", "誤り。ロシア語の話は前の文。", "誤り。色の数の話ではない。", "誤り。見えないのではない。"],
        "this ＝ 直前の内容", [["直前", "緑に見える信号を、ふつう{{「青」}}とよぶ。"], ["them", "＝ visitors（とまどう人）。"]], { think: true }),
      ch("k7", 2, CHO, 60, "下線部② it が指すものとして最も適切なものを選べ。",
        ["the difference between two shades", "the language they speak", "the human eye", "the early research"], 0,
        ["正しい。2つの色合いのちがいは、名前がなくても見分けられる。", "誤り。言語に名前がないのではない。", "誤り。目の名前の話ではない。", "誤り。研究の名前の話ではない。"],
        "have no name for it", [["前", "see {{a difference between two shades}}。"], ["意味", "名前がなくても、ちがいは{{見える}}。"]], { think: true }),
      ch("k8", 2, CHO, 70, "下線部③ The rest of us はどのような人々をさすか。最も適切なものを選べ。",
        ["people who are not painters or sailors", "people who speak only English", "people who live far from the sea", "people who cannot see any colors"], 0,
        ["正しい。色をくわしく言い分ける必要のある画家や船乗りをのぞいた、ふつうの人々。", "誤り。言語で分けているのではない。", "誤り。海からの距離の話ではない。", "誤り。見えている（seeing everything）とある。"],
        "the rest of ～＝残りの～", [["前の文", "{{Painters and sailors}} … have planted many flags。"], ["残り", "それ{{以外}}のわたしたち。"]], { think: true }),
    ]),
];

// =====================================================================
// 第3問　会話文
// =====================================================================

const L3 = "次の対話文を読み、空所に入る最も適切なものを選べ。";

const T3: ExamPoolSection[] = [
  P(3, "ticket", KAIWA, "なくした定期券・映画の約束", L3, "Two Conversations",
    `〔A〕 At a station office
A: Excuse me. I think I left my train pass on the train that arrived at 8:15.
B: I'm sorry to hear that. ( 1 )
A: In the third car, near the door. It's in a small green case.
B: Let me call the last stop. Could you wait for a few minutes?
A: Of course. ( 2 )
B: Then you'd better call your office now, just in case. ... Good news. They have it.
A: Oh, thank you so much! ( 3 )
B: You can, but the office there closes at seven. Please bring something with your name on it.

〔B〕 On the phone
A: Hi, Kenji. Are we still going to the movies tonight?
B: Yes, but there's a problem. The seven o'clock show is sold out. ( 4 )
A: Nine-thirty? That's rather late. I have to get up at six tomorrow.
B: I see. ( 5 )
A: Saturday afternoon is perfect. I'm free from one.
B: Great. I'll get the tickets now, before they go. Shall we sit near the front?
A: ( 6 ) My neck hurts if I look up for two hours.
B: The back it is, then.`,
    [
      bl("a1", 1, KAIWA, 1, ["Where were you sitting?", "When did you buy it?", "How much was it?", "Where are you going?"],
        ["正しい。「3両目のドアの近く」と答えている。", "誤り。買った時の答えではない。", "誤り。値段の答えではない。", "誤り。行き先の答えではない。"],
        "答えの「場所」に合わせる", [["答え", "In the {{third car}}, near the door."], ["質問", "どこに{{すわって}}いたか。"]]),
      bl("a2", 2, KAIWA, 2, ["I'm already late for work, though.", "I have nothing to do today.", "I don't need it anymore.", "I've just called my office."],
        ["正しい。「それなら念のため、会社に電話を」という助言につながる。", "誤り。ひまなら、会社に電話する必要がない。", "誤り。いらないなら、待つ必要がない。", "誤り。もう電話したなら、助言と合わない。"],
        "次の助言の理由になるもの", [["助言", "you'd better {{call your office}} now。"], ["理由", "もう仕事に{{おくれて}}いる。"]]),
      bl("a3", 2, KAIWA, 3, ["Can I pick it up this evening?", "Can you throw it away for me?", "Can I buy a new one here?", "Can you tell me your name?"],
        ["正しい。「できますが、そこは7時に閉まります」と答えている。", "誤り。すててもらう話ではない。", "誤り。新しく買う話ではない。", "誤り。名前のわかる物を持って来るのは、受けとる人のほう。"],
        "You can, but … に合う質問", [["答え", "You can, but the office there {{closes at seven}}."], ["質問", "今夜、{{取りに行ける}}か。"]]),
      bl("a4", 2, KAIWA, 4, ["There are still seats for the next one, though.", "The movie is only an hour long.", "I've already seen it twice.", "Let's meet at six in the morning."],
        ["正しい。相手が「9時半？」と聞き返している。次の回なら空いている、という提案。", "誤り。上映時間の話ではない。", "誤り。もう見た話ではない。", "誤り。朝6時は、相手が起きる時刻。"],
        "Nine-thirty? が何を聞き返しているか", [["返事", "{{Nine-thirty?}} That's rather late."], ["提案", "次の回（9時半）なら{{席がある}}。"]]),
      bl("a5", 1, KAIWA, 5, ["How about this weekend, then?", "Why don't you sleep now?", "Then I'll go by myself.", "Would you like to eat first?"],
        ["正しい。「土曜の午後がちょうどいい」と答えている。", "誤り。いまねる話ではない。", "誤り。1人で行くなら、土曜の約束にならない。", "誤り。食事の話ではない。"],
        "答えの「土曜」に合わせる", [["答え", "{{Saturday afternoon}} is perfect."], ["提案", "それなら、{{週末}}は？"]]),
      bl("a6", 2, KAIWA, 6, ["I'd rather not.", "I'd love to.", "It doesn't matter to me.", "That's a good idea."],
        ["正しい。「できれば、やめたい」。首がいたくなる、という理由が続き、うしろの席に決まる。", "誤り。よろこんで、では、理由と合わない。", "誤り。どちらでもよい、では、理由と合わない。", "誤り。よい考えだ、では、理由と合わない。"],
        "I'd rather not.＝できれば、したくない", [["理由", "見上げると{{首がいたい}}。"], ["結果", "The {{back}} it is, then.（じゃあ、うしろに決まり）"]]),
    ]),

  P(3, "host", KAIWA, "ホームステイの夕食・コピー機", L3, "Two Conversations",
    `〔A〕 At the dinner table
A: Aya, would you like some more soup?
B: It was delicious, Mrs. Green, but ( 1 )
A: Then I'll keep the rest for tomorrow. By the way, how was your first day at school?
B: Everyone was kind, but they spoke so fast. ( 2 )
A: Don't worry. My last student said the same thing, and by Christmas she was telling jokes.
B: Really? That makes me feel better. ( 3 )
A: That's kind of you, but you must be tired tonight. You can help me tomorrow.

〔B〕 In the university library
A: Excuse me, do you know how to use this copy machine? I've put my money in, but nothing happens.
B: ( 4 ) You have to choose the paper size first. There, on the left.
A: Oh, I see. It's working now. Thank you.
B: No problem. ( 5 ) It only takes coins and one-dollar bills.
A: That's good to know. I need to copy forty pages.
B: Forty? ( 6 ) You can scan them for free on the second floor and read them on your computer.
A: For free? I wish I'd met you ten minutes ago.`,
    [
      bl("h1", 1, KAIWA, 1, ["I'm full, thank you.", "I'm hungry again.", "I don't like soup.", "I'll have another bowl."],
        ["正しい。「残りはあしたに」と続くので、ことわっている。but の前でおいしかったと言っている。", "誤り。まだ食べることになり、あとの文と合わない。", "誤り。おいしかった、と言ったばかり。", "誤り。もう1ぱい食べるなら、残りをあしたに、とはならない。"],
        "It was delicious, but …＝ていねいな断り", [["あと", "Then I'll {{keep the rest}} for tomorrow."], ["断り方", "おいしかったですが、{{おなかがいっぱい}}です。"]]),
      bl("h2", 2, KAIWA, 2, ["I could hardly follow them.", "I spoke faster than they did.", "I understood every word.", "I asked them to speak faster."],
        ["正しい。「ほとんど、ついていけなかった」。「心配しないで」というはげましにつながる。", "誤り。自分のほうが速かった、では、心配の話にならない。", "誤り。全部わかった、では、but と合わない。", "誤り。もっと速く、と頼むのは合わない。"],
        "hardly＝ほとんど～ない／follow＝（話に）ついていく", [["前", "とても{{速く}}話した。"], ["あと", "Don't worry. → {{わからなくて}}心配。"]]),
      bl("h3", 2, KAIWA, 3, ["Let me help you with the dishes.", "Can I go out tonight?", "Please help me with my homework.", "May I have some more bread?"],
        ["正しい。「親切にありがとう。でも、つかれているでしょう。あした手伝って」とつながる。", "誤り。出かける話ではない。", "誤り。手伝ってもらう話だと、返事と合わない。", "誤り。パンのおかわりでは、返事と合わない。"],
        "返事の help me tomorrow がかぎ", [["返事", "You can {{help me tomorrow}}."], ["申し出", "お皿あらいを{{手伝わせて}}。"]]),
      bl("h4", 2, KAIWA, 4, ["I had the same trouble yesterday.", "I've never used it before.", "I'm afraid the library is closed.", "I think you should pay more money."],
        ["正しい。自分も同じ目にあったので、直し方を知っている。", "誤り。使ったことがなければ、教えられない。", "誤り。図書館は開いている。", "誤り。お金ではなく、紙の大きさを先にえらぶ。"],
        "次に直し方を教えている", [["あと", "You have to choose the {{paper size}} first."], ["つまり", "きのう、{{同じこと}}でこまった。"]]),
      bl("h5", 2, KAIWA, 5, ["And be careful with the money.", "And don't touch the paper.", "And please speak quietly.", "And come back next week."],
        ["正しい。「使えるのは硬貨と1ドル札だけ」という説明につながる。", "誤り。紙にさわる話ではない。", "誤り。話し声の話ではない。", "誤り。来週の話ではない。"],
        "It only takes ～＝（機械が）～しか受けつけない", [["あと", "It only takes {{coins and one-dollar bills}}."], ["前置き", "{{お金}}に気をつけて。"]]),
      bl("h6", 3, KAIWA, 6, ["There's a better way, then.", "You should have brought a pen.", "That will be quick and cheap.", "Then you need more coins."],
        ["正しい。無料でスキャンできる、という別の方法をすすめている。", "誤り。ペンの話ではない。", "誤り。40枚は時間もお金もかかる。", "誤り。硬貨を足す話ではなく、別の方法の話。"],
        "次の文が「よりよい方法」の中身", [["次の文", "2階で{{無料}}でスキャンできる。"], ["つまり", "それなら、もっと{{いい方法}}がある。"]]),
    ]),
];

// =====================================================================
// 第4問　文法・語法
// =====================================================================

const T4: ExamPoolSection[] = [
  Gs(4, "gram-a", G("jisei"), "文法・語法（1）", [
    fill("f1", 2, G("kanryo"), "By next March, my brother (　　) in London for ten years.", ["will have lived", "will live", "has lived", "had lived"],
      ["正しい。未来のある時点までの継続は、未来完了。", "誤り。will live では「～の間ずっと」という継続の区切りを表せない。", "誤り。現在完了は、いままでの継続。", "誤り。過去完了は、過去のある時点までの継続。"],
      "By＋未来の時点 → will have p.p.", [["目印", "{{By next March}}＋for ten years。"], ["形", "{{will have lived}}。"]]),
    fill("f2", 2, G("futeishi"), "She was seen (　　) the building at about nine o'clock last night.", ["to enter", "enter", "entered", "to entering"],
      ["正しい。知覚動詞の受け身では、to 不定詞になる。", "誤り。能動の see 人 enter なら原形だが、受け身では to がいる。", "誤り。過去分詞では「入られた」となってしまう。", "誤り。to entering とは言わない。"],
      "see 人 do → 人 be seen to do", [["能動", "Someone saw her {{enter}} …。"], ["受け身", "She was seen {{to enter}} …。"]]),
    fill("f3", 2, G("domeishi"), "I am looking forward to (　　) you again in Kyoto.", ["seeing", "see", "be seeing", "have seen"],
      ["正しい。look forward to の to は前置詞なので、動名詞が続く。", "誤り。to 不定詞ではない。", "誤り。原形の be は来ない。", "誤り。原形の have は来ない。"],
      "look forward to ～ing", [["to の正体", "{{前置詞}}。"], ["同じ形", "be used to ～ing、object to ～ing。"]]),
    fill("f4", 2, G("kandai"), "The day will soon come (　　) we can travel to the moon.", ["when", "which", "what", "why"],
      ["正しい。先行詞 The day を、はなれた所から説明する関係副詞 when。", "誤り。あとは完全な文なので、関係代名詞は使えない。", "誤り。what は先行詞をとらない。", "誤り。why の先行詞は reason。"],
      "先行詞と関係副詞がはなれる形", [["先行詞", "{{The day}} … when we can …。"], ["見分け", "あとが{{完全な文}} → 関係副詞。"]]),
    fill("f5", 2, G("kateiho"), "It is time you (　　) to bed. You have to get up early tomorrow.", ["went", "go", "will go", "have gone"],
      ["正しい。It is time S＋過去形「もう～してよいころだ」。仮定法過去。", "誤り。現在形は使わない。", "誤り。will は使わない。", "誤り。現在完了は使わない。"],
      "It is time S 過去形", [["形", "It is (high / about) time you {{went}} …。"], ["意味", "もうねる時間だ（まだねていない）。"]]),
    fill("f6", 3, G("tokushu"), "Not until I got home (　　) that I had lost my key.", ["did I realize", "I realized", "I did realize", "had I realize"],
      ["正しい。否定の語句が文頭に出ると、疑問文の語順になる。", "誤り。倒置になっていない。", "誤り。倒置になっていない。", "誤り。had のあとは過去分詞 realized。"],
      "Not until ～＋倒置", [["文頭", "{{Not until}} I got home（家に着いてはじめて）。"], ["語順", "{{did I realize}}。"]]),
    fill("f7", 2, G("hikaku"), "This is by far (　　) movie I have ever seen.", ["the most exciting", "more exciting", "the more exciting", "as exciting"],
      ["正しい。by far は最上級を強める。I have ever seen も最上級の目印。", "誤り。比べる相手がない。", "誤り。the＋比較級は「2つのうちで」など。", "誤り。as ～ as の形になっていない。"],
      "by far＋the 最上級", [["目印", "{{I have ever seen}}。"], ["強調", "{{by far}}（ずばぬけて）。"]]),
    fill("f8", 2, G("bunshikobun"), "(　　) what to say, she just kept silent.", ["Not knowing", "Knowing not", "Didn't know", "Not known"],
      ["正しい。分詞構文の否定は、分詞の前に not を置く。", "誤り。語順がちがう。", "誤り。接続詞なしで動詞が2つになってしまう。", "誤り。過去分詞では「知られていない」となる。"],
      "分詞構文の否定＝Not ～ing", [["語順", "{{Not}} knowing …。"], ["意味", "何と言えばよいか{{わからなかったので}}。"]]),
    fill("f9", 2, G("meishi"), "Could you give me (　　) about hotels near the station?", ["some information", "an information", "some informations", "informations"],
      ["正しい。information は数えられない名詞。", "誤り。an はつかない。", "誤り。複数形にしない。", "誤り。複数形にしない。"],
      "数えられない名詞：information・advice・news・furniture", [["形", "{{some}} information ／ a piece of information。"], ["仲間", "advice・news・furniture・homework。"]]),
  ]),
  Gs(4, "gram-b", G("kandai"), "文法・語法（2）", [
    fill("s1", 2, G("jodoshi"), "He looks very tired. He (　　) up all night.", ["must have stayed", "should have stayed", "must stay", "cannot have stayed"],
      ["正しい。must have p.p.「～したにちがいない」。過去のことへの、確かな推量。", "誤り。「起きているべきだったのに」では、前の文と合わない。", "誤り。must stay は、いまの義務・推量。", "誤り。「起きていたはずがない」では、前の文と逆になる。"],
      "must have p.p.＝～したにちがいない", [["根拠", "とても{{つかれて}}見える。"], ["推量", "{{must have stayed}} up。"]]),
    fill("s2", 2, G("judo"), "I was (　　) by a stranger on my way home.", ["spoken to", "spoken", "spoke to", "speaking"],
      ["正しい。speak to 人 の受け身は be spoken to（by 人）。to が残る。", "誤り。to が足りない。", "誤り。過去形では、受け身にならない。", "誤り。進行形では by a stranger と合わない。"],
      "群動詞の受け身：前置詞を落とさない", [["能動", "A stranger {{spoke to}} me."], ["受け身", "I was {{spoken to}} by a stranger."]]),
    fill("s3", 2, G("kandai"), "This is the book (　　) I told you about yesterday.", ["that", "where", "what", "of which"],
      ["正しい。told you about の about の目的語にあたる関係代名詞。", "誤り。関係副詞のあとは完全な文。ここは about の目的語がない。", "誤り。先行詞 the book がある。", "誤り。of が余る。"],
      "about の目的語が欠けている → 関係代名詞", [["元の文", "I told you about {{the book}} yesterday."], ["形", "the book {{that}}（which）I told you about。"]]),
    fill("s4", 2, G("setsuzokushi"), "Take a map with you (　　) you get lost.", ["in case", "unless", "so that", "as if"],
      ["正しい。in case ～「～するといけないから」。", "誤り。「道に迷わないかぎり」では、意味が逆になる。", "誤り。「道に迷うように」となってしまう。", "誤り。「まるで～のように」は合わない。"],
      "in case＝～するといけないから", [["意味", "道に{{迷うといけない}}から。"], ["時制", "in case の中は現在形。"]]),
    fill("s5", 2, G("bunshi"), "I had my hair (　　) before the interview.", ["cut", "to cut", "cutting", "cuts"],
      ["正しい。have＋物＋過去分詞「～してもらう」。cut の過去分詞は cut。", "誤り。to 不定詞は来ない。", "誤り。髪は「切られる」側なので、～ing ではない。", "誤り。三単現の形は来ない。"],
      "have O p.p.＝O を～してもらう", [["関係", "髪は{{切られる}}。"], ["形", "cut – cut – {{cut}}。"]]),
    fill("s6", 3, G("kateiho"), "(　　) it not been for your help, we could not have finished the work.", ["Had", "If", "Should", "Were"],
      ["正しい。If it had not been for ～ の if を省いた倒置。", "誤り。If it not been … では、had が足りない。", "誤り。Should it … は「万一～なら」。", "誤り。Were it not for ～ なら been はいらない。"],
      "Had it not been for ～＝～がなかったら（過去）", [["元の形", "{{If it had not been for}} your help。"], ["倒置", "{{Had it not been for}} your help。"]]),
    fill("s7", 2, G("zenchishi"), "The game was put off (　　) the heavy rain.", ["because of", "because", "in spite of", "instead of"],
      ["正しい。because of＋名詞「～のために」。", "誤り。because のあとは S V。", "誤り。「大雨にもかかわらず」では、意味が合わない。", "誤り。「大雨の代わりに」では、意味が合わない。"],
      "because S V／because of 名詞", [["直後", "the heavy rain（{{名詞}}）。"], ["意味", "大雨の{{ために}}延期された。"]]),
    fill("s8", 2, G("daimeishi"), "The climate of Hokkaido is cooler than (　　) of Osaka.", ["that", "it", "one", "those"],
      ["正しい。the climate のくり返しをさける that。", "誤り。it は of Osaka のような語句で説明できない。", "誤り。one は a＋名詞 の代わり。", "誤り。climate は単数。"],
      "that of ～＝the＋単数名詞 of ～", [["比べるもの", "北海道の{{気候}}と、大阪の{{気候}}。"], ["複数なら", "{{those}} of ～。"]]),
    fill("s9", 2, G("domeishi"), "He denied (　　) the window.", ["having broken", "to break", "to have broken", "break"],
      ["正しい。deny は動名詞をとる。having p.p. で、前にしたことを表す。", "誤り。deny は to 不定詞をとらない。", "誤り。deny は to 不定詞をとらない。", "誤り。原形は来ない。"],
      "動名詞をとる動詞：deny・admit・avoid・enjoy・finish・mind", [["語法", "deny {{～ing}}。"], ["時のずれ", "{{having broken}}＝わったこと（前のこと）。"]]),
  ]),
];

// =====================================================================
// 第5問　語彙
// =====================================================================

const T5: ExamPoolSection[] = [
  Gs(5, "voc-a", V2000, "語彙（1）", [
    fill("v1", 2, V2000, "The company had to (　　) its plan because it did not have enough money.", ["abandon", "achieve", "admire", "attach"],
      ["正しい。abandon「やめる・あきらめる」。", "誤り。achieve「達成する」。", "誤り。admire「感心する」。", "誤り。attach「取りつける」。"],
      "abandon＝give up", [["理由", "お金が{{足りない}}。"], ["語", "{{abandon}} a plan＝計画をやめる。"]]),
    fill("v2", 2, V2000, "She has a good (　　) for music and began to play the violin at the age of three.", ["ear", "eye", "nose", "hand"],
      ["正しい。have an ear for music「音楽がわかる・耳がよい」。", "誤り。an eye for ～ は「～を見る目がある」。", "誤り。a nose for ～ は「～をかぎつける才能」。", "誤り。a hand では、この意味にならない。"],
      "have an ear for ～＝～を聞き分ける力がある", [["対象", "{{music}} → 耳。"], ["比べる", "an {{eye}} for art（美術を見る目）。"]]),
    fill("v3", 1, V2000, "The museum is open to the (　　) from ten to five every day.", ["public", "crowd", "member", "society"],
      ["正しい。the public「一般の人々」。", "誤り。crowd は「群衆」。", "誤り。member は「会員」。", "誤り。society は「社会」。"],
      "be open to the public＝一般に公開されている", [["語句", "{{the public}}＝一般の人々。"], ["意味", "毎日10時から5時まで{{公開}}。"]]),
    fill("v4", 2, V2000, "There is a (　　) relationship between the two events; one always follows the other.", ["close", "narrow", "short", "near"],
      ["正しい。a close relationship「密接な関係」。", "誤り。narrow は「せまい」で、relationship とは結びつかない。", "誤り。short は「短い」。", "誤り。near は距離の近さで、relationship の前には置かない。"],
      "close＝密接な", [["結びつき", "{{close}} relationship / friend / connection。"], ["意味", "一方が、いつも他方のあとに続く。"]]),
    syn("v5", 2, V2000, "The teacher's explanation was so {{obscure}} that nobody could understand it.", ["unclear", "brief", "exciting", "polite"],
      ["正しい。obscure「わかりにくい・あいまいな」。", "誤り。brief「短い」。", "誤り。exciting「わくわくする」。", "誤り。polite「ていねいな」。"],
      "obscure＝わかりにくい", [["手がかり", "だれも{{理解できない}}。"], ["語", "{{obscure}}＝unclear。"]]),
    syn("v6", 2, V2000, "We finally {{obtained}} permission to enter the building.", ["got", "refused", "lost", "sold"],
      ["正しい。obtain「手に入れる」＝ get。", "誤り。refuse「ことわる」。", "誤り。lose「失う」。", "誤り。sell「売る」。"],
      "obtain＝get", [["目的語", "{{permission}}（許可）。"], ["語", "{{obtain}}＝手に入れる。"]]),
    syn("v7", 3, V2000, "His success was not {{accidental}}; he had prepared for years.", ["happening by chance", "caused by illness", "well deserved", "easy to repeat"],
      ["正しい。accidental「ぐうぜんの」。", "誤り。病気の話ではない。", "誤り。「当然の」は、この文では逆の内容になる。", "誤り。くり返しやすさの話ではない。"],
      "accidental＝ぐうぜんの", [["手がかり", "何年も{{準備}}していた → ぐうぜんではない。"], ["語", "by accident＝by chance。"]]),
    syn("v8", 2, V2000, "The new law will have a {{profound}} effect on small shops.", ["very great", "rather small", "quite recent", "partly good"],
      ["正しい。profound「深い・重大な」。", "誤り。「かなり小さい」は逆。", "誤り。「最近の」ではない。", "誤り。「部分的によい」ではない。"],
      "profound＝深い・重大な", [["結びつき", "{{profound}} effect / influence / change。"], ["意味", "大きな影響。"]]),
  ]),
  Gs(5, "voc-b", V2000, "語彙（2）", [
    fill("u1", 2, V2000, "The doctor (　　) me to take a rest for a few days.", ["advised", "suggested", "insisted", "demanded"],
      ["正しい。advise 人 to do の形をとる。", "誤り。suggest は suggest that ～／～ing。", "誤り。insist は insist on ～ing／that ～。", "誤り。demand は demand that ～／to do で、「人に」を直接とらない。"],
      "advise 人 to do ／ suggest that S (should) do", [["形", "動詞＋{{me to take}}。"], ["とれる動詞", "{{advise}}・ask・tell・allow・encourage など。"]]),
    fill("u2", 2, V2000, "Please (　　) your seat belt during takeoff.", ["fasten", "fix", "tie", "stick"],
      ["正しい。fasten one's seat belt「シートベルトをしめる」。", "誤り。fix「修理する・固定する」。", "誤り。tie「（ひもなどを）結ぶ」。", "誤り。stick「はる・つきさす」。"],
      "fasten＝しっかりとめる", [["結びつき", "{{fasten}} your seat belt。"], ["区別", "tie a tie（ネクタイを結ぶ）。"]]),
    fill("u3", 2, V2000, "The number of visitors to the island has increased (　　) since the bridge was built.", ["dramatically", "accurately", "rarely", "loudly"],
      ["正しい。「急激に・大きく」。", "誤り。「正確に」。", "誤り。「めったに～ない」。", "誤り。「大声で」。"],
      "increase dramatically＝急増する", [["動詞", "{{increase}}（ふえる）。"], ["程度", "{{dramatically}}・sharply・rapidly。"]]),
    fill("u4", 2, V2000, "It is important to keep your (　　) in an emergency.", ["head", "face", "arm", "foot"],
      ["正しい。keep one's head「落ち着いている」。", "誤り。keep one's face とは言わない（save face は「面目を保つ」）。", "誤り。この意味の決まった言い方はない。", "誤り。この意味の決まった言い方はない。"],
      "keep one's head⇔lose one's head", [["決まった言い方", "{{keep one's head}}＝stay calm。"], ["反対", "{{lose one's head}}＝あわてる。"]]),
    syn("u5", 2, V2000, "The road was {{temporarily}} closed because of the marathon.", ["for a short time", "for no reason", "completely", "every year"],
      ["正しい。temporarily「一時的に」。", "誤り。理由は書かれている。", "誤り。「完全に」ではない。", "誤り。「毎年」ではない。"],
      "temporarily⇔permanently", [["語", "{{temporarily}}＝for a short time。"], ["反対", "{{permanently}}＝永久に。"]]),
    syn("u6", 2, V2000, "She is {{reluctant}} to speak in front of many people.", ["unwilling", "eager", "able", "likely"],
      ["正しい。be reluctant to do「～したがらない」。", "誤り。eager「～したがっている」は逆。", "誤り。able「～できる」。", "誤り。likely「～しそうな」。"],
      "reluctant＝unwilling", [["語", "{{be reluctant to}} do＝いやいや～する、したがらない。"], ["反対", "be {{willing}} / eager to do。"]]),
    syn("u7", 3, V2000, "The two brothers hardly {{resemble}} each other.", ["look like", "speak to", "agree with", "depend on"],
      ["正しい。resemble「～に似ている」。", "誤り。「話しかける」。", "誤り。「意見が合う」。", "誤り。「たよる」。"],
      "resemble＝look like（前置詞はいらない）", [["語法", "resemble {{each other}}（with や to はつけない）。"], ["意味", "ほとんど{{似ていない}}。"]]),
    syn("u8", 2, V2000, "We need to find an {{alternative}} source of energy.", ["another possible", "extremely cheap", "very old", "completely safe"],
      ["正しい。alternative「代わりの」。", "誤り。「とても安い」。", "誤り。「とても古い」。", "誤り。「まったく安全な」。"],
      "alternative＝代わりになる", [["結びつき", "{{alternative}} energy＝代替エネルギー。"], ["名詞", "an alternative＝代わりのもの・選択肢。"]]),
  ]),
  // 2026-12-31 に足した2組（書き下ろし）
  Gs(5, "voc-c", V2000, "語彙（3）", [
    fill("x1", 2, V2000, "Instead of competing, the two companies decided to (　　) on the development of a new battery.", ["cooperate", "quarrel", "hesitate", "apologize"],
      ["正しい。cooperate「協力する」。", "誤り。quarrel「言い争う」。", "誤り。hesitate「ためらう」。", "誤り。apologize「あやまる」。"],
      "cooperate＝協力する", [["手がかり", "{{Instead of competing}}（争う代わりに）。"], ["語", "co-（いっしょに）＋ operate（働く）。"]]),
    fill("x2", 2, V2000, "The heavy snow (　　) us from leaving the hotel for two days.", ["prevented", "protected", "persuaded", "promised"],
      ["正しい。prevent A from doing「A が～するのをさまたげる」。", "誤り。protect A from B は「A を B から守る」。出発から守る、では意味が通らない。", "誤り。persuade は persuade A to do の形。", "誤り。promise は from doing をとらない。"],
      "prevent A from doing", [["形", "動詞＋us＋{{from leaving}}。"], ["同じ形", "{{keep・stop}} A from doing。"]]),
    fill("x3", 2, V2000, "He made a great (　　) to the team by scoring three goals in the final.", ["contribution", "conclusion", "condition", "competition"],
      ["正しい。make a contribution to ～「～に貢献する」。", "誤り。conclusion「結論」。", "誤り。condition「条件・状態」。", "誤り。competition「競争」。"],
      "make a contribution to ～＝～に貢献する", [["結びつき", "make a {{contribution}} to ～。"], ["動詞", "{{contribute}} to ～。"]]),
    fill("x4", 2, JUKU, "She has lived abroad for years, but she still keeps in (　　) with her old classmates.", ["touch", "hand", "mind", "sight"],
      ["正しい。keep in touch with ～「～と連絡を取り合っている」。", "誤り。in hand は「手もとに」。", "誤り。keep ～ in mind は「～を心にとめておく」。", "誤り。keep ～ in sight は「～を見失わないようにする」。"],
      "keep in touch with ～", [["決まった言い方", "keep in {{touch}} with ～。"], ["反対", "{{lose touch}} with ～＝連絡がとだえる。"]]),
    syn("x5", 3, V2000, "The mayor's speech was so {{tedious}} that several people fell asleep.", ["boring", "moving", "surprising", "brief"],
      ["正しい。tedious「たいくつな」。", "誤り。moving「感動的な」。", "誤り。surprising「おどろくような」。", "誤り。brief「短い」。"],
      "tedious＝boring", [["手がかり", "何人かが{{ねむった}}。"], ["語", "{{tedious}}＝長くてたいくつな。"]]),
    syn("x6", 2, V2000, "The government plans to {{abolish}} the old tax next year.", ["put an end to", "raise", "collect", "explain"],
      ["正しい。abolish「廃止する」。", "誤り。raise「上げる」。", "誤り。collect「集める」。", "誤り。explain「説明する」。"],
      "abolish＝廃止する", [["目的語", "制度・法律・{{税}}など。"], ["言いかえ", "{{do away with}} ～。"]]),
    syn("x7", 2, V2000, "Her story was so {{vivid}} that I felt as if I had been there myself.", ["clear and lively", "long and difficult", "sad", "false"],
      ["正しい。vivid「生き生きとした・あざやかな」。", "誤り。「長くてむずかしい」ではない。", "誤り。「悲しい」ではない。", "誤り。「うその」ではない。"],
      "vivid＝生き生きとした", [["手がかり", "その場に{{いた}}ように感じた。"], ["結びつき", "a vivid {{memory}} / color。"]]),
    syn("x8", 1, V2000, "The village is {{remote}}, and it takes five hours to get there by bus.", ["far away", "crowded", "famous", "wealthy"],
      ["正しい。remote「遠くはなれた」。", "誤り。「こみ合った」。", "誤り。「有名な」。", "誤り。「ゆたかな」。"],
      "remote＝遠くはなれた", [["手がかり", "バスで{{5時間}}。"], ["結びつき", "a remote {{island}} / area。"]]),
  ]),
  Gs(5, "voc-d", V2000, "語彙（4）", [
    fill("y1", 1, V2000, "The new bridge will (　　) the island with the mainland.", ["connect", "collect", "correct", "contain"],
      ["正しい。connect A with B「A を B とつなぐ」。", "誤り。collect「集める」。", "誤り。correct「直す」。", "誤り。contain「ふくむ」。"],
      "connect A with B", [["主語", "{{bridge}}（橋）。"], ["形", "connect the island {{with}} the mainland。"]]),
    fill("y2", 2, V2000, "I'm sorry to (　　) you, but could you tell me the way to the station?", ["bother", "blame", "bury", "borrow"],
      ["正しい。I'm sorry to bother you, but ～「おじゃましてすみませんが」。", "誤り。blame「せめる」。", "誤り。bury「うめる」。", "誤り。borrow「借りる」。"],
      "bother＝めいわくをかける", [["場面", "知らない人に{{道}}をたずねる。"], ["決まった言い方", "I'm sorry to {{bother}} you, but …。"]]),
    fill("y3", 3, V2000, "She is very (　　) about her health and never eats late at night.", ["particular", "popular", "peculiar", "partial"],
      ["正しい。be particular about ～「～にこだわる・うるさい」。", "誤り。popular「人気のある」。", "誤り。peculiar「変わった」。be peculiar to ～ で「～に特有の」。", "誤り。partial「部分的な」。be partial to ～ で「～が大好きだ」。"],
      "be particular about ～＝～にこだわる", [["手がかり", "夜おそくには、けっして{{食べない}}。"], ["前置詞", "particular {{about}} ～。"]]),
    fill("y4", 2, JUKU, "The plan looks good in (　　), but it may not work in practice.", ["theory", "trouble", "public", "turn"],
      ["正しい。in theory「理くつの上では」⇔ in practice「実際には」。", "誤り。in trouble「困って」。", "誤り。in public「人前で」。", "誤り。in turn「順番に」。"],
      "in theory ⇔ in practice", [["対になる語", "in {{practice}}（実際には）。"], ["意味", "理くつではよいが、{{実際}}はわからない。"]]),
    syn("y5", 2, V2000, "The two reports are {{identical}}; one of the students must have copied the other.", ["exactly the same", "completely wrong", "very long", "hard to read"],
      ["正しい。identical「まったく同じ」。", "誤り。「完全にまちがった」ではない。", "誤り。「とても長い」ではない。", "誤り。「読みにくい」ではない。"],
      "identical＝まったく同じ", [["手がかり", "一方がもう一方を{{写した}}にちがいない。"], ["結びつき", "identical {{twins}}＝一卵性のふたご。"]]),
    syn("y6", 2, JUKU, "We had to {{postpone}} the game because of the rain.", ["put off", "call for", "take over", "look into"],
      ["正しい。postpone「延期する」＝ put off。", "誤り。call for「必要とする・求める」。", "誤り。take over「引きつぐ」。", "誤り。look into「調べる」。"],
      "postpone＝put off", [["理由", "{{雨}}。"], ["区別", "{{call off}}＝中止する。"]]),
    syn("y7", 2, V2000, "The company will {{launch}} a new product next month.", ["start selling", "stop making", "buy back", "look for"],
      ["正しい。launch「（新しい製品を）売り出す」。", "誤り。「作るのをやめる」は逆。", "誤り。「買いもどす」ではない。", "誤り。「さがす」ではない。"],
      "launch＝始める・売り出す", [["目的語", "a new {{product}}（新製品）。"], ["もとの意味", "ロケットや船を{{送り出す}}。"]]),
    syn("y8", 2, V2000, "It is {{vital}} that everyone should arrive on time.", ["extremely important", "quite unlikely", "rather rude", "perfectly natural"],
      ["正しい。vital「きわめて重要な」。", "誤り。「まずありそうにない」ではない。", "誤り。「失礼な」ではない。", "誤り。「まったく自然な」ではない。"],
      "vital＝きわめて重要な", [["形", "It is vital {{that}} S (should) do。"], ["同じ仲間", "essential・{{crucial}}。"]]),
  ]),
];

export const U_RITSUMEI_EIGO: UnivExam = {
  key: K,
  univ: "立命館大学",
  kamoku: "英語",
  tier: "関関同立",
  order: 202,
  basis: "全学統一方式（文系）の傾向を参考（80分・120点は2027年度の入学試験要項で確認。学部・学域により150点。大問の数・大問ごとの配点・解答方式は目安）",
  format: "大問5題・80分・120点。長文2題（内容の正誤・空所補充・指示内容）、会話文、文法・語法、語彙。すべて選択式。",
  minutes: 80,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　長文読解（内容理解）", lead: L1, count: [8, 8], mix: [0.2, 0.5, 0.3], points: 34, prefer: "material", poolTag: `${K}:1` },
    { title: "第2問　長文読解（空所補充・指示内容）", lead: L2, count: [8, 8], mix: [0.2, 0.5, 0.3], points: 30, prefer: "material", poolTag: `${K}:2` },
    { title: "第3問　会話文（空所補充）", lead: L3, count: [6, 6], mix: [0.3, 0.5, 0.2], points: 20, prefer: "material", poolTag: `${K}:3` },
    { title: "第4問　文法・語法", lead: "次の各問いに答えよ。", count: [8, 8], mix: [0.2, 0.6, 0.2], points: 18, prefer: "single", poolTag: `${K}:4` },
    { title: "第5問　語彙", lead: "次の各問いに答えよ。", count: [8, 8], mix: [0.2, 0.6, 0.2], points: 18, prefer: "single", poolTag: `${K}:5` },
  ],
  pool: [...T1, ...T2, ...T3, ...T4, ...T5, ...pickUniv([...READ, ...READ_2, ...TALK, ...TALK_2], K), ...GRAM_RITSUMEI, ...TASU_GRAM_RITSUMEI],
};
