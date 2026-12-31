import { HANDAI_LISTENING_TASU } from "./kokuritsu-tasu";
import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { QuestionB, Skill, SolutionStep } from "@/lib/moshi/types";

// 大阪大学型 英語（外国語学部）（国公立・2次）。外国語学部の個別学力検査の形式を参考にした練習用の型。
//   120分・100点・大問5題。Ⅰ 英文和訳（下線部2か所）、Ⅱ 長文総合読解、Ⅲ 自由英作文（80語程度）、
//   Ⅳ 和文英訳（下線部2か所）、Ⅴ リスニング（500語程度の英文を2回聞く）。
//   外国語学部以外の版は handai-eigo.ts（4題・リスニングなし）。
//   英文・和文・設問はすべてこの型のために書き下ろした。登場する町や人物、団体はすべて架空で、
//   実在の人物の発言は使っていない。
//   配点は大学が公表していないので、Ⅰ20・Ⅱ25・Ⅲ15・Ⅳ25・Ⅴ15＝100点をアオハルの目安とした。
// 参考（形式の確認）:
//   https://www.osaka-u.ac.jp/ja/admissions/faculty/general/pastexam-answer/r8 （令和8年度の問題。
//     外国語学部の英語は5題で、Ⅴがリスニング（2回読み上げ、設問は日本語で答える）。Ⅰ(A)とⅡの英文は著作権の関係で非公開。
//     2026/12 に原本で確認した）
//   https://www.osaka-u.ac.jp/ja/education/announcement/main/policies/undergraduate_policy.html （学士課程の各ポリシー）

const U = {
  chobun: "h-eng-skill-chobun",
  wabun: "h-eng-skill-wabun",
  jiyu: "h-eng-skill-jiyu",
  listening: "h-eng-skill-listening",
  vocab: "h-eng-vocab-2000",
  setsuzoku: "h-eng-gram-setsuzokushi",
  bunshi: "h-eng-gram-bunshikobun",
  kandai: "h-eng-gram-kandai",
} as const;

type St = [string, string];
type Rub = [string, number, string[]][];
const steps = (s: St[]): SolutionStep[] => s.map(([title, body]) => ({ title, body }));
const SK: Skill = "思考・判断・表現";

/** 4択 */
function C(id: string, difficulty: 1 | 2 | 3, unit: string, prompt: string, options: string[], correct: number, why: string[], point: string, st: St[]): QuestionB {
  return { id, type: "B", difficulty, points: 5, seconds: 60 + 30 * difficulty, skill: SK, unit, prompt, answer: { kind: "choice", options, correct, why }, point, steps: steps(st) };
}

/** 記述（和訳・内容説明・英訳・英作文・リスニングの答え） */
function Wr(id: string, difficulty: 1 | 2 | 3, unit: string, prompt: string, limit: { min?: number; max?: number; unit: "語" | "字" } | undefined, model: string, rubric: Rub, point: string, st: St[], seconds: number, also?: string[]): QuestionB {
  const points = rubric.reduce((s, r) => s + r[1], 0);
  return {
    id,
    type: "B",
    difficulty,
    points,
    seconds,
    skill: SK,
    unit,
    prompt,
    answer: {
      kind: "written",
      ...(limit ? { limit } : {}),
      model,
      rubric: rubric.map(([label, p, keywords]) => ({ label, points: p, keywords })),
      ...(also ? { alsoModels: also } : {}),
    },
    point,
    steps: steps(st),
  };
}

function sec(tag: number, id: string, unit: string, title: string, lead: string, material: { lang: "ja" | "en"; title?: string; body: string; notes?: { word: string; meaning: string }[] } | null, questions: QuestionB[], pick: number, style: "reading" | "writing"): ExamPoolSection {
  return {
    unit,
    tag: `handai-eigo-gaikokugo:${tag}`,
    section: {
      id: `handai-eng-f-${id}`,
      title,
      lead,
      style,
      examOnly: true,
      ...(material ? { material: [{ kind: "passage" as const, ...material }] } : {}),
      pick,
      questions,
    },
  };
}

const jtRubric = (frame: string, fk: string[], word: string, wk: string[]): Rub => [
  [`構文の把握：${frame}`, 4, fk],
  [`語句の訳：${word}`, 3, wk],
  ["日本語として自然で、訳しもれ・つけ足しがない", 3, []],
];

// =====================================================================
// 第1問　英文和訳
// =====================================================================

const JT_LEAD = "次の英文を読み、下線部を日本語に訳せ。";

