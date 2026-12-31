import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { QuestionB, Skill, SolutionStep } from "@/lib/moshi/types";

// 大阪大学型 英語（国公立・2次試験）。文学部の個別学力検査の傾向を参考にした形式（英文・和文・設問はすべて書き下ろし）。
//   105分・150点・大問4題。I 英文和訳（下線部）、II 長文総合読解（空所・語の意味・下線部和訳・内容説明（日本語）・内容一致）、
//   III 自由英作文（80語程度）、IV 和文英訳（文学部向けの随筆調の日本文）。
//   英文の題材・登場する町や人物はすべて架空。実在の人物の発言は使っていない。
// 参考:
//   https://www.osaka-u.ac.jp/ja/admissions/faculty/general/pastexam-answer/r8 （令和8年度の問題。2026年度の英語（外国語学部以外）は大問4題＝和訳2・長文読解・自由英作文80語程度・和文英訳で、
//     和文英訳(B)は文学部の志願者とそれ以外で問題が分かれる。外国語学部は別冊子で、これにリスニングを加えた5題。2026/12 に原本で確認した）
//   https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/UOsaka_youkou2026.pdf/@@download/file （一般選抜 学生募集要項）

const U = {
  chobun: "h-eng-skill-chobun",
  wabun: "h-eng-skill-wabun",
  jiyu: "h-eng-skill-jiyu",
  vocab: "h-eng-vocab-2000",
  jukugo: "h-eng-vocab-jukugo",
  setsuzoku: "h-eng-gram-setsuzokushi",
  kandai: "h-eng-gram-kandai",
  zenchishi: "h-eng-gram-zenchishi",
  meishi: "h-eng-gram-meishi",
  bunshi: "h-eng-gram-bunshikobun",
  tokushu: "h-eng-gram-tokushu",
  hikaku: "h-eng-gram-hikaku",
} as const;

type St = [string, string];
type Rub = [string, number, string[]][];
const steps = (s: St[]): SolutionStep[] => s.map(([title, body]) => ({ title, body }));
const K: Skill = "知識・技能";
const S: Skill = "思考・判断・表現";

/** 4択 */
function C(id: string, difficulty: 1 | 2 | 3, unit: string, prompt: string, options: string[], correct: number, why: string[], point: string, st: St[], skill: Skill = S): QuestionB {
  return { id, type: "B", difficulty, points: 5, seconds: 60 + 30 * difficulty, skill, unit, prompt, answer: { kind: "choice", options, correct, why }, point, steps: steps(st) };
}

