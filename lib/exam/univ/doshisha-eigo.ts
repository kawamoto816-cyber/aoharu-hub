import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { pickUniv } from "./kankan-eigo-kit";
import { READ } from "./kankan-eigo-read";
import { READ_2 } from "./kankan-eigo-read-2";
import { TALK } from "./kankan-eigo-talk";

// 同志社大学型 英語（関関同立）。全学部日程（文系）・学部個別日程の傾向を参考にした練習用の形式。
// 確かめたこと（公式）:
//   https://www.doshisha.ac.jp/files/nyugk/page/p4_7_2027.pdf  （2027年度 入試概要。全学部日程（文系）・学部個別日程の文系学部：外国語 100分・200点、国語 75分・150点、選択 75分・150点）
// 確かめられなかったこと（目安として書く）: 大問の数、大問ごとの配点、解答方式（公式の概要に記載がない）。
// この模試は 大問3題（長文2・会話文1）にした。空所補充・同じ意味の語句・語句整序・内容理解と、会話文の中の和文英訳（記述）。英文・設問はすべてこの模試のための書き下ろし（人物の入った話は架空）。

const K = "doshisha-eigo";
type St = [string, string][];

const steps = (s: St) => s.map(([title, body]) => ({ title, body }));

const CHO = "h-eng-skill-chobun";
const V2000 = "h-eng-vocab-2000";
const JUKU = "h-eng-vocab-jukugo";
const KAIWA = "h-eng-vocab-kaiwa";
const WABUN = "h-eng-skill-wabun";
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

/** 和訳・英訳 (rubric の合計が配点) */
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

const bl = (id: string, d: 1 | 2 | 3, unit: string, no: number, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 45, `空所（　${no}　）に入る最も適切なものを選べ。`, options, 0, why, point, st);
const syn = (id: string, d: 1 | 2 | 3, no: string, word: string, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, V2000, 45, `下線部${no} ${word} の意味に最も近いものを選べ。`, options, 0, why, point, st);