const P1: ExamPoolSection[] = [
  sec(1, "jt-map", U.chobun, "英文和訳（地図と土地）", JT_LEAD, {
    lang: "en",
    title: "What a Map Leaves Out",
    body: `A map is useful precisely because it is not the place it represents. {{(A) However detailed a map may be, it must leave something out; a chart that recorded every stone and every blade of grass would be as hard to read as the ground itself.}} Choosing what to omit is therefore not a failure of the map but the very work of making one.

The difficulty is that these choices rarely announce themselves. A road appears as a clean line, and the slope it climbs vanishes. A boundary is drawn where, on the hillside, there is only grass. {{(B) Readers who have never walked the land tend to take the simplifications of the map for the shape of the world, and are surprised when the two do not agree.}} The remedy is not to abandon maps, which would leave us far worse off, but to remember who drew them and for what purpose.`,
  }, [
    Wr("a", 2, U.setsuzoku, "下線部(A)を日本語に訳せ。", undefined,
      "地図がどれほど詳しくても、何かを省かずにはいられない。すべての石ころや一本一本の草まで記録した図面は、土地そのものと同じくらい読みにくいものになるだろう。",
      jtRubric("However 形容詞 may V「どれほど～であっても」・a chart that … would be as hard to read as …", ["どれほど", "であっても", "と同じくらい"], "leave out・blade of grass・the ground itself", ["省", "草", "土地そのもの"]),
      "However + 形容詞 + 主語 + 動詞 で「どれほど～でも」", [
        ["前半", "{{However detailed a map may be}}＝「地図がどれほど詳しくても」。語順の入れかえに気づく。"],
        ["後半", "would be は仮定法。「もし記録したとしたら{{〜だろう}}」と訳す。"],
      ], 360),
    Wr("b", 3, U.chobun, "下線部(B)を日本語に訳せ。", undefined,
      "その土地を歩いたことのない読み手は、地図の単純化を世界の姿そのものと取りちがえがちで、その二つが食いちがうと驚くことになる。",
      jtRubric("take A for B「A を B と思いこむ」・関係代名詞 who の限定", ["取りちが", "思いこ"], "simplifications・the shape of the world・do not agree", ["単純化", "姿", "食いちが"]),
      "take A for B は「A を B だと(誤って)思う」", [
        ["主語", "{{Readers who have never walked the land}}＝「その土地を歩いたことのない読み手」。"],
        ["熟語", "{{take A for B}}。「A のために B を取る」ではない。"],
      ], 360),
  ], 2, "reading"),
  sec(1, "jt-silence", U.chobun, "英文和訳（沈黙と会話）", JT_LEAD, {
    lang: "en",
    title: "The Uses of Silence",
    body: `In conversation, silence is often treated as a gap to be filled. {{(A) We learn early that a pause longer than a second or two is awkward, and we hurry to cover it, as though the exchange would collapse if left unsupported for a moment.}} Yet in some settings a pause is not an absence but a signal.

Interpreters working between languages know this well. {{(B) What sounds to one speaker like hesitation may be, to the other, the ordinary space in which a reply is prepared, and a listener who rushes in to fill it may seem not helpful but impatient.}} The problem is not that one habit is right and the other wrong. It is that neither side can see its own habit as a habit.`,
  }, [
    Wr("a", 2, U.setsuzoku, "下線部(A)を日本語に訳せ。", undefined,
      "一、二秒を超える間はきまりが悪いものだと私たちは早くから学び、まるで少しのあいだ支えを失えばそのやりとりが崩れてしまうかのように、急いでそれを埋めようとする。",
      jtRubric("as though SV「まるで～かのように」・if left unsupported の分詞構文（省略）", ["まるで", "かのよう"], "awkward・hurry to cover・collapse", ["きまりが悪", "急", "崩れ"]),
      "if left … は if it were left … の省略", [
        ["as though", "{{まるで〜かのように}}。仮定法なので would collapse。"],
        ["省略", "{{if (it were) left unsupported}}。主語＋be の省略に気づく。"],
      ], 360),
    Wr("b", 3, U.chobun, "下線部(B)を日本語に訳せ。", undefined,
      "一方の話し手にはためらいのように聞こえるものが、もう一方にとっては返事を用意するためのごくふつうの間であることもあり、それを埋めようと急いで割って入る聞き手は、親切ではなくせっかちだと受け取られかねない。",
      jtRubric("What sounds … may be … の名詞節主語・to one / to the other の対比", ["聞こえるもの", "にとって"], "hesitation・the ordinary space・impatient", ["ためらい", "ふつうの間", "せっかち"]),
      "What で始まる名詞節が主語。対比の to one / to the other を見落とさない", [
        ["主語", "{{What sounds to one speaker like hesitation}}。"],
        ["対比", "to one ↔ {{to the other}}。訳でも対比をはっきりさせる。"],
      ], 360),
  ], 2, "reading"),
];

// =====================================================================
// 第2問　長文総合読解
// =====================================================================

const LR_LEAD = "次の英文を読み、設問に答えよ。";

