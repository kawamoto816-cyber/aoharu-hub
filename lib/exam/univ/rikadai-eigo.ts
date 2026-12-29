import { tasuPool } from "./soukei-eigo-read";
import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";

// 東京理科大学型 英語。一般選抜 B方式（理系の学部）の傾向を参考にした練習用の形式。
// 確かめたこと（公式）:
//   https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf  （2027年度 一般選抜要項 14〜16ページ。B方式の英語は2時限目 12:50〜13:50＝60分・100点。解答方法は学部・科目により マークシート式のみ／マークシート式＋記述式／記述式のみ）
// 確かめられなかったこと（目安として書く）: 大問の数、大問ごとの配点、学科ごとの解答方式。
// この模試は 大問4題（科学・技術の長文2・語句整序・文法と語彙）にした。英文・設問はすべてこの模試のための書き下ろし。
// 本文の事実を確かめた資料:
//   面ファスナー: https://lemelson.mit.edu/resources/george-de-mestral ・ https://en.wikipedia.org/wiki/George_de_Mestral
//   コウモリ: https://www.aaas.org/discovering-sonar-bats ・ https://www.biosonar.bris.ac.uk/chapters/2/spallanzani3.htm （同1〜5ページ）
//   橋のすき間・氷の浮く理由は、高校の物理・化学基礎の範囲の内容。

const K = "rikadai-eigo";
type St = [string, string][];

const steps = (s: St) => s.map(([title, body]) => ({ title, body }));

const CHO = "h-eng-skill-chobun";
const V2000 = "h-eng-vocab-2000";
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

/** 語句整序 */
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
      id: `rke-${id}`,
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
  return { unit, tag: `${K}:${n}`, section: { id: `rke-${id}`, title, lead: "次の各問いに答えよ。", style: "mix", examOnly: true, questions } };
}

// =====================================================================
// 第1問　長文読解（内容理解）
// =====================================================================

const L1 = "次の英文を読み、問いに答えよ。";

