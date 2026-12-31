import type { ExamPoolSection } from "../pool/types";
import type { Material, Question, QuestionB, QuestionC, Skill } from "@/lib/moshi/types";

// 東大・京大の英語の「書く問題」に足す題 (2026-12-31)。要約・自由英作文・和文英訳・下線部和訳は、どれも題が4つで、6回のうち2回が同じ題になっていた。
// 英文・日本文・模範解答は、すべてこの模試のための書き下ろし。人物や場面は架空。
//   sum-question の「りんごと月」「病気にかからない人」は、問いの例として挙げただけ（だれの問いかは書いていない）。
//   wa-hands の考え方（言葉にできない知識）は、広く知られた考え方。特定の文章の引用ではない。
// 要約の模範解答は 76字・78字、自由英作文の模範解答は 70語・73語（python で数えた）。

type St = [string, string];
type Rub = [string, number, string[]][];
type Lim = { min?: number; max?: number; unit: "語" | "字" };
const S: Skill = "思考・判断・表現";
const CH = "h-eng-skill-chobun";
const WABUN = "h-eng-skill-wabun";
const JIYU = "h-eng-skill-jiyu";
const steps = (s: St[]) => s.map(([title, body]) => ({ title, body }));
const sum = (r: Rub) => r.reduce((s, x) => s + x[1], 0);
const written = (limit: Lim | undefined, model: string, rubric: Rub, also?: string[]) => ({
  kind: "written" as const,
  ...(limit ? { limit } : {}),
  model,
  rubric: rubric.map(([label, points, keywords]) => ({ label, points, keywords })),
  ...(also ? { alsoModels: also } : {}),
});
/** 記述 (B: pick のある節で使う。下線部の和訳・英訳) */
const WB = (id: string, difficulty: 1 | 2 | 3, unit: string, prompt: string, model: string, rubric: Rub, point: string, st: St[], seconds: number, also?: string[]): QuestionB =>
  ({ id, type: "B", difficulty, points: sum(rubric), seconds, skill: S, unit, prompt, answer: written(undefined, model, rubric, also), point, steps: steps(st) });
/** 記述 (C: 要約・英作文の節に1問だけ置く) */
const WC = (id: string, difficulty: 1 | 2 | 3, unit: string, prompt: string, limit: Lim, model: string, rubric: Rub, point: string, st: St[], seconds: number, also?: string[]): QuestionC =>
  ({ id, type: "C", difficulty, points: sum(rubric), seconds, skill: S, unit, prompt, answer: written(limit, model, rubric, also), point, steps: steps(st) });
const en = (title: string, body: string): Material => ({ kind: "passage", lang: "en", title, body });
const ja = (body: string): Material => ({ kind: "passage", lang: "ja", body });
const sec = (key: "todai" | "kyodai", tag: number, id: string, unit: string, title: string, lead: string, material: Material[], questions: Question[], pick?: number): ExamPoolSection =>
  ({ unit, tag: `${key}-eigo:${tag}`, section: { id: `${key}-en-k-${id}`, title, lead, style: "writing", examOnly: true, material, ...(pick !== undefined ? { pick } : {}), questions } }) as ExamPoolSection;

// ===== 東大 第1問(A) 英文の要約 =====
const SUM_LEAD = "次の英文の要旨を、70〜80字の日本語にまとめよ。句読点も字数に含める。";
const SUM_PROMPT = "上の英文の要旨を、70〜80字の日本語にまとめよ。";
const SUM_LIMIT = { min: 70, max: 80, unit: "字" as const };

// ===== 東大 第2問(A) 自由英作文 =====
const ES_LEAD = "次の問いについて、あなたの考えを60〜80語の英語で述べよ。";
const ES_LIMIT = { min: 60, max: 80, unit: "語" as const };
const esRubric = (pos: string[], reason: string[], lang: string[]): Rub => [
  ["立場・答えがはっきりしている", 3, pos],
  ["理由・具体例が筋道立って示されている", 5, reason],
  ["文法・語法・語数（60〜80語）が適切", 6, lang],
];