const P2: ExamPoolSection[] = [
  sec(2, "lr-names", U.chobun, "長文読解（地名のゆくえ）", LR_LEAD, {
    lang: "en",
    title: "The Names of Places",
    body: `In the valley town of Harrowfield, the old bridge is still called the Mill Bridge, though the mill burned down in 1904 and no one alive remembers it. Visitors find this puzzling. A name, they assume, should describe what is there.

Place names, however, are less like labels than like fossils. {{(1) They preserve a layer of the past that has otherwise been removed}}, and they do so without anyone deciding that it should be preserved. The townspeople did not vote to remember the mill; they simply went on saying where they were going.

This stubbornness can be inconvenient. Emergency services in Harrowfield once spent eleven minutes looking for a street that appeared on no official map, because the caller had used a name that the council had replaced thirty years earlier. After that, the council printed a leaflet listing old and new names side by side. {{(2) It was, in effect, a dictionary of a language that no one admitted to speaking.}}

There is a temptation to regard such names as obstacles to be cleared away. Yet the same stubbornness carries information that nothing else does. A line of fields called the Water Meadows marks ground that floods; a lane called Smoke Alley runs where a tannery once stood. {{(3) Planners who ignore these names sometimes rediscover, at considerable expense, what the names had been saying all along.}}

What makes the question difficult is that names are not only records. They are also claims. To rename a street is to say something about whose history the place belongs to, and the people who object are rarely objecting to the inconvenience. ( ア ) In Harrowfield the argument over the Mill Bridge has lasted longer than the mill itself did.`,
    notes: [
      { word: "tannery", meaning: "皮なめし工場" },
      { word: "council", meaning: "（地方自治体の）議会・役所" },
    ],
  }, [
    C("q1", 2, U.vocab, "下線部(1) They preserve a layer of the past that has otherwise been removed の内容として最も適切なものを選べ。", [
      "地名は、ほかでは失われてしまった過去の一部分を残している。",
      "地名は、過去の出来事を正確に記録するために作られる。",
      "地名は、古いものを取りのぞくはたらきをもっている。",
      "地名は、過去を思い出す人がいるかぎり残り続ける。",
    ], 0, [
      "otherwise＝「そうでなければ（地名がなければ）」。ほかの手段では消えてしまった層が残る、という意味。",
      "「誰かが保存しようと決めたわけではない」と直後にあるので、記録のために作られたのではない。",
      "remove されたのは過去の層のほうで、地名が取りのぞくのではない。",
      "覚えている人がいなくても残る、というのが本文の趣旨（1904年の水車小屋を誰も覚えていない）。",
    ], "otherwise は「そうでなければ」。何がなければかを補って読む", [
      ["otherwise", "{{地名がなければ}}消えていた層。"],
      ["根拠", "直後に「誰も保存しようと決めていない」とある。"],
    ]),
    Wr("q2", 3, U.chobun, "下線部(2) It was, in effect, a dictionary of a language that no one admitted to speaking. とはどういうことか。日本語で説明せよ（六十字以内）。", { max: 60, unit: "字" },
      "役所の新旧の一覧は、公には使われないはずなのに、人々が実際に使い続けている古い地名の、辞書にあたるものだったということ。",
      [["新旧の地名を並べた一覧が辞書にあたる、という対応", 3, ["一覧", "辞書"]], ["公には使われていないことになっている、という点", 3, ["公", "認めて", "正式"]], ["実際には人々が使い続けている、という点", 3, ["実際", "使い続け"]]],
      "a language that no one admitted to speaking＝「誰も話していることを認めない言語」", [
        ["比喩", "{{古い地名}}＝言語、{{一覧}}＝辞書。"],
        ["ねじれ", "{{公には使っていない}}のに{{実際には使う}}。ここを書く。"],
      ], 330),
    C("q3", 2, U.chobun, "下線部(3) の内容として最も適切なものを選べ。", [
      "古い地名を無視した計画者が、あとで大きな費用をかけて、その地名が示していた事実を知ることになる。",
      "古い地名を無視した計画者が、費用を抑えて土地の歴史を調べ直す。",
      "古い地名は費用がかかるので、計画者はそれを使わないようにしている。",
      "計画者は古い地名を調べることで、工事の費用を大きく減らすことができる。",
    ], 0, [
      "rediscover, at considerable expense, what the names had been saying＝「かなりの費用をかけて、地名が言っていたことを知り直す」。",
      "at considerable expense は「かなりの出費をして」。費用を抑えるのではない。",
      "費用がかかるのは地名を使うことではなく、無視した結果である。",
      "本文は「無視すると高くつく」と言っており、減らせるとは書いていない。",
    ], "挿入句 at considerable expense がどこにかかるかを見る", [
      ["構文", "rediscover 〜 at considerable expense。{{高くつく}}。"],
      ["例", "{{Water Meadows}}＝水に浸かる土地、という前の例とつながる。"],
    ]),
    C("q4", 2, U.chobun, "空所（ ア ）に入れるのに最も適切な一文を選べ。", [
      "They are objecting to the claim.",
      "They are objecting to the cost of new signs.",
      "They have simply forgotten the old name.",
      "They prefer names that describe what is there.",
    ], 0, [
      "直前に「名前は主張でもある」「不便さに反対しているのではない」とあるので、反対しているのは主張に対してである。",
      "不便さに反対しているのではない、と直前で否定されている。費用もその一種。",
      "忘れているなら反対しない。文脈に合わない。",
      "第1段落で否定された訪問者の思いこみであり、ここでの反対者の立場ではない。",
    ], "直前の否定文「rarely objecting to the inconvenience」の受け皿を探す", [
      ["流れ", "名前は{{claim（主張）}}でもある → 反対の対象もそれ。"],
    ]),
    Wr("q5", 3, U.chobun, "本文全体をふまえ、筆者が古い地名についてどのように考えているかを日本語で説明せよ（百二十字以内）。", { max: 120, unit: "字" },
      "古い地名は、誰かが残そうと決めたものではないが、失われた過去や、水に浸かる土地といった役立つ情報を伝えている。同時に、その場所が誰の歴史に属するかという主張でもあるので、不便だというだけで消し去ってよいものではないと考えている。",
      [["意図せずに過去を保存しているという性質", 3, ["意図", "決めた", "保存"]], ["実際に役立つ情報を伝えるという面", 3, ["情報", "役立", "浸かる"]], ["誰の歴史に属するかという主張でもあるという面", 3, ["主張", "歴史", "属する"]], ["単に消してよいものではない、という結論", 3, ["消", "障害"]]],
      "「記録」と「主張」の二面を両方書くのが要点", [
        ["面1", "意図せず残る{{記録}}。"],
        ["面2", "誰の歴史かという{{主張}}。"],
        ["結論", "{{単なる障害ではない}}。"],
      ], 420),
  ], 5, "reading"),
  sec(2, "lr-walk", U.chobun, "長文読解（歩く速さ）", LR_LEAD, {
    lang: "en",
    title: "At Walking Pace",
    body: `When the railway reached the town of Elderbrook in 1871, the local paper predicted that distance would cease to matter. In one sense it was right. ( ア ) In another sense it could hardly have been more wrong, for the town soon discovered that distance had not disappeared; it had only been redistributed.

Before the railway, everything within a few hours' walk was near, and everything beyond it was far, in a way that did not depend much on who you were. {{(1) The new line replaced that rough equality with a geography of timetables, in which a village twenty miles down the track was closer than a farm three miles up the hill.}} People who lived beside a station found the world had opened; people who did not found that it had quietly closed.

This pattern has repeated itself with every improvement in speed. Each time, the gains are described as if they were shared by everyone. {{(2) In practice, speed is never distributed evenly, and the places it passes over become, for the first time, places that are passed over.}} A hamlet that was merely remote becomes a hamlet that has been bypassed, which is a different and harder thing to be.

None of this is an argument against railways. {{(3) It is an argument for noticing that a change in how fast we move is also a change in where things are.}} Elderbrook's own experience suggests as much: within a generation, the shops had moved from the market square to the station road, and the square, which had not moved at all, was nonetheless somewhere else.`,
    notes: [{ word: "hamlet", meaning: "小さな集落" }],
  }, [
    C("q1", 2, U.chobun, "空所（ ア ）に入れるのに最も適切な一文を選べ。", [
      "Journeys that had taken a day now took an hour.",
      "The paper had never been reliable about such matters.",
      "Few people in the town could afford a ticket.",
      "The railway was soon closed again.",
    ], 0, [
      "「ある意味では正しかった」を受けるので、距離が問題でなくなったことを示す内容が入る。",
      "新聞の信頼性の話は本文に出てこない。",
      "切符が買えないなら「正しかった」の説明にならない。",
      "鉄道は続いており、本文と矛盾する。",
    ], "In one sense it was right. の直後なので、「正しかった」中身が入る", [
      ["流れ", "{{正しかった}}→具体→{{しかし間違っていた}}。"],
    ]),
    Wr("q2", 3, U.chobun, "下線部(1)を日本語に訳せ。", undefined,
      "新しい路線は、そのおおまかな平等を時刻表の地理に置きかえた。その地理では、線路沿いに二十マイル先の村のほうが、丘を三マイル上がったところの農場よりも近かったのである。",
      jtRubric("replace A with B・in which の関係副詞節", ["置きかえ", "その地理では"], "rough equality・a geography of timetables・down the track / up the hill", ["おおまかな平等", "時刻表", "線路沿い"]),
      "in which 以下は「そこでは〜」と切って訳し下ろす", [
        ["構文", "{{replace A with B}}。A＝おおまかな平等、B＝時刻表の地理。"],
        ["関係節", "{{in which}}＝「その地理では」。長いので切る。"],
      ], 360),
    C("q3", 2, U.vocab, "下線部(2) の the places it passes over が become places that are passed over とはどういうことか、最も適切なものを選べ。", [
      "速さが通り過ぎていく場所は、そのときはじめて「見すごされた場所」という性格をもつようになる。",
      "速さの恩恵を受ける場所が、やがて通過するだけの場所に変わっていく。",
      "通過される場所では、人々が速さを気にしなくなる。",
      "速い乗り物は、通過する場所の景色を変えてしまう。",
    ], 0, [
      "pass over を「物理的に通過する」から「見すごす・とばす」へ重ねた表現。for the first time がその転換を示す。",
      "恩恵を受ける場所（駅のある町）の話ではない。",
      "気にしなくなる、という記述はない。",
      "景色の変化の話ではない。",
    ], "同じ語句を二つの意味で重ねる言い方に注意", [
      ["一つめ", "{{通過する}}。"],
      ["二つめ", "{{見すごされる}}。"],
      ["合図", "{{for the first time}} が転換を示す。"],
    ]),
    C("q4", 1, U.chobun, "本文の内容と合致するものを選べ。", [
      "鉄道の開通後、エルダーブルックでは店が市場の広場から駅前の道へ移った。",
      "鉄道の開通後も、エルダーブルックの商業の中心は市場の広場のままだった。",
      "筆者は、速さが増すことの利点はすべての人に等しく行きわたると考えている。",
      "筆者は、鉄道のような高速の交通を作るべきではないと主張している。",
    ], 0, [
      "最終段落に「the shops had moved from the market square to the station road」とある。",
      "広場は「somewhere else」になったと書かれており、中心ではなくなった。",
      "「speed is never distributed evenly」と正反対のことを述べている。",
      "「None of this is an argument against railways」と明記されている。",
    ], "最後の段落に事実関係が集まっている", [
      ["根拠", "{{shops had moved}}。"],
    ]),
    Wr("q5", 3, U.chobun, "下線部(3)で筆者が言おうとしていることを、本文全体をふまえて日本語で説明せよ（百字以内）。", { max: 100, unit: "字" },
      "移動の速さが変わると、単に時間が短くなるだけでなく、どこが近くどこが遠いかという土地どうしの関係そのものが組みかわる。だから速さの変化は、場所の位置が変わることでもあると気づくべきだ、ということ。",
      [["速さの変化が時間の短縮にとどまらないという否定", 3, ["短縮", "だけでなく"]], ["近い遠いの関係が組みかわるという中身", 4, ["近", "遠", "関係"]], ["気づくべきだという主張の形", 3, ["気づ", "べき"]]],
      "an argument for noticing＝「〜に気づくべきだという主張」", [
        ["形", "{{an argument for doing}}＝「〜すべきだという議論」。"],
        ["中身", "{{where things are}} が変わる。"],
      ], 360),
  ], 5, "reading"),
];