const T1: ExamPoolSection[] = [
  P(1, "burr", CHO, "草の実とファスナー", L1, "What the Dog Brought Home",
    `In the 1940s a Swiss engineer named George de Mestral came home from a walk in the mountains and found that his dog's fur was full of burrs. Burrs are the small, round seed cases of certain plants, and anyone who has walked through long grass knows how hard it is to pull them off. Most people do so with a sigh and think no more about it. De Mestral put one under a microscope.

He saw hundreds of tiny hooks. Each of them was ready to catch anything that had a loop in it: cloth, hair, or fur. The plant had no interest in dogs, of course. It simply had seeds to send away, and an animal that passed by could carry them farther than the wind. What annoyed the walker was, from the plant's point of view, an excellent system of transportation.

De Mestral wondered whether the same idea could be used to hold two pieces of cloth together. If one side had hooks and the other had loops, they would stick firmly when pressed and come apart when pulled. The principle was easy to explain. Making it work was another matter. With the help of a weaver in France he produced a first version in cotton, but it soon wore out. Nylon turned out to be much stronger, and it could be formed into loops that kept their shape. The hooks, however, remained a problem, until he found that they could be made by cutting such loops in just the right place. It took him years to find a way of doing this by machine.

When the product at last appeared, it was not greeted with excitement. It looked cheap, some people said, and it was a long time before clothing makers took it seriously. Those who welcomed it were people with practical problems. Astronauts, for example, needed to fasten things while wearing thick gloves. Today it is found on shoes, bags, and medical equipment, and we no longer notice it.

The story is often used to show that nature is a great teacher. That is true, but it leaves something out. The burrs had been sticking to dogs, and to people, for thousands of years. The lesson was always there. What was new was somebody who, instead of throwing the burr away, asked what was holding it on.`,
    [
      ch("b1", 1, CHO, 60, "第1段落で、de Mestral がほかの多くの人とちがっていた点は何か。",
        ["He examined a burr closely instead of just removing it.", "He knew the names of all the plants in the mountains.", "He refused to take his dog into the long grass again.", "He asked a scientist to remove the burrs for him."], 0,
        ["正しい。Most people … think no more about it. De Mestral put one under a microscope. の対比に合う。", "誤り。植物の名前にくわしいという話ではない。", "誤り。犬をつれて行くのをやめたという話ではない。", "誤り。自分で顕微鏡を使った。"],
        "Most people と De Mestral の対比", [["多くの人", "取って、{{それで終わり}}。"], ["de Mestral", "{{顕微鏡}}で見た。"]]),
      ch("b2", 2, CHO, 80, "第2段落の \"an excellent system of transportation\" は、何を何によって運ぶしくみのことか。",
        ["seeds, by means of animals", "dogs, by means of engineers", "cloth, by means of hooks", "plants, by means of the wind"], 0,
        ["正しい。It simply had seeds to send away, and an animal … could carry them に合う。", "誤り。犬を運ぶ話ではない。", "誤り。布を運ぶ話ではない。", "誤り。風よりも遠くへ運べる、とくらべられている。"],
        "「植物の側から見れば」の言いかえ", [["運ばれるもの", "{{seeds}}（種）。"], ["運ぶもの", "通りかかった{{動物}}。"]], { think: true }),
      ch("b3", 2, CHO, 80, "第3段落の内容として正しいものを選べ。",
        ["The idea was simple, but it was difficult to put it into practice.", "The first version in cotton was stronger than the later one in nylon.", "The loops were more difficult to make than the hooks.", "A machine for making the hooks was completed within a few weeks."], 0,
        ["正しい。The principle was easy to explain. Making it work was another matter. に合う。", "誤り。綿のものは、すぐにすり切れた。", "誤り。最後まで問題だったのは、かぎのほう。", "誤り。It took him years とある。"],
        "another matter＝別の問題だ（そうかんたんではない）", [["原理", "説明は{{かんたん}}。"], ["実現", "綿 → {{ナイロン}} → ループを{{切って}}かぎを作る → 機械化に何年も。"]]),
      ch("b4", 3, CHO, 90, "最終段落で、筆者が言おうとしていることとして最も適切なものを選べ。",
        ["Nature offers many lessons, but someone has to ask the right question to learn from them.", "Nature is a better engineer than human beings will ever be.", "People should stop throwing away things that they find in the mountains.", "The burr is the most useful plant that has ever been discovered."], 0,
        ["正しい。The lesson was always there. What was new was somebody who … asked what was holding it on. に合う。", "誤り。人間とくらべて優れているという主張ではない。", "誤り。ごみの話ではない。", "誤り。もっとも役に立つ植物だという話ではない。"],
        "That is true, but it leaves something out. の but のあと", [["みとめる", "自然は{{よい先生}}だ。"], ["つけ加える", "新しかったのは、{{問いかけた人}}がいたこと。"]], { think: true }),
      tf("b5", 2, "Clothing makers welcomed the product as soon as it appeared.", 1, "it was a long time before clothing makers took it seriously とある。", "it was a long time before ～＝～するまでに長くかかった", [["本文", "It looked {{cheap}} … a long time before …。"], ["先に受け入れた人", "{{実用上の問題}}をかかえていた人たち。"]]),
      tf("b6", 2, "The product was useful for people whose hands were covered with thick gloves.", 0, "Astronauts … needed to fasten things while wearing thick gloves とある。", "具体例を、一般的に言いかえる", [["本文", "{{Astronauts}} … wearing thick gloves。"], ["言いかえ", "手ぶくろをした人にとって{{便利}}。"]]),
      tf("b7", 3, "De Mestral became richer than any other Swiss engineer of his time.", 2, "収入や財産についての記述はない。", "書いていないこと＝判断できない", [["さがす", "お金の話は{{出てこない}}。"], ["注意", "「成功したから金持ち」と{{想像}}で決めない。"]]),
    ]),

  P(1, "bat", CHO, "コウモリの謎", L1, "The Answer No One Believed",
    `In the late eighteenth century, an Italian scientist named Lazzaro Spallanzani was surprised by something he saw at night. An owl that was flying in his room lost its way and hit the walls when the last candle went out. A bat did not. In complete darkness it flew as easily as before, turning just in time to avoid everything in its path.

It was natural to suppose that bats had wonderful eyes. Spallanzani tested this idea, and found that bats that could not see flew just as well as those that could. Whatever they were using, it was not sight. Then he heard of the work of a Swiss researcher, Charles Jurine, who had tried closing the bats' ears with wax. These bats crashed into things. Spallanzani repeated the experiment with great care and came to a strange conclusion: bats need their ears in order to find their way.

It was the right answer, but it was not a satisfying one. To human ears, a flying bat is almost silent. What could it possibly be listening to? Spallanzani himself could not say. Georges Cuvier, one of the most famous scientists of the day, suggested instead that bats felt the air with their skin. He had done no experiments with bats, but his explanation was easy to understand and his name was well known. For more than a hundred years, it was his view that most people accepted.

The puzzle was solved in the United States in 1938. Donald Griffin, a student at Harvard, had heard that a physicist at the university, G. W. Pierce, had built a machine that could detect sounds too high for people to hear. He carried a cage of bats to the laboratory. When they were placed in front of the machine, the silent animals turned out to be extremely noisy. They were producing a stream of high cries and listening to the echoes.

It would be easy to laugh at Cuvier. But his mistake is a common one. When a result makes no sense, we are inclined to doubt the result rather than the limits of our own senses. The experiments had said clearly, "They are listening." The proper reply was not "That is impossible," but "Then there must be something to hear."`,
    [
      ch("t1", 1, CHO, 60, "第1段落で、フクロウの例が示されているのはなぜか。",
        ["To show how remarkable the bat's ability to fly in complete darkness is.", "To show that owls are more intelligent than bats.", "To explain why Spallanzani kept birds in his room.", "To prove that no animal can fly without light."], 0,
        ["正しい。真っ暗になると、フクロウはぶつかったが、コウモリはぶつからなかった。", "誤り。かしこさの比較ではない。", "誤り。飼っていた理由の話ではない。", "誤り。コウモリは暗闇でも飛べた。"],
        "対比によって、ふしぎさをきわだたせる", [["フクロウ", "明かりが消えると、壁に{{ぶつかる}}。"], ["コウモリ", "{{前と同じように}}飛ぶ。"]]),
      ch("t2", 2, CHO, 80, "第2段落の実験からわかることの組み合わせとして正しいものを選べ。",
        ["Bats can fly without sight, but not without hearing.", "Bats can fly without hearing, but not without sight.", "Bats need both sight and hearing to fly safely.", "Bats need neither sight nor hearing to fly safely."], 0,
        ["正しい。目が見えなくても飛べたが、耳をふさぐとぶつかった。", "誤り。逆である。", "誤り。目は必要なかった。", "誤り。耳は必要だった。"],
        "2つの実験の結果を整理する", [["目", "見えなくても{{飛べた}}。"], ["耳", "ふさぐと{{ぶつかった}}。"]]),
      ch("t3", 2, CHO, 80, "第3段落で、Spallanzani の結論が「満足のいくものではなかった」とされるのはなぜか。",
        ["Because no one could tell what sound the bats were listening to.", "Because Spallanzani had made many careless mistakes in his work.", "Because Jurine had already announced a different conclusion.", "Because bats made so much noise that the experiments had to stop."], 0,
        ["正しい。To human ears, a flying bat is almost silent. What could it possibly be listening to? に合う。", "誤り。with great care とある。", "誤り。Jurine の実験も、耳の大切さを示していた。", "誤り。人の耳には、ほとんど聞こえない。"],
        "正しい答え ≠ 納得のいく答え", [["正しい", "{{耳}}が必要。"], ["わからない", "いったい{{何を}}聞いているのか。"]], { think: true }),
      ch("t4", 2, CHO, 80, "Cuvier の説が広く受け入れられた理由として、本文で述べられているものを選べ。",
        ["It was easy to understand, and he was famous.", "It was supported by a large number of experiments.", "It was the same as the view of Spallanzani.", "It was confirmed by a machine that could detect high sounds."], 0,
        ["正しい。his explanation was easy to understand and his name was well known とある。", "誤り。He had done no experiments with bats とある。", "誤り。Spallanzani の考えとは、ちがう説。", "誤り。機械が使われたのは1938年。"],
        "説の「わかりやすさ」と「有名さ」は、証拠ではない", [["理由", "{{わかりやすさ}}と{{名声}}。"], ["足りないもの", "{{実験}}による証拠。"]]),
      ch("t5", 3, CHO, 90, "最終段落で、筆者が読者に伝えようとしていることは何か。",
        ["When a result seems impossible, we should consider that there may be something we cannot perceive.", "When a result seems impossible, we should repeat it until it agrees with what we expected.", "Famous scientists are always wrong about things outside their own field.", "Students usually make better discoveries than professors do."], 0,
        ["正しい。\"Then there must be something to hear.\" という返答が正しかった、とある。", "誤り。期待に合うまでくり返せ、とは言っていない。", "誤り。always とは言っていない。", "誤り。学生と教授の比較ではない。"],
        "not A but B の B が主張", [["まちがった返答", "「{{ありえない}}」。"], ["正しい返答", "「では、{{聞くべき何か}}があるはずだ」。"]], { think: true }),
      tf("t6", 2, "Griffin built a new machine in order to study bats.", 1, "機械を作ったのは Pierce で、Griffin はそこへコウモリを運んだ。", "だれがしたことかを確かめる", [["機械", "{{G. W. Pierce}} が作った。"], ["Griffin", "コウモリの{{かごを運んだ}}。"]]),
      tf("t7", 3, "Pierce had expected that bats would make high sounds.", 2, "Pierce がどう予想していたかは、書かれていない。", "人物の考えは、書いてあるときだけ「合う・合わない」", [["さがす", "Pierce の{{予想}}についての文はない。"], ["判断", "合うとも、合わないとも{{言えない}}。"]]),
    ]),
];