/** 記述 (和訳・内容説明・英訳・英作文) */
function Wr(id: string, difficulty: 1 | 2 | 3, unit: string, prompt: string, limit: { min?: number; max?: number; unit: "語" | "字" } | undefined, model: string, rubric: Rub, point: string, st: St[], seconds: number, also?: string[]): QuestionB {
  const points = rubric.reduce((s, r) => s + r[1], 0);
  return {
    id,
    type: "B",
    difficulty,
    points,
    seconds,
    skill: S,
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
    tag: `handai-eigo:${tag}`,
    section: {
      id: `handai-en-${id}`,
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

// =====================================================================
// 第1問　英文和訳（人文・社会の短い論説の下線部を日本語に）
// =====================================================================

const JT_LEAD = "次の英文を読み、下線部を日本語に訳せ。";
/** 英文和訳の採点基準 (10点) */
const jtRubric = (frame: string, fk: string[], word: string, wk: string[]): Rub => [
  [`構文の把握：${frame}`, 4, fk],
  [`語句の訳：${word}`, 3, wk],
  ["日本語として自然で、訳しもれ・つけ足しがない", 3, []],
];
const JT = (id: string, d: 1 | 2 | 3, label: string, model: string, rub: Rub, point: string, st: St[], unit: string = U.chobun): QuestionB =>
  Wr(id, d, unit, `下線部${label}を日本語に訳せ。`, undefined, model, rub, point, st, 360);

const P1: ExamPoolSection[] = [
  sec(1, "jt-photo", U.chobun, "英文和訳（写真と記憶）", JT_LEAD, {
    lang: "en",
    title: "Pictures and Memory",
    body: `We often assume that taking a photograph is a way of protecting a memory. {{(A) The moment we press the button, it seems, the scene is safely stored, ready to be recalled whenever we wish.}} Yet some psychologists have suggested that the opposite may sometimes be true. In one kind of experiment, visitors to a museum are asked either to look carefully at certain objects or to photograph them. Later, those who took pictures tend to remember fewer details than those who simply looked. {{(B) It is as if handing the task of remembering over to the camera allows the mind to stop paying attention.}}

This does not mean that we should leave our phones at home. {{(C) What matters is not whether we take pictures but how much attention we give to what is in front of us while we do so.}} A photographer who chooses a subject with care, studying the light and the angle, may notice far more than someone who merely glances at a view. {{(D) The danger lies less in the camera itself than in the habit of treating it as a substitute for looking.}}`,
  }, [
    JT("a", 2, "(A)", "ボタンを押した瞬間に、その光景は安全に保存され、望むときにいつでも思い出せる状態になるように思われる。",
      jtRubric("The moment SV「～した瞬間に」・ready to … は付帯的な説明", ["瞬間", "とたん"], "stored・recalled・whenever we wish", ["保存", "思い出", "いつでも"]),
      "the moment SV は接続詞「～するとすぐに」", [
        ["接続詞", "{{The moment we press the button}}＝「ボタンを押した瞬間に」。it seems は挿入で「～と思われる」。"],
        ["後半", "ready to be recalled は scene を説明する形容詞句。「{{いつでも思い出せる状態で}}」と訳す。"],
      ], U.setsuzoku),
    JT("b", 2, "(B)", "まるで、記憶するという仕事をカメラに任せることで、心が注意を払うのをやめられるようになるかのようだ。",
      jtRubric("It is as if SV「まるで～かのようだ」・動名詞の主語 handing … allows O to do", ["まるで", "かのよう"], "hand over A to B・stop paying attention", ["任せ", "注意"]),
      "無生物主語＋allow O to do は「～で…できる」", [
        ["骨組み", "It is {{as if}} ＋［handing … to the camera］{{allows}} the mind {{to stop}} …。"],
        ["訳し方", "無生物主語は「{{～することで}}、心は…をやめてしまう」と副詞的に訳すと自然。"],
      ]),
    JT("c", 2, "(C)", "大切なのは、写真を撮るかどうかではなく、撮っている間に目の前にあるものにどれだけ注意を向けるかである。",
      jtRubric("What matters is not A but B「大切なのはAではなくB」", ["大切なのは", "ではなく"], "whether・how much attention・while we do so", ["かどうか", "どれだけ", "撮っている間"]),
      "not A but B の A・B は同じ形（名詞節）", [
        ["骨組み", "{{What matters is not}} [whether …] {{but}} [how much attention …]。"],
        ["代動詞", "do so＝{{take pictures}}。「写真を撮っている間に」と具体的に。"],
      ], U.kandai),
    JT("d", 3, "(D)", "危険は、カメラそのものにあるというより、カメラを見ることの代わりとして扱う習慣にある。",
      jtRubric("lies less in A than in B「AよりむしろBにある」", ["というより", "むしろ"], "substitute for・itself", ["代わり", "そのもの"]),
      "less A than B は「AというよりむしろB」", [
        ["比較の形", "lie {{less in A than in B}}：危険がある場所はAよりB。"],
        ["語句", "treat it as a {{substitute for}} looking＝カメラを「{{見ることの代わり}}」として扱う。"],
      ], U.hikaku),
  ], 2, "reading"),

  sec(1, "jt-translation", U.chobun, "英文和訳（翻訳できない語）", JT_LEAD, {
    lang: "en",
    title: "The Myth of the Untranslatable Word",
    body: `Lists of so-called untranslatable words are popular on the internet. They usually include a term from some language that seems to capture, in a single word, a feeling for which English needs a whole sentence. {{(A) Such lists are entertaining, but they can leave the misleading impression that speakers of other languages experience the world in ways that outsiders could never understand.}}

In fact, almost anything that can be said in one language can be expressed in another, though perhaps less neatly. What is lost in translation is often not the meaning itself but the ease with which it is expressed. {{(B) A word that a child picks up without effort in one culture may require a careful explanation in another.}} {{(C) This difference matters, because the ideas for which a language has ready-made words are likely to be the ones its speakers notice and talk about most often.}} {{(D) A translator, then, is not someone who looks for perfect equivalents, which rarely exist, but someone who decides what can be sacrificed and what must be kept.}}`,
    notes: [{ word: "equivalent", meaning: "同等のもの・相当する語" }],
  }, [
    JT("a", 3, "(A)", "そのような一覧はおもしろいが、ほかの言語の話し手は、外部の人には決して理解できないようなしかたで世界を経験しているという、誤った印象を残しかねない。",
      jtRubric("the impression that SV（同格の that）・ways that outsiders could never understand（関係詞）", ["という", "印象"], "misleading・outsiders・could never", ["誤", "外部の人", "決して"]),
      "impression that SV は同格の that「～という印象」", [
        ["同格", "the misleading impression {{that}} speakers … experience …：「～という誤った印象」。"],
        ["関係詞", "in ways {{that outsiders could never understand}}：that は目的格の関係代名詞。"],
      ], U.kandai),
    JT("b", 1, "(B)", "ある文化では子どもが苦もなく身につける語が、別の文化では丁寧な説明を必要とすることがある。",
      jtRubric("A word that … in one culture may require … in another「ある～では…、別の～では」", ["ある文化", "別の文化"], "pick up・without effort・careful explanation", ["身につけ", "苦もなく", "説明"]),
      "in one … in another は「ある～では…別の～では」", [
        ["主語", "{{A word that a child picks up without effort in one culture}} までが主語。"],
        ["対比", "in one culture ↔ in {{another}} (culture)。may は「～することがある」。"],
      ]),
    JT("c", 3, "(C)", "この違いは重要である。なぜなら、ある言語に出来合いの語がある考えこそ、その言語の話し手が最もよく気づき、話題にするものである可能性が高いからだ。",
      jtRubric("the ideas for which a language has … words（前置詞＋関係代名詞）・be likely to be the ones …", ["考え", "可能性が高い"], "ready-made・notice and talk about most often", ["出来合い", "既成", "最もよく"]),
      "前置詞＋関係代名詞は元の文に戻して読む", [
        ["関係詞", "the ideas {{for which}} a language has ready-made words＝その言語に「それを表す出来合いの語がある」考え。"],
        ["補語", "are likely to be {{the ones}} (= the ideas) its speakers notice …。"],
      ], U.kandai),
    JT("d", 2, "(D)", "したがって翻訳者とは、めったに存在しない完全な等価語を探す人ではなく、何を犠牲にしてよく、何を残さねばならないかを決める人なのである。",
      jtRubric("is not A but B・非制限の which rarely exist", ["ではなく"], "then・perfect equivalents・sacrificed", ["したがって", "等価", "犠牲"]),
      "コンマつき which は「そしてそれは～」と補う", [
        ["骨組み", "A translator is {{not}} someone who … {{but}} someone who …。"],
        ["非制限用法", ", {{which rarely exist}}：完全な等価語は「めったに存在しない」と補足。"],
      ]),
  ], 2, "reading"),

  sec(1, "jt-boredom", U.chobun, "英文和訳（退屈の効用）", JT_LEAD, {
    lang: "en",
    title: "In Defence of Boredom",
    body: `Boredom has a bad reputation. We tend to see it as a sign that something has gone wrong, a gap to be filled as quickly as possible. {{(A) Today, with a phone almost always within reach, few of us have to put up with it for more than a few seconds.}}

But boredom may serve a purpose. It is an uncomfortable signal that our current activity is not satisfying us, and {{(B) it is precisely this discomfort that pushes us to look for something more meaningful to do.}} Some researchers have even argued that a mind left without stimulation begins to wander in productive ways, making connections it would not make while busy. {{(C) If we escape from boredom the moment it appears, we may never discover where it might have led us.}} {{(D) None of this is to say that boredom is pleasant, only that it deserves to be tolerated a little longer than we are used to.}}`,
  }, [
    JT("a", 2, "(A)", "今日では、ほとんどいつも手の届くところにスマートフォンがあるので、数秒より長く退屈を我慢しなければならない人はほとんどいない。",
      jtRubric("付帯状況の with O＋前置詞句・few of us「ほとんどいない」", ["ので", "ほとんどいない"], "within reach・put up with", ["手の届く", "我慢"]),
      "few は否定的に「ほとんど～ない」と訳す", [
        ["付帯状況", "{{with a phone almost always within reach}}：「スマホがほとんどいつも手の届くところにあるので」。"],
        ["主語", "{{few of us}} have to …＝「～しなければならない人はほとんどいない」。it は boredom。"],
      ], U.zenchishi),
    JT("b", 2, "(B)", "まさにこの不快さこそが、もっと意味のあることを探すよう私たちを駆り立てるのである。",
      jtRubric("強調構文 it is … that ～", ["こそ"], "precisely・push O to do・something more meaningful to do", ["まさに", "駆り立て", "意味のある"]),
      "it is A that ～ の強調構文は「～なのはAだ」", [
        ["強調構文", "it is {{precisely this discomfort}} that pushes …：強調されているのは「まさにこの不快さ」。"],
        ["語法", "push O to do＝「Oを～するよう{{駆り立てる}}」。"],
      ], U.tokushu),
    JT("c", 3, "(C)", "退屈が現れたとたんにそこから逃げ出してしまえば、退屈が私たちをどこへ導いてくれたかもしれないのかを、決して知ることはないかもしれない。",
      jtRubric("the moment SV「～するとすぐに」・where it might have led us（間接疑問・助動詞＋完了形）", ["とたん", "すぐ"], "escape from・never discover", ["逃げ", "決して"]),
      "might have done は「～したかもしれない」", [
        ["接続詞", "{{the moment it appears}}：「退屈が現れたとたんに」。"],
        ["間接疑問", "{{where it might have led us}}：「それがどこへ私たちを導いたかもしれないか」。"],
      ]),
    JT("d", 3, "(D)", "以上のことは、退屈が快いと言っているのではなく、ただ、退屈は私たちが慣れているよりも少し長く我慢する価値がある、と言っているにすぎない。",
      jtRubric("None of this is to say that A, only that B「AということではなくBというだけだ」", ["ではなく", "にすぎない", "だけ"], "deserve to be tolerated・a little longer than we are used to", ["価値", "慣れている"]),
      "only that の前に is to say が省略", [
        ["省略を補う", "None of this is to say that A, (this is) {{only (to say) that}} B。"],
        ["語法", "deserves {{to be tolerated}}＝「我慢される価値がある」。比較は than we are used to (tolerating it)。"],
      ]),
  ], 2, "reading"),

  sec(1, "jt-objects", U.chobun, "英文和訳（物が語る歴史）", JT_LEAD, {
    lang: "en",
    title: "What Ordinary Things Remember",
    body: `For a long time, historians concentrated almost entirely on kings, wars and treaties. {{(A) The lives of ordinary people, who left few written records, were thought to be either impossible to study or not worth the effort.}} That attitude has changed considerably. A cooking pot, a child's shoe or a worn-out coin can tell us a great deal about how people lived, what they valued and whom they traded with.

{{(B) Unlike a letter or a diary, an object was rarely made with the intention of being read by later generations, and for that reason it can be surprisingly honest.}} Of course, objects do not speak for themselves. {{(C) The same broken bowl may suggest poverty to one researcher and careful saving to another, depending on what each of them expects to find.}} {{(D) The task of the historian is to make an object answer questions that its makers would never have thought of asking.}}`,
    notes: [{ word: "treaty", meaning: "条約" }],
  }, [
    JT("a", 2, "(A)", "書かれた記録をほとんど残さなかった庶民の暮らしは、研究することが不可能であるか、労力に値しないかのどちらかだと考えられていた。",
      jtRubric("非制限の who（ordinary people の補足）・either A or B", ["どちらか", "か"], "ordinary people・few written records・worth the effort", ["庶民", "ほとんど", "値しない"]),
      "either A or B は「AかBのどちらか」", [
        ["補足", "ordinary people, {{who left few written records}}：「書かれた記録をほとんど残さなかった」。"],
        ["骨組み", "The lives … were thought to be {{either}} impossible to study {{or}} not worth the effort。"],
      ]),
    JT("b", 3, "(B)", "手紙や日記と違って、物は後の世代に読まれることを意図して作られることはめったになく、そのために驚くほど正直でありうる。",
      jtRubric("Unlike A, B …・rarely「めったに～ない」・for that reason", ["違って", "めったに", "そのため"], "with the intention of being read・surprisingly honest", ["意図", "読まれる", "驚くほど"]),
      "rarely は頻度の否定「めったに～ない」", [
        ["対比", "{{Unlike}} a letter or a diary：手紙・日記は読まれるために書かれるが、物はちがう。"],
        ["動名詞の受け身", "with the intention of {{being read}} by later generations＝「後の世代に読まれることを意図して」。"],
      ], "h-eng-gram-domeishi"),
    JT("c", 2, "(C)", "同じ割れた鉢が、それぞれの研究者が何を見つけると予想しているかによって、ある研究者には貧しさを、別の研究者には注意深い節約を示すことがある。",
      jtRubric("suggest A to one … and B to another・depending on 間接疑問", ["ある研究者", "別の研究者", "によって"], "suggest・careful saving・expects to find", ["示", "節約", "予想"]),
      "depending on は「～によって・～しだいで」", [
        ["対比", "suggest poverty {{to one researcher}} and careful saving {{to another}}。"],
        ["条件", "{{depending on what each of them expects to find}}＝「何を見つけると予想しているかによって」。"],
      ]),
    JT("d", 3, "(D)", "歴史家の仕事は、物の作り手が問おうとは決して思わなかったであろう問いに、その物を答えさせることである。",
      jtRubric("make O do（使役）・would never have thought of（仮定の気持ち）", ["させる"], "its makers・think of doing", ["作り手", "思わ"]),
      "make O 原形は「Oに～させる」", [
        ["使役", "to {{make an object answer}} questions：「物に問いに答えさせる」。"],
        ["関係詞節", "questions that its makers {{would never have thought of asking}}：「作り手なら問おうと思いもしなかったであろう」。"],
      ]),
  ], 2, "reading"),
  // 2027-01-01：英文和訳の題を6つにした（第1〜6回がぜんぶちがう題になるように。文章は書き下ろし）
  sec(1, "jt-collect", U.chobun, "英文和訳（物を集める人）", JT_LEAD, {
    lang: "en",
    title: "Why People Collect",
    body: `Almost everyone has collected something at some time: stamps, shells, tickets from concerts. {{(A) What is strange about collecting is that the objects themselves are often of little use to the person who gathers them.}} A stamp in an album will never carry a letter, and a shell on a shelf has long since lost the animal that lived in it.

{{(B) It is not the single object but the relation between objects that gives a collection its meaning, which is why a collector feels a gap more sharply than anyone else would.}} Psychologists have suggested various explanations for the habit. {{(C) Some argue that arranging small things in order gives us a sense of control that the larger world seldom allows.}} {{(D) Whatever the reason may be, a collection is never quite finished, and it may be this very incompleteness that keeps the collector interested.}}`,
  }, [
    JT("a", 2, "(A)", "収集について奇妙なのは、集める当人にとって、その物自体はほとんど役に立たないことが多いということである。",
      jtRubric("What is strange about … is that SV・of little use（ほとんど役に立たない）", ["奇妙なのは", "ほとんど"], "collecting・the objects themselves・the person who gathers them", ["収集", "自体", "集める"]),
      "of little use は「ほとんど役に立たない」", [
        ["骨組み", "{{What is strange about collecting is that}} …：「収集について奇妙なのは…ということだ」。"],
        ["否定", "are often {{of little use}} to …：little は「ほとんど〜ない」。"],
      ]),
    JT("b", 3, "(B)", "コレクションに意味を与えるのは、個々の物ではなく物どうしの関係であり、だからこそ収集家は、ほかのだれよりも欠けている所を鋭く感じるのである。",
      jtRubric("It is not A but B that …（強調構文）・which is why", ["ではなく", "だからこそ"], "relation・gap・more sharply than anyone else", ["関係", "欠け", "鋭く"]),
      "It is … that の強調構文に not A but B が入っている", [
        ["強調", "{{It is not the single object but the relation between objects that}} gives …：「意味を与えるのは、AではなくBだ」。"],
        ["結果", "{{, which is why}} …：「だからこそ…」。前の内容全体を受ける which。"],
      ]),
    JT("c", 2, "(C)", "小さな物を順序よく並べることは、もっと大きな世界がめったに許してくれない、支配しているという感覚を私たちに与える、と主張する人もいる。",
      jtRubric("Some argue that …・動名詞の主語・seldom（めったに〜ない）", ["主張する人もいる", "めったに"], "arranging … in order・a sense of control", ["並べ", "感覚"]),
      "Some argue that … は「…と主張する人もいる」", [
        ["主語", "{{arranging small things in order}}：動名詞が that 節の主語。"],
        ["関係詞節", "a sense of control {{that the larger world seldom allows}}：「大きな世界がめったに許さない」。"],
      ]),
    JT("d", 3, "(D)", "理由が何であれ、コレクションが完全にでき上がることは決してなく、収集家の興味を保ちつづけるのは、まさにこの未完成であることなのかもしれない。",
      jtRubric("Whatever S may be（譲歩）・it may be … that（強調構文）・never quite", ["何であれ", "かもしれない", "まさに"], "incompleteness・keep O interested", ["未完成", "興味"]),
      "Whatever S may be は「Sが何であれ」", [
        ["譲歩", "{{Whatever the reason may be}}：「理由が何であれ」。"],
        ["強調", "{{it may be this very incompleteness that}} keeps …：very は「まさにその」。"],
      ]),
  ], 2, "reading"),
  sec(1, "jt-weather", U.chobun, "英文和訳（天気の話をする理由）", JT_LEAD, {
    lang: "en",
    title: "Talking About the Weather",
    body: `In many countries, conversations between strangers begin with the weather. {{(A) It would be a mistake to conclude from this that people are deeply interested in rain and sunshine.}} The weather is useful precisely because it is shared: it belongs to no one, and nobody can be blamed for it.

{{(B) By agreeing that it is cold, two people who know nothing about each other establish, at very little cost, that they are willing to talk.}} What matters is not the information exchanged but the exchange itself. {{(C) A traveler who answers such a remark with a detailed forecast has understood the words and missed the point.}} {{(D) Only when we try to speak a foreign language do we realize how much of our daily talk consists of sentences that mean almost nothing and yet cannot be left out.}}`,
  }, [
    JT("a", 2, "(A)", "このことから、人々が雨や日ざしに深い関心を持っていると結論づけるのは、まちがいであろう。",
      jtRubric("It would be a mistake to do（形式主語・would）・conclude from A that SV", ["まちがい", "であろう"], "conclude・be interested in", ["結論", "関心"]),
      "It … to do の形式主語。would は「〜だろう」", [
        ["骨組み", "{{It would be a mistake to conclude}} …：「…と結論づけるのは、まちがいだろう」。"],
        ["conclude の中身", "{{from this}}（このことから）{{that}} people are deeply interested in …。"],
      ]),
    JT("b", 3, "(B)", "寒いということに同意することによって、たがいのことを何も知らない二人が、ごくわずかな負担で、自分たちには話す気があるということをはっきりさせる。",
      jtRubric("By doing・S（two people who …）establish that SV・挿入（at very little cost）", ["ことによって", "はっきりさせ"], "know nothing about each other・be willing to", ["何も知らない", "話す気"]),
      "establish と that のあいだに、句がはさまっている", [
        ["主語", "{{two people who know nothing about each other}}：「たがいを何も知らない二人」。"],
        ["動詞", "{{establish}}, at very little cost, {{that they are willing to talk}}：「話す気があることを、はっきりさせる」。"],
      ]),
    JT("c", 2, "(C)", "そのような一言に、くわしい天気予報で答える旅行者は、ことばは理解しても、要点はとらえそこなっている。",
      jtRubric("A traveler who …（関係代名詞）・has understood A and missed B", ["旅行者は", "そこな"], "remark・detailed forecast・miss the point", ["一言", "予報", "要点"]),
      "miss the point は「要点をとらえそこなう」", [
        ["主語", "{{A traveler who answers such a remark with a detailed forecast}}：ここまでが主語。"],
        ["述語", "has {{understood the words}} and {{missed the point}}：2つの過去分詞が並ぶ。"],
      ]),
    JT("d", 3, "(D)", "外国語を話そうとしてはじめて、私たちは、日々の会話のどれほど多くが、ほとんど何の意味もないのに省くことのできない文から成っているかに気づく。",
      jtRubric("Only when … do we realize（倒置）・how much of A consists of B", ["はじめて", "どれほど"], "consist of・leave out・and yet", ["成って", "省く", "のに"]),
      "Only when … が文頭に出ると、主節は疑問文の語順", [
        ["倒置", "{{Only when}} we try … {{do we realize}} …：「…してはじめて気づく」。"],
        ["realize の中身", "{{how much of our daily talk consists of}} sentences that …：「どれほど多くが…から成るか」。"],
      ]),
  ], 2, "reading"),
];

// =====================================================================
// 第2問　長文総合読解（エッセイ・論説：空所・語の意味・和訳・内容説明・内容一致）
// =====================================================================

const LR_LEAD = "次の英文を読み、下の問いに答えよ。";
/** 内容説明 (日本語) の採点基準 */
const exRubric = (a: [string, string[]], b: [string, string[]], c: [string, string[]] = ["字数の条件を守り、日本語として筋が通っている", []]): Rub => [
  [a[0], 4, a[1]],
  [b[0], 3, b[1]],
  [c[0], 2, c[1]],
];
const EX = (id: string, d: 2 | 3, prompt: string, max: number, model: string, rub: Rub, point: string, st: St[]): QuestionB =>
  Wr(id, d, U.chobun, `${prompt}（${max}字以内の日本語で）`, { max, unit: "字" }, model, rub, point, st, 300);

const P2: ExamPoolSection[] = [
  sec(2, "lr-quiet", U.chobun, "長文読解（静けさと集中）", LR_LEAD, {
    lang: "en",
    title: "The Value of Quiet",
    body: `Not long ago, a friend of mine moved from a busy apartment in the center of a large city to a small house at the edge of a forest. For the first few weeks, she told me, she could hardly sleep. The silence at night was so complete that every small sound, such as a branch moving in the wind or a bird landing on the roof, woke her up. It took her nearly a month to get used to the very quiet that she had moved there to enjoy. Her experience is a reminder that our sense of what is normal depends heavily on [ 1 ] we are used to.

Modern life is noisy in ways that earlier generations would find hard to imagine. Traffic, air conditioners, construction work and the constant background music of shops and restaurants mean that many city dwellers are rarely, if ever, in a truly quiet place. {{(A) Because this noise is always present, we stop noticing it, but that does not mean it has no effect on us.}} Studies of people living near airports and busy roads have linked long-term exposure to noise with poor sleep, higher stress and difficulty concentrating.

The effect on concentration is perhaps the most interesting. When we try to focus on a demanding task, such as reading a difficult text, part of our attention is always [ 2 ] aside to monitor our surroundings. This is a useful habit inherited from our distant ancestors, for whom an unexpected sound might have meant danger. In a quiet room, this monitoring system has little to do. In a noisy one, it is kept constantly busy, and the mental resources left for the task itself are reduced. {{(B) We may not feel tired, yet we finish the day having accomplished less than we hoped.}}

Interestingly, not all sound is harmful to thinking. Many people say they work better in a café than in a silent library, and there is some evidence that a moderate level of background noise can encourage creative thinking. The key difference seems to be predictability. The steady murmur of conversation in a café contains no single voice that demands attention, so it fades into the background. By contrast, a single conversation at the next desk, or a phone that rings without warning, draws the mind away from its work. {{(C) It is not loudness alone but meaning and surprise that make a sound difficult to ignore.}}

If this is true, then the solution is not necessarily to get rid of all sound, which would be impossible in any case. Rather, we might pay more attention to the kinds of sound we allow into the places where people need to think. Some schools have begun to [ 3 ] quiet areas where students can read without interruption, and some offices now divide their space into zones for conversation and zones for concentration. Such changes cost little, but they recognize something that is easy to forget: attention is a limited resource, and silence is one of the conditions that allow it to be used well.

My friend, by the way, now says that she cannot imagine going back to the city. {{(D) What once kept her awake has become the thing she would miss most.}}`,
    notes: [{ word: "dweller", meaning: "住人" }, { word: "monitor", meaning: "監視する" }],
  }, [
    C("blank1", 2, U.kandai, "空所［ 1 ］に入る最も適切なものを選べ。", ["what", "which", "that", "how"], 0, [
      "正解。depends on の目的語になる名詞節で、used to の目的語が欠けている。先行詞を含む what（～するもの）が入る。",
      "which の前には先行詞が必要。ここには先行詞がない。",
      "that は前置詞 on の直後に名詞節として置けない（関係代名詞なら先行詞が必要）。",
      "how は副詞なので、used to の後ろに欠けている目的語を補えない。",
    ], "前置詞の後ろで目的語が欠けた節は what", [
      ["欠けているもの", "we are used to ＿＿：to の{{目的語}}が欠けている。"],
      ["先行詞の有無", "on の直後で先行詞がない → {{what}}（～するもの）。"],
    ], K),
    C("blank2", 2, U.jukugo, "空所［ 2 ］に入る最も適切なものを選べ。", ["set", "carried", "given", "made"], 0, [
      "正解。set aside は「（ある目的のために）取っておく」。注意の一部が周囲の監視のために取っておかれる、という意味。",
      "carry aside という決まった言い方はなく、意味が通らない。",
      "give aside という言い方はない（give away・give up などとの混同）。",
      "make aside という言い方はない。",
    ], "set aside＝（ある目的のために）取っておく", [
      ["熟語", "{{set aside}}：お金や時間・注意を、ある目的のために取っておく。"],
      ["文脈", "to monitor our surroundings（周囲を監視するために）注意の一部が{{取り分けられている}}。"],
    ], K),
    C("blank3", 1, U.vocab, "空所［ 3 ］に入る最も適切なものを選べ。", ["create", "prevent", "forbid", "reduce"], 0, [
      "正解。生徒がじゃまされずに読める静かな場所を「つくる」。次の「会社は空間を区分けしている」とも並ぶ。",
      "静かな場所を「防ぐ」では、段落の主張（考える場所の音に気を配る）と逆になる。",
      "静かな場所を「禁止する」では、文脈と逆。",
      "静かな場所を「減らす」では、文脈と逆。",
    ], "前後の具体例が同じ方向かを確かめる", [
      ["段落の主張", "考える場所に入れる音の種類に{{気を配る}}べきだ。"],
      ["語を選ぶ", "静かな場所を{{つくる}}（create）が、その具体例になる。"],
    ], K),
    Wr("tr-a", 2, U.chobun, "下線部(A)を日本語に訳せ。", undefined,
      "この騒音はいつもあるので、私たちはそれに気づかなくなるが、だからといって、それが私たちに何の影響も与えていないということにはならない。",
      jtRubric("Because SV, we stop doing・that does not mean (that) SV", ["ので", "ということにはならない", "わけではない"], "stop noticing・have no effect on", ["気づかなく", "影響"]),
      "that does not mean は「だからといって～ではない」", [
        ["前半", "stop {{noticing}} it＝「それに気づくのをやめる→気づかなくなる」。"],
        ["後半", "{{that does not mean}} it has no effect：that は前半の内容。「だからといって影響がないわけではない」。"],
      ], 360),
    EX("ex-b", 3, "下線部(B)のようなことが起こるのはなぜか。本文に即して説明せよ。", 60,
      "騒がしい場所では周囲を監視する注意が絶えず働き、作業そのものに使える心の余力が減ってしまうから。",
      exRubric(["周囲を監視する注意が（騒音で）絶えず働いていることを書いている", ["監視", "周囲", "絶えず"]], ["作業に使える心の余力（注意）が減ることを書いている", ["余力", "減"]]),
      "理由は直前の文にある", [
        ["根拠をさがす", "直前：In a noisy one, it is {{kept constantly busy}}, and the mental resources left for the task are {{reduced}}。"],
        ["まとめる", "「周囲の監視に注意がとられる → {{作業に使える余力が減る}} → 疲れを感じなくても成果が少ない」。"],
      ]),
    Wr("tr-c", 3, U.tokushu, "下線部(C)を日本語に訳せ。", undefined,
      "音を無視しにくくするのは、音の大きさだけではなく、意味と意外性なのである。",
      jtRubric("強調構文 It is not A but B that ～・make O C", ["のは", "ではなく"], "loudness alone・meaning and surprise・difficult to ignore", ["大きさ", "だけ", "意外", "無視"]),
      "強調構文の中に not A but B が入っている", [
        ["強調構文", "It is {{not loudness alone but meaning and surprise}} that …：「～のは、Aだけではなく B だ」。"],
        ["使役の make", "make a sound {{difficult to ignore}}＝「音を無視しにくくする」。"],
      ], 300),
    C("cafe", 2, U.chobun, "第4段落で、カフェのほうが作業しやすいと言う人がいる理由として本文の内容に合うものを選べ。", [
      "カフェの話し声は一定で、注意を引く一つの声を含まないので、背景にとけこむから。",
      "カフェは図書館よりも音が小さく、周囲を監視する必要がないから。",
      "カフェでは、隣の席の会話が創造的な考えのきっかけになるから。",
      "カフェでは電話が鳴らないように決められているから。",
    ], 0, [
      "正解。contains no single voice that demands attention, so it fades into the background に一致。",
      "カフェが図書館より静かだとは書いていない。図書館は silent とある。",
      "隣の席の一つの会話は、むしろ心を作業から引き離すものとして挙げられている。",
      "電話を禁止するという記述はない。鳴る電話は注意をそらす例。",
    ], "鍵は predictability（予測できること）", [
      ["キーワード", "The key difference seems to be {{predictability}}。"],
      ["根拠", "カフェのざわめきは {{no single voice that demands attention}} → 背景にとけこむ。"],
    ]),
    C("murmur", 2, U.vocab, "本文中の murmur の意味として最も適切なものを選べ。", [
      "a low, continuous sound of voices",
      "a sudden, loud noise",
      "a complete absence of sound",
      "a single, clear voice",
    ], 0, [
      "正解。steady（一定の）murmur of conversation で、ざわざわと続く低い話し声。",
      "突然の大きな音は、直後の a phone that rings without warning の側。",
      "まったく音がないのは silence で、カフェの説明ではない。",
      "一つのはっきりした声は、本文では「含まない」とされている。",
    ], "形容詞 steady と後ろの説明から推す", [
      ["前後", "{{steady}} murmur of conversation … contains {{no single voice}}。"],
      ["意味", "一定に続く、低いざわめき → {{a low, continuous sound of voices}}。"],
    ], K),
    C("what-once", 2, U.chobun, "下線部(D)の What once kept her awake が指すものとして最も適切なものを選べ。", [
      "the deep silence of the forest at night",
      "the traffic in the center of the city",
      "the conversations of her neighbors",
      "a phone that rang without warning",
    ], 0, [
      "正解。第1段落で、森の夜の静けさが完全で、小さな音で目が覚め、眠れなかったとある。",
      "都会の交通は、彼女が今住んでいる場所の話ではない。",
      "隣人の会話は本文に出てこない。",
      "鳴る電話は第4段落の一般的な例で、彼女の話ではない。",
    ], "最終段落は第1段落と呼応する", [
      ["呼応", "第1段落：{{could hardly sleep}}、The silence at night was so complete…。"],
      ["指すもの", "眠れなくさせたもの＝{{夜の静けさ}}。それが今はいちばん恋しくなるものに。"],
    ]),
    C("agree", 3, U.chobun, "本文の内容と一致するものを選べ。", [
      "The writer suggests that the places where people think should be planned with the type of sound in mind.",
      "The writer believes that all background sound should be removed from schools and offices.",
      "According to the passage, people who live near airports soon become unaffected by noise.",
      "The writer's friend moved to the forest because she could not sleep in the city.",
    ], 0, [
      "正解。第5段落 we might pay more attention to the kinds of sound we allow into the places where people need to think に一致。",
      "第5段落で、すべての音をなくすことは解決策とは限らず、そもそも不可能だと述べている。",
      "第2段落では、空港近くの住人について睡眠不足やストレスとの関連が述べられている。",
      "彼女は静けさを楽しむために引っ越した（the very quiet that she had moved there to enjoy）。都会で眠れなかったとは書いていない。",
    ], "極端な言い方（all など）の選択肢に注意", [
      ["正解の根拠", "the {{kinds of sound}} we allow into the places where people need to think。"],
      ["誤りの根拠", "{{not necessarily to get rid of all sound}}：すべての音をなくすことではない。"],
    ]),
  ], 7, "reading"),

  sec(2, "lr-goed", U.chobun, "長文読解（子どもの言いまちがい）", LR_LEAD, {
    lang: "en",
    title: "Why Children Say 'Goed'",
    body: `Anyone who has spent time with a small child learning English will have heard sentences such as "I goed to the park" or "Look at those mouses." Parents sometimes worry about these mistakes, and some try to correct them [ 1 ] once. Yet linguists who study how children acquire language regard such errors as some of the most revealing evidence we have about how the mind works.

Consider the word "goed." A child who says it has almost certainly never heard an adult use it. Adults say "went." {{(A) The error therefore cannot be explained as simple imitation, which is how many people imagine children learn to speak.}} Instead, the child appears to have noticed a pattern, namely that past actions are often expressed by adding "-ed" to a verb, and to have applied it to a new case. In other words, the child has discovered a rule and is using it with more confidence than the language actually allows.

What makes this especially striking is the order in which such errors appear. Many children first use "went" correctly, apparently because they have memorized it as a single word. Only later, after they have learned the general rule, do they begin to say "goed." For a while, their speech seems to get worse. Eventually, as they hear "went" again and again, they learn that this verb is an exception, and the correct form returns. {{(B) Researchers sometimes describe this pattern as a U-shaped curve, since accuracy first rises, then falls, and finally rises again.}}

The temporary decline is not a failure but a sign of progress. A child who only memorizes words can repeat what she has heard, but she cannot produce anything new. A child who has grasped a rule can talk about events she has never heard described, using verbs she may have learned only that morning. {{(C) The mistakes are the price she pays for this new ability, and it is a price well worth paying.}}

This raises the question of whether parents should correct their children at all. Interestingly, direct correction seems to have [ 2 ] effect. In many cases, a child who is told that she has made a mistake simply repeats the same form. What seems to help more is hearing the correct form used naturally. When a child says, "My teacher holded the rabbit," a parent who replies, "Oh, did she hold it gently?" is not correcting anyone, yet the child hears the right word in a meaningful context. {{(D) Over many such conversations, the exception gradually wins out over the rule.}}

The lesson extends beyond childhood. Learners of a second language also make errors that come from applying rules too widely, and teachers often treat these errors as signs of carelessness. It might be more accurate to see them as evidence that the learner is actively building a system rather than passively copying what she hears. [ 3 ] such mistakes should not be ignored, they deserve to be understood before they are corrected.`,
    notes: [{ word: "linguist", meaning: "言語学者" }, { word: "acquire", meaning: "習得する" }],
  }, [
    C("blank1", 1, U.zenchishi, "空所［ 1 ］に入る最も適切なものを選べ。", ["at", "for", "in", "by"], 0, [
      "正解。at once で「すぐに」。まちがいをすぐに直そうとする、という意味。",
      "for once は「今回だけは」で、親が直そうとする場面に合わない。",
      "in once という言い方はない。",
      "by once という言い方はない。",
    ], "at once＝すぐに", [
      ["熟語", "{{at once}}：すぐに（＝immediately）。for once は「今回だけは」。"],
      ["文脈", "心配した親が、まちがいを{{すぐに}}直そうとする。"],
    ], K),
    C("blank2", 2, U.meishi, "空所［ 2 ］に入る最も適切なものを選べ。", ["little", "much", "a lot", "plenty"], 0, [
      "正解。直後に「まちがいを指摘された子どもは同じ形をくり返すだけ」とあり、直接の訂正は効果が「ほとんどない」。",
      "much effect では、直後の「同じ形をくり返すだけ」と食いちがう。",
      "a lot は名詞の前に置くとき a lot of が必要。意味も文脈と逆。",
      "plenty も名詞の前では plenty of が必要。意味も文脈と逆。",
    ], "直後の具体例が効果の有無を示す", [
      ["文脈", "In many cases, a child … {{simply repeats the same form}}：訂正しても変わらない。"],
      ["語を選ぶ", "効果は{{ほとんどない}} → little effect。"],
    ], K),
    C("blank3", 2, U.setsuzoku, "空所［ 3 ］に入る最も適切なものを選べ。", ["While", "Because", "Unless", "Until"], 0, [
      "正解。「無視すべきではないが、直す前に理解されるべきだ」という譲歩の関係。While は「～だけれども」。",
      "「無視すべきでないから理解されるべきだ」では、前後が理由と結果の関係にならない。",
      "「無視すべきでない場合を除いて」では意味が通らない。",
      "「無視すべきでないときまで」では意味が通らない。",
    ], "譲歩の while「～だけれども」", [
      ["前後の関係", "前：無視してはいけない。後：{{直す前に理解すべき}}。"],
      ["接続詞", "前を認めつつ後を主張する → 譲歩の {{While}}。"],
    ], K),
    Wr("tr-a", 2, U.kandai, "下線部(A)を日本語に訳せ。", undefined,
      "したがって、その誤りは単なる模倣としては説明できない。単なる模倣とは、子どもが話すことを覚える方法だと多くの人が思っているものである。",
      jtRubric("非制限の which（simple imitation を受ける）・how many people imagine …", ["模倣", "方法", "しかた"], "therefore・be explained as", ["したがって", "として説明"]),
      "コンマ＋which は前の名詞を補足する", [
        ["骨組み", "The error therefore {{cannot be explained as}} simple imitation：「単なる模倣としては説明できない」。"],
        ["補足", ", {{which is how}} many people imagine children learn to speak：「それは多くの人が子どもの言語習得のしかただと思っているものだ」。"],
      ], 360),
    EX("ex-b", 3, "下線部(B)の U-shaped curve とはどのような変化か。go の過去形の例に即して説明せよ。", 80,
      "子どもははじめ went を丸暗記して正しく使うが、規則を覚えると goed と誤るようになり、やがて went が例外だと学んで再び正しく使うようになる変化。",
      exRubric(["はじめは went を（丸暗記して）正しく使うことを書いている", ["went", "暗記", "正しく"]], ["規則を覚えて goed と誤り、例外と学んで再び正しくなることを書いている", ["goed", "規則", "例外", "再び"]]),
      "上がる→下がる→上がるの3段階を本文で対応させる", [
        ["3段階", "① went を{{丸暗記}}して正しく ② 規則（-ed）を覚え {{goed}} ③ went が{{例外}}と学び正しく戻る。"],
        ["表現", "正確さが{{上がって下がってまた上がる}}ので U 字。"],
      ]),
    EX("ex-c", 2, "下線部(C)の this new ability とはどのような能力か。説明せよ。", 50,
      "規則をつかんだことで、聞いたことのない出来事を、覚えたばかりの動詞も使って新しく言い表す能力。",
      exRubric(["聞いたことのない出来事を（新しく）言い表せることを書いている", ["聞いたことのない", "新しく"]], ["覚えたばかりの動詞も使える／規則をつかんだことによることを書いている", ["覚えたばかり", "規則"]]),
      "this は直前の文の内容を指す", [
        ["指す内容", "直前：A child who has grasped a rule {{can talk about events she has never heard described}}…。"],
        ["対比", "丸暗記の子は{{くり返すだけ}}、規則をつかんだ子は{{新しいことを言える}}。"],
      ]),
    Wr("tr-d", 2, U.chobun, "下線部(D)を日本語に訳せ。", undefined,
      "そうした会話を何度も重ねるうちに、例外がしだいに規則に打ち勝つのである。",
      jtRubric("Over many such conversations「多くの会話を通じて」", ["重ねる", "通じて", "うちに"], "gradually・win out over", ["しだいに", "徐々に", "勝"]),
      "win out over は「～に打ち勝つ」", [
        ["前置詞", "{{Over}} many such conversations：期間を表す over「～のあいだに・～を重ねて」。"],
        ["内容", "例外（went）が規則（-ed）に{{打ち勝つ}}＝正しい形が定着する。"],
      ], 240),
    C("imitation", 2, U.chobun, "goed という誤りが模倣では説明できない理由として、本文の内容に合うものを選べ。", [
      "子どもは大人が goed と言うのをまず聞いたことがないから。",
      "子どもは大人のことばをまねすることが苦手だから。",
      "大人も子どもと話すときには goed と言うことがあるから。",
      "子どもは went という語を一度も聞いたことがないから。",
    ], 0, [
      "正解。A child who says it has almost certainly never heard an adult use it. Adults say \"went.\" に一致。",
      "まねが苦手だという記述はない。",
      "本文は Adults say \"went.\" で、大人は goed と言わない。",
      "子どもははじめ went を正しく使っている（第3段落）。",
    ], "模倣なら聞いた形を言うはず", [
      ["根拠", "has almost certainly {{never heard an adult use it}}。"],
      ["推論", "聞いていない形を言う → {{まねではなく規則の適用}}。"],
    ]),
    C("parents", 3, U.chobun, "第5段落の内容と一致するものを選べ。", [
      "Children seem to learn correct forms better when they hear them used naturally than when they are told they are wrong.",
      "Parents should never talk to their children about grammar.",
      "A parent who replies \"Did she hold it gently?\" is directly correcting the child.",
      "Children who are corrected directly immediately stop making the same error.",
    ], 0, [
      "正解。What seems to help more is hearing the correct form used naturally に一致。",
      "「決して話すべきでない」とまでは述べていない。言いすぎ。",
      "本文は is not correcting anyone（だれも直していない）。",
      "本文は simply repeats the same form（同じ形をくり返す）で逆。",
    ], "比較の向き（help more）を正確に", [
      ["根拠", "What seems to {{help more}} is hearing the correct form {{used naturally}}。"],
      ["誤りの根拠", "直接直された子は {{simply repeats the same form}}。"],
    ]),
    C("teachers", 3, U.chobun, "最終段落で、筆者が第二言語学習者の誤りについて述べていることとして最も適切なものを選べ。", [
      "誤りは、学習者が自分で言語の体系を組み立てている証拠と見るほうが正確かもしれない。",
      "誤りは不注意の表れなので、すぐに直すべきである。",
      "誤りは子どもの言いまちがいとは関係がないので、別に扱うべきである。",
      "誤りはいずれ自然になくなるので、気にする必要はない。",
    ], 0, [
      "正解。It might be more accurate to see them as evidence that the learner is actively building a system に一致。",
      "不注意の表れと見るのは「教師がしがちなこと」として挙げられ、筆者はそれに異を唱えている。",
      "The lesson extends beyond childhood で、子どもの例と結びつけている。",
      "should not be ignored（無視すべきでない）とあり、気にしなくてよいとは言っていない。",
    ], "筆者の意見は might be more accurate の後ろ", [
      ["筆者の見方", "{{actively building a system}} rather than passively copying。"],
      ["他の見方", "教師は {{signs of carelessness}} と見がち → 筆者はそれを改めたい。"],
    ]),
  ], 7, "reading"),

  sec(2, "lr-repair", U.chobun, "長文読解（修理の集まり）", LR_LEAD, {
    lang: "en",
    title: "Fixing Things Together",
    body: `In a community hall in the small town of Elmfield, a group of volunteers meets on the first Saturday of every month. People arrive carrying broken toasters, torn jackets, lamps that no longer light and bicycles with flat tyres. For a few hours, the volunteers, among them retired engineers, a former tailor and a few students who are good with electronics, try to fix whatever is brought in. They charge nothing. The only rule is that the owner must stay and watch, and, if possible, help.

Such "repair cafés" have spread to many countries over the past fifteen years or so, and it is easy to see why. Most of us own a great many objects that we do not know how to maintain. When something stops working, our first thought is not to open it up but to replace it. {{(A) In many cases, buying a new product is actually cheaper than paying a professional to repair the old one, so the decision seems perfectly sensible.}}

Yet the habit of replacing rather than repairing has costs that do not appear on the price tag. Every discarded machine contains materials that were dug out of the ground, processed and transported, often across great distances. {{(B) Throwing it away after a few years means that most of that effort has been wasted, even if the machine itself was cheap.}} Electronic waste in particular is growing rapidly, and only a [ 1 ] of it is properly recycled.

The volunteers at Elmfield would probably say, however, that saving resources is only part of the point. One of them, a former bus mechanic, says that what he enjoys most is the moment when an owner realizes that a machine is not a mysterious box but a collection of parts, each with a purpose. {{(C) Once people see how something works, they treat it differently; they are less likely to break it and more likely to try fixing it themselves next time.}}

There is a further benefit that is harder to measure. In a society where most services are bought and sold, the repair café is a place where strangers help one another without expecting [ 2 ] in return. People who come with a broken kettle often stay for coffee and conversation long after it has been fixed. For some elderly visitors who live alone, the monthly meeting is one of the few occasions on which they talk at length with their neighbours.

Of course, a handful of volunteers cannot solve the problem of waste on their own. Many products are designed in ways that make repair difficult: parts are glued rather than screwed together, and spare parts are hard to find. Some governments have begun to [ 3 ] manufacturers to make repair easier and to supply spare parts for a number of years. {{(D) Such rules may achieve more than any number of community events, but they are unlikely to succeed unless people want to repair things in the first place.}} Repair cafés, in their modest way, help to create that desire.`,
    notes: [{ word: "discard", meaning: "捨てる" }, { word: "manufacturer", meaning: "製造業者・メーカー" }],
  }, [
    C("blank1", 2, U.meishi, "空所［ 1 ］に入る最も適切なものを選べ。", ["fraction", "majority", "variety", "number"], 0, [
      "正解。only a fraction of ～ で「～のごく一部だけ」。電子ごみが急増しているのに、きちんと再利用されるのは一部だけ、という流れ。",
      "only a majority（ただの大部分）は不自然で、「急増しているのに」という問題提起とも合わない。",
      "a variety of は「さまざまな～」で、量の割合を表さない。",
      "a number of は数えられる名詞の複数形に使い、waste（数えられない）には合わない。",
    ], "a fraction of＝ごく一部", [
      ["文脈", "電子ごみは{{急増}}している、そして only … が適切に再利用される → 少ない。"],
      ["語法", "数えられない名詞の一部 → {{a fraction of}} it。"],
    ], K),
    C("blank2", 1, "h-eng-gram-daimeishi", "空所［ 2 ］に入る最も適切なものを選べ。", ["anything", "nothing", "something", "everything"], 0, [
      "正解。without expecting anything in return で「見返りを何も期待せずに」。without がすでに否定を含む。",
      "without と nothing で否定が二重になり、意味が逆になる。",
      "否定の without の後では、ふつう something ではなく anything を使う。",
      "「すべてを期待せずに」では、無償で助け合う場の説明にならない。",
    ], "without のあとは any- を使う", [
      ["否定の語", "{{without}} は否定を含むので、後ろは {{anything}}。"],
      ["熟語", "in return＝{{見返りに}}。お金のやりとりがない場だという対比。"],
    ], K),
    C("blank3", 2, U.vocab, "空所［ 3 ］に入る最も適切なものを選べ。", ["require", "prevent", "prohibit", "excuse"], 0, [
      "正解。require O to do で「Oに～するよう求める（義務づける）」。修理しやすくし、部品を供給するよう求める。",
      "prevent は prevent O from doing の形で「～させない」。to do をとらず、意味も逆。",
      "prohibit も prohibit O from doing で「禁じる」。意味が逆。",
      "excuse O from doing は「免除する」で、意味が逆。",
    ], "後ろが O to do なら require・ask など", [
      ["語法", "{{require O to do}}：Oに～することを求める。prevent・prohibit は from doing。"],
      ["文脈", "修理しにくい製品が問題 → 政府はメーカーに{{修理しやすくするよう求める}}。"],
    ], K),
    Wr("tr-a", 2, U.hikaku, "下線部(A)を日本語に訳せ。", undefined,
      "多くの場合、新しい製品を買うほうが、専門家にお金を払って古いものを修理してもらうよりも実際には安いので、その判断はまったく理にかなっているように思える。",
      jtRubric("動名詞の主語の比較 buying A is cheaper than paying …・so", ["ほうが", "よりも", "ので"], "pay O to do・perfectly sensible", ["お金を払", "修理", "理にかなって", "賢明"]),
      "動名詞どうしを than でくらべている", [
        ["比較", "{{buying a new product}} is cheaper than {{paying a professional to repair}} the old one。"],
        ["語法", "pay O to do＝「Oにお金を払って～してもらう」。the old one は the old product。"],
      ], 360),
    EX("ex-b", 2, "下線部(B)の that effort とはどのようなことを指すか。説明せよ。", 50,
      "機械の材料を地中から掘り出し、加工し、しばしば遠くまで運ぶという手間。",
      exRubric(["材料を掘り出すこと・加工することを書いている", ["掘り出", "加工"]], ["遠くまで運ぶこと（輸送）を書いている", ["運", "輸送"]]),
      "that は直前の文の内容を指す", [
        ["指す内容", "直前：materials that were {{dug out of the ground, processed and transported}}。"],
        ["まとめる", "「{{掘り出す・加工する・運ぶ}}」の3つを入れる。"],
      ]),
    Wr("tr-c", 3, U.hikaku, "下線部(C)を日本語に訳せ。", undefined,
      "いったん物のしくみがわかると、人はそれを違ったふうに扱うようになる。つまり、それを壊すことが少なくなり、次のときには自分で直してみようとすることが多くなるのだ。",
      jtRubric("Once SV「いったん～すると」・less likely to A and more likely to B", ["いったん", "少なく", "多く"], "how something works・try doing・themselves", ["しくみ", "自分で", "してみ"]),
      "be likely to do の比較は「～する可能性が低い／高い」", [
        ["接続詞", "{{Once}} people see how something works：「いったんしくみがわかると」。"],
        ["対比", "{{less likely to break it}} ／ {{more likely to try fixing it}}：「壊しにくく」「直してみようとしやすく」。"],
      ], 360),
    EX("ex-d", 3, "下線部(D)で、筆者が「そうした規則」だけでは十分でないと考えるのはなぜか。説明せよ。", 60,
      "人々がそもそも物を修理したいと思わなければ、修理しやすい製品が作られても修理は広まらないから。",
      exRubric(["人々がそもそも修理したいと思う必要があることを書いている", ["そもそも", "修理したい", "思わなければ"]], ["規則で修理しやすくなっても（それだけでは）成功しないことを書いている", ["規則", "広まらない", "成功しない"]]),
      "unless 以下が理由の中心", [
        ["根拠", "they are unlikely to succeed {{unless people want to repair things in the first place}}。"],
        ["まとめる", "規則＝修理の{{条件}}を整える。でも人の{{気持ち}}がなければ使われない。"],
      ]),
    C("rule", 1, U.chobun, "Elmfield の集まりの「唯一の規則」として本文に合うものを選べ。", [
      "持ち主はその場に残って作業を見て、できれば手伝わなければならない。",
      "持ち主は修理の費用を払わなければならない。",
      "修理できるのは電気製品だけである。",
      "持ち主はボランティアに修理を任せて帰らなければならない。",
    ], 0, [
      "正解。The only rule is that the owner must stay and watch, and, if possible, help. に一致。",
      "They charge nothing.（料金は取らない）とある。",
      "上着や自転車も持ちこまれている。",
      "残って見ることが規則で、任せて帰るのは逆。",
    ], "The only rule の後ろをそのまま読む", [
      ["根拠", "the owner must {{stay and watch}}, and, if possible, {{help}}。"],
      ["誤りの根拠", "{{charge nothing}}・上着や自転車も持ちこまれる。"],
    ]),
    C("agree", 3, U.chobun, "本文の内容と一致するものを選べ。", [
      "For some elderly people, the repair café offers a rare chance to talk at length with their neighbours.",
      "The writer believes that repair cafés alone can solve the problem of electronic waste.",
      "Most products today are designed so that their parts can easily be replaced.",
      "The former bus mechanic says that saving resources is the only reason for repairing things.",
    ], 0, [
      "正解。the monthly meeting is one of the few occasions on which they talk at length with their neighbours に一致。",
      "a handful of volunteers cannot solve the problem of waste on their own とあり、逆。",
      "部品が接着され、予備の部品も手に入りにくい、と修理しにくい設計が述べられている。",
      "元整備士が最も楽しいのは、持ち主が機械のしくみに気づく瞬間で、資源の節約だけが目的とは言っていない。",
    ], "one of the few は「数少ない～の一つ」", [
      ["根拠", "{{one of the few occasions}} on which they talk at length。"],
      ["誤りの根拠", "{{cannot solve the problem … on their own}}・{{glued rather than screwed}}。"],
    ]),
    C("title", 3, U.chobun, "本文の内容を最もよく表す題を選べ。", [
      "Repairing Together: Saving Resources and Building Community",
      "How to Fix a Broken Toaster at Home",
      "Why New Products Are Always Better Than Old Ones",
      "The History of Electronic Waste",
    ], 0, [
      "正解。資源の節約に加え、物のしくみを知ること・人のつながりという利点まで述べており、全体をまとめている。",
      "トースターは持ちこまれる物の一例にすぎず、修理の方法は書かれていない。",
      "新しい物を買う習慣のコストを問題にしており、逆。",
      "電子ごみは第3段落の一部で、歴史は書かれていない。",
    ], "題は全段落をおおうものを選ぶ", [
      ["段落の流れ", "集まりの紹介 → {{資源}} → {{しくみを知る}} → {{人のつながり}} → 規則と気持ち。"],
      ["選ぶ", "一部だけの話題（トースター・電子ごみ）は狭すぎる。"],
    ]),
  ], 7, "reading"),
  // 2027-01-01：長文総合読解の題を6つにした（書き下ろし。筆者の意見文で、調査や数字は出していない）
  sec(2, "lr-shelf", U.chobun, "長文読解（読んでいない本の棚）", LR_LEAD, {
    lang: "en",
    title: "The Shelf of Unread Books",
    body: `Most people who love reading own books they have not read. Some own a great many. The Japanese language even has a word, tsundoku, for the habit of buying books and letting them pile up. Visitors who notice such a shelf often ask, with a smile, "Have you read all of these?" The question is meant kindly, but it rests on an assumption that deserves to be examined: that a book which has not been read has, so far, been [ 1 ].

{{(A) If a private library were nothing more than a record of what its owner had already finished, the visitor's question would be a fair one.}} But that is not what a library is for. A shelf of read books looks backward. It tells us where a mind has been. A shelf of unread books looks forward. It is a list of questions the owner has thought worth asking, and a promise, not always kept, to return to them.

There is a practical side to this as well. We cannot know in advance which book we will need. A problem at work, a conversation with a friend, or a sleepless night may suddenly make a neglected volume the very one we want. {{(B) The reader who buys only what she intends to read this month will find, when that moment comes, that the book is not there.}} A shelf that contains more than we can use is, in this sense, not a sign of [ 2 ] but a kind of preparation, like a medicine cabinet in which most of the bottles are, fortunately, never opened.

Unread books do something else, too: they keep us modest. A person surrounded only by books he has mastered may come to feel that he knows a great deal. {{(C) It is hard to hold that opinion for long in a room where every wall reminds you how much remains that you have not even begun.}} The unread shelf is a daily, silent correction. It says: this, too, exists, and you know nothing about it yet.

None of this is an argument for buying without limit. Money and space are real, and there is a kind of collector who enjoys owning books more than opening them. For such a person, the shelf has stopped being a list of questions and become a piece of furniture. {{(D) The test is simple enough: when you look at an unread spine, do you feel curiosity, or only the satisfaction of possession?}} If curiosity has gone, it may be time to [ 3 ] the book to someone in whom it is still alive.

For the rest of us, the visitor's question has an honest answer. "No," we can say, "and I hope I never will. A person who has read everything on his shelves has stopped looking for anything new."`,
    notes: [{ word: "spine", meaning: "（本の）背" }, { word: "possession", meaning: "所有" }],
  }, [
    C("blank1", 2, U.vocab, "空所［ 1 ］に入る最も適切なものを選べ。", ["useless", "priceless", "harmless", "endless"], 0, [
      "正解。「全部読んだのですか」という問いは、読んでいない本は今のところ役に立っていない（useless）という前提に立っている。",
      "priceless は「値段がつけられないほど貴重な」で、問いの前提と逆。",
      "harmless は「害のない」で、話の流れに合わない。",
      "endless は「終わりのない」で、本の説明にならない。",
    ], "-less の語は、もとの語（use・price・harm・end）から考える", [
      ["前提", "問いの裏にある考え＝読んでいない本は{{役に立っていない}}。"],
      ["筆者", "この前提を examine（検討）して、あとで打ち消していく。"],
    ], K),
    C("blank2", 2, U.meishi, "空所［ 2 ］に入る最も適切なものを選べ。", ["waste", "wisdom", "poverty", "courage"], 0, [
      "正解。not a sign of waste but a kind of preparation で「むだのしるしではなく、一種の備え」。",
      "wisdom（知恵）では、but 以下の preparation と対比にならない。",
      "poverty（貧しさ）は、使い切れないほど本がある棚の説明に合わない。",
      "courage（勇気）は、話の流れに合わない。",
    ], "not A but B は、A と B が対になる", [
      ["対比", "使い切れない＝{{むだ}}に見える → いや、{{備え}}だ。"],
      ["たとえ", "薬箱のびんは、ほとんど開けられないが、むだではない。"],
    ], K),
    C("blank3", 2, U.vocab, "空所［ 3 ］に入る最も適切なものを選べ。", ["give", "hide", "compare", "prefer"], 0, [
      "正解。give the book to someone で「その本をだれかにゆずる」。好奇心が今も生きている人にわたす。",
      "hide A to B という形はなく、意味も合わない。",
      "compare A to B は「AをBにたとえる」で、意味が合わない。",
      "prefer A to B は「BよりAを好む」で、意味が合わない。",
    ], "to someone のあとの関係詞節が手がかり", [
      ["条件", "If {{curiosity has gone}}（好奇心がなくなったら）。"],
      ["相手", "someone {{in whom it is still alive}}＝好奇心がまだ生きている人 → ゆずる。"],
    ], K),
    Wr("tr-a", 2, U.tokushu, "下線部(A)を日本語に訳せ。", undefined,
      "もし個人の蔵書が、持ち主がすでに読み終えたものの記録にすぎないのなら、その訪問者の問いはもっともなものだろう。",
      jtRubric("仮定法過去 If S were …, S would be・nothing more than", ["にすぎない", "だろう"], "a private library・what its owner had finished・a fair one", ["蔵書", "読み終えた", "もっとも"]),
      "If S were … は、事実とちがう仮定（仮定法過去）", [
        ["仮定", "{{If a private library were}} nothing more than …：「…にすぎないのなら」。実際はそうではない。"],
        ["代名詞", "a fair {{one}}＝a fair question（もっともな問い）。"],
      ], 360),
    EX("ex-b", 2, "下線部(B)の that moment とは、どのような時か。説明せよ。", 60,
      "仕事上の問題や友人との会話、ねむれない夜などをきっかけに、放っておいた本が急に必要になる時。",
      exRubric(["放っておいた本が急に必要になる時であることを書いている", ["必要", "ほしく"]], ["きっかけ（仕事の問題・友人との会話・ねむれない夜）にふれている", ["仕事", "会話", "夜", "きっかけ"]]),
      "that は直前の文の内容を指す", [
        ["指す内容", "直前：… may suddenly make {{a neglected volume the very one we want}}。"],
        ["まとめる", "「{{きっかけ}}」＋「放っておいた本が{{急に必要になる}}」。"],
      ]),
    Wr("tr-c", 3, U.kandai, "下線部(C)を日本語に訳せ。", undefined,
      "まだ手をつけてさえいないものがどれほど多く残っているかを、どの壁もが思い出させる部屋では、その考えを長く持ちつづけるのはむずかしい。",
      jtRubric("It is hard to do（形式主語）・a room where …・remind O how much remains", ["むずかしい", "思い出させ"], "hold that opinion・for long・have not even begun", ["考え", "手をつけて", "さえ"]),
      "where 以下は a room の説明。remind の目的語は how 節", [
        ["骨組み", "{{It is hard to hold that opinion}} for long in a room …。"],
        ["部屋の説明", "where every wall {{reminds you how much remains}} that you have not even begun。"],
      ], 420),
    EX("ex-d", 3, "下線部(D)の The test とは、何を見分けるためのものか。説明せよ。", 60,
      "未読の本に今も好奇心を感じるのか、所有する満足しか感じないのかを見分けるためのもの。",
      exRubric(["好奇心を感じるかどうかを書いている", ["好奇心", "知りたい"]], ["所有の満足だけになっていないかを書いている", ["所有", "満足", "持っているだけ"]]),
      "コロン（:）のあとが、test の中身", [
        ["中身", "do you feel {{curiosity}}, or only {{the satisfaction of possession}}?"],
        ["背景", "棚が「問いの一覧」か、「{{家具}}」になったか。"],
      ]),
    C("assume", 2, U.chobun, "第1段落で、訪問者の問いが立っている「前提」として本文に合うものを選べ。", [
      "読まれていない本は、今のところ役に立っていない、という考え。",
      "本をたくさん持つ人は、読むのが速い、という考え。",
      "本は、買うより借りるほうがよい、という考え。",
      "日本語には、本にかんする言葉が多い、という考え。",
    ], 0, [
      "正解。an assumption … : that a book which has not been read has, so far, been useless に一致。",
      "読む速さの話は出てこない。",
      "借りる話は出てこない。",
      "tsundoku は例として出ただけで、問いの前提ではない。",
    ], "an assumption のあとのコロン（:）以下を読む", [
      ["根拠", "{{an assumption}} that deserves to be examined: that …。"],
      ["筆者", "この前提を、第2段落から打ち消していく。"],
    ]),
    C("agree", 3, U.chobun, "本文の内容と一致するものを選べ。", [
      "The author thinks unread books can remind their owner how limited his or her knowledge is.",
      "The author advises readers to buy only the books they can finish within a month.",
      "The author believes that collectors who never open their books are ideal readers.",
      "The author says that visitors should not be allowed to see private libraries.",
    ], 0, [
      "正解。they keep us modest／The unread shelf is a daily, silent correction に一致。",
      "今月読むものしか買わない読者は、必要な時に本がない、と述べている。逆。",
      "そのような収集家にとって、棚は家具になってしまった、と批判している。",
      "訪問者を入れるな、とは述べていない。",
    ], "keep us modest＝私たちをけんきょにしておく", [
      ["根拠", "{{they keep us modest}}・this, too, exists, and {{you know nothing about it yet}}。"],
      ["誤りの根拠", "{{the book is not there}}・{{a piece of furniture}}。"],
    ]),
    C("title", 3, U.chobun, "本文の内容を最もよく表す題を選べ。", [
      "The Value of the Books We Have Not Yet Read",
      "How to Read a Hundred Books a Year",
      "Why Libraries Should Lend More Books",
      "The History of Book Collecting in Japan",
    ], 0, [
      "正解。読んでいない本の棚の値打ち（問いの一覧・備え・けんきょさ）を述べた文章。",
      "たくさん読む方法の話ではない。",
      "図書館の貸し出しの話ではない。",
      "tsundoku という語にふれただけで、歴史は述べていない。",
    ], "全体をつらぬく話題（unread books の値打ち）で選ぶ", [
      ["3つの値打ち", "{{問いの一覧}}・{{備え}}・{{けんきょさ}}。"],
      ["ただし", "買いすぎへの注意（第5段落）もあるが、中心ではない。"],
    ]),
  ], 7, "reading"),

  sec(2, "lr-retrans", U.chobun, "長文読解（翻訳はなぜ古くなるか）", LR_LEAD, {
    lang: "en",
    title: "Why Translations Grow Old",
    body: `A reader of English who opens a play written four hundred years ago must struggle with words that have changed their meaning and with jokes that no longer raise a smile. A reader in another country, meeting the same play in a translation made last year, has no such difficulty. The characters speak the language of today. In this one respect, the foreign reader seems to have the [ 1 ] over the native one.

The advantage has a price. {{(A) An original work is fixed at the moment of its completion, whereas a translation is always an answer to the question of how that work should sound now.}} And "now" does not stay still. The slang that made a translation feel fresh in one generation makes it feel dusty in the next. Polite forms of address fall out of use; a word that was neutral becomes rude. Within fifty years or so, readers begin to complain that the old version sounds [ 2 ], and a publisher asks someone to do the work again.

It may seem strange that the copy should age faster than the thing copied. The explanation lies in what we ask of each. From an old original we expect distance. Its strangeness is part of its authority, and we are willing to consult notes and dictionaries in order to approach it. {{(B) From a translation, on the other hand, we expect the very thing that the original can no longer give us: the feeling of being addressed directly.}} When a translation loses that, it has nothing left to offer, for it never had the authority of being the author's own words.

This does not mean that translators fail. {{(C) It would be truer to say that they succeed for a limited time, as a performer does, and that each performance makes room for the next.}} Nobody thinks that a pianist who plays a famous piece has made earlier recordings worthless, or that the piece is exhausted because it has been played before. A great book, like a great piece of music, is one that can [ 3 ] many different readings without being used up.

There is even something to be gained from the need to begin again. Each new translator has to read every sentence more slowly than any ordinary reader, and to decide what it means. In doing so, translators notice things that earlier generations passed over, sometimes because they were not looking for them. {{(D) A work that is retranslated every half century is, in effect, reread from the first word to the last by someone who cannot afford to skip.}} Few books in their original language ever receive such attention.

So when an old translation is replaced, we need not feel sorry for it. It has done what it was made to do. It carried a book across a border and across a few decades, and then handed it on.`,
    notes: [{ word: "slang", meaning: "俗語・くだけた言い方" }, { word: "authority", meaning: "権威" }],
  }, [
    C("blank1", 2, U.meishi, "空所［ 1 ］に入る最も適切なものを選べ。", ["advantage", "control", "victory", "priority"], 0, [
      "正解。have the advantage over ～ で「～より有利である」。次の段落の The advantage has a price. が受けている。",
      "have control over は「支配する」で、読者どうしの関係に合わない。",
      "the victory over は「～への勝利」で、読みやすさの話に合わない。",
      "priority over は「～より優先されること」で、意味が合わない。",
    ], "次の段落の1文目が、空所の語を受けている", [
      ["熟語", "{{have the advantage over}} ～：～より有利。"],
      ["手がかり", "次の段落：{{The advantage}} has a price。"],
    ], K),
    C("blank2", 1, U.vocab, "空所［ 2 ］に入る最も適切なものを選べ。", ["old-fashioned", "well-known", "long-awaited", "brand-new"], 0, [
      "正解。言葉が変わり、50年ほどで古い訳は「古くさく」聞こえる、と読者が不満を言う。",
      "well-known（有名な）は、不満の中身にならない。",
      "long-awaited（待ちに待った）は、古い訳の説明に合わない。",
      "brand-new（真新しい）は、逆。",
    ], "前の dusty（ほこりっぽい）と同じ向きの語", [
      ["流れ", "fresh → {{dusty}} → 不満 → 訳し直し。"],
      ["語", "{{old-fashioned}}：時代おくれの。"],
    ], K),
    C("blank3", 3, U.vocab, "空所［ 3 ］に入る最も適切なものを選べ。", ["bear", "avoid", "forbid", "repeat"], 0, [
      "正解。bear は「～にたえる」。すぐれた本は、多くのちがった読み方にたえて、使いつくされない。",
      "avoid（さける）では、何度も訳され、演奏されるという話と逆。",
      "forbid（禁じる）も、逆。",
      "repeat（くり返す）は、different（ちがった）readings と合わない。",
    ], "あとの without being used up と合う動詞", [
      ["たとえ", "名曲は、前に演奏されたからといって{{つきない}}。"],
      ["語", "{{bear}} ＝ たえる・受けとめる。"],
    ], K),
    Wr("tr-a", 2, U.setsuzoku, "下線部(A)を日本語に訳せ。", undefined,
      "原作はそれが完成した瞬間に固定されるが、一方、翻訳はいつでも、その作品が今どのように聞こえるべきかという問いへの一つの答えである。",
      jtRubric("A, whereas B（対比）・the question of how S should sound", ["一方", "という問い"], "be fixed・completion・now", ["固定", "完成", "今"]),
      "whereas は「…だが一方」と、2つを対比する", [
        ["対比", "{{An original work}} is fixed …, {{whereas}} {{a translation}} is always …。"],
        ["同格", "the question {{of how that work should sound now}}：「…かという問い」。"],
      ], 360),
    EX("ex-b", 2, "下線部(B)の the very thing とは何か。説明せよ。", 50,
      "古い原作からはもう得られない、作品が自分に直接語りかけてくるという感じ。",
      exRubric(["直接語りかけられている感じであることを書いている", ["直接", "語りかけ"]], ["原作からはもう得られないものであることを書いている", ["原作", "得られない", "与えられない"]]),
      "コロン（:）のあとが、the very thing の中身", [
        ["中身", "{{the feeling of being addressed directly}}。"],
        ["関係詞節", "that the original {{can no longer give us}}。"],
      ]),
    Wr("tr-c", 3, U.hikaku, "下線部(C)を日本語に訳せ。", undefined,
      "翻訳者は、演奏家がそうであるように、かぎられた期間だけ成功するのであり、一つ一つの演奏が次の演奏に場所をゆずるのだ、と言うほうが真実に近いだろう。",
      jtRubric("It would be truer to say that A, and that B・as S does", ["ほうが", "ように"], "for a limited time・make room for", ["かぎられた", "場所をゆず", "余地"]),
      "say の目的語は、that 節が2つ（and that）", [
        ["骨組み", "It would be truer to say {{that}} they succeed …, {{and that}} each performance …。"],
        ["熟語", "{{make room for}} ～：～のために場所をあける。as a performer does＝演奏家がそうするように。"],
      ], 420),
    EX("ex-d", 3, "下線部(D)の someone who cannot afford to skip とはだれのことか。また、なぜ読みとばせないのか。説明せよ。", 60,
      "新しく訳す翻訳者のこと。すべての文をゆっくり読み、意味を決めなければ訳せないから。",
      exRubric(["翻訳者のことだと書いている", ["翻訳者", "訳す人"]], ["すべての文を読み、意味を決める必要があることを書いている", ["すべての文", "意味を決め", "一文"]]),
      "同じ段落の Each new translator has to … が理由", [
        ["だれ", "{{Each new translator}}。"],
        ["理由", "read {{every sentence}} … and {{decide what it means}}。"],
      ]),
    C("age", 2, U.chobun, "第3段落によると、翻訳が原作より早く古くなるのはなぜか。", [
      "翻訳には「今の自分に直接語りかける感じ」が求められ、それは言葉の変化とともに失われるから。",
      "翻訳者は、原作者よりも力がおとるから。",
      "原作は、注や辞書がなくても読めるから。",
      "出版社が、50年ごとに新しい本を売りたがるから。",
    ], 0, [
      "正解。From a translation … we expect … the feeling of being addressed directly／When a translation loses that, it has nothing left to offer に一致。",
      "翻訳者の力の問題だとは述べていない（第4段落で、失敗ではないと述べる）。",
      "原作は、注や辞書を引いてでも近づこうとする、とある。",
      "出版社の都合が理由だとは述べていない。",
    ], "The explanation lies in … のあとを読む", [
      ["原作に求める", "{{distance}}（へだたり）。古さは権威の一部。"],
      ["翻訳に求める", "{{直接語りかけられる感じ}} → 失うと何も残らない。"],
    ]),
    C("agree", 3, U.chobun, "本文の内容と一致するものを選べ。", [
      "Retranslation can bring out aspects of a work that earlier translators did not notice.",
      "The author thinks that old translations should never be replaced.",
      "A pianist who plays a famous piece makes earlier recordings worthless.",
      "Readers expect a translation to sound as distant as an old original.",
    ], 0, [
      "正解。translators notice things that earlier generations passed over に一致。",
      "古い訳が取りかえられても、気の毒に思うことはない、と述べている。",
      "Nobody thinks that … とあり、だれもそうは考えない、という例。",
      "翻訳には、へだたりではなく、直接語りかけられる感じを求める。",
    ], "Nobody thinks that ～ は、「～とはだれも考えない」", [
      ["根拠", "notice things that earlier generations {{passed over}}。"],
      ["誤りの根拠", "{{we need not feel sorry}}・{{Nobody thinks}} …。"],
    ]),
    C("title", 3, U.chobun, "本文の内容を最もよく表す題を選べ。", [
      "Why Every Generation Needs Its Own Translations",
      "How to Become a Professional Translator",
      "The Decline of Reading in the Modern World",
      "Why Originals Are Always Better Than Translations",
    ], 0, [
      "正解。翻訳は「今」への答えなので古くなり、世代ごとに訳し直される。それには得るものもある、という文章。",
      "翻訳者になる方法の話ではない。",
      "読書がへったという話ではない。",
      "原作と翻訳の優劣を決める文章ではない。翻訳の役目をみとめている。",
    ], "「古くなる理由」と「訳し直す値打ち」の両方をふくむ題", [
      ["理由", "翻訳＝{{今}}どう聞こえるべきかへの答え。"],
      ["値打ち", "訳し直し＝最初から最後まで{{読み直す}}こと。"],
    ]),
  ], 7, "reading"),
];

// =====================================================================
// 第3問　自由英作文（80語程度で意見を述べる）
// =====================================================================

const ES_LEAD = "次の問いについて、あなたの考えを80語程度の英語で書け。";
const esRubric = (stance: string[]): Rub => [
  ["問いに正面から答え、立場・主張がはっきりしている", 4, stance],
  ["理由・具体例で主張を支え、論理がつながっている", 5, ["because", "For example", "However", "For instance", "In addition", "Moreover", "Thanks to", "but", "These"]],
  ["文法・語法・つづりの誤りが少ない", 4, []],
  ["語数（80語程度）を守り、まとまりがある", 2, []],
];
const ES = (id: string, d: 2 | 3, q: string, model: string, stance: string[], point: string, st: St[]): QuestionB =>
  Wr(id, d, U.jiyu, `${ES_LEAD}\n問い：${q}`, { min: 70, max: 95, unit: "語" }, model, esRubric(stance), point, st, 900);

const P3: ExamPoolSection[] = [
  sec(3, "es-study", U.jiyu, "自由英作文（学ぶこと）", ES_LEAD, null, [
    ES("alone", 2, "Is it better for students to study alone or with friends? Explain your opinion with reasons.",
      "I think it is better to study alone most of the time. When I study by myself, I can focus on the topics I find difficult and move at my own pace. With friends, it is easy to start chatting and waste time. However, studying with friends is useful just before a test, because we can quiz each other and explain ideas, which helps us remember them. In short, I study alone to learn and with friends to check what I have learned.",
      ["I think", "better to study alone"], "立場→理由→反対側の利点で締める", [
        ["構成", "① 立場 ② 理由（{{自分のペース}}） ③ 反対側の欠点 ④ 条件つきの利点。"],
        ["語数", "80語程度は{{5〜6文}}。理由は1〜2つにしぼる。"],
      ]),
    ES("parttime", 2, "Should high school students be allowed to have part-time jobs? Explain your opinion.",
      "I believe high school students should be allowed to have part-time jobs, as long as the work does not interfere with their studies. Working in a shop or restaurant teaches young people how to communicate with customers and take responsibility. They also learn the value of money, because they realize how hard it is to earn. Schools could set a limit of, for example, ten hours a week, so that work and study can both be managed.",
      ["I believe", "should be allowed"], "条件（as long as）で主張に幅をもたせる", [
        ["条件", "{{as long as}} the work does not interfere with their studies：条件つき賛成。"],
        ["具体化", "{{ten hours a week}} のように具体的な提案で締めると説得力が増す。"],
      ]),
    ES("outside", 3, "What is one important thing you have learned outside the classroom? Describe it and explain why it matters to you.",
      "One important thing I learned outside the classroom is how to work with people who are different from me. Last summer I volunteered at a local festival, and my team included elderly residents and young children. At first we disagreed about almost everything, but by listening carefully we found a way to cooperate. This experience taught me that patience is just as important as knowledge, and that lessons like this are hard to find in a textbook.",
      ["One important thing I learned"], "経験型は「何を→いつどこで→どう変わった」", [
        ["構成", "① 学んだこと ② {{具体的な経験}} ③ どう乗りこえたか ④ {{学び}}の一般化。"],
        ["時制", "経験は{{過去形}}、学びは現在形（patience {{is}} …）。"],
      ]),
  ], 1, "writing"),

  sec(3, "es-tech", U.jiyu, "自由英作文（技術と暮らし）", ES_LEAD, null, [
    ES("translate", 3, "Now that machine translation is improving rapidly, is it still necessary to learn foreign languages? Explain your opinion.",
      "I think it is still necessary to learn foreign languages. Machine translation is convenient for reading signs or simple messages, but it cannot replace the experience of talking directly with someone. When we learn a language, we also learn how its speakers think and what they value. Moreover, a translation app may make mistakes that we cannot notice unless we understand the language ourselves, which can lead to serious misunderstandings.",
      ["I think", "still necessary"], "相手の利点を認めてから反論する", [
        ["譲歩", "Machine translation is {{convenient}} …, {{but}} it cannot replace …。"],
        ["理由を2つ", "① 話し手の{{考え方}}を学べる ② 訳の{{誤りに気づける}}。Moreover でつなぐ。"],
      ]),
    ES("ebooks", 2, "Do you prefer reading paper books or electronic books? Explain why.",
      "I prefer reading paper books. When I hold a printed book, I can easily see how much I have read and turn back to a page I want to check. I also find it easier to concentrate, because a paper book does not show notifications or tempt me to open other apps. Electronic books are light and convenient for travel, but for serious reading I choose paper without hesitation, because it is the format in which I remember most.",
      ["I prefer"], "比較の問いは「選ぶ側の利点＋相手の利点」", [
        ["理由", "① {{ページを行き来しやすい}} ② {{集中しやすい}}。"],
        ["締め", "相手の利点（{{light and convenient}}）を認め、but で自分の選択にもどる。"],
      ]),
    ES("phone-age", 3, "At what age should children be given their own smartphones? Explain your opinion.",
      "In my opinion, children should not have their own smartphones until they are about thirteen. Younger children may find it difficult to control how much time they spend on games and videos, which can affect their sleep and studies. In addition, they may not understand the risks of sharing personal information online. Until then, parents can give them a simple phone that can only make calls and send messages, which is enough for safety.",
      ["In my opinion", "until they are"], "年齢など数で答える問いは、数を最初に示す", [
        ["答え", "not … {{until they are about thirteen}}：問いに数で正面から答える。"],
        ["代案", "それまでは{{通話とメッセージだけの電話}}、と現実的な代案で締める。"],
      ]),
  ], 1, "writing"),

  sec(3, "es-life", U.jiyu, "自由英作文（社会と暮らし）", ES_LEAD, null, [
    ES("city", 2, "Would you rather live in a big city or in the countryside in the future? Explain why.",
      "I would rather live in the countryside in the future. In a big city, people are always busy, and housing is expensive and small. In the countryside, I could live in a larger house, grow my own vegetables and enjoy clean air. Thanks to the internet, many jobs can now be done from anywhere, so living far from the city no longer means giving up a good career, as it once did.",
      ["I would rather"], "予想される反論（仕事）に先回りして答える", [
        ["対比", "都会の欠点（{{busy・expensive}}）と田舎の利点（{{larger house・clean air}}）。"],
        ["先回り", "「田舎では仕事がない」という反論に {{Thanks to the internet}} で答える。"],
      ]),
    ES("transport", 3, "Should public transport be free for everyone? Explain your opinion.",
      "I do not think public transport should be completely free for everyone. Running trains and buses costs a great deal of money, and if passengers paid nothing, taxes would have to rise sharply. However, I believe fares should be free or much cheaper for children, students and elderly people, who often cannot drive. This would help those who need transport most without placing too heavy a burden on public finances, which seems a fair balance.",
      ["I do not think"], "全面賛成・反対でなく「一部なら」という立場も可", [
        ["立場", "{{completely free for everyone}} には反対、しかし一部の人には賛成。"],
        ["仮定法", "if passengers {{paid}} nothing, taxes {{would have to}} rise：仮定法過去で結果を示す。"],
      ]),
    ES("company", 2, "Would you rather work for a large company or start your own business? Explain why.",
      "I would rather work for a large company, at least at the beginning of my career. A large company can offer training, a stable income and the chance to work with experienced colleagues. These things would help me build skills and confidence. Starting a business is exciting, but it is risky for someone with little experience. After learning from others for some years, I might consider starting my own company with far better preparation.",
      ["I would rather"], "時間の幅（at first / later）で立場を整理する", [
        ["立場", "{{at least at the beginning of my career}}：時期をしぼった立場。"],
        ["締め", "起業の魅力を認めつつ、{{経験を積んでから}}と将来の展望で締める。"],
      ]),
  ], 1, "writing"),

  sec(3, "es-values", U.jiyu, "自由英作文（ものの考え方）", ES_LEAD, null, [
    ES("friend", 2, "What makes a good friend? Explain your idea with an example.",
      "In my view, a good friend is someone who tells you the truth even when it is hard to hear. Anyone can praise you when things go well, but a true friend will point out your mistakes kindly because they care about you. For example, when I was about to quit my club, a friend honestly told me that I would regret it. Her advice was not easy to hear, but it helped me stay in the club and grow.",
      ["In my view", "a good friend is"], "定義の問いは「AとはBだ」を1文目で", [
        ["定義", "a good friend is {{someone who tells you the truth}}：関係詞で定義を1文に。"],
        ["例", "{{For example}}, when I was about to quit my club …：自分の経験で裏づける。"],
      ]),
    ES("failure", 3, "Do you agree that failure is necessary for success? Explain your opinion with an example.",
      "I agree that failure is often necessary for success. When we fail, we are forced to think about what went wrong, and this reflection helps us improve. For instance, when I did badly in my first English speech, I realized that I had not practiced enough in front of others. The next time, I rehearsed with my family and spoke much more confidently. Without that failure, I would not have changed.",
      ["I agree"], "Without ～, S would not have done で締める", [
        ["一般論→例", "失敗 → {{振り返り}} → 改善、を自分の{{スピーチの例}}で示す。"],
        ["締め", "{{Without that failure, I would not have changed}}：仮定法過去完了で効果を強調。"],
      ]),
    ES("tradition", 3, "Which do you think is more important for a local community: keeping its traditions or accepting change? Explain your opinion.",
      "I think a community needs to accept change while keeping its most meaningful traditions. If a town refuses all change, young people may leave because it cannot offer them modern jobs or services. On the other hand, traditions such as local festivals give residents a shared identity and bring different generations together. The best approach is to keep traditions alive by adapting them, for example by inviting newcomers to take part.",
      ["I think", "more important"], "二者択一でも、両立の道を具体的に示す", [
        ["両面", "変化を拒むと{{若者が出ていく}}／伝統は{{世代をつなぐ}}。On the other hand で対比。"],
        ["結論", "{{adapting them}}：伝統を変えながら残す、と具体例（新しい住民を招く）で示す。"],
      ]),
  ], 1, "writing"),
  // 2027-01-01：自由英作文の題を6つにした（問いと解答例は書き下ろし）
  sec(3, "es-time", U.jiyu, "自由英作文（時間の使い方）", ES_LEAD, null, [
    ES("morning", 2, "Are you a morning person or a night person? Explain how this affects the way you study.",
      "I am a morning person. I get up at six and study for an hour before school, when the house is quiet and my mind is clear. Because I finish the hardest subject first, I feel relaxed for the rest of the day. For example, I always do math problems in the morning and save reading for the evening. I cannot concentrate at night, so I go to bed early and never study after eleven.",
      ["I am a morning person", "I am a night person"], "どちらかを1文目で言い、勉強のしかたにつなげる", [
        ["立場", "{{I am a morning person.}}：短く言い切る。"],
        ["影響", "{{Because I finish the hardest subject first}} …：問いの後半（勉強への影響）に答える。"],
      ]),
    ES("free-day", 2, "If you had one completely free day with no homework, how would you spend it? Explain why.",
      "If I had a completely free day, I would take a train to a town I have never visited and walk around without a plan. I usually move only between home and school, so I rarely see anything new. For example, last summer I got off at an unfamiliar station and found a small bookstore that I still remember. A day like that would refresh my mind more than staying home, because it gives me something new to think about.",
      ["I would"], "If I had ～, I would …（仮定法過去）で答える", [
        ["仮定", "{{If I had}} a completely free day, {{I would}} take a train …。"],
        ["理由", "{{because}} it gives me something new to think about：Explain why に答える。"],
      ]),
    ES("deadline", 3, "Some people finish their work early, while others wait until just before the deadline. Which way do you think is better? Explain your opinion.",
      "I think it is better to finish work early. If you start at the last minute, a small problem such as a cold or a broken computer can ruin everything. In addition, work done early can be checked again with fresh eyes. For example, I once wrote a report a week before the deadline and found three mistakes when I reread it later. However, a deadline can help us concentrate, so I set my own deadline a few days earlier.",
      ["I think it is better"], "反対の立場の良い点を、However で1つ認める", [
        ["理由2つ", "直前の{{トラブルに弱い}}／早く終えると{{見直せる}}。In addition でつなぐ。"],
        ["ゆずる", "{{However}}, a deadline can help us concentrate → 自分なりの解決（早めの締め切り）。"],
      ]),
  ], 1, "writing"),
  sec(3, "es-words", U.jiyu, "自由英作文（ことばと伝え方）", ES_LEAD, null, [
    ES("letter", 2, "Do you think handwritten letters are still valuable today? Explain your opinion.",
      "I think handwritten letters are still valuable. A message on a phone arrives instantly, but it looks the same no matter who sent it. A letter, on the other hand, shows the writer's handwriting and the time they spent on it. For example, I still keep a letter my grandfather sent me when I entered high school, and I read it when I feel tired. Because letters are rare today, receiving one makes us feel truly cared for.",
      ["I think handwritten letters are"], "メッセージとの対比（on the other hand）で価値を示す", [
        ["対比", "メッセージは{{だれが送っても同じ}}／手紙は{{筆跡と時間}}が見える。"],
        ["例", "{{For example}}, I still keep a letter my grandfather sent me …。"],
      ]),
    ES("apologize", 3, "When you have made a mistake, is it better to apologize in person or by message? Explain your opinion with a reason.",
      "I believe it is better to apologize in person. When we meet, the other person can see our face and hear our voice, so they can tell that we are truly sorry. A message is easy to send, but it can sound cold or be misunderstood. For instance, when I broke my friend's umbrella, I went to her house and apologized directly, and she forgave me at once. However, if we cannot meet soon, a short message followed by a visit is best.",
      ["I believe it is better"], "理由 → 例 → 例外（However）の順", [
        ["理由", "顔と声で{{気持ちが伝わる}}／メッセージは{{冷たく聞こえる}}ことがある。"],
        ["例外", "{{However}}, if we cannot meet soon … ：場合分けで、考えの深さを見せる。"],
      ]),
    ES("different", 3, "Do you think it is important to express your opinion even when it is different from that of the people around you? Explain.",
      "I think it is important to express a different opinion, as long as we do it politely. If everyone stays silent, a group may make a decision that nobody really supports. For example, when my class planned a school festival, one student quietly pointed out that our idea was too expensive, and we changed it before it was too late. Speaking up takes courage, but listening to different views is the only way for a group to notice its own mistakes.",
      ["I think it is important"], "as long as ～（〜するかぎり）で条件をつける", [
        ["条件", "{{as long as}} we do it politely：言い方に条件をつける。"],
        ["例", "文化祭の計画で、{{1人の指摘}}が全体を救った例。"],
      ]),
  ], 1, "writing"),
];

// =====================================================================
// 第4問　和文英訳（文学部向けの随筆調の日本文）
// =====================================================================

const TR_LEAD = "次の文章の下線部を英語に訳せ。";
/** 和文英訳の採点基準 (10点) */
const trRubric = (frame: string[], words: string[], content: string[]): Rub => [
  ["文の骨組み（構文・時制・語順）が正しい", 4, frame],
  ["語句の選び方・語法が適切", 3, words],
  ["内容にぬけ・つけ足しがない", 3, content],
];
const TR = (id: string, d: 1 | 2 | 3, label: string, model: string, also: string[], rub: Rub, point: string, st: St[]): QuestionB =>
  Wr(id, d, U.wabun, `下線部${label}を英語に訳せ。`, undefined, model, rub, point, st, 420, also);

const P4: ExamPoolSection[] = [
  sec(4, "tr-reading", U.wabun, "和文英訳（読書について）", TR_LEAD, {
    lang: "ja",
    body: `本を読むことは、他人の頭で考えることだと言われることがある。{{ア　確かに、読んでばかりいて自分で考えることを怠れば、知識は増えても判断する力は育たないだろう。}}しかし、私の経験では、本は考えることの邪魔をするよりも、むしろそのきっかけを与えてくれることのほうが多かった。{{イ　ある一行に心を動かされて、本を閉じたまましばらく窓の外を眺めていたことが何度もある。}}{{ウ　そういうとき、私は書かれていることに同意しているというより、それまで気づかなかった問いに出会っているのだ。}}{{エ　読書の価値は、読み終えた本の数ではなく、そうして立ち止まる時間の長さで測られるのかもしれない。}}`,
  }, [
    TR("a", 2, "ア", "It is true that if you only read and fail to think for yourself, your knowledge may increase, but your ability to judge will not develop.",
      ["Certainly, if you do nothing but read and neglect to think on your own, you may gain knowledge, but you will not develop the power to make judgments."],
      trRubric(["It is true that", "if", "but"], ["think for yourself", "neglect", "ability to judge"], ["読んでばかり", "怠れば", "知識は増えても"]),
      "「確かに～だが」は It is true that … but", [
        ["骨組み", "{{It is true that}} if …, A may …, {{but}} B will not …：譲歩の形。"],
        ["語句", "「自分で考える」＝ {{think for yourself}}、「怠る」＝ fail to / neglect to。"],
      ]),
    TR("i", 3, "イ", "I have often been so moved by a single line that I sat looking out of the window for a while with the book closed.",
      ["Many times, a single line has moved me so much that I have closed the book and gazed out of the window for some time."],
      trRubric(["so … that", "have often been"], ["be moved by", "with the book closed", "for a while"], ["一行", "本を閉じたまま", "何度も"]),
      "「～したまま」は with O＋過去分詞", [
        ["骨組み", "「心を動かされて…眺めていた」を {{so moved … that}} で因果に。「何度もある」は {{have often}}。"],
        ["付帯状況", "本を閉じたまま＝ {{with the book closed}}。"],
      ]),
    TR("u", 3, "ウ", "At such times, I am not so much agreeing with what is written as encountering a question that I had never noticed before.",
      ["In those moments, rather than agreeing with what the author says, I am coming across a question I had not been aware of until then."],
      trRubric(["not so much A as B", "rather than"], ["what is written", "encounter", "come across"], ["同意", "それまで気づかなかった"]),
      "「AというよりB」は not so much A as B", [
        ["構文", "I am {{not so much}} agreeing … {{as}} encountering …：A・B は同じ形（-ing）。"],
        ["時制", "「それまで気づかなかった」＝ 出会う時点より前 → {{had never noticed}}。"],
      ]),
    TR("e", 2, "エ", "The value of reading may be measured not by the number of books you have finished but by how long you spend pausing like that.",
      ["What makes reading valuable may be not how many books you have read but how much time you spend stopping to think in that way."],
      trRubric(["may be measured", "not by A but by B"], ["the number of", "how long", "pause"], ["読み終えた本の数", "立ち止まる時間"]),
      "not A but B は前置詞もそろえる", [
        ["受け身", "測られる＝ {{may be measured}} by …。"],
        ["対比", "{{not by}} the number of books {{but by}} how long …：by を両方に。"],
      ]),
  ], 2, "writing"),

  sec(4, "tr-travel", U.wabun, "和文英訳（旅と目）", TR_LEAD, {
    lang: "ja",
    body: `旅の楽しみは、見知らぬ土地の風景そのものよりも、それを見る自分の目が変わることにあるのではないだろうか。{{ア　ふだん通い慣れた道では、私たちは周りのものをほとんど見ていない。}}{{イ　ところが、初めて訪れる町では、看板の文字や窓辺の花のような小さなものにまで目がとまる。}}{{ウ　旅から帰ってきたとき、見慣れているはずの自分の町が少し違って見えるのは、そのためだろう。}}{{エ　遠くへ出かけなくても、そういう目で身の回りを眺めることができれば、毎日が小さな旅になるはずだ。}}`,
  }, [
    TR("a", 1, "ア", "On the roads we take every day, we hardly look at the things around us.",
      ["When we walk along a street we are used to, we scarcely notice what is around us."],
      trRubric(["we hardly look at"], ["hardly", "the roads we take every day", "be used to"], ["通い慣れた", "ほとんど見ていない"]),
      "「ほとんど～ない」は hardly / scarcely", [
        ["否定", "ほとんど見ていない＝ {{hardly look at}}（not を重ねない）。"],
        ["名詞句", "通い慣れた道＝ {{the roads we take every day}}／a street we are used to。"],
      ]),
    TR("i", 2, "イ", "In a town we are visiting for the first time, however, even small things such as the letters on signs and the flowers on windowsills catch our eye.",
      ["When we visit a town for the first time, on the other hand, we notice even little things like the words on signboards and the flowers by the windows."],
      trRubric(["however", "even … catch our eye"], ["for the first time", "such as", "catch one's eye"], ["看板の文字", "窓辺の花", "小さなもの"]),
      "「目がとまる」は catch one's eye / notice", [
        ["主語", "小さなものを主語に {{even small things … catch our eye}}、または we notice even …。"],
        ["例示", "「AやBのような」＝ {{such as}} A and B。"],
      ]),
    TR("u", 3, "ウ", "That is probably why our own town, which should be familiar to us, looks a little different when we come home from a trip.",
      ["This is probably the reason our hometown, which we should know well, seems slightly different when we return from a journey."],
      trRubric(["That is why", "looks different", "when"], ["familiar", "come home from a trip", "should"], ["見慣れているはず", "少し違って", "そのため"]),
      "「～のはそのためだ」は That is why SV", [
        ["構文", "{{That is (probably) why}} ＋ 結果の文。日本語の語順と逆に、結果を why の後ろに。"],
        ["補足", "見慣れているはずの＝ {{, which should be familiar to us,}} を非制限で挿入。"],
      ]),
    TR("e", 2, "エ", "Even if we do not go far, if we can look at our surroundings in that way, every day should become a small journey.",
      ["If we could see the things around us with such eyes, every day would be a little trip, even without traveling far."],
      trRubric(["Even if", "if we can", "should become"], ["surroundings", "in that way", "journey"], ["遠くへ出かけなくても", "毎日", "小さな旅"]),
      "「～しなくても」は even if / even without", [
        ["譲歩", "遠くへ出かけなくても＝ {{even if we do not go far}}／even without traveling far。"],
        ["推量", "～になるはずだ＝ {{should become}}（仮定法なら would be）。"],
      ]),
  ], 2, "writing"),

  sec(4, "tr-silence", U.wabun, "和文英訳（ことばと沈黙）", TR_LEAD, {
    lang: "ja",
    body: `親しい友人と一緒にいると、何も話さなくても気まずくないことがある。{{ア　沈黙が苦にならないのは、相手を信頼している証拠なのかもしれない。}}{{イ　反対に、よく知らない人と二人きりになると、私たちは何か言わなければと焦ってしまう。}}{{ウ　そういうときに口にする天気の話は、中身よりも、自分に敵意がないことを相手に伝える点に意味がある。}}{{エ　ことばは考えを伝える道具であるだけでなく、人と人との距離を測るものさしでもあるのだ。}}`,
  }, [
    TR("a", 2, "ア", "The fact that silence does not bother us may be a sign that we trust the other person.",
      ["Perhaps we do not mind silence because we trust the person we are with."],
      trRubric(["The fact that", "may be a sign that"], ["bother", "the other person", "trust"], ["苦にならない", "信頼", "証拠"]),
      "「～のは…の証拠だ」は The fact that … is a sign", [
        ["主語", "沈黙が苦にならないこと＝ {{The fact that silence does not bother us}}（同格の that）。"],
        ["語句", "証拠＝ a {{sign}} that …。「かもしれない」は may。"],
      ]),
    TR("i", 2, "イ", "On the other hand, when we are left alone with someone we do not know well, we feel anxious that we have to say something.",
      ["In contrast, when we find ourselves alone with a person we hardly know, we become nervous and feel we must say something."],
      trRubric(["On the other hand", "when", "feel"], ["be left alone with", "someone we do not know well", "anxious"], ["二人きり", "よく知らない", "焦って"]),
      "「二人きりになる」は be left alone with", [
        ["語句", "二人きりになる＝ {{be left alone with}} someone。"],
        ["気持ち", "何か言わなければと焦る＝ {{feel anxious that we have to say something}}。"],
      ]),
    TR("u", 3, "ウ", "What matters about talking about the weather on such occasions is not its content but the fact that it shows the other person that we are not hostile.",
      ["When we talk about the weather at such times, the point is not what we say but letting the other person know that we mean no harm."],
      trRubric(["What matters is not A but B", "shows O that"], ["on such occasions", "hostile", "mean no harm"], ["天気の話", "中身よりも", "敵意がない"]),
      "「AよりもBに意味がある」は not A but B で整理", [
        ["整理", "「意味があるのは中身ではなく、敵意がないと伝えること」と言いかえる。"],
        ["構文", "{{What matters … is not}} its content {{but}} …。"],
      ]),
    TR("e", 2, "エ", "Language is not only a tool for conveying ideas but also a measure of the distance between people.",
      ["Words are not merely a means of expressing our thoughts; they also serve as a ruler for measuring how close people are."],
      trRubric(["not only A but also B"], ["tool", "convey", "measure", "distance between people"], ["考えを伝える道具", "距離を測るものさし"]),
      "「AだけでなくBでもある」は not only A but also B", [
        ["構文", "Language is {{not only}} a tool … {{but also}} a measure …。"],
        ["比喩", "ものさし＝ a {{measure}}／a ruler。「距離を測る」は of the distance between people。"],
      ]),
  ], 2, "writing"),

  sec(4, "tr-desk", U.wabun, "和文英訳（古いものを使い続ける）", TR_LEAD, {
    lang: "ja",
    body: `祖母の家には、何十年も使われてきた木の机がある。{{ア　表面には傷やしみがたくさんあるが、祖母はそれを新しいものに替えようとはしない。}}{{イ　その傷の一つ一つに家族の思い出が刻まれているからだ、と祖母は言う。}}{{ウ　新しい製品が次々と売り出される今日、物を長く使い続けることは、かえって難しくなっているように思える。}}{{エ　しかし、古い物を大切にすることは、それとともに過ごした時間を大切にすることでもあるのではないだろうか。}}`,
  }, [
    TR("a", 1, "ア", "Its surface has a lot of scratches and stains, but my grandmother will not replace it with a new one.",
      ["There are many scratches and marks on its surface, but my grandmother has no intention of changing it for a new desk."],
      trRubric(["has", "but", "will not"], ["scratch", "stain", "replace A with B"], ["傷やしみ", "新しいもの", "替えようとはしない"]),
      "「どうしても～しようとしない」は will not", [
        ["意志", "替えようとしない＝ {{will not replace}}（拒絶の will not）。"],
        ["語法", "AをBに替える＝ {{replace A with B}}。"],
      ]),
    TR("i", 2, "イ", "She says that this is because each of those scratches holds a memory of our family.",
      ["According to her, it is because every one of the scratches carries memories of the family."],
      trRubric(["She says that", "this is because"], ["each of", "hold", "memory"], ["一つ一つ", "家族の思い出", "刻まれている"]),
      "「一つ一つ」は each of＋複数名詞（動詞は単数）", [
        ["構文", "～だからだ＝ {{this is because}} SV。"],
        ["一致", "{{each of those scratches holds}}：each が主語なので3単現。"],
      ]),
    TR("u", 3, "ウ", "Today, when new products are put on the market one after another, it seems to have become harder to keep using things for a long time.",
      ["Nowadays, with new goods appearing in stores one after another, using things for many years seems to have become, if anything, more difficult."],
      trRubric(["when …", "it seems to have become", "to keep using"], ["one after another", "be put on the market", "keep doing"], ["次々と", "かえって", "長く使い続ける"]),
      "「～になっているように思える」は seem to have p.p.", [
        ["完了不定詞", "（今までに）難しくなった＝ {{seems to have become}} harder。"],
        ["語句", "次々と＝ {{one after another}}、使い続ける＝ {{keep using}}。"],
      ]),
    TR("e", 3, "エ", "However, isn't taking good care of old things also a way of valuing the time we have spent with them?",
      ["But I wonder if caring for old things also means treasuring the time we have shared with them."],
      trRubric(["isn't … ?", "I wonder if"], ["take good care of", "value", "the time we have spent with them"], ["古い物", "ともに過ごした時間", "大切に"]),
      "「～ではないだろうか」は否定疑問か I wonder if", [
        ["問いかけ", "{{isn't}} taking good care of … also …?／{{I wonder if}} …。"],
        ["関係詞", "ともに過ごした時間＝ the time {{we have spent with them}}。"],
      ]),
  ], 2, "writing"),
  // 2027-01-01：和文英訳の題を6つにした（文章は書き下ろし）
  sec(4, "tr-rain", U.wabun, "和文英訳（雨の日）", TR_LEAD, {
    lang: "ja",
    body: `子どものころ、雨の日がきらいだった。{{ア　外で遊べないうえに、家の中がいつもより暗く感じられたからである。}}{{イ　ところが最近は、雨の音を聞きながら本を読む時間を、ぜいたくだと思うようになった。}}{{ウ　同じ雨が、年齢によってこれほどちがって見えるとは、当時の私には想像もできなかった。}}{{エ　変わったのは雨ではなく、それを受けとめる私のほうなのだろう。}}`,
  }, [
    TR("a", 1, "ア", "This was because I could not play outside and, besides, the house felt darker than usual.",
      ["It was because I wasn't able to play outdoors, and on top of that, the inside of the house seemed darker than usual."],
      trRubric(["This was because", "could not", "felt"], ["play outside", "darker than usual", "besides"], ["外で遊べない", "いつもより暗く", "うえに"]),
      "「いつもより」は than usual", [
        ["理由", "〜からである＝ {{This was because}} SV。"],
        ["比較", "いつもより暗く感じられた＝ felt {{darker than usual}}。"],
      ]),
    TR("i", 2, "イ", "Recently, however, I have come to think of the time I spend reading while listening to the sound of rain as a luxury.",
      ["These days, though, I have begun to feel that reading a book while listening to the rain is a luxury."],
      trRubric(["have come to", "while listening"], ["think of A as B", "luxury", "the sound of rain"], ["最近は", "雨の音を聞きながら", "ぜいたく"]),
      "「〜するようになった」は have come to do", [
        ["変化", "思うようになった＝ {{have come to think}}。"],
        ["語法", "AをBだと思う＝ {{think of A as B}}。A＝the time I spend reading …。"],
      ]),
    TR("u", 3, "ウ", "At that time, I could never have imagined that the same rain would look so different depending on one's age.",
      ["Back then, it was beyond my imagination that the same rain could seem so different according to how old you are."],
      trRubric(["could never have imagined", "would look"], ["depending on", "so different", "at that time"], ["同じ雨", "年齢によって", "想像もできなかった"]),
      "「想像もできなかった」は could never have imagined", [
        ["助動詞", "{{could never have imagined}} that …：過去の時点で、できなかったこと。"],
        ["語句", "年齢によって＝ {{depending on one's age}}。"],
      ]),
    TR("e", 3, "エ", "What has changed is probably not the rain but the way I receive it.",
      ["It is not the rain but I myself, I suppose, that have changed."],
      trRubric(["What has changed is", "not A but B"], ["probably", "the way I", "receive"], ["変わったのは", "雨ではなく", "私のほう"]),
      "「AではなくB」は not A but B", [
        ["主語", "変わったのは＝ {{What has changed}}。"],
        ["対比", "{{not the rain but the way I receive it}}：「私のほう」を、受けとめ方として訳す。"],
      ]),
  ], 2, "writing"),
  sec(4, "tr-teach", U.wabun, "和文英訳（人に教える）", TR_LEAD, {
    lang: "ja",
    body: `友人に数学を教えてほしいと頼まれた。{{ア　自分ではよくわかっているつもりだったのに、いざ説明しようとすると、言葉が出てこなかった。}}{{イ　わかっていることと、それを人に伝えられることとは、別のことなのだと思い知らされた。}}{{ウ　その晩、私は教科書を最初から読み直し、なぜそうなるのかを一つ一つ自分に問いかけた。}}{{エ　人に教えることほど、自分の理解の浅さに気づかせてくれるものはない。}}`,
  }, [
    TR("a", 2, "ア", "I thought I understood it well, but when I actually tried to explain it, the words would not come.",
      ["Although I believed I had a good understanding of it, I could not find the words when I actually tried to explain."],
      trRubric(["I thought", "but when", "would not"], ["actually", "explain", "the words would not come"], ["わかっているつもり", "いざ説明しようとすると", "言葉が出てこなかった"]),
      "「〜のつもりだった」は I thought (that) SV", [
        ["つもり", "わかっているつもりだった＝ {{I thought I understood}} it well（時制の一致）。"],
        ["いざ", "いざ〜しようとすると＝ when I {{actually tried to}} do。"],
      ]),
    TR("i", 2, "イ", "I was made to realize that understanding something and being able to convey it to others are two different things.",
      ["I learned the hard way that knowing something is one thing and being able to tell it to someone else is another."],
      trRubric(["was made to realize", "are"], ["convey", "be able to", "two different things"], ["わかっていること", "人に伝えられること", "別のこと"]),
      "「別のことだ」は two different things", [
        ["受け身", "思い知らされた＝ {{I was made to realize}} that …。"],
        ["主語", "{{understanding something}} and {{being able to convey it}}：動名詞を2つ並べる。"],
      ]),
    TR("u", 2, "ウ", "That night, I reread the textbook from the beginning and asked myself, one by one, why each thing was so.",
      ["That evening I read my textbook again from the start, asking myself at each step why it worked that way."],
      trRubric(["reread", "asked myself why"], ["from the beginning", "one by one", "textbook"], ["最初から読み直し", "なぜそうなるのか", "一つ一つ"]),
      "「自分に問いかける」は ask oneself", [
        ["動詞", "読み直す＝ {{reread}}／read … again。"],
        ["間接疑問", "なぜそうなるのか＝ {{why each thing was so}}（疑問詞＋S＋V）。"],
      ]),
    TR("e", 3, "エ", "Nothing makes us notice how shallow our own understanding is as much as teaching others does.",
      ["There is nothing like teaching other people to make you realize how shallow your understanding is."],
      trRubric(["Nothing", "as much as", "makes us notice"], ["how shallow", "understanding", "teaching others"], ["人に教えることほど", "理解の浅さ", "気づかせてくれる"]),
      "「AほどBなものはない」は Nothing … as … as A", [
        ["比較", "{{Nothing}} makes us notice … {{as much as}} teaching others does。"],
        ["間接疑問", "理解の浅さ＝ {{how shallow our own understanding is}}。"],
      ]),
  ], 2, "writing"),
];

// =====================================================================

export const U_HANDAI_EIGO: UnivExam = {
  key: "handai-eigo",
  univ: "大阪大学",
  kamoku: "英語",
  tier: "国公立",
  order: 112,
  basis: "文学部の傾向を参考",
  format: "大問4題・105分・150点。英文和訳、長文総合読解（和訳・内容説明）、80語程度の自由英作文、随筆の和文英訳。",
  minutes: 105,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　英文和訳", lead: JT_LEAD, count: [2, 2], mix: [0, 0.4, 0.6], points: 40, prefer: "material", poolTag: "handai-eigo:1" },
    { title: "第2問　長文総合読解", lead: LR_LEAD, count: [7, 7], mix: [0, 0.4, 0.6], points: 50, prefer: "material", poolTag: "handai-eigo:2" },
    { title: "第3問　自由英作文", lead: ES_LEAD, count: [1, 1], mix: [0, 0.4, 0.6], points: 25, prefer: "material", poolTag: "handai-eigo:3" },
    { title: "第4問　和文英訳", lead: TR_LEAD, count: [2, 2], mix: [0, 0.4, 0.6], points: 35, prefer: "material", poolTag: "handai-eigo:4" },
  ],
  pool: [...P1, ...P2, ...P3, ...P4],
};