// =====================================================================
// 第3問　自由英作文（80語程度）
// =====================================================================

const ES_LEAD = "次の問いについて、あなたの考えを英語で述べよ。";

const P3: ExamPoolSection[] = [
  sec(3, "es-language", U.jiyu, "自由英作文（学ぶ価値のある言語）", ES_LEAD, null, [
    Wr("e1", 3, U.jiyu, "機械による翻訳が急速に正確になっている今、それでも外国語を自分で学ぶ意味はあると思いますか。理由とともに、80 語程度の英語で述べなさい。", { min: 70, max: 95, unit: "語" },
      "Yes, I believe learning a language is still worth the effort. A translation tool can tell me what a sentence means, but it cannot tell me how it feels to the people who use it. When I learned to say thank you in another language, I noticed that the phrase was closer to \"I am in your debt,\" and that small difference changed how I understood the conversation. Tools translate words; learning a language lets you enter a way of thinking.",
      [["立場をはじめに一文で示している", 3, ["believe", "think"]], ["機械翻訳にできることとできないことを区別している", 4, ["tool", "cannot"]], ["具体例を一つ挙げている", 4, ["example", "when", "noticed"]], ["文法・語法の誤りが少なく、80 語程度に収まっている", 4, []]],
      "①立場 ②対比 ③具体例 ④まとめ、の4文構成に当てはめる", [
        ["型", "立場→{{対比}}→具体例→まとめ。"],
        ["語数", "必ず{{数えて}}書き添える。"],
      ], 900, [
        "I am not sure that learning a language is worth the time it takes. For most practical purposes a translation tool is now fast and accurate enough, and the hours spent memorizing verb forms could be spent learning something a machine cannot do for us. What matters is not the language itself but what we want to say, and that can be learned in our own.",
      ]),
  ], 1, "writing"),
  sec(3, "es-news", U.jiyu, "自由英作文（情報との付き合い方）", ES_LEAD, null, [
    Wr("e1", 3, U.jiyu, "自分が見聞きした情報が信頼できるかどうかを判断するとき、あなたは何を手がかりにしますか。具体例を挙げて、80 語程度の英語で述べなさい。", { min: 70, max: 95, unit: "語" },
      "The first thing I look for is where the information came from. A claim that names its source can be checked; one that does not simply has to be believed. Last year a post about a new rule at my school spread quickly, and almost no one asked who had written it. When I looked at the school's own notice, the rule was different. Since then I try to read the original before I pass anything on.",
      [["手がかりを一つにしぼって示している", 3, ["first", "look for"]], ["なぜそれが手がかりになるかを説明している", 4, ["because", "can be checked"]], ["自分の経験を具体例として挙げている", 4, ["last year", "my school"]], ["文法・語法の誤りが少なく、80 語程度に収まっている", 4, []]],
      "手がかりを欲ばらず一つに決めると、80 語でも深く書ける", [
        ["しぼる", "{{一つ}}の手がかりに決める。"],
        ["理由", "なぜそれで判断できるのかを書く。"],
      ], 900),
  ], 1, "writing"),
];