// =====================================================================
// 第2問　長文読解（空所補充・指示内容）
// =====================================================================

const L2 = "次の英文を読み、空所に入る最も適切なものを選べ。また、下線部などに関する問いに答えよ。";

const T2: ExamPoolSection[] = [
  P(2, "gap", CHO, "橋のすき間", L2, "The Gap in the Bridge",
    `If you walk slowly across a large bridge, you will find a place where the road seems to be broken. A line of metal teeth runs from one side to the other, and between the teeth there is an empty space. Cars make a small noise as they pass over it. It looks like a ( 1 ) in the design, but the bridge would be in danger without it.

Steel and concrete become longer when they are heated and shorter when they are cooled. The change is very small. A steel beam one meter long grows by only about 0.012 millimeters when its temperature rises by one degree. ( 2 ), a bridge is not one meter long, and the difference between a summer afternoon and a winter night is not one degree. Over a length of one kilometer and a difference of forty degrees, the change is ( 3 ) 48 centimeters. If there were no room for ①{{it}}, the steel would push against whatever was holding it, and something would bend or break.

Engineers therefore do not try to stop the bridge from moving. They decide where it will move, and leave a space there. The metal teeth allow the two sides to come together and draw apart ( 4 ) cars can still pass safely. The same thinking is used in long pipes, which are often given a bend so that they can stretch, and in railway tracks, which once had a gap at every joint. The regular sound of an old train was, in fact, ②{{the sound of summer being allowed for}}.

There is a lesson here that goes beyond bridges. When we want something to be strong, we usually think of making it firm. But a thing that cannot move at all has only two choices when the world around it changes: to win or to break. Good design often leaves a third. The empty space in the road, which seems to be ③{{nothing}}, is one of the most carefully calculated parts of the whole bridge.`,
    [
      bl("g1", 2, V2000, 1, ["mistake", "decoration", "success", "secret"],
        ["正しい。「設計のまちがいのように見えるが、なければ危険だ」とつながる。", "誤り。「かざり」では、but とのつながりが弱い。", "誤り。「成功」では、but と合わない。", "誤り。「秘密」では、文脈に合わない。"],
        "It looks like ～, but …＝見かけと実際", [["見かけ", "設計の{{まちがい}}。"], ["実際", "ないと{{危険}}。"]]),
      bl("g2", 2, CHO, 2, ["However", "Therefore", "For example", "In other words"],
        ["正しい。「変化は小さい。しかし、橋は1メートルではない」と、反対の方向へ進む。", "誤り。「したがって」。結果ではない。", "誤り。「たとえば」。例ではない。", "誤り。「言いかえれば」。言いかえではない。"],
        "小さい → しかし、大きな橋では", [["前", "1mで約{{0.012mm}}。"], ["後", "1kmで40度なら、{{約48cm}}。"]]),
      bl("g3", 2, V2000, 3, ["as much as", "as soon as", "as well as", "as if"],
        ["正しい。as much as ～「～ほども」と、量の大きさを強調する。", "誤り。「～するとすぐに」。", "誤り。「～と同様に」。", "誤り。「まるで～のように」。"],
        "as much as ＋ 量＝～ほども", [["計算", "約0.012mm×1000（m）×40（度）＝約480mm＝{{約48cm}}。"], ["強調", "{{as much as}} 48 centimeters。"]]),
      bl("g4", 2, G("setsuzokushi"), 4, ["while", "unless", "because", "than"],
        ["正しい。「（すき間が動く）一方で、車は安全に通れる」。", "誤り。「～でないかぎり」では、意味が通らない。", "誤り。車が通れることは、理由ではない。", "誤り。比較の文ではない。"],
        "while＝～しながら・その一方で", [["前", "両側が近づいたり{{はなれたり}}する。"], ["後", "車は{{安全に}}通れる。"]]),
      ch("g5", 2, CHO, 60, "下線部①の it がさすものは何か。",
        ["the change in length", "the temperature", "the steel factory", "the winter night"], 0,
        ["正しい。直前の文の主語 the change を受ける。長さの変化のための余地がなければ、ということ。", "誤り。温度のための余地ではない。", "誤り。工場の話は出てこない。", "誤り。冬の夜のための余地ではない。"],
        "代名詞は、直前の文の主語からさがす", [["直前", "{{the change}} is … 48 centimeters。"], ["room", "ここでは「部屋」ではなく「{{余地}}」。"]]),
      ch("g6", 3, CHO, 80, "下線部②の意味として最も適切なものを選べ。",
        ["The sound came from the gaps that were left so that the rails could grow longer in hot weather.", "The sound was heard only in summer, when many people traveled by train.", "The sound told the passengers that summer had come.", "The sound was made by engineers who were working on the tracks in summer."], 0,
        ["正しい。allow for ～ は「～を考えに入れておく」。夏にのびる分のすき間が、音のもとだった。", "誤り。夏だけの音ではない。", "誤り。夏の知らせの話ではない。", "誤り。工事の音ではない。"],
        "allow for ～＝～を見こんでおく", [["すき間", "レールの{{つぎ目}}ごとに1つ。"], ["意味", "夏に{{のびる分}}を見こんだ、すき間の音。"]], { think: true }),
      ch("g7", 3, CHO, 80, "下線部③の nothing とは、ここではどのようなものか。",
        ["an empty space that plays an important role", "a part of the bridge that is not useful", "a mistake that engineers failed to notice", "a cost that nobody wanted to pay"], 0,
        ["正しい。「何もない」ように見えるすき間が、もっとも注意深く計算された部分の一つだ、と述べている。", "誤り。役に立たないのではない。", "誤り。見落としではなく、計算されたもの。", "誤り。費用の話ではない。"],
        "見かけ（何もない）と実際（計算された部分）", [["seems", "{{何もない}}ように見える。"], ["is", "もっとも注意深く{{計算された}}部分の一つ。"]], { think: true }),
    ]),

  P(2, "ice", CHO, "氷はなぜ浮くのか", L2, "Ice on Top",
    `A cube of ice floats in a glass of water, and nobody is surprised. Yet it ought to be surprising. When most liquids become solid, their molecules move closer together, and the solid is heavier than the same volume of the liquid. A piece of solid candle wax, for example, ( 1 ) to the bottom of melted wax. Water does the opposite.

The reason lies in the way water molecules hold on to one another. In liquid water they are always moving, letting go of one neighbor and catching another, and they can come quite close together. When water freezes, each molecule takes a fixed position and is connected to four others in an open pattern, with a good deal of empty space inside. The same number of molecules ( 2 ) takes up more room. That is why a bottle full of water may break in the freezer, and why ice is nearly ten percent lighter than ①{{one would expect}} from the weight of water.

This small peculiarity has large consequences. In winter, a lake loses heat from its surface. As the water at the top cools, it becomes heavier and goes down, until the whole lake is at about four degrees. Below that temperature, ( 3 ), water begins to grow lighter again, so the coldest water stays on top and freezes there. The ice then acts as a cover, and slows the loss of heat from the water below. Fish spend the winter in the dark, under a roof made of ②{{the very thing that might have killed them}}.

Imagine a world in which ice sank. Lakes would freeze from the bottom, and the ice, lying far from the warmth of the sun, might not melt completely in summer. Life in cold places would be much more difficult. We do not usually feel grateful to a cube of ice. But the next time one knocks gently against your glass, it may be worth remembering that it is behaving ( 4 ) a very unusual way.`,
    [
      bl("i1", 1, V2000, 1, ["sinks", "rises", "floats", "burns"],
        ["正しい。固体のほうが重いので「沈む」。Water does the opposite. とも合う。", "誤り。「のぼる」では、水と同じになる。", "誤り。「浮く」では、水と同じになる。", "誤り。「燃える」では、文脈に合わない。"],
        "Water does the opposite. から逆算する", [["ろう", "固体は底に{{沈む}}。"], ["水", "固体（氷）が{{浮く}}。"]]),
      bl("i2", 2, CHO, 2, ["therefore", "nevertheless", "instead", "otherwise"],
        ["正しい。すき間の多い並び方をするので、その結果、より大きな場所をとる。", "誤り。「それにもかかわらず」では、逆の関係になる。", "誤り。「その代わりに」では、合わない。", "誤り。「さもなければ」では、合わない。"],
        "原因（すき間が多い）→ 結果（体積がふえる）", [["原因", "an {{open}} pattern … empty space。"], ["結果", "takes up more {{room}}（場所）。"]]),
      bl("i3", 2, CHO, 3, ["however", "for instance", "as a result", "in the same way"],
        ["正しい。冷えるほど重くなる、という流れが、4度を境に逆になる。", "誤り。例ではない。", "誤り。前の内容の結果ではない。", "誤り。同じではなく、逆になる。"],
        "4度を境に、向きが変わる", [["4度まで", "冷えるほど{{重く}}なる。"], ["4度より下", "ふたたび{{軽く}}なる。"]]),
      bl("i4", 1, G("zenchishi"), 4, ["in", "on", "by", "at"],
        ["正しい。in a ～ way「～なやり方で」。", "誤り。way は on とは結びつかない（on the way は「途中で」）。", "誤り。by a ～ way とは言わない。", "誤り。at a ～ way とは言わない。"],
        "in a ～ way＝～な方法・ようすで", [["形", "{{in}} a very unusual {{way}}。"], ["似た形", "in this way「このようにして」。"]]),
      ch("i5", 2, G("kandai"), 60, "下線部①の内容として最も適切なものを選べ。",
        ["what people would think if ice had the same density as water", "what people wish ice would look like", "what one person wrote about ice in the past", "what a scientist expects to discover in the future"], 0,
        ["正しい。水の重さから考えれば、同じ体積なら同じ重さのはずだ、という予想。one は「一般の人」。", "誤り。願望の話ではない。", "誤り。過去のだれかの文章ではない。", "誤り。将来の発見の話ではない。"],
        "than one would expect＝（ふつうに）予想されるよりも", [["one", "一般の{{人}}。"], ["予想", "同じ体積なら、{{水と同じ}}重さのはず。"]]),
      ch("i6", 2, CHO, 60, "下線部②の the very thing がさすものは何か。",
        ["ice", "the sun", "darkness", "warm water"], 0,
        ["正しい。湖が底からこおれば、魚は生きられなかったかもしれない。その氷が、屋根になって魚を守る。", "誤り。太陽は屋根の材料ではない。", "誤り。暗さは屋根の材料ではない。", "誤り。あたたかい水は、屋根ではない。"],
        "the very ～＝まさにその～", [["屋根", "湖の表面の{{氷}}。"], ["皮肉", "魚の命をうばうかもしれないものが、魚を{{守る}}。"]], { think: true }),
      ch("i7", 3, CHO, 90, "本文の内容に合うものを選べ。",
        ["Ice on the surface of a lake keeps the water below from losing heat quickly.", "Water becomes heavier and heavier as it cools from ten degrees to zero.", "A bottle full of water breaks in the freezer because ice is heavier than water.", "If ice sank, lakes would freeze from the top and melt easily in summer."], 0,
        ["正しい。The ice then acts as a cover, and slows the loss of heat とある。", "誤り。約4度より下では、ふたたび軽くなる。", "誤り。重いからではなく、体積がふえるから。", "誤り。底からこおり、夏にも完全にはとけないかもしれない。"],
        "因果と、向きの変わる所に注意", [["ふた", "熱の失われるのを{{おそくする}}。"], ["4度", "ここで重さの変化の{{向きが変わる}}。"]], { think: true }),
    ]),
];