// ===== 東大 第2問(B) 和文英訳 =====
const TR_LEAD = "次の文章の下線部を英語に訳せ。";
const TR_PROMPT = "下線部を英語に訳せ。";
const trRubric = (frame: string[], words: string[], content: string[]): Rub => [
  ["文の骨組み（構文・時制・語順）が正しい", 4, frame],
  ["語句の選び方・語法が適切", 3, words],
  ["内容にぬけ・つけ足しがない", 3, content],
];

// ===== 東大 第4問(B) 下線部和訳 =====
const WA_LEAD = "次の英文を読み、下線部を和訳せよ。";
const waRubric = (frame: string[], words: string[], nat: string[]): Rub => [
  ["構文の取り方（主語・述語・修飾関係）が正しい", 5, frame],
  ["語句の意味が正しく訳されている", 3, words],
  ["自然な日本語になっている", 2, nat],
];
const WA = (id: string, d: 1 | 2 | 3, label: string, model: string, rubric: Rub, point: string, st: St[]): QuestionB =>
  WB(id, d, WABUN, `下線部${label}を和訳せよ。`, model, rubric, point, st, 360);

export const TODAI_EIGO_KIJUTSU: ExamPoolSection[] = [
  sec("todai", 1, "sum-question", CH, "要約（問いを立てる力）", SUM_LEAD, [
    en("The Value of a Good Question", `From our first day at school, we are trained to give answers. A teacher asks, a hand goes up, and the student who replies correctly is praised. Examinations work in the same way: the questions are printed on the paper, and our only task is to respond. It is not surprising that many of us grow up believing that knowledge means having answers, and that a clever person is someone who has a great many of them.

Yet when we look at how knowledge actually grows, the picture changes. Almost every important discovery began not with an answer but with someone asking a question that others had not thought to ask. Why does an apple fall, while the moon does not? Why do some people who are exposed to a disease never become ill? Before such questions were asked, the facts that would later answer them were lying in plain sight, and nobody paid attention to them. A question, in other words, is not an empty space waiting to be filled. It decides what we look for, and therefore what we are able to find.

Today, when a machine can produce answers in a few seconds, this difference matters more than ever. An answer is useful only to a person who knows what to ask and who can judge whether the reply is a good one. If education continues to reward nothing but quick and correct replies, it will be training students in the very skill that is becoming cheap, and neglecting the one that is becoming rare.`),
  ], [
    WC("summary", 3, CH, SUM_PROMPT, SUM_LIMIT,
      "学校は答えを出す力を評価するが、知識は問いから発展する。機械が答えを出せる今、何を問うべきかを知り答えを吟味する力こそ重要で、教育はそれを育てるべきだ。",
      [
        ["学校や試験が、答える力を評価してきたことにふれている", 2, ["答え", "学校"]],
        ["知識や発見は、問いから始まるとまとめている", 3, ["問い", "発展", "発見"]],
        ["機械が答えを出せる今、問う力・答えを判断する力が重要だと述べている", 3, ["機械", "吟味", "判断"]],
        ["教育のあり方への主張を入れている", 1, ["教育"]],
        ["70〜80字の自然な日本語で、例（りんご・病気）を入れていない", 1, []],
      ],
      "「答え」と「問い」の対比を軸に、3つの段落を1文ずつにする",
      [
        ["第1段落", "学校では{{答えること}}がほめられる。これは「ふつうの考え」で、筆者の主張ではない。"],
        ["第2段落", "Yet 以下が主張：知識は{{問い}}から育つ。問いが、何を見つけられるかを決める。りんごなどの例は{{要約に入れない}}。"],
        ["第3段落", "機械が答えを出せる今、{{何を問うか}}・{{答えを判断する}}力が大切。教育への注文で終わる。"],
      ], 900),
  ]),
  sec("todai", 1, "sum-names", CH, "要約（名前を知ること）", SUM_LEAD, [
    en("What a Name Does", `A friend of mine took up bird-watching last spring. Before that, she told me, the birds in the park near her home had been more or less the same to her: small, brown, and noisy. Then she bought a guidebook and learned a dozen names. Within a few weeks she was noticing differences in the shape of a tail, in the way one kind hopped and another walked, in songs she had heard all her life without listening. The birds had not changed. What had changed was that she now had words to hang her observations on.

This experience is more general than it may seem. We usually assume that we first see a thing and then, if necessary, give it a name. Often the order is the other way round. A person who has learned the names of several kinds of cloud looks at the sky differently, and a child who has been given the word "jealous" can recognize a feeling that was, until then, only a vague discomfort. A name works like a handle. Without it, an experience slips through our fingers; with it, we can pick the experience up, compare it with others, and talk about it with other people.

Of course, names can also make us lazy. Once we have labeled something, we may stop looking, as if the label were all there was to know. A good name is the beginning of attention, not the end of it. But it is a beginning that is hard to do without.`),
  ], [
    WC("summary", 3, CH, SUM_PROMPT, SUM_LIMIT,
      "名前を知ると、それまで区別できなかったものの違いに気づき、経験を比べたり人に伝えたりできる。名づけは注意の終わりではなく始まりであり、ものを見る力を支える。",
      [
        ["名前を知ることで、違いに気づける・見えるようになるとまとめている", 3, ["名前", "気づ", "違い"]],
        ["名前によって、経験を比べたり、人に伝えたりできると述べている", 3, ["比べ", "伝え"]],
        ["名前は注意の始まりであって、終わりではないと述べている", 3, ["始まり", "注意"]],
        ["70〜80字の自然な日本語で、例（鳥・雲・子ども）を入れていない", 1, []],
      ],
      "例（鳥・雲・感情）に共通することを、自分の言葉で一般化する",
      [
        ["第1段落", "鳥の例。言いたいことは最後の文：{{言葉があると、観察を引っかけられる}}。"],
        ["第2段落", "一般化：見てから名づけるのではなく、{{名前があるから見える}}。A name works like a handle. が中心。"],
        ["第3段落", "ゆずって（Of course）から結論：名前は注意の{{始まり}}であり、なくてはならないもの。"],
      ], 900),
  ]),
  sec("todai", 3, "es-extra-hour", JIYU, "自由英作文（1日が25時間だったら）", ES_LEAD, [
    ja("もし、あなたの1日だけが25時間になり、ほかの人よりも毎日1時間多く使えるとしたら、あなたはその1時間を何に使うか。"),
  ], [
    WC("essay", 2, JIYU, "その1時間の使い方を1つ挙げ、理由を添えて、60〜80語の英語で述べよ。", ES_LIMIT,
      `If I had one extra hour every day, I would spend it walking outside without my phone. During the day I am always busy with classes, homework, and messages from my friends, so I rarely have time to think quietly. While walking, I could look back on the day and decide what really matters to me. I believe that this quiet hour would make the other twenty-four hours more meaningful.`,
      esRubric(["I would spend", "If I had"], ["so", "While walking", "I believe"], ["would", "could"]),
      "仮定の話は、would / could でそろえる",
      [
        ["答え", "最初の文で、{{何に使うか}}を1つだけ、はっきり書く（If I had …, I would …）。"],
        ["理由", "いまの生活に{{足りないもの}}を書き（so I rarely have time to …）、その1時間で何ができるかを具体的に。"],
        ["結び", "その1時間が、ほかの時間に{{どうつながるか}}を1文で。語数は60〜80語。"],
      ], 900),
  ]),
  sec("todai", 3, "es-holiday", JIYU, "自由英作文（新しい祝日）", ES_LEAD, [
    ja("あなたが、新しい国民の祝日を1つ作ることができるとしたら、どのような日にするか。"),
  ], [
    WC("essay", 2, JIYU, "祝日の名前と、その日に人々がすることを示し、その祝日を作る理由を、60〜80語の英語で述べよ。", ES_LIMIT,
      `I would create a holiday called "Letter Day." On this day, everyone would write a letter by hand to someone they have not thanked enough, such as a grandparent, a former teacher, or an old friend. Today we send short messages every day, but we seldom take time to express our feelings carefully. A day for writing letters would remind us of the people who have supported us and make our relationships stronger.`,
      esRubric(["I would create", "called"], ["On this day", "but", "would remind"], ["would", "seldom"]),
      "名前 → すること → 理由 の順に、3つの条件を全部入れる",
      [
        ["名前", "{{a holiday called …}} の形で、祝日の名前を示す。"],
        ["すること", "On this day, everyone would … で、{{その日にすること}}を具体的に。"],
        ["理由", "いまの社会に{{欠けているもの}}（but we seldom …）を挙げ、祝日の効果で結ぶ。"],
      ], 900),
  ]),
  sec("todai", 4, "tr-reading", WABUN, "和文英訳（本を読むこと）", TR_LEAD, [
    ja("本を読むことの効用は、知識が増えることだけではない。{{自分とはまったく違う人生を送る人の目を通して世界を見ることで、私たちは、自分の考え方が唯一のものではないことに気づかされるのである。}}"),
  ], [
    WC("translate", 3, WABUN, TR_PROMPT, { unit: "語" },
      "By seeing the world through the eyes of people who lead lives completely different from our own, we are made to realize that our way of thinking is not the only one.",
      trRubric(["By seeing the world through the eyes of", "we are made to realize that"], ["lead lives", "completely different from", "the only one"], ["completely different", "realize", "not the only"]),
      "「〜することで」＝ By ～ing ／「気づかされる」＝ be made to realize",
      [
        ["骨組み", "「〜することで」＝ {{By ～ing}}。「気づかされる」＝ {{we are made to realize}}。無生物主語で … makes us realize としてもよい。"],
        ["語句", "「〜の目を通して」＝ {{through the eyes of}}。「人生を送る」＝ {{lead a life}}。"],
        ["唯一のもの", "{{the only one}}。one は way of thinking のくり返しをさけている。"],
      ], 480,
      ["Looking at the world through the eyes of someone whose life is totally different from ours makes us aware that our own view is not the only possible one."]),
  ]),
  sec("todai", 4, "tr-hurry", WABUN, "和文英訳（急いでいるときにかぎって）", TR_LEAD, [
    ja("急いでいるときにかぎって、信号は赤に変わり、電車は目の前で出てしまうように思える。{{しかし実際には、急いでいないときにも同じことは起きているのに、私たちがそれを覚えていないだけなのだろう。}}"),
  ], [
    WC("translate", 3, WABUN, TR_PROMPT, { unit: "語" },
      "In reality, however, the same things probably happen even when we are not in a hurry, and we simply do not remember them.",
      trRubric(["the same things probably happen even when", "we simply do not remember"], ["In reality", "in a hurry", "simply"], ["In reality", "not in a hurry", "remember"]),
      "長い日本文は、主語と動詞のまとまりごとに、2つに分ける",
      [
        ["骨組み", "「同じことは起きている」と「覚えていないだけ」を、{{and}} でつないだ2つの文にする。"],
        ["語句", "「急いでいる」＝ {{be in a hurry}}。「〜だけ」＝ {{simply / just}}。"],
        ["推量", "「のだろう」は {{probably}}。助動詞や be 動詞のあと、一般動詞の前に置く。"],
      ], 480,
      ["But the truth is probably that the same thing happens when we are not in a hurry as well; we just fail to remember it."]),
  ]),
  sec("todai", 8, "wa-margin", CH, "下線部和訳（古本の書きこみ）", WA_LEAD, [
    en("Notes in the Margin", `When I buy a second-hand book, I sometimes find that a previous owner has written in the margins. {{ア　I used to regard such notes as a kind of damage, and would look for a clean copy even if it cost a little more.}} Recently, however, I have come to enjoy them. A question mark beside a difficult paragraph tells me that someone else was puzzled exactly where I am puzzled. {{イ　A line drawn under a sentence invites me to wonder what it was that struck the earlier reader, and whether it strikes me in the same way.}}

{{ウ　Reading is usually thought of as a private activity, but a book that carries the marks of another reader reminds us that it has never been entirely so.}} Every book we open has been written by one stranger and, very often, read by many others before us. The notes simply make visible a company that is always there. {{エ　I have even begun, a little shyly, to leave pencil marks of my own, in the hope that whoever opens the book next will feel less alone.}}`),
  ], [
    WA("a", 2, "ア", "私は以前、そうした書きこみを一種の傷のように考えていて、少し高くてもきれいな本を探したものだった。",
      waRubric(["used to regard A as B", "would … even if"], ["a kind of damage", "a clean copy"], ["〜したものだった"]), "used to do と would は、どちらも過去の習慣", [
        ["前半", "{{used to regard A as B}}＝以前は A を B とみなしていた。"],
        ["後半", "{{would look for}} の would は過去の習慣。{{even if it cost a little more}}＝少し高くついても。"],
      ]),
    WA("i", 3, "イ", "ある文の下に引かれた線を見ると、前の読み手の心を打ったのはいったい何だったのか、そしてそれが自分の心も同じように打つのかどうかを、考えてみたくなる。",
      waRubric(["A line … invites me to wonder", "what it was that struck", "whether"], ["strike", "the earlier reader"], ["考えてみたくなる"]), "無生物主語は「〜を見ると…したくなる」と訳す", [
        ["主語", "{{A line drawn under a sentence}}＝文の下に引かれた線。invites me to wonder＝私を、考えることへさそう。"],
        ["強調構文", "{{what it was that struck …}}＝…の心を打ったのは、いったい何だったのか。"],
        ["並列", "wonder の目的語は、{{what …}} と {{whether …}} の2つ。"],
      ]),
    WA("u", 2, "ウ", "読書はふつう、ひとりでする活動だと考えられているが、ほかの読み手の跡が残る本は、読書がこれまで一度も完全にそうであったことはないのだと、私たちに思い出させてくれる。",
      waRubric(["is usually thought of as", "a book that carries …", "reminds us that"], ["private", "entirely so", "marks"], ["思い出させてくれる"]), "so が何を受けているかを、はっきりさせて訳す", [
        ["前半", "{{be thought of as ～}}＝～だと考えられている。private＝ひとりだけの。"],
        ["主語", "{{a book that carries the marks of another reader}}＝ほかの読み手の跡が残る本。"],
        ["so", "{{it has never been entirely so}} の it は reading、so は private を受ける。"],
      ]),
    WA("e", 3, "エ", "私は、少し気はずかしく思いながらも、次にその本を開く人がだれであれ、さびしさがやわらぐようにと願って、自分でも鉛筆で印を残すようにさえなった。",
      waRubric(["have even begun to leave", "in the hope that", "whoever opens"], ["a little shyly", "of my own", "feel less alone"], ["〜ようにと願って"]), "in the hope that ～＝～することを願って", [
        ["骨組み", "{{I have even begun … to leave pencil marks of my own}}＝自分でも鉛筆の印を残すことさえ始めた。"],
        ["目的", "{{in the hope that ～}}＝～することを願って。"],
        ["whoever", "{{whoever opens the book next}}＝次にその本を開く人はだれでも。"],
      ]),
  ], 3),
  sec("todai", 8, "wa-hands", CH, "下線部和訳（手が知っていること）", WA_LEAD, [
    en("What the Hands Know", `An old carpenter once told me that he could not explain how he knew when a joint was right. "My hands know," he said, "but they can't talk." {{ア　I took this at first for modesty, the kind of thing a skilled person says to avoid seeming proud.}} It was only later, when I tried to teach my own daughter to ride a bicycle, that I understood him. I could ride perfectly well. {{イ　What I could not do was put into words the countless small adjustments by which a rider keeps from falling.}}

Much of what we know is of this kind. {{ウ　We recognize a friend's face in a crowd without being able to say which features we rely on, and we speak our own language correctly without knowing most of its rules.}} Such knowledge is no less real for being silent. {{エ　If anything, it is the knowledge that can be written down in a manual that is the exception, a thin layer resting on a great depth of things we can do but cannot tell.}}`),
  ], [
    WA("a", 2, "ア", "私は最初、これを謙遜、つまり腕のよい人が高慢に見えないようにと口にするたぐいの言葉だと受け取った。",
      waRubric(["take A for B", "the kind of thing (that) … says", "to avoid seeming"], ["modesty", "skilled", "proud"], ["〜たぐいの言葉"]), "take A for B＝A を B だと思う", [
        ["take A for B", "{{took this … for modesty}}＝これを謙遜だと受け取った。at first は「最初は」。"],
        ["言いかえ", "{{the kind of thing a skilled person says}} は modesty の言いかえ。thing のあとに関係代名詞が省かれている。"],
        ["目的", "{{to avoid seeming proud}}＝高慢に見えるのをさけるために。"],
      ]),
    WA("i", 3, "イ", "私にできなかったのは、乗り手が倒れずにいるための、数えきれないほどの小さな調整を、言葉にすることだった。",
      waRubric(["What I could not do was put …", "by which"], ["put into words", "countless", "keep from falling"], ["〜ことだった"]), "put into words の目的語が、長いのでうしろに回っている", [
        ["骨組み", "{{What I could not do was put …}}：was のあとは、to を省いた原形。"],
        ["語順", "{{put into words}}＋長い目的語（the countless small adjustments …）。"],
        ["by which", "{{adjustments by which a rider keeps from falling}}＝それによって乗り手が倒れずにいる調整。"],
      ]),
    WA("u", 2, "ウ", "私たちは、どの特徴をたよりにしているのかを言えないまま、人ごみの中で友人の顔を見分けるし、規則のほとんどを知らないまま、自分の言語を正しく話す。",
      waRubric(["without being able to say which …", "without knowing"], ["recognize", "features", "rely on"], ["〜ないまま"]), "without ～ing＝～しないまま", [
        ["without", "{{without being able to say}}＝言うことができないまま。"],
        ["間接疑問", "{{which features we rely on}}＝どの特徴にたよっているのか。"],
        ["並列", "We recognize …, {{and}} we speak … の、2つの文でできている。"],
      ]),
    WA("e", 3, "エ", "どちらかと言えば、手引き書に書き表せる知識のほうこそが例外であり、できるけれども語れない事がらの大きな深みの上にのった、うすい層なのである。",
      waRubric(["it is … that is the exception", "a thin layer resting on"], ["If anything", "manual", "depth"], ["〜のほうこそ"]), "that が2つ。1つ目は関係代名詞、2つ目は強調構文", [
        ["強調構文", "{{it is the knowledge … that is the exception}}＝例外なのは、…の知識のほうだ。"],
        ["関係代名詞", "{{the knowledge that can be written down in a manual}}＝手引き書に書き表せる知識。"],
        ["言いかえ", "{{a thin layer resting on …}} は the exception の説明。resting は layer を説明する。"],
      ]),
  ], 3),
];