// =====================================================================
// 第4問　和文英訳
// =====================================================================

const TR_LEAD = "次の文章の下線部を英語に訳せ。";

const P4: ExamPoolSection[] = [
  sec(4, "tr-ichiba", U.wabun, "和文英訳（市場の朝）", TR_LEAD, {
    lang: "ja",
    body: `　町の市場は、夜明け前から動きはじめる。まだ暗いうちに荷が運びこまれ、店の人たちは箱を開けて中身を並べていく。
　{{(1) 不思議なのは、これほど大勢が同じ場所で働いているのに、誰かが全体を指図しているようには見えないことだ。}}それぞれが自分の持ち場を知っていて、隣がどう動くかも心得ている。
　客が来はじめるころには、通路はもう人でいっぱいになっている。{{(2) 値段は札に書かれているが、実際にいくらで売られるかは、その日の天気や、前の晩にどれだけ漁があったかによって、いくらでも変わりうる。}}長く通っている人ほど、そのことをよく知っている。`,
  }, [
    Wr("t1", 3, U.wabun, "下線部(1)を英語に訳せ。", undefined,
      "What is strange is that, although so many people are working in the same place, no one seems to be directing the whole thing.",
      [["「不思議なのは〜だ」を What is strange is that … などの形で表している", 3, ["What is strange", "The strange thing"]], ["「これほど大勢が」を so many people などで表している", 3, ["so many"]], ["「指図しているようには見えない」を no one seems to be … で表している", 4, ["seems", "no one"]], ["文法・語法の誤りがない", 3, []]],
      "「〜のは…だ」は What is … is that SV の型が使いやすい", [
        ["型", "{{What is strange is that SV}}。"],
        ["否定", "「誰かが〜しているようには見えない」＝{{no one seems to be doing}}。"],
      ], 420),
    Wr("t2", 3, U.wabun, "下線部(2)を英語に訳せ。", undefined,
      "The prices are written on the tags, but how much something is actually sold for can change a great deal depending on the weather that day and on how good the catch was the night before.",
      [["「いくらで売られるか」を間接疑問 how much … is sold for で表している", 4, ["how much", "sold for"]], ["「〜によって」を depending on … で表している", 3, ["depending on"]], ["「どれだけ漁があったか」を how good the catch was などで表している", 3, ["catch", "how much"]], ["文法・語法の誤りがない", 3, []]],
      "「〜かは…によって変わる」は間接疑問＋depending on", [
        ["主語", "{{how much … is sold for}} をそのまま主語にする。"],
        ["条件", "{{depending on A and B}}。"],
      ], 420),
  ], 2, "writing"),
  sec(4, "tr-tegami", U.wabun, "和文英訳（手紙を書く）", TR_LEAD, {
    lang: "ja",
    body: `　祖母は、電話よりも手紙を好む人だった。用件があるときでも、まず季節のことから書きはじめる。
　{{(1) 急ぎの話ならすぐに電話をすればよいのに、なぜわざわざ時間のかかるやり方を選ぶのか、子どものころの私には分からなかった。}}
　いまになって思うのは、祖母にとって大事だったのは用件そのものではなかったのだろうということだ。{{(2) 書くあいだ相手のことを考えている時間こそが、祖母が送りたかったものだったのかもしれない。}}`,
  }, [
    Wr("t1", 3, U.wabun, "下線部(1)を英語に訳せ。", undefined,
      "If the matter was urgent, she could simply have called; as a child I could not understand why she went to the trouble of choosing a way that took so much time.",
      [["「〜すればよいのに」を could have done などで表している", 4, ["could have", "could simply"]], ["「わざわざ」を go to the trouble of doing などで表している", 3, ["trouble", "bother"]], ["「子どものころの私には分からなかった」を as a child I could not understand で表している", 3, ["as a child", "could not understand"]], ["文法・語法の誤りがない", 3, []]],
      "「〜すればよかったのに」は仮定法 could have done", [
        ["仮定法", "{{could have called}}。"],
        ["わざわざ", "{{go to the trouble of doing}} / bother to do。"],
      ], 420),
    Wr("t2", 3, U.wabun, "下線部(2)を英語に訳せ。", undefined,
      "Perhaps what she really wanted to send was the time she spent thinking of the other person while she was writing.",
      [["「〜こそが…だった」を what … was 〜 の強調で表している", 4, ["what", "was"]], ["「書くあいだ相手のことを考えている時間」を the time she spent doing で表している", 4, ["the time", "spent"]], ["「かもしれない」を perhaps / may have で表している", 2, ["perhaps", "may"]], ["文法・語法の誤りがない", 3, []]],
      "「こそ」は what 節で主語を立てると自然に出る", [
        ["強調", "{{what she wanted to send was …}}。"],
        ["時間", "{{spend 時間 doing}}。"],
      ], 420),
  ], 2, "writing"),
];