// =====================================================================
// 第3問　語句整序
// =====================================================================

const T3: ExamPoolSection[] = [
  Gs(3, "seijo-a", G("bunkei"), "語句整序（1）", [
    od("o1", 2, G("futeishi"), "「この装置は、水の温度をはかるのに使われる。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["This device", "is", "used", "to measure", "the temperature", "of water"],
      "be used to do＝～するのに使われる", [["形", "is {{used to measure}}。"], ["区別", "be used to {{doing}}＝～するのに慣れている。"]]),
    od("o2", 2, G("tokushu"), "「実験がなぜ失敗したのか、だれにもわからなかった。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["No one", "knew", "why", "the experiment", "had", "failed"],
      "間接疑問＝疑問詞＋S＋V", [["語順", "why {{the experiment had failed}}。"], ["時制", "失敗は、knew より前 → {{過去完了}}。"]]),
    od("o3", 3, G("kandai"), "「私たちが使った方法は、思っていたよりも簡単だった。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["The method", "we", "used", "was", "easier", "than", "we had expected"],
      "関係代名詞の省略＋比較", [["主語", "The method {{(that) we used}}。"], ["比較", "easier than {{we had expected}}。"]]),
  ]),
  Gs(3, "seijo-b", G("bunkei"), "語句整序（2）", [
    od("p1", 2, G("bunkei"), "「その結果を見て、彼は考えを変えた（＝その結果が、彼に考えを変えさせた）。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["The result", "made", "him", "change", "his mind"],
      "make＋人＋動詞の原形＝人に～させる", [["形", "made him {{change}}（原形）。"], ["語句", "change one's {{mind}}＝考えを変える。"]]),
    od("p2", 3, G("hikaku"), "「光ほど速く進むものはない。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["Nothing", "travels", "as", "fast", "as", "light"],
      "Nothing ～ as … as A＝Aほど…なものはない", [["形", "{{Nothing}} travels as fast as light。"], ["書きかえ", "Light travels {{faster than anything else}}。"]]),
    od("p3", 3, G("kateiho"), "「もし水がなければ、生命は存在できないだろう。」という意味になるように、語句を並べかえて英文を完成させよ。",
      ["If", "it", "were not for", "water,", "life", "could not", "exist"],
      "If it were not for ～＝もし～がなければ", [["形", "{{If it were not for}} water,。"], ["書きかえ", "{{Without}} water, / But for water,。"]]),
  ]),
];