function P(n: number, id: string, unit: string, title: string, lead: string, ptitle: string, body: string, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:${n}`,
    section: {
      id: `dse-${id}`,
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

const L1 = "次の英文を読み、問いに答えよ。";

// =====================================================================
// 第1問　長文読解
// =====================================================================

const T1: ExamPoolSection[] = [
  P(1, "laugh", CHO, "人はなぜ笑うのか", L1, "Laughing Together",
    `If you ask people why they laugh, most of them will say that they laugh because something is funny. The answer seems too obvious to question. Yet when psychologists began to listen carefully to laughter in daily life, in shops, at bus stops, and in university halls, they found that the obvious answer was largely ( 1 ). Most laughter did not follow a joke at all. It followed remarks such as "I'll see you later" or "Look, it's Andrew," sentences that no comedian would ever ①{{put up with}}.

What, then, sets it off? The best single predictor turns out to be other people. We are many times more likely to laugh when we are with someone than when we are alone, even if we are watching exactly the same film. ( 2 ), the person who is speaking usually laughs more than the person who is listening. This would be strange if laughter were simply a reaction to humor. It makes sense, however, if laughter is a kind of message. It says, more quickly than words can, "I am friendly," "I am following you," or "Don't take that too seriously."

Seen in this light, laughter is older than language. Chimpanzees and other apes make a breathy, laughing sound when they are tickled or when they wrestle in play. The sound seems to tell the other animal that the biting and pushing are not ②{{genuine}} attacks. Human babies, too, laugh months before they speak their first word, and children who are born deaf laugh ( 3 ) ever having heard anyone else do so. Laughter, it appears, is not something we learn in the way we learn to read. What we do learn is when to use it.

And using it is a delicate matter. The same sound that welcomes one person can shut another out. A group of friends laughing in a corner may be the warmest thing in the world to those inside it and the ③{{cruelest}} to someone standing just outside. We are surprisingly skilled at telling the difference. In experiments, listeners who hear only a second or two of two people laughing can often guess ( 4 ) the pair are old friends or strangers who have just met, and they can do this even when the laughter comes from a country they have never visited.

It is sometimes said that adults laugh less than children because life has made them serious. There may be a simpler explanation: adults spend more of their time alone, or in places where only one person at a time is expected to speak. If so, the way to laugh more is not to look for better jokes. ④【語句整序】 It is hard to be funny on purpose, but it is not hard to sit down with someone.`,
    [
      bl("b1", 2, V2000, 1, ["wrong", "useful", "ancient", "polite"],
        ["正しい。次の文で「ほとんどの笑いは、じょうだんのあとではなかった」とあり、ふつうの答えがまちがっていたことになる。", "誤り。「役に立つ」は、次の文と合わない。", "誤り。「古い」は、次の文と合わない。", "誤り。「ていねいな」は、次の文と合わない。"],
        "次の文が空所を説明している", [["前", "おかしいから笑う、という{{あたりまえの答え}}。"], ["あと", "Most laughter did {{not}} follow a joke → 答えは、ほぼまちがい。"]]),
      bl("b2", 2, KAIWA, 2, ["What is more", "On the contrary", "For this reason", "If not"],
        ["正しい。「その上」。相手がいるときに笑う、という発見に、もう1つの発見を加えている。", "誤り。「それどころか反対に」では、前と逆の内容になってしまう。", "誤り。「この理由で」では、原因と結果の関係になってしまう。", "誤り。「もしそうでなければ」は合わない。"],
        "2つの発見を並べる → 追加", [["発見1", "だれかといるときのほうが、よく笑う。"], ["発見2", "聞き手より{{話し手}}のほうが、よく笑う → 追加の What is more。"]]),
      bl("b3", 1, G("zenchishi"), 3, ["without", "despite", "by", "since"],
        ["正しい。without ever having heard「一度も聞いたことがないのに」。", "誤り。despite ～ing は「～にもかかわらず」。「聞いたことがあるにもかかわらず」となり、逆の意味になる。", "誤り。「聞いたことによって」となり、耳の聞こえない子の話と合わない。", "誤り。「聞いて以来」は合わない。"],
        "without ～ing＝～しないで", [["主語", "生まれつき{{耳の聞こえない}}子ども。"], ["意味", "だれかの笑い声を聞いたことが{{なくても}}笑う → 学習したのではない。"]]),
      bl("b4", 2, G("setsuzokushi"), 4, ["whether", "that", "what", "which"],
        ["正しい。whether A or B「A か B か」。", "誤り。that には「～か…か」と選ぶ意味がない。", "誤り。what のあとには、名詞の欠けた文が来る。", "誤り。which では、あとの文とつながらない。"],
        "whether A or B＝A か B か", [["目印", "old friends {{or}} strangers。"], ["意味", "昔からの友だちか、いま会ったばかりの人か。"]]),
      syn("putup", 2, "①", "put up with", ["tolerate", "invent", "publish", "remember"],
        ["正しい。put up with「がまんする」。コメディアンなら、とてもがまんできない（つまらない）せりふだ、という意味。", "誤り。「発明する」ではない。", "誤り。「出版する」ではない。", "誤り。「覚えている」ではない。"],
        "put up with＝がまんする", [["語句", "{{put up with}}＝stand＝bear＝tolerate。"], ["文脈", "「またあとで」のような、おもしろくもない文。"]]),
      syn("genuine", 2, "②", "genuine", ["real", "violent", "sudden", "clever"],
        ["正しい。genuine「本物の」。かんだりおしたりしても、本気の攻撃ではないと伝えている。", "誤り。「乱暴な」ではない。", "誤り。「とつぜんの」ではない。", "誤り。「かしこい」ではない。"],
        "genuine＝本物の", [["語", "{{genuine}}＝real。"], ["文脈", "in play（遊びで）取っ組み合うときの声。"]]),
      syn("cruel", 1, "③", "cruelest", ["most unkind", "most secret", "most exciting", "most honest"],
        ["正しい。cruel「ざんこくな」。輪の外にいる人には、いちばんつらいものになる。", "誤り。「秘密の」ではない。", "誤り。「わくわくさせる」ではない。", "誤り。「正直な」ではない。"],
        "warmest と cruelest の対比", [["内側の人", "{{warmest}}（いちばん温かい）。"], ["外側の人", "{{cruelest}}（いちばんざんこくな）。"]]),
      od("seijo", 3, G("futeishi"), "④【語句整序】に、「いっしょに笑う相手を、もっと多く見つけることだ。」という意味の英文が入る。語句を並べかえて完成させよ。",
        ["It", "is", "to find", "more", "people", "to laugh", "with"],
        "It is to find ～ to laugh with（いっしょに笑う相手）",
        [["前の文", "the way to laugh more is not to look for better jokes. → {{It is to find}} …。"], ["後置修飾", "people {{to laugh with}}：laugh {{with}} people の with が残る。"]]),
      ch("message", 2, CHO, 90, "第2段落によると、話し手のほうが聞き手よりよく笑うことは、何を示しているか。",
        ["Laughter is used to send a message rather than just to react to something funny.", "Speakers are usually better at telling jokes than listeners.", "Listeners do not understand what speakers are saying.", "People laugh more when they are watching a film alone."], 0,
        ["正しい。It makes sense, however, if laughter is a kind of message に合う。", "誤り。じょうだんのうまさの話ではない。", "誤り。理解できていないという話ではない。", "誤り。逆。ひとりのときは、あまり笑わない。"],
        "This would be strange if … / It makes sense if … の対比", [["もし反応なら", "話し手がよく笑うのは{{変}}。"], ["もし合図なら", "{{筋が通る}} ＝ 笑いは「なかよくしよう」というメッセージ。"]], { think: true }),
      ch("learn", 3, CHO, 90, "第3段落の内容に合うものを選べ。",
        ["We are born able to laugh, but we have to learn the right occasions for it.", "Babies learn to laugh by copying the voices of their parents.", "Apes laugh in order to frighten other animals.", "Children who cannot hear never laugh."], 0,
        ["正しい。not something we learn … What we do learn is when to use it に合う。", "誤り。耳の聞こえない子も笑うので、まねではない。", "誤り。本気の攻撃ではないと伝える声である。", "誤り。聞いたことがなくても笑う。"],
        "学ばないもの／学ぶもの", [["学ばない", "笑う{{能力}}そのもの。"], ["学ぶ", "{{いつ}}笑うか。"]], { think: true }),
      ch("exp", 2, CHO, 90, "第4段落の実験について、本文の内容に合うものを選べ。",
        ["People can often tell from a very short sound whether the two people know each other well.", "People can understand laughter only from their own country.", "People needed several minutes of laughter to make a guess.", "People thought that strangers laughed more loudly than friends."], 0,
        ["正しい。only a second or two … can often guess に合う。", "誤り。行ったことのない国の笑い声でもできた。", "誤り。1〜2秒で足りた。", "誤り。声の大きさの比較はない。"],
        "even when 以下も読む", [["長さ", "{{1〜2秒}}。"], ["国", "行ったことのない国の人の笑いでも{{わかる}}。"]], { think: true }),
      ch("adult", 2, CHO, 80, "最終段落で、筆者は、大人があまり笑わない理由をどう考えているか。",
        ["They have fewer occasions to be with other people in a relaxed way.", "They have forgotten how to tell good jokes.", "They think that laughing is bad for their health.", "They have already heard most of the jokes in the world."], 0,
        ["正しい。spend more of their time alone, or in places where only one person at a time is expected to speak に合う。", "誤り。じょうだんのうまさは関係がないと述べている。", "誤り。健康の話はない。", "誤り。そのような話はない。"],
        "There may be a simpler explanation: のあと", [["よくある説", "人生が大人を{{まじめ}}にした。"], ["筆者", "{{ひとり}}でいる時間が長い。だから、いっしょにいる相手を見つけることが大事。"]], { think: true }),
    ]),

  P(1, "night", CHO, "夜の暗さを取りもどす", L1, "The Return of the Dark",
    `Two hundred years ago, anyone who stepped outside on a clear night could see the Milky Way. Today a large part of the world's population has never seen it. The stars have not moved. We have simply covered them ( 1 ) a layer of light. From a hill outside almost any large city, the sky at midnight is not black but a dull orange, like the inside of an old lampshade.

For most of history, artificial light was expensive, and people used it with care. When electricity made it cheap, brightness came to stand for progress, wealth, and safety, and few people asked whether there could be too much of it. The question is now being asked, and not only by astronomers, who were naturally the first to ①{{complain}}. Light at night, it turns out, affects living things that have never looked through a telescope.

Birds that travel by night, for example, may lose their way when they pass over a brightly lit city, and some circle a single tall building until they are ②{{exhausted}}. Young sea turtles, which come out of their eggs on the beach after dark, find the ocean by moving toward the brightest horizon. For millions of years that meant the sea, shining under the moon and stars. Now it may mean a hotel. ( 2 ) people are concerned, light in the evening delays the hour at which the body begins to feel sleepy, and many of us have forgotten what a truly dark bedroom is like.

The good news is that light, unlike most kinds of pollution, leaves nothing behind. When a lamp is switched off, the problem it caused is over ( 3 ) once. Nor does solving it mean living in the dark. Much of the light in our streets is wasted, because it shines sideways or straight up into the sky, where nobody needs it. A simple cover that directs the light downward can make a street easier to see and the sky darker ( 4 ) the same time. Some towns have gone further. They dim their street lamps after midnight, and a few have found that visitors now come from far away just to look up.

There are, of course, people who feel uneasy at the idea of a darker street, and their worries should not be ③{{dismissed}}. Safety matters. But a very bright lamp also throws a very black shadow, and an eye that has been dazzled sees less, not more. ④【語句整序】 The aim is not to give up light but to put it where it is needed, when it is needed, and then to let the night be night.`,
    [
      bl("c1", 1, G("zenchishi"), 1, ["with", "by", "for", "at"],
        ["正しい。cover A with B「A を B でおおう」。", "誤り。能動の文なので「B で」は with で表す。", "誤り。cover A for B では意味が通らない。", "誤り。cover A at B とは言わない。"],
        "cover A with B", [["語法", "{{cover}} the stars {{with}} a layer of light。"], ["受け身", "be covered with ～ も同じ with。"]]),
      bl("c2", 3, JUKU, 2, ["As far as", "As long as", "As soon as", "As well as"],
        ["正しい。as far as A is concerned「A に関するかぎり」。", "誤り。「～するかぎりは（条件）」で、be concerned とのきまった言い方にならない。", "誤り。「～するとすぐに」は合わない。", "誤り。「～と同様に」のあとに、この形の文は続かない。"],
        "as far as ～ be concerned＝～に関するかぎり", [["目印", "people {{are concerned}}。"], ["流れ", "鳥 → ウミガメ → {{人間について言えば}}。"]]),
      bl("c3", 1, JUKU, 3, ["at", "in", "for", "on"],
        ["正しい。at once「ただちに」。", "誤り。in once とは言わない。", "誤り。for once は「今回だけは」で、意味が合わない。", "誤り。on once とは言わない。"],
        "at once＝ただちに", [["語句", "{{at once}}＝immediately。"], ["文脈", "光はあとに何も残さない → 消せば{{すぐに}}終わる。"]]),
      bl("c4", 1, JUKU, 4, ["at", "in", "by", "to"],
        ["正しい。at the same time「同時に」。", "誤り。in the same time は「同じ時間の長さで」の意味になる。", "誤り。by the same time は「同じ時刻までに」。", "誤り。to the same time とは言わない。"],
        "at the same time＝同時に", [["語句", "{{at the same time}}。"], ["文脈", "通りは見やすく、空は暗く。2つが{{同時に}}できる。"]]),
      syn("complain", 1, "①", "complain", ["express dissatisfaction", "ask for money", "look away", "feel satisfied"],
        ["正しい。complain「不満を言う」。", "誤り。お金を求めるのではない。", "誤り。目をそらすのではない。", "誤り。満足とは逆。"],
        "complain＝不満を言う", [["語", "{{complain}} about ～。"], ["文脈", "星が見えなくて最初に困ったのは天文学者。"]]),
      syn("exhausted", 1, "②", "exhausted", ["extremely tired", "quite lost", "very hungry", "badly injured"],
        ["正しい。exhausted「つかれきった」。", "誤り。「迷った」は前の lose their way のほう。", "誤り。「空腹の」ではない。", "誤り。「けがをした」ではない。"],
        "exhausted＝つかれきった", [["語", "{{exhausted}}＝very tired。"], ["文脈", "ビルのまわりを{{回りつづける}}。"]]),
      syn("dismiss", 3, "③", "dismissed", ["ignored as unimportant", "discussed in public", "written down", "shared with others"],
        ["正しい。dismiss「（考えなどを）取り合わない・しりぞける」。次の Safety matters. ともつながる。", "誤り。「公に議論される」は逆に近い。", "誤り。「書きとめられる」ではない。", "誤り。「共有される」ではない。"],
        "dismiss＝取り合わない・しりぞける", [["語", "{{dismiss}} worries：心配を取り合わない。"], ["文脈", "should {{not}} be dismissed. Safety matters. → 軽く見てはならない。"]]),
      od("seijo2", 3, G("hikaku"), "④【語句整序】に、「明かりが多いほど、いつも安全だとはかぎらない。」という意味の英文が入る。語句を並べかえて完成させよ。",
        ["More", "light", "does not", "always", "mean", "more", "safety"],
        "A does not always mean B＝A が B を意味するとはかぎらない",
        [["部分否定", "{{not always}}＝いつも～とはかぎらない。"], ["主語と目的語", "{{More light}} … mean {{more safety}}。"]]),
      ch("turtle", 2, CHO, 90, "第3段落によると、ウミガメの子が道に迷うのはなぜか。",
        ["Lights on land may be brighter than the sea, which they normally move toward.", "The moon has become less bright than it was in the past.", "Hotels catch young turtles and keep them inside.", "They come out of their eggs during the day because of the heat."], 0,
        ["正しい。moving toward the brightest horizon ／ Now it may mean a hotel に合う。", "誤り。月の明るさが変わったとは述べていない。", "誤り。つかまえるという話はない。", "誤り。after dark とある。"],
        "昔＝海／いま＝ホテル", [["習性", "いちばん{{明るい地平線}}に向かう。"], ["変化", "昔は海 → いまは{{ホテル}}のことも。"]], { think: true }),
      ch("nothing", 2, CHO, 80, "第4段落で、光の問題が、ほかの多くの公害とちがうとされている点は何か。",
        ["It ends as soon as the light is turned off.", "It cannot be seen by most people.", "It affects only people living in the countryside.", "It costs nothing to produce."], 0,
        ["正しい。leaves nothing behind ／ over at once に合う。", "誤り。見えないという話ではない。", "誤り。いなかだけの問題ではない。", "誤り。作る費用の話ではない。"],
        "unlike most kinds of pollution のあと", [["ちがい", "あとに{{何も残さない}}。"], ["つまり", "消せば、すぐに終わる。"]], { think: true }),
      ch("cover", 2, CHO, 90, "街灯について、本文の内容に合うものを選べ。",
        ["Directing the light downward can make streets easier to see and skies darker.", "All street lamps should be removed in order to see the stars.", "Lamps that shine upward are the most useful for people walking.", "Towns that dimmed their lamps have lost most of their visitors."], 0,
        ["正しい。A simple cover that directs the light downward に合う。", "誤り。光をやめるのが目的ではない、と述べている。", "誤り。上に向かう光はむだになっている。", "誤り。星を見に、遠くから人が来るようになった町もある。"],
        "むだな光をへらす＝暗やみで暮らすことではない", [["むだ", "{{横や上}}に出る光。"], ["対策", "下に向ける{{おおい}}。夜中は暗くする。"]], { think: true }),
      ch("aim", 3, CHO, 90, "本文全体で筆者が述べていることとして最も適切なものを選べ。",
        ["We should use artificial light more carefully, keeping it to the places and times that need it.", "We should return to the way people lived two hundred years ago.", "Bright lights are the only way to make a city safe at night.", "Astronomers are the only people who suffer from light at night."], 0,
        ["正しい。最後の文 put it where it is needed, when it is needed に合う。", "誤り。昔の暮らしにもどれとは述べていない。", "誤り。明るすぎると、かえって見えにくいこともある。", "誤り。鳥・ウミガメ・人間にも影響がある。"],
        "最後の文 not A but B が主張", [["A（しない）", "光を{{あきらめる}}こと。"], ["B（する）", "必要な{{所}}に、必要な{{時}}だけ。"]], { think: true }),
    ]),
];

// =====================================================================
// 第2問　長文読解
// =====================================================================

const T2: ExamPoolSection[] = [
  P(2, "note", CHO, "手で書くノート", L1, "Pens and Keyboards",
    `Walk into a university lecture today and you will hear a soft, steady rain of keys. A few students, however, still write by hand, and for some years now it has been widely believed that they are doing the wiser thing. The belief goes back to a well-known study in which students watched a recorded lecture and took notes either on a laptop or on paper. When they were tested later, both groups remembered facts about ( 1 ) well. On questions that asked them to explain ideas, however, the students who had used pens did better.

The researchers offered an ①{{intriguing}} explanation. Most people can type faster than they can write, so a student with a laptop is able to take down nearly every word. That sounds like an advantage, but it allows the words to pass from ear to finger ( 2 ) stopping anywhere in between. A person writing by hand cannot keep up. He or she has to choose, shorten, and put things in different words, and it is this small struggle, the researchers suggested, that does the work of learning. Slowness, in short, was not a weakness but a ②{{virtue}}.

The study was welcomed by teachers, by newspapers, and no doubt by the makers of notebooks. But science does not end with one experiment. Other researchers have since repeated the study, and the results have been less clear. In some cases the advantage of the pen was much smaller; in others it could hardly be seen at all. This does not mean that the first researchers were careless. ( 3 ) it shows is that the tool is only one part of a larger picture. A student who types can also choose and shorten, if he or she decides to, and a student with a beautiful pen can copy the blackboard for an hour without a single thought.

What most of the studies do agree on is less exciting and more useful. Notes help most when they are used again. Students who were given time to review their notes before a test did better than those who were not, ( 4 ) tool they had used. ③【語句整序】 Perhaps we have been asking the wrong question. We wanted to know which instrument would do the thinking for us.

None of this will settle the argument between people who love paper and people who love screens, and there may be other reasons to prefer one or the other: a laptop is easy to search, and a page has no messages ④{{popping up}} in the corner. But the next time you sit down in a lecture, it may be worth paying attention not to your hand but to what happens just before your hand begins to move.`,
    [
      bl("d1", 1, KAIWA, 1, ["equally", "hardly", "badly", "rarely"],
        ["正しい。事実の記憶では、2つのグループに差がなかった。次の文の however（説明の問題では差が出た）とつながる。", "誤り。「ほとんど～ない」では、あとの however と合わない。", "誤り。「ひどく」は well と合わない。", "誤り。「めったに～ない」では、あとの however と合わない。"],
        "however の前後で対比", [["事実の問題", "2つとも{{同じくらい}}よく覚えていた。"], ["説明の問題", "{{however}}、手書きのほうがよかった。"]]),
      bl("d2", 1, G("zenchishi"), 2, ["without", "before", "by", "after"],
        ["正しい。without stopping「どこにもとまらずに」。耳から指へ素通りする。", "誤り。「とまる前に」では意味が通らない。", "誤り。「とまることによって」では逆になる。", "誤り。「とまったあとで」では逆になる。"],
        "without ～ing", [["たとえ", "ことばが{{耳から指へ}}通りぬける。"], ["意味", "とちゅうで{{考えずに}}書きうつしてしまう。"]]),
      bl("d3", 3, G("kandai"), 3, ["What", "That", "It", "Which"],
        ["正しい。What it shows is that ～「それが示しているのは、～ということだ」。", "誤り。That it shows では、shows の目的語が足りないままになる。", "誤り。It it shows では、文にならない。", "誤り。Which には、ここで受ける語がない。"],
        "What S V is that ～", [["主語", "{{What it shows}}＝それが示すこと。"], ["補語", "is {{that}} the tool is only one part …。"]]),
      bl("d4", 3, G("setsuzokushi"), 4, ["whichever", "however", "wherever", "whenever"],
        ["正しい。whichever tool「どちらの道具を使ったにせよ」。", "誤り。however のあとは、形容詞か副詞が来る。", "誤り。wherever は「どこで～しても」。", "誤り。whenever は「いつ～しても」。"],
        "whichever＋名詞＋S V＝どちらの～を…しても", [["直後", "{{tool}}（名詞）。"], ["意味", "ペンでもノートパソコンでも、{{見直した}}人のほうがよかった。"]]),
      syn("intrig", 2, "①", "intriguing", ["very interesting", "rather simple", "completely false", "widely known"],
        ["正しい。intriguing「興味をそそる」。", "誤り。「単純な」ではない。", "誤り。「まったくの誤り」とは述べていない。", "誤り。「広く知られた」ではない。"],
        "intriguing＝興味をそそる", [["語", "{{intriguing}}＝fascinating。"], ["文脈", "おそいことが、かえってよい、という意外な説明。"]]),
      syn("virtue", 2, "②", "virtue", ["a good point", "a secret", "a mistake", "a habit"],
        ["正しい。virtue「長所・美点」。weakness（弱点）と対になっている。", "誤り。「秘密」ではない。", "誤り。「まちがい」は、weakness の側の意味になる。", "誤り。「習慣」ではない。"],
        "not a weakness but a virtue", [["対比", "{{weakness}}（弱点）⇔ {{virtue}}（長所）。"], ["意味", "おそいからこそ、えらんで短くする。"]]),
      ch("popup", 1, JUKU, 45, "下線部④ popping up の意味に最も近いものを選べ。",
        ["suddenly appearing", "slowly disappearing", "being deleted", "making a loud noise"], 0,
        ["正しい。pop up「ひょっこりあらわれる」。画面のすみに出る通知のこと。", "誤り。「消える」は逆。", "誤り。「けされる」ではない。", "誤り。音の話ではない。"],
        "pop up＝急にあらわれる", [["語句", "{{pop up}}。"], ["文脈", "紙のページには、通知が{{出てこない}}。"]]),
      od("seijo3", 3, G("tokushu"), "③【語句整序】に、「大切なのは、道具ではなく、使う人だ。」という意味の英文が入る。語句を並べかえて完成させよ。",
        ["It", "is", "not", "the tool", "but", "the user", "that matters"],
        "It is not A but B that matters（強調構文）",
        [["not A but B", "{{not}} the tool {{but}} the user。"], ["強調構文", "{{It is}} … {{that}} matters：大切なのは～だ。"]]),
      ch("struggle", 2, CHO, 90, "第2段落の this small struggle がさす内容として最も適切なものを選べ。",
        ["having to select, shorten, and rephrase what is heard", "trying to type faster than other students", "looking for a pen before the lecture begins", "remembering every word that the speaker says"], 0,
        ["正しい。choose, shorten, and put things in different words をさす。", "誤り。速く打つ話ではない。", "誤り。ペンをさがす話ではない。", "誤り。全部は書けないので、えらぶことになる。"],
        "this は直前の内容をさす", [["直前", "{{choose, shorten, and put things in different words}}。"], ["はたらき", "この小さな苦労が{{学ぶこと}}になる。"]], { think: true }),
      ch("repeat", 2, CHO, 90, "第3段落の内容に合うものを選べ。",
        ["When the study was repeated, the advantage of handwriting was not always clear.", "Later studies proved that laptops are always better than pens.", "The first researchers were criticized for being careless.", "Students who write by hand never copy without thinking."], 0,
        ["正しい。the results have been less clear に合う。", "誤り。ノートパソコンのほうがいつもよいとは述べていない。", "誤り。This does not mean that the first researchers were careless. とある。", "誤り。何も考えずに黒板を写すこともある、とある。"],
        "less clear＝はっきりしない", [["結果", "差が{{小さい}}、またはほとんど{{見えない}}。"], ["結論", "道具は、大きな絵の一部にすぎない。"]], { think: true }),
      ch("agree", 2, CHO, 80, "第4段落によると、多くの研究が一致していることは何か。",
        ["Reviewing notes is effective regardless of how they were taken.", "Notes are not necessary if students listen carefully.", "Paper notes should be thrown away after the test.", "Typing notes helps students remember more facts."], 0,
        ["正しい。Notes help most when they are used again に合う。", "誤り。ノートがいらないとは述べていない。", "誤り。すてる話はない。", "誤り。事実の記憶に差はなかった。"],
        "agree on のあと", [["一致点", "ノートは{{もう一度使う}}と、いちばん役に立つ。"], ["条件", "どちらの道具でも同じ。"]], { think: true }),
      ch("before", 3, CHO, 90, "最終文で筆者が言いたいこととして最も適切なものを選べ。",
        ["What matters is the thinking that comes before writing or typing.", "Students should train their hands to move more quickly.", "Students should decide where to sit before the lecture begins.", "It is better not to take any notes during a lecture."], 0,
        ["正しい。what happens just before your hand begins to move ＝ 書く前に頭の中でおこること。", "誤り。手の速さの話ではない。", "誤り。席の話ではない。", "誤り。ノートを取るなとは述べていない。"],
        "not to your hand but to ～", [["手ではなく", "ペンかキーボードかではなく。"], ["その直前", "{{考えて、えらぶ}}こと。"]], { think: true }),
    ]),

  P(2, "weekend", CHO, "週末はどう生まれたか", L1, "Two Days Off",
    `Nothing in nature tells us to rest on Saturday. The day follows from the turning of the earth, and the year from its journey around the sun, but the week, and above all the two free days at the end of it, are human ( 1 ). They are also more recent than most of us imagine.

In the early days of industry, workers in British towns had one official day off, Sunday, which was set aside for religion. Many of them quietly took another. After a Sunday of eating and drinking, a large number of men simply did not appear at work the next morning. The custom was so common that it had a name, "Saint Monday," as if it were a holy day. Factory owners ①{{detested}} it. A steam engine costs almost as much to run for fifty people as for a hundred, and an owner could never be sure how many would turn up.

The solution that slowly spread in the nineteenth century was a kind of ②{{bargain}}. Workers would be allowed to leave early on Saturday, ( 2 ) they came to work, on time and sober, on Monday. Religious groups supported the idea, hoping that people who had enjoyed themselves on Saturday afternoon would be more likely to go to church on Sunday. So did the owners of theaters, railways, and sports grounds, for reasons of their own. It is no accident that so many football matches in Britain came to be played on Saturday afternoon.

The second full day came later. In the United States, some factories began closing on both Saturday and Sunday in the early twentieth century, partly so that workers of different religions could each keep their own day of rest. In 1926, the car maker Henry Ford gave his factory workers a five-day week. He was not being merely generous. People who have free time, he argued, need things to do and clothes to wear, and they may even need a car. A worker with no leisure, ( 3 ), makes a poor customer.

The story is worth remembering now that the borders of the weekend are fading again. A message from the office can reach us on a mountain or in bed, and many people find that ③【語句整序】 Some companies, meanwhile, are testing a four-day week, and those who object to the idea often say that it is unnatural or that the economy could never ④{{bear}} it. They may turn out to be right. But it is worth knowing that much the same ( 4 ) said about Saturday.`,
    [
      bl("e1", 2, V2000, 1, ["inventions", "mistakes", "rights", "animals"],
        ["正しい。自然が決めたものではなく、人間がつくり出したもの。", "誤り。まちがいだとは述べていない。", "誤り。「権利」では、自然との対比にならない。", "誤り。「動物」は合わない。"],
        "but の前（自然）と対比", [["自然", "1日＝地球の自転、1年＝公転。"], ["人間", "週と週末は、{{人間の発明}}。"]]),
      bl("e2", 3, G("setsuzokushi"), 2, ["provided that", "even though", "in case", "as if"],
        ["正しい。provided that ～「～という条件で」。土曜に早く帰る代わりに、月曜はきちんと来る。", "誤り。「～だけれども」では、取り引きにならない。", "誤り。「～するといけないから」は合わない。", "誤り。「まるで～のように」は合わない。"],
        "provided (that)＝～という条件で", [["取り引き", "土曜は{{早く帰れる}} ⇔ 月曜は{{時間どおりに来る}}。"], ["語句", "{{provided that}}＝on condition that＝if。"]]),
      bl("e3", 2, JUKU, 3, ["in other words", "by the way", "on the other hand", "at first"],
        ["正しい。「言いかえれば」。余暇のある人が客になる、という前の内容を裏から言いなおしている。", "誤り。「ところで」では、話題が変わってしまう。", "誤り。「その一方で」では、対比になってしまう。", "誤り。「はじめは」は合わない。"],
        "前の内容の言いかえ", [["前", "自由な時間のある人は、{{物を必要とする}}。"], ["あと", "ひまのない労働者は、{{よい客にならない}} → 同じ内容の裏返し。"]]),
      bl("e4", 3, G("judo"), 4, ["was once", "has always", "would never", "is not"],
        ["正しい。much the same was once said「かつて、ほとんど同じことが言われた」。受け身。", "誤り。has always said では「同じことが言った」となり、受け身にならない。", "誤り。would never said という形はない。", "誤り。is not said では「言われていない」となり、文の主旨と逆になる。"],
        "S was once said＝かつて言われた（受け身）", [["主語", "{{much the same}}（ほとんど同じこと）。"], ["意味", "土曜休みも、昔は「不自然だ・無理だ」と{{言われた}}。"]]),
      syn("detest", 2, "①", "detested", ["hated", "supported", "forgot", "joined"],
        ["正しい。detest「ひどくきらう」。何人来るかわからず、機械の費用がむだになるから。", "誤り。「支持した」は逆。", "誤り。「忘れた」ではない。", "誤り。「加わった」ではない。"],
        "detest＝ひどくきらう", [["語", "{{detest}}＝hate。"], ["理由", "蒸気機関の費用は、人が半分でも{{ほとんど同じ}}。"]]),
      syn("bargain", 2, "②", "bargain", ["agreement", "punishment", "machine", "holiday"],
        ["正しい。bargain はここでは「取り決め・取り引き」。", "誤り。「罰」ではない。", "誤り。「機械」ではない。", "誤り。「休日」そのものではない。"],
        "bargain：①取り引き ②お買い得品", [["意味", "ここでは「お買い得」ではなく{{取り引き}}。"], ["次の文", "早く帰る {{⇔}} 月曜にきちんと来る。"]]),
      syn("bear", 1, "④", "bear", ["endure", "carry by hand", "give birth to", "remember"],
        ["正しい。bear「たえる」。経済がたえられない、ということ。", "誤り。「手で運ぶ」ではない。", "誤り。「産む」ではない。", "誤り。「覚えている」ではない。"],
        "bear（動詞）＝たえる・産む・運ぶ", [["目的語", "bear {{it}}（週4日制）。"], ["意味", "経済が{{もたない}}、という反対意見。"]]),
      od("seijo4", 3, G("bunkei"), "③【語句整序】に、「仕事のことを考えるのをやめるのはむずかしい（と多くの人が感じている）。」という意味の英語が入る。語句を並べかえて完成させよ。",
        ["it", "is", "difficult", "to stop", "thinking", "about", "work."],
        "it is difficult to stop ～ing",
        [["形式主語", "{{it is difficult to}} …。"], ["語法", "stop {{thinking}}＝考えるのをやめる（stop to think は「考えるために立ち止まる」）。"]]),
      ch("monday", 2, CHO, 90, "第2段落の \"Saint Monday\" について、本文の内容に合うものを選べ。",
        ["It was the custom of not going to work on Monday after drinking and eating on Sunday.", "It was a religious holiday officially recognized by the church.", "It was a day on which factory owners gave workers extra money.", "It was the first day on which workers used steam engines."], 0,
        ["正しい。simply did not appear at work the next morning に合う。", "誤り。as if it were a holy day（まるで聖なる日のように）とあり、本当の祝日ではない。", "誤り。工場主はこの習慣をきらっていた。", "誤り。蒸気機関は、工場主が困った理由として出てくる。"],
        "as if ＋仮定法＝まるで～のように（事実ではない）", [["実際", "日曜の{{飲みすぎ}}で、月曜に来ない。"], ["名前", "聖人の日の{{ふり}}をした、じょうだんのような名。"]], { think: true }),
      ch("support", 2, CHO, 90, "第3段落で、土曜の半日休みを支持した人々とその理由として、本文に合うものを選べ。",
        ["Religious groups hoped that more people would come to church on Sunday.", "Railway owners wanted trains to stop running on Saturday.", "Factory owners wanted workers to drink more on Sunday.", "Theater owners wanted people to stay at home."], 0,
        ["正しい。would be more likely to go to church on Sunday に合う。", "誤り。鉄道会社は、客がふえることを望んだと考えられる。", "誤り。月曜にきちんと来てほしかった。", "誤り。劇場に来てほしかった。"],
        "for reasons of their own＝自分たちなりの理由で", [["教会", "日曜に{{教会へ}}来てほしい。"], ["劇場・鉄道・競技場", "土曜の{{客}}がふえる。"]], { think: true }),
      ch("ford", 3, CHO, 90, "第4段落によると、フォードが週5日制にした理由の1つは何か。",
        ["Workers with free time would buy more goods, possibly including cars.", "His workers had asked for a day to go to church.", "The government had ordered all factories to close on Saturday.", "He wanted to reduce the number of cars made in his factory."], 0,
        ["正しい。need things to do and clothes to wear, and they may even need a car に合う。", "誤り。宗教の話は、ほかの工場についてのもの。", "誤り。政府の命令とは述べていない。", "誤り。生産をへらすためではない。"],
        "not merely generous＝気前がよいだけではない", [["表", "労働者に{{休み}}をあたえる。"], ["裏", "休みのある人は{{客}}になる。"]], { think: true }),
      ch("lesson", 3, CHO, 100, "最終段落で、筆者が週4日制について述べていることとして最も適切なものを選べ。",
        ["The objections to it are similar to those once made against a free Saturday, so they should not be accepted too easily.", "It is certain to succeed, because it has already been tested in every country.", "It is unnatural, because nature tells us to work for five days.", "It should be introduced so that people can go to church more often."], 0,
        ["正しい。much the same was once said about Saturday に合う。「正しいかもしれない」と留保もつけている。", "誤り。成功するとは言い切っていない。", "誤り。自然は休みの日を決めていない、と冒頭で述べている。", "誤り。教会の話は19世紀のこと。"],
        "They may turn out to be right. But … の But のあと", [["ゆずって", "反対意見が{{正しいかもしれない}}。"], ["言いたいこと", "{{土曜休み}}も、同じように反対された。"]], { think: true }),
    ]),
];

// =====================================================================
// 第3問　会話文（空所補充・和文英訳）
// =====================================================================

const L3 = "次の対話文を読み、空所に入る最も適切なものを選べ。また、下線部の日本語を英語に訳せ。";

const T3: ExamPoolSection[] = [
  P(3, "garden", KAIWA, "空き地の畑", L3, "The Empty Lot",
    `Naomi, a university student from Japan, meets her neighbor, Mr. Collins, outside their apartment building.

Mr. Collins: Good morning, Naomi. You're up early for a Sunday.
Naomi: Good morning. I couldn't sleep, so I went for a walk. What are you carrying?
Mr. Collins: Young tomato plants. ( 1 )
Naomi: The one behind the library? I thought nobody was allowed in there.
Mr. Collins: Nobody was, until last spring. The city lets us use the land for free, as long as we keep it clean.
Naomi: How wonderful. ( 2 )
Mr. Collins: About fifteen families. Each of us has a small piece of ground, and we share the tools.
Naomi: I've always lived in a city. I've never grown anything in my life.
Mr. Collins: ( 3 ) Half of us had never touched soil before. Mrs. Lee planted her potatoes upside down.
Naomi: And did they grow?
Mr. Collins: Better than mine! Look, one of the families moved away last month, so there's a piece that nobody is using. ( 4 )
Naomi: Really? But I'm going back to Japan in March. ①{{だれかが世話をしてくれなければ、植物はみんな枯れてしまうでしょう。}}
Mr. Collins: Don't worry about that. ( 5 ) When someone is away, the others do the watering.
Naomi: In that case, I'd love to try. What should I plant first?
Mr. Collins: Something quick, so that you can eat it before you leave. ( 6 )
Naomi: I can wait three weeks! Let me go and change my shoes.`,
    [
      bl("g1", 1, KAIWA, 1, ["I'm taking them to the garden in the empty lot.", "I'm going to have them for breakfast.", "I bought them for my brother in Canada.", "I'm throwing them away."],
        ["正しい。Naomi が「図書館のうらの？」と場所を聞き返している。", "誤り。場所を聞き返す発言につながらない。", "誤り。カナダの話ではない。", "誤り。あとで植える話をしている。"],
        "The one behind the library? の one をさがす", [["次の発言", "{{The one}} behind the library?"], ["one", "＝ the empty {{lot}}（空き地）。"]]),
      bl("g2", 1, KAIWA, 2, ["How many people take part?", "How long does it take?", "How far is it from here?", "How much do you pay?"],
        ["正しい。「15家族くらい」と答えている。", "誤り。時間の答えではない。", "誤り。きょりの答えではない。", "誤り。お金の答えではない。無料だと言ったばかり。"],
        "答えの単位を見る", [["答え", "About fifteen {{families}}."], ["質問", "{{何人くらい}}参加しているか。"]]),
      bl("g3", 2, KAIWA, 3, ["That makes two of us, or nearly.", "You should have learned it at school.", "Then you had better not try.", "I'm afraid it's too late to start."],
        ["正しい。「わたしも同じようなものです」。あとで、半分の人は土にさわったこともなかった、と言っている。", "誤り。せめる言い方で、あとの話と合わない。", "誤り。やめたほうがいい、では、あとのさそいと合わない。", "誤り。おそすぎる、では、あとのさそいと合わない。"],
        "That makes two of us.＝わたしも同じです", [["あとの文", "Half of us had {{never}} touched soil before."], ["つまり", "経験がないのは、あなただけではない。"]]),
      bl("g4", 2, KAIWA, 4, ["Why don't you take it over?", "Why did you give it up?", "Would you mind selling it?", "Who told you about it?"],
        ["正しい。Naomi が「本当？でも3月に帰国する」と答えている。空いた畑を引きついではどうか、というさそい。", "誤り。Naomi はやめたのではない。", "誤り。売る話ではない。", "誤り。だれに聞いたかの答えになっていない。"],
        "take over＝引きつぐ", [["前", "だれも使っていない{{区画}}がある。"], ["返事", "Really? But … → さそいに{{ためらって}}いる。"]]),
      bl("g5", 2, KAIWA, 5, ["We look after one another's plants.", "We never go on holiday.", "We don't need any water.", "We sell the land every spring."],
        ["正しい。あとの「だれかが留守のときは、ほかの人が水をやる」と合う。", "誤り。留守にすることもある、と言っている。", "誤り。水やりをしている。", "誤り。土地は市のもの。"],
        "次の文が具体例", [["次の文", "When someone is away, {{the others do the watering}}."], ["まとめ", "おたがいの植物を{{世話}}しあっている。"]]),
      bl("g6", 2, KAIWA, 6, ["Radishes are ready in about three weeks.", "Apple trees take about five years.", "Tomatoes are cheaper at the supermarket.", "Potatoes are not good for your health."],
        ["正しい。Naomi が「3週間なら待てる」と答えている。", "誤り。5年では、帰国までに食べられない。", "誤り。値段の話ではない。", "誤り。健康の話ではない。"],
        "I can wait three weeks! に合わせる", [["条件", "{{早く}}育つもの。帰る前に食べられるもの。"], ["返事", "{{three weeks}}。"]]),
      wr("gw", 3, WABUN, "下線部①の日本語を英語に訳せ。", "If no one takes care of them, all the plants will die.",
        [["「だれかが世話をしてくれなければ」を条件の文で表している（If no one …／Unless someone …）", 5, ["if", "unless"]], ["「世話をする」を take care of／look after などで表している", 5, ["take care of", "takes care of", "look after", "looks after"]], ["「みんな枯れてしまうでしょう」を all … will die などで表している", 5, ["die"]], ["三単現・複数形などが正しい", 3, []]],
        "Unless someone …／If no one …", [["条件", "{{If no one}} takes care of them ／ {{Unless someone}} takes care of them。条件の文の中は現在形。"], ["主節", "all the plants {{will die}}。"], ["別解", "Unless someone looks after them, the plants will all die."]], { max: 30, unit: "語" }),
    ]),

  P(3, "play", KAIWA, "人前で話すのがこわい", L3, "Before the Presentation",
    `Riku is studying in Canada. He is sitting alone in the cafeteria when his classmate Sophie comes over.

Sophie: Hi, Riku. ( 1 )
Riku: No, go ahead. I was just looking at my notes for tomorrow.
Sophie: Oh, your presentation in Dr. Hall's class! Are you ready?
Riku: I've learned the whole thing by heart, but that's the problem. If I forget one word, I won't be able to go on.
Sophie: I know what you mean. ( 2 ) I stood there for what felt like an hour. It was probably ten seconds.
Riku: What did you do?
Sophie: I looked at a friend in the second row, and she smiled at me. Then I just told her the story, as if we were having lunch.
Riku: That sounds easy when you say it. My English isn't as good as yours, though.
Sophie: ( 3 ) Dr. Hall wants to hear your ideas, not perfect sentences.
Riku: Maybe you're right. So what should I do tonight? Should I read it again?
Sophie: ( 4 ) Write down five or six key words on a small card, and practice talking from that.
Riku: Only a few words? ①{{大切なのは、何を伝えたいかをはっきりさせておくことなんですね。}}
Sophie: Exactly. And then go to bed early.
Riku: Sophie, are you free now? ( 5 )
Sophie: I'd be happy to. My next class doesn't start until two.
Riku: Thanks a lot. Please stop me if there's anything you don't understand.
Sophie: I will. ( 6 ) I want to be in the second row.`,
    [
      bl("p1", 1, KAIWA, 1, ["Do you mind if I sit here?", "Would you like some coffee?", "Can you help me with my notes?", "Is this your bag?"],
        ["正しい。Do you mind if ～?（～してもかまいませんか）に No, go ahead.（どうぞ）と答えている。", "誤り。No, go ahead. と合わない。", "誤り。手伝いをことわって「どうぞ」と言うのは合わない。", "誤り。かばんの話ではない。"],
        "Do you mind if ～? への No＝かまいません", [["返事", "{{No}}, go ahead. ＝ いいえ、気にしません。どうぞ。"], ["質問", "{{Do you mind}} if I …?"]]),
      bl("p2", 2, KAIWA, 2, ["The same thing happened to me last year.", "I have never spoken in front of people.", "You should have started earlier.", "It is the easiest class of all."],
        ["正しい。次に、自分がことばにつまって立っていた話をしている。", "誤り。人前で話した経験を話している。", "誤り。せめる発言で、あとの話と合わない。", "誤り。いちばん簡単だ、では、あとの話と合わない。"],
        "次に自分の体験が続く", [["次の文", "{{I stood there}} for what felt like an hour."], ["つまり", "去年、わたしも{{同じ目}}にあった。"]]),
      bl("p3", 2, KAIWA, 3, ["Nobody expects it to be.", "You are certainly right.", "Then you should change classes.", "I wish I could speak Japanese."],
        ["正しい。「だれも、そんなことは期待していない」。あとで、先生が聞きたいのは完ぺきな文ではなくあなたの考えだ、と言っている。", "誤り。「そのとおり」では、はげましにならない。", "誤り。授業を変える話ではない。", "誤り。日本語の話ではない。"],
        "it＝Riku の英語（が Sophie と同じくらい上手なこと）", [["省略", "Nobody expects it to be (as good as mine)."], ["あと", "先生が聞きたいのは{{考え}}。"]]),
      bl("p4", 2, KAIWA, 4, ["No, put the script away.", "Yes, read it a hundred times.", "Yes, make it twice as long.", "No, cancel the presentation."],
        ["正しい。キーワードだけをカードに書いて練習するようにすすめている。", "誤り。原稿を読みつづけるのは、あとの助言と合わない。", "誤り。長くする話ではない。", "誤り。中止の話ではない。"],
        "あとの助言と合うものを選ぶ", [["質問", "Should I {{read it again}}?"], ["助言", "カードに{{5〜6語}}だけ書いて話す → 原稿はしまう。"]]),
      bl("p5", 2, KAIWA, 5, ["Could you listen to me practice?", "Could you do it for me?", "Could you lend me some money?", "Could you tell me the time?"],
        ["正しい。Sophie が引き受け、Riku が「わからない所があったら止めて」と言っている。", "誤り。代わりに発表してもらう話ではない。", "誤り。お金の話ではない。", "誤り。時刻を聞く話ではない。"],
        "あとの stop me がかぎ", [["あと", "Please {{stop me}} if there's anything you don't understand."], ["つまり", "練習を{{聞いて}}もらう。"]]),
      bl("p6", 3, KAIWA, 6, ["And save me a seat near the front tomorrow.", "And don't tell anyone that I helped you.", "And I hope I will be late tomorrow.", "And you can sit behind me tomorrow."],
        ["正しい。「2列目にいたい」とつながる。友だちの笑顔に助けられた、自分の体験を返している。", "誤り。秘密にする話ではない。", "誤り。おくれたいはずがない。", "誤り。Riku は前で発表する。"],
        "the second row は、前の話のくり返し", [["前の話", "{{2列目}}の友だちが、ほほえんでくれた。"], ["こんどは", "Sophie が、その席にすわりたい。"]]),
      wr("pw", 3, WABUN, "下線部①の日本語を英語に訳せ。", "The important thing is to be clear about what I want to say.",
        [["「大切なのは～することだ」を The important thing is to ～／What is important is ～ などで表している", 5, ["important", "matters"]], ["「はっきりさせておく」を be clear about／make clear／know clearly などで表している", 5, ["clear"]], ["「何を伝えたいか」を what I want to say などの間接疑問で表している", 5, ["what i want", "what you want", "what to say"]], ["語順・時制などが正しい", 3, []]],
        "What matters is ～／what I want to say", [["主語", "{{The important thing is}} to … ／ {{What matters is}} to …。"], ["間接疑問", "what I want to say（疑問文の語順にしない）。"], ["別解", "What is important is to know clearly what you want to tell people."]], { max: 30, unit: "語" }),
    ]),
];

export const U_DOSHISHA_EIGO: UnivExam = {
  key: K,
  univ: "同志社大学",
  kamoku: "英語",
  tier: "関関同立",
  order: 200,
  basis: "全学部日程（文系）・学部個別日程の傾向を参考（100分・200点は2027年度の入試概要で確認。大問の数・大問ごとの配点・解答方式は目安）",
  format: "大問3題・100分・200点。長文2題（空所補充・語句の意味・語句整序・内容理解）と、和文英訳をふくむ会話文。",
  minutes: 100,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　長文読解", lead: L1, count: [12, 12], mix: [0.3, 0.5, 0.2], points: 75, prefer: "material", poolTag: `${K}:1` },
    { title: "第2問　長文読解", lead: L1, count: [12, 12], mix: [0.3, 0.5, 0.2], points: 75, prefer: "material", poolTag: `${K}:2` },
    { title: "第3問　会話文（空所補充・和文英訳）", lead: L3, count: [7, 7], mix: [0.3, 0.5, 0.2], points: 50, prefer: "material", poolTag: `${K}:3` },
  ],
  pool: [...T1, ...T2, ...T3, ...pickUniv([...READ, ...READ_2, ...TALK], K)],
};