// =====================================================================
// 第5問　リスニング
// =====================================================================

const LS_LEAD = "これから英語が2回読まれる。その内容について、以下の設問に日本語で答えよ。";

const P5: ExamPoolSection[] = [
  sec(5, "ls-bread", U.listening, "リスニング（パンと町の歴史）", LS_LEAD, {
    lang: "en",
    body: `〔放送〕Good afternoon. Today I want to talk about something you probably ate this morning: bread. It is easy to think of bread as simple, but its history is tangled up with the history of cities, of laws, and even of clocks.

Let me begin with the ovens. In many medieval European towns, ordinary houses were not allowed to have their own bread ovens. The official reason was fire. A town built mostly of wood could be destroyed by one careless baker, so ovens were restricted to a small number of licensed places. People prepared their dough at home, marked it with a family sign so that it could be told apart, and carried it to the common oven.

That rule had effects nobody planned. Because everyone had to visit the same few buildings, the oven became a place where news travelled. In some towns, notices were posted there rather than at the church. And because the oven had to be heated in a particular order, with the hottest loaves first, the baker effectively set a schedule that the whole neighbourhood followed. Long before public clocks, the smell of the first batch told people what time it was.

The law also shaped the bread itself. From the thirteenth century, several towns fixed the price of a loaf by law. Since the price could not change, bakers responded to the cost of grain by changing the weight instead. In a bad year, your penny loaf was simply smaller. This is why old regulations are full of detailed tables of weights, and why inspectors went from shop to shop with scales.

One more thing. Bakers who were caught selling light loaves faced heavy fines, so many of them began adding a small extra loaf to every order of twelve, just to be safe. That is where our word for thirteen of something comes from: a baker's dozen.

So the next time you buy a loaf, remember that you are holding the result of fire regulations, price laws, and a baker's wish to stay out of trouble. Thank you.〔/放送〕`,
    notes: [
      { word: "dough", meaning: "パン生地" },
      { word: "loaf", meaning: "パン一塊" },
      { word: "batch", meaning: "一度に焼く分" },
    ],
  }, [
    Wr("l1", 2, U.listening, "中世ヨーロッパの町で、ふつうの家にパン焼き窯を持つことが許されなかったのはなぜか。日本語で答えよ。", undefined,
      "町の多くが木造で、不注意な焼き手がひとりいるだけで町全体が火事で焼けてしまうおそれがあったから。",
      [["火事を防ぐためだという理由", 3, ["火事", "火災"]], ["町が木造であることにふれている", 2, ["木"]]],
      "最初に述べられる「official reason」を聞きのがさない", [["合図", "{{The official reason was fire.}}"]], 240),
    Wr("l2", 2, U.listening, "共同の窯が町にもたらした、誰も計画していなかった効果を2つ挙げよ。", undefined,
      "① 誰もが同じ建物に通うため、窯が知らせの集まる場所になり、教会ではなく窯に告知が貼られる町もあった。② 窯を熱い順に使う必要から、焼き手が実際上その地域全体の時間割を決めることになり、最初に焼けたパンのにおいが時刻を知らせた。",
      [["情報・知らせが集まる場所になったこと", 3, ["news", "知らせ", "告知"]], ["時間の目安になったこと", 3, ["時間", "時刻", "におい"]]],
      "「effects nobody planned」のあとに2つ並ぶ", [["合図", "{{Because everyone …}} と {{And because the oven …}} の2つ。"]], 300),
    Wr("l3", 2, U.listening, "パンの値段が法律で決められていた町では、穀物の値段が上がったとき、焼き手はどのように対応したか。日本語で答えよ。", undefined,
      "値段を変えられないので、かわりにパンの重さを減らした。不作の年には、同じ一ペニーで買えるパンが小さくなった。",
      [["値段ではなく重さを変えたという内容", 4, ["重さ", "小さ"]], ["値段が固定されていたからだという理由", 2, ["固定", "変えられ"]]],
      "価格が動かせないときに動くのは量、という理屈", [["合図", "{{changing the weight instead}}。"]], 240),
    Wr("l4", 3, U.listening, "a baker's dozen という言い方が生まれた経緯を、日本語で説明せよ。", undefined,
      "目方の足りないパンを売ったことが見つかると重い罰金を科されたため、多くの焼き手が念のため、十二個の注文ごとにもう一つ小さなパンを添えるようになった。そこから十三個を指す言い方として a baker's dozen が生まれた。",
      [["軽いパンに重い罰金があったという前提", 3, ["罰金", "見つか"]], ["念のため一つ多く添えたという行動", 3, ["一つ多く", "余分"]], ["そこから十三を指す言い方になったという結論", 2, ["十三", "13"]]],
      "最後の段落に由来がまとめられている", [["合図", "{{That is where our word … comes from}}。"]], 300),
  ], 4, "reading"),
  sec(5, "ls-seeds", U.listening, "リスニング（種を保存する試み）", LS_LEAD, {
    lang: "en",
    body: `〔放送〕Thank you for coming. I run a small seed library in the town of Ashbury, and I am often asked what a seed library actually does. The short answer is that we lend seeds the way an ordinary library lends books. The longer answer is more interesting.

Here is how it works. In spring, members take seeds from our collection, free of charge. They grow the plants through the summer. In autumn, if the harvest goes well, they save seeds from the best of those plants and return some to us. Nothing is bought and nothing is sold. We now hold about four hundred varieties, and roughly a third of them came to us this way.

Why bother? There are two reasons, and the second surprises people. The first is simply variety. Most vegetables sold commercially are bred to ripen all at once and to survive long journeys. Those are useful qualities for a supplier, but they are not what a gardener needs. Many older varieties taste better or ripen gradually over several weeks, and they are disappearing because no company has a reason to sell them.

The second reason is adaptation. A seed is not a fixed object. If you grow a variety in the same garden for several years and save seed each time from the plants that did best, the variety slowly changes. It becomes suited to that soil, that rainfall, that length of season. After ten years, our Ashbury lettuce is no longer quite the same as the lettuce we started with. In a sense, the library is not storing seeds. It is growing a local variety.

There are difficulties, of course. Some plants cross easily with their neighbours, so members have to keep certain varieties apart or the seed will not come true. And we depend entirely on people remembering to return seed in autumn, which, I will admit, is the part that works least well.

If you would like to join, the only requirement is that you try. Even a failed crop teaches us something about what will grow here. Thank you.〔/放送〕`,
    notes: [
      { word: "variety", meaning: "（作物の）品種" },
      { word: "come true", meaning: "（種が）親と同じ性質で育つ" },
    ],
  }, [
    Wr("l1", 1, U.listening, "この種の図書館では、種はどのように貸し借りされるか。春・夏・秋の流れがわかるように日本語で説明せよ。", undefined,
      "春に会員が無料で種を持ち帰り、夏のあいだ育てる。秋に収穫がうまくいけば、そのうちよく育った株から種を採り、その一部を図書館に返す。売り買いはいっさいしない。",
      [["春に無料で借りるという点", 2, ["春", "無料"]], ["夏に育てるという点", 2, ["夏", "育て"]], ["秋によい株から採った種を返すという点", 3, ["秋", "返"]]],
      "最初の「Here is how it works.」のあとが手順", [["合図", "{{In spring …／through the summer／In autumn …}}。"]], 240),
    Wr("l2", 2, U.listening, "市販の野菜の品種にはどのような性質があり、それがなぜ家庭菜園に向かないのか。日本語で答えよ。", undefined,
      "市販の品種は、一度にそろって実り、長い輸送に耐えるように育種されている。これは出荷する側には便利だが、少しずつ収穫したい家庭の栽培者が求める性質ではない。",
      [["一度に実る・輸送に耐えるという性質", 3, ["一度に", "輸送"]], ["出荷側には便利だが栽培者の求めるものではないという点", 3, ["供給", "栽培者", "必要"]]],
      "for a supplier と for a gardener の対比が鍵", [["対比", "{{supplier}} ↔ {{gardener}}。"]], 240),
    Wr("l3", 3, U.listening, "話し手が「種は固定されたものではない」と言うのはどういうことか。アシュベリーのレタスの例にふれて日本語で説明せよ。", undefined,
      "同じ庭で何年も育て、そのたびによく育った株から種を採っていくと、その品種は少しずつその土や降水量、季節の長さに合うように変わっていく。アシュベリーのレタスも、十年たった今では最初のレタスとまったく同じものではなくなっている、ということ。",
      [["毎年よい株から採種すると品種が変わるという内容", 3, ["採種", "変わ"]], ["その土地の土・雨・季節に合っていくという内容", 3, ["土", "降水", "季節"]], ["十年で最初のものと同じではなくなったという例", 3, ["十年", "同じではな"]]],
      "「not storing seeds / growing a local variety」が結論", [["結論", "{{地域の品種を育てている}}。"]], 300),
    Wr("l4", 2, U.listening, "この取り組みで生じている困難を2つ挙げよ。", undefined,
      "① 近くの品種と交雑しやすい作物があるため、会員はある品種を離して育てないと、採れた種が親と同じ性質にならない。② 秋に種を返すのを会員が忘れないことに全面的に頼っており、話し手自身、そこがいちばんうまくいっていないと認めている。",
      [["交雑して種が親と同じにならないという困難", 3, ["交雑", "離"]], ["秋に返してもらえないことがあるという困難", 3, ["返", "忘れ"]]],
      "difficulties のあとに2つ並ぶ。最後の自己批評も聞きとる", [["合図", "{{Some plants cross easily …}} と {{And we depend entirely on …}}。"]], 240),
  ], 4, "reading"),
  // 2027-01-01：リスニングの題を足した（文章は書き下ろし。町の名前と取り組みは架空）
  sec(5, "ls-dialect", U.listening, "リスニング（方言の辞書を作る）", LS_LEAD, {
    lang: "en",
    body: `〔放送〕Good evening, and thank you for inviting me. For the past six years I have been helping to make a dictionary of the dialect spoken in Harlow Bay, the fishing town where I grew up. People often ask me why anyone would write a dictionary for a few thousand speakers. Tonight I would like to answer that question.

First, let me explain how we work. We do not begin with books, because almost nothing in the dialect was ever written down. We begin with kitchens. A volunteer visits an older resident, usually at home, and simply asks about everyday life: cooking, the weather, the boats. We record the conversation, and afterwards we listen for words that do not appear in a standard dictionary. So far we have collected about two thousand three hundred of them.

Why does this matter? I see two reasons. The first is that some of these words name things that standard English has no word for. Harlow Bay has eleven different words for wind, depending on its direction and on what it means for the fishing. When the last person who knows those words dies, the knowledge inside them will disappear too.

The second reason is one I did not expect. When we started, I assumed the dialect was dying, and that we were building a kind of museum. But a few of our volunteers are teenagers, and they showed me that young people are using old dialect words in their text messages, often with new meanings. A word that once meant "a net too damaged to repair" is now used for a phone with a broken screen. So the dialect is not simply disappearing. It is changing, as living languages do, and our dictionary has to record the new meanings alongside the old ones.

Of course, there are problems. The biggest is spelling. Because the dialect was never written, there is no agreed way to spell its words, and two volunteers may write the same word in two different ways. We now hold a meeting every month just to decide such questions. The other problem is more delicate. Many older speakers were told at school that their way of speaking was wrong, and some of them still feel ashamed of it. They tell us, "I don't speak dialect," in the strongest dialect you have ever heard.

If there is one thing I have learned, it is that a dictionary is not only a list of words. It is a way of telling people that the way they speak is worth writing down. Thank you.〔/放送〕`,
    notes: [
      { word: "dialect", meaning: "方言" },
      { word: "resident", meaning: "住民" },
      { word: "ashamed", meaning: "恥ずかしく思って" },
    ],
  }, [
    Wr("l1", 1, U.listening, "この辞書づくりでは、ことばをどのように集めているか。手順がわかるように日本語で説明せよ。", undefined,
      "ボランティアが年配の住民を、たいていは自宅に訪ね、料理・天気・船など日々の暮らしについてたずねる。その会話を録音し、あとで聞き直して、標準的な辞書に載っていない語をさがす。",
      [["年配の住民を訪ねて、暮らしについてたずねるという点", 3, ["訪ね", "暮らし"]], ["会話を録音するという点", 2, ["録音"]], ["標準的な辞書にない語をさがすという点", 2, ["辞書に載っていない", "辞書にない"]]],
      "how we work のあとが手順", [["合図", "{{A volunteer visits …／We record …／we listen for words …}}。"]], 240),
    Wr("l2", 2, U.listening, "話し手が挙げる1つめの理由を、風を表す語の例にふれて日本語で説明せよ。", undefined,
      "方言には、標準の英語には言い表す語がないものを指す語がある。この町には、風向きや漁への影響によって使い分ける、風を表す語が11ある。それを知る最後の人が亡くなると、語にこめられた知識も失われてしまう。",
      [["標準の英語にはない語があるという内容", 3, ["標準"]], ["風を表す語が11あるという例", 2, ["11", "十一"]], ["語とともに知識が失われるという内容", 3, ["知識"]]],
      "has no word for と、数（eleven）を聞きとる", [["合図", "{{The first is that …}}／{{eleven different words for wind}}。"]], 240),
    Wr("l3", 3, U.listening, "話し手が予想していなかった2つめの理由とは何か。話し手のはじめの考えと、例にふれて日本語で説明せよ。", undefined,
      "話し手ははじめ、方言は消えつつあり、辞書づくりは博物館を作るようなものだと考えていた。しかし若者が、古い方言の語を新しい意味でメッセージに使っていた。直せないほどいたんだ網を指した語が、画面の割れた電話に使われている。方言は変わりつづけており、辞書は新旧の意味を記録する必要がある。",
      [["はじめは、方言は消えつつあると考えていたという内容", 3, ["消え", "博物館"]], ["若者が古い語を新しい意味で使っているという内容", 3, ["若者", "新しい意味"]], ["網を指した語が、画面の割れた電話に使われるという例", 2, ["網", "電話"]], ["新旧の意味を記録する必要があるという結論", 2, ["記録"]]],
      "I assumed …（はじめの考え）→ But …（わかったこと）", [["はじめ", "{{the dialect was dying}}・{{a kind of museum}}。"], ["わかったこと", "{{It is changing, as living languages do}}。"]], 300),
    Wr("l4", 2, U.listening, "この取り組みの問題点を2つ挙げよ。", undefined,
      "① 方言は書かれたことがなく、決まったつづり方がないので、同じ語を2人のボランティアがちがうつづりで書くことがある。② 年配の話し手の多くは、学校で自分の話し方はまちがいだと言われたため、いまも恥ずかしく思っており、方言は話していないと言う人もいる。",
      [["決まったつづり方がないという問題", 3, ["つづり"]], ["学校でまちがいだと言われ、恥ずかしく思っているという問題", 3, ["恥ずかし", "学校"]]],
      "problems のあとに、2つ並ぶ", [["合図", "{{The biggest is spelling.}} と {{The other problem is more delicate.}}"]], 240),
  ], 4, "reading"),
];