// =====================================================================
// 第4問　文法・語彙
// =====================================================================

const T4: ExamPoolSection[] = [
  Gs(4, "goi-a", V2000, "文法・語彙（1）", [
    fill("e1", 2, G("bunshikobun"), "(　　) from a distance, the machine looks like a sleeping animal.", ["Seen", "Seeing", "To see", "Having seen"],
      ["正しい。the machine is seen という受け身の関係なので、過去分詞の分詞構文。", "誤り。機械が「見る」のではない。", "誤り。不定詞の主語も機械になり、意味が合わない。", "誤り。能動の形なので、意味が合わない。"],
      "分詞構文の主語＝主節の主語", [["主語", "{{the machine}}。"], ["関係", "見{{られる}} → Seen。"]]),
    fill("e2", 2, G("hikaku"), "This battery lasts three times (　　) the old one.", ["as long as", "longer as", "as longer than", "so long than"],
      ["正しい。倍数＋as ～ as。", "誤り。longer のあとは than。", "誤り。as と比較級は、いっしょに使わない。", "誤り。so ～ than という形はない。"],
      "倍数＋as ～ as …", [["語順", "{{three times}} as long as。"], ["意味", "古い電池の{{3倍}}長もちする。"]]),
    fill("e3", 2, V2000, "The data (　　) that the temperature is rising little by little.", ["suggest", "invite", "forgive", "borrow"],
      ["正しい。suggest that ～「～ということを示している」。", "誤り。「招待する」。", "誤り。「ゆるす」。", "誤り。「借りる」。"],
      "data / results suggest that ～", [["意味", "データが～を{{示す}}。"], ["似た動詞", "{{show・indicate}} that ～。"]]),
    fill("e4", 2, V2000, "Plastic does not (　　) electricity, so it is used to cover wires.", ["conduct", "contact", "contain", "consult"],
      ["正しい。conduct electricity「電気を通す」。", "誤り。「接触する・連絡する」。", "誤り。「ふくむ」。", "誤り。「相談する」。"],
      "conduct＝（電気・熱を）伝える、（実験を）行う", [["電気", "{{conduct}} electricity。"], ["実験", "{{conduct}} an experiment。"]]),
    fill("e5", 3, G("kateiho"), "If the engineers had checked the bridge earlier, the accident (　　).", ["could have been prevented", "could be prevented", "had been prevented", "can have prevented"],
      ["正しい。過去の事実に反する仮定なので、助動詞の過去形＋have＋過去分詞。しかも受け身。", "誤り。現在や未来についての言い方になる。", "誤り。主節には、助動詞の過去形が必要。", "誤り。事故は「防がれる」側で、能動は合わない。"],
      "仮定法過去完了＋受け身", [["if 節", "{{had checked}}。"], ["主節", "could {{have been}} prevented。"]]),
    fill("e6", 2, G("zenchishi"), "The new material is made (　　) used paper and rice.", ["from", "of", "into", "by"],
      ["正しい。もとの形がわからなくなる原料には from。", "誤り。of は、見て材料がわかるとき（a desk made of wood）。", "誤り。into は「～に作りかえられる」と、製品が続く。", "誤り。by のあとは、作った人。"],
      "be made from（原料）／of（材料）／into（製品）", [["from", "Cheese is made {{from}} milk。"], ["into", "Milk is made {{into}} cheese。"]]),
    fill("e7", 2, G("daimeishi"), "The boiling point of alcohol is lower than (　　) of water.", ["that", "it", "those", "one"],
      ["正しい。the boiling point のくり返しをさけ、of water がつくので that。", "誤り。it は、うしろから of ～ で修飾できない。", "誤り。単数なので those ではない。", "誤り。one of water とは言わない。"],
      "that of ～＝（前の単数名詞）of ～", [["受けるもの", "{{the boiling point}}。"], ["複数なら", "{{those}} of ～。"]]),
    fill("e8", 2, V2000, "We need to find a solution that is both cheap and (　　).", ["effective", "infected", "affected", "defective"],
      ["正しい。「安くて効果的な」解決策。", "誤り。「感染した」。", "誤り。「影響を受けた」。", "誤り。「欠陥のある」。"],
      "effective＝効果的な／defective＝欠陥のある", [["effective", "名詞は {{effect}}（効果）。"], ["まぎらわしい語", "{{affect}}（動詞・影響する）。"]]),
  ]),
  Gs(4, "goi-b", V2000, "文法・語彙（2）", [
    fill("h1", 2, G("setsuzokushi"), "The result was not what we had expected; (　　), it was very interesting.", ["nevertheless", "therefore", "otherwise", "for example"],
      ["正しい。「予想とはちがったが、それでも、とてもおもしろかった」。", "誤り。「したがって」では、つながらない。", "誤り。「さもなければ」では、つながらない。", "誤り。例ではない。"],
      "nevertheless＝それにもかかわらず", [["前", "予想と{{ちがった}}。"], ["後", "{{それでも}}、おもしろかった。"]]),
    fill("h2", 2, G("kandai"), "This is the reason (　　) metal feels colder than wood.", ["why", "which", "what", "how"],
      ["正しい。先行詞 the reason のあとは why。", "誤り。which なら for which とする。", "誤り。先行詞があるので what は使えない。", "誤り。the reason how とは言わない。"],
      "the reason why S V", [["うしろ", "metal feels colder than wood（{{完全な文}}）。"], ["言いかえ", "why ＝ {{for which}}。"]]),
    fill("h3", 2, V2000, "The amount of light (　　) with the distance from the lamp.", ["decreases", "decides", "declares", "decorates"],
      ["正しい。「ランプからはなれるにつれて減る」。", "誤り。「決める」。", "誤り。「宣言する」。", "誤り。「かざる」。"],
      "decrease⇔increase", [["意味", "{{decrease}}＝減る。"], ["with", "「～{{につれて}}」。"]]),
    fill("h4", 2, G("judo"), "The robot is being (　　) by a group of students.", ["tested", "testing", "test", "to test"],
      ["正しい。be being＋過去分詞「～されているところだ」。", "誤り。being testing とは言わない。", "誤り。原形は置けない。", "誤り。不定詞は置けない。"],
      "進行形の受け身＝be being＋過去分詞", [["形", "is {{being tested}}。"], ["能動", "A group of students {{is testing}} the robot。"]]),
    fill("h5", 3, G("tokushu"), "Only after repeating the experiment (　　) that the first result was wrong.", ["did they find", "they found", "they did find", "found they"],
      ["正しい。Only＋副詞句が文頭に出ると、倒置が起こる。", "誤り。倒置になっていない。", "誤り。did の位置がちがう。", "誤り。一般動詞は、そのままでは前に出ない。"],
      "Only after ～ ＋ did S V", [["語順", "Only after … {{did they find}}。"], ["もとの文", "They found it only after repeating …。"]]),
    fill("h6", 2, V2000, "Please (　　) the two graphs and explain the difference.", ["compare", "complain", "compete", "compose"],
      ["正しい。「2つのグラフをくらべて、ちがいを説明しなさい」。", "誤り。「不平を言う」。", "誤り。「競争する」。", "誤り。「組み立てる・作曲する」。"],
      "compare A and B / A with B", [["形", "{{compare}} the two graphs。"], ["名詞", "{{comparison}}。"]]),
    fill("h7", 2, G("domeishi"), "It is no use (　　) to push the button when the power is off.", ["trying", "to be tried", "tried", "try"],
      ["正しい。It is no use doing「～してもむだだ」。", "誤り。受け身では、意味が合わない。", "誤り。過去分詞は置けない。", "誤り。原形は置けない。"],
      "It is no use doing＝～してもむだだ", [["形", "It is no use {{trying}}。"], ["似た形", "{{There is no}} doing＝～できない。"]]),
    fill("h8", 2, V2000, "Water is (　　) of hydrogen and oxygen.", ["composed", "supposed", "exposed", "opposed"],
      ["正しい。be composed of ～「～からできている」。", "誤り。be supposed to do「～することになっている」。", "誤り。be exposed to ～「～にさらされる」。", "誤り。be opposed to ～「～に反対している」。"],
      "be composed of＝consist of＝be made up of", [["形", "be {{composed of}} ～。"], ["能動で", "Water {{consists of}} hydrogen and oxygen。"]]),
  ]),
];