// ===== 京大 第3問 和文英訳 =====
const KTR_LEAD = "次の文章の下線部を英訳せよ。";
const ktrRubric = (frame: string[], usage: string[], jp: string[]): Rub => [
  ["文の骨組み（主語・動詞・構文）が日本文の意味を正しく表している", 5, frame],
  ["語句・語法が適切で、日本語の細かな意味（" + jp.join("・") + "）を落としていない", 4, usage],
  ["時制・冠詞・数・つづりの誤りがない", 3, []],
];
const KTR = (id: string, d: 2 | 3, mark: string, model: string, also: string[], rb: Rub, point: string, st: St[]): QuestionB =>
  WB(id, d, WABUN, `下線部${mark}を英訳せよ。`, model, rb, point, st, 540, also);

export const KYODAI_EIGO_KIJUTSU: ExamPoolSection[] = [
  sec("kyodai", 3, "tr-gaikokugo", WABUN, "随筆の和文英訳（外国語と母語）", KTR_LEAD, [
    ja("{{ア　外国語を学び始めると、それまで意識したこともなかった母語の特徴に気づくことがある。}}{{イ　たとえば、日本語では主語を言わなくても話が通じるということを、私は英語を学んで初めて不思議に思った。}}{{ウ　外国語を学ぶことは、新しい言葉を一つ手に入れることである以上に、自分の言葉を外から眺める機会を得ることなのかもしれない。}}"),
  ], [
    KTR("a", 2, "ア", "When we begin to learn a foreign language, we sometimes notice features of our mother tongue that we have never been conscious of before.", ["Starting to study a foreign language can make us aware of characteristics of our native language which we had never thought about."], ktrRubric(["When we begin to learn", "we sometimes notice", "that we have never been conscious of"], ["mother tongue", "features"], ["意識したこともなかった", "ことがある"]), "「〜ことがある」＝ sometimes", [
      ["骨組み", "「〜すると…に気づくことがある」＝ {{When we …, we sometimes notice …}}。"],
      ["修飾", "「それまで意識したこともなかった」は関係詞で {{features … that we have never been conscious of}}。of を落とさない。"],
    ]),
    KTR("i", 3, "イ", "For example, it was not until I studied English that I found it strange that in Japanese we can make ourselves understood without stating the subject.", ["For instance, only after learning English did I begin to wonder at the fact that Japanese sentences make sense even if the subject is left out."], ktrRubric(["it was not until … that", "found it strange that"], ["make ourselves understood", "without stating the subject"], ["初めて", "主語を言わなくても", "不思議に思った"]), "「〜して初めて…」＝ It was not until ～ that …", [
      ["構文", "「英語を学んで初めて」＝ {{It was not until I studied English that …}}。"],
      ["形式目的語", "「〜ということを不思議に思う」＝ {{find it strange that ～}}。"],
      ["語句", "「話が通じる」＝ {{make oneself understood}}。「主語を言わなくても」＝ without stating / mentioning the subject。"],
    ]),
    KTR("u", 3, "ウ", "Learning a foreign language may be not so much acquiring one more language as gaining an opportunity to look at our own language from the outside.", ["Perhaps studying a foreign language is, more than getting a new language, a chance to see our own language from outside."], ktrRubric(["not so much A as B", "may be"], ["acquire", "an opportunity to look at", "from the outside"], ["である以上に", "外から眺める", "かもしれない"]), "「AというよりむしろB」＝ not so much A as B", [
      ["構文", "「Aである以上にB」は「AというよりB」と考えて {{not so much A as B}}。A と B は、同じ形（動名詞）にそろえる。"],
      ["語句", "「外から眺める」＝ {{look at … from the outside}}。「機会を得る」＝ gain / get an opportunity to do。"],
    ]),
  ], 2),
  sec("kyodai", 3, "tr-tema", WABUN, "随筆の和文英訳（手間をかける）", KTR_LEAD, [
    ja("{{ア　便利な道具が増えたおかげで、私たちは以前よりずっと短い時間で食事を用意できるようになった。}}{{イ　けれども、手間をかけて作った料理のほうがおいしく感じられるのは、味そのもののせいだけではないだろう。}}{{ウ　時間をかけるということは、食べる人のことを思い浮かべる時間が長くなるということでもあるからだ。}}"),
  ], [
    KTR("a", 2, "ア", "Thanks to the increase in convenient tools, we can now prepare meals in a much shorter time than before.", ["Because we have more and more convenient appliances, it has become possible for us to prepare a meal far more quickly than we used to."], ktrRubric(["Thanks to", "we can now prepare", "than before"], ["convenient tools", "in a much shorter time"], ["おかげで", "以前よりずっと", "できるようになった"]), "「〜できるようになった」＝ can now ～", [
      ["理由", "「〜のおかげで」＝ {{Thanks to ～}}。名詞でまとめるか、Because S V にする。"],
      ["変化", "「できるようになった」＝ {{we can now ～}} / we have become able to ～。"],
      ["比較", "「以前よりずっと短い時間で」＝ {{in a much shorter time than before}}。比較級を強めるのは much / far。"],
    ]),
    KTR("i", 3, "イ", "However, it is probably not only because of the taste itself that dishes cooked with time and effort seem more delicious.", ["But the reason why food we have taken trouble to make tastes better is probably not just the flavor itself."], ktrRubric(["it is not only because of … that", "seem more delicious"], ["cooked with time and effort", "the taste itself"], ["手間をかけて", "せいだけではない", "だろう"]), "「〜のは…のせいだけではない」＝ It is not only because of … that ～", [
      ["構文", "強調構文で {{It is not only because of the taste itself that …}}。The reason why … is not just ～ でもよい。"],
      ["語句", "「手間をかけて作った料理」＝ {{dishes cooked with time and effort}}。"],
      ["感じられる", "「おいしく感じられる」＝ {{seem / taste more delicious}}。"],
    ]),
    KTR("u", 3, "ウ", "This is because spending time on cooking also means thinking for a longer time about the people who are going to eat the meal.", ["For to take time is also to spend longer imagining the person who will eat what you make."], ktrRubric(["This is because", "A also means B"], ["spend time on", "the people who are going to eat"], ["ということでもある", "思い浮かべる", "からだ"]), "「AということはBということでもある」＝ A also means B", [
      ["理由", "前の文の理由なので {{This is because S V}}。"],
      ["構文", "「AということはBということでもある」＝ {{A also means B}}。A も B も動名詞にする。"],
      ["語句", "「思い浮かべる」＝ {{think about / imagine}}。「食べる人」＝ the people who are going to eat it。"],
    ]),
  ], 2),
];