export const U_HANDAI_EIGO_GAIKOKUGO: UnivExam = {
  key: "handai-eigo-gaikokugo",
  univ: "大阪大学",
  kamoku: "英語",
  tier: "国公立",
  order: 247,
  basis: "外国語学部（前期日程・個別学力検査）の傾向を参考（リスニングを含む5題）",
  format: "大問5題・120分・100点（配点はアオハルの目安）。英文和訳・長文読解・自由英作文80語・和文英訳・リスニング。",
  minutes: 120,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　英文和訳", lead: JT_LEAD, count: [2, 2], mix: [0, 0.4, 0.6], points: 20, prefer: "material", poolTag: "handai-eigo-gaikokugo:1" },
    { title: "第2問　長文総合読解", lead: LR_LEAD, count: [5, 5], mix: [0, 0.4, 0.6], points: 25, prefer: "material", poolTag: "handai-eigo-gaikokugo:2" },
    { title: "第3問　自由英作文", lead: ES_LEAD, count: [1, 1], mix: [0, 0.4, 0.6], points: 15, prefer: "material", poolTag: "handai-eigo-gaikokugo:3" },
    { title: "第4問　和文英訳", lead: TR_LEAD, count: [2, 2], mix: [0, 0.4, 0.6], points: 25, prefer: "material", poolTag: "handai-eigo-gaikokugo:4" },
    { title: "第5問　リスニング", lead: LS_LEAD, count: [4, 4], mix: [0, 0.4, 0.6], points: 15, prefer: "material", poolTag: "handai-eigo-gaikokugo:5" },
  ],
  pool: [...P1, ...P2, ...P3, ...P4, ...P5, ...HANDAI_LISTENING_TASU],
};