export const U_RIKADAI_EIGO: UnivExam = {
  key: K,
  univ: "東京理科大学",
  kamoku: "英語",
  tier: "学習院・東京理科",
  order: 152,
  basis: "一般選抜 B方式（理系の学部）の傾向を参考（60分・100点は2027年度の一般選抜要項で確認。大問の数・大問ごとの配点・解答方式は目安）",
  format: "大問4題・60分・100点。科学・技術を題材にした長文2題（内容理解・空所補充・指示内容）、語句整序、文法・語彙。",
  minutes: 60,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　長文読解（内容理解）", lead: L1, count: [7, 7], mix: [0.2, 0.5, 0.3], points: 38, prefer: "material", poolTag: `${K}:1` },
    { title: "第2問　長文読解（空所補充・指示内容）", lead: L2, count: [7, 7], mix: [0.2, 0.5, 0.3], points: 31, prefer: "material", poolTag: `${K}:2` },
    { title: "第3問　語句整序", lead: "次の各問いに答えよ。", count: [3, 3], mix: [0, 0.4, 0.6], points: 15, prefer: "single", poolTag: `${K}:3` },
    { title: "第4問　文法・語彙", lead: "次の各問いに答えよ。", count: [8, 8], mix: [0.2, 0.6, 0.2], points: 16, prefer: "single", poolTag: `${K}:4` },
  ],
  pool: [...T1, ...T2, ...T3, ...T4, ...tasuPool("rikadai-eigo")],
};
