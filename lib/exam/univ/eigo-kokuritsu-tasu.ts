import type { ExamPoolSection } from "../pool/types";
import type { Material, QuestionB, Skill } from "@/lib/moshi/types";
import { steps } from "./kankan-eigo-kit";

// 国公立2次と私大の英語で、1つの大問に題が3つしかなかったところに、4つめの題を足す (2026-12-29)。
// 英文・会話・表の数字・登場する人や町は、すべてこの問題のために作った架空のもの。選択肢は、正解を先頭に書く (出すときにまざる)。

type D = 1 | 2 | 3;
type Lim = { min?: number; max?: number; unit: "語" | "字" } | undefined;
const S: Skill = "思考・判断・表現";
const V = "h-eng-vocab-2000", J = "h-eng-vocab-jukugo", K = "h-eng-vocab-kaiwa", R = "h-eng-skill-chobun", F = "h-eng-skill-jiyu", L = "h-eng-skill-listening", SZ = "h-eng-gram-setsuzokushi", KF = "h-eng-gram-kanfuku", KD = "h-eng-gram-kandai", HK = "h-eng-gram-hikaku";

/** 選択。opts の先頭が正解、why は選択肢ごとの理由 */
export const C = (id: string, difficulty: D, unit: string, prompt: string, opts: string[], why: string[], point: string, ...how: string[]): QuestionB =>
  ({ id, type: "B", difficulty, points: 5, seconds: 60 + 30 * difficulty, skill: S, unit, prompt, answer: { kind: "choice", options: opts, correct: 0, why }, point, steps: steps(how) }) as QuestionB;
/** 記述 */
export const W = (id: string, difficulty: D, unit: string, prompt: string, limit: Lim, model: string, rub: [string, number, string[]][], point: string, ...how: string[]): QuestionB =>
  ({ id, type: "B", difficulty, points: rub.reduce((a, r) => a + r[1], 0), seconds: limit?.unit === "語" ? (limit.max ?? 40) * 8 : 240, skill: S, unit, prompt, answer: { kind: "written", ...(limit ? { limit } : {}), model, rubric: rub.map(([label, points, keywords]) => ({ label, points, keywords })) }, point, steps: steps(how) }) as QuestionB;
/** 頭文字つきの適語 */
const T = (id: string, difficulty: D, no: string, head: string, accept: string[], point: string, ...how: string[]): QuestionB =>
  ({ id, type: "B", difficulty, points: 4, seconds: 45, skill: "知識・技能", unit: V, prompt: `空所（${no}）に入る最も適切な英語1語を書け。ただし、与えられた文字「${head}」で始まる語とする。`, answer: { kind: "term", accept, script: "any" }, point, steps: steps(how) }) as QuestionB;

export const sec = (tag: string, id: string, unit: string, title: string, material: Material[], questions: QuestionB[], pick?: number, type: "B" | "C" = "B"): ExamPoolSection =>
  ({ unit, tag, section: { id: `${tag.replace(":", "-")}-${id}`, title, lead: "次の英文を読み、問いに答えよ。", ...(pick ? { pick } : {}), material, questions: questions.map((q) => ({ ...q, id: `${id}-${q.id}`, type })) } }) as ExamPoolSection;
export const en = (body: string, title?: string, notes?: [string, string][]): Material[] => [{ kind: "passage", lang: "en", ...(title ? { title } : {}), body, ...(notes ? { notes: notes.map(([word, meaning]) => ({ word, meaning })) } : {}) } as Material];

const POOL: ExamPoolSection[] = [
  // ===== 東北大 第3問 =====
  sec("tohoku-eigo:3", "phonefree", F, "会話文と自由英作文（スマホを使わない日）", en(
    `Mika: Did you hear about the new idea from the student council? They want one day a week when nobody uses a smartphone at school.
Noah: A whole day without phones? ( 1 )
Mika: That's what I thought at first. But they tried it in one class last month, and most students said they talked more with their classmates at lunch.
Noah: I can believe that. Still, I use my phone to look up words and check the club schedule. It isn't only for games.
Mika: The council says we can use the computers in the library for that kind of thing.
Noah: There are only twenty computers for six hundred students. ( 2 )
Mika: You have a point. Maybe they should start with a half day.
Noah: That sounds more realistic. Why don't we suggest it at the next meeting?
Mika: Let's do that. I'll write down our ideas tonight.`), [
    C("b1", 1, R, "空所( 1 )に入る最も適切なものを選べ。", ["I'm not sure everyone would agree to that.", "I'm glad it was my idea.", "Then we should buy new phones.", "They already do that every day."], ["正解。Mika の That's what I thought at first（最初はそう思った）と、続く But … に合う。", "Noah は、この話をいま聞いたところ。", "話の流れに合わない。", "新しい案なので、もう行われてはいない。"], "直後の That's what I thought at first. But … から、反対・疑いの気持ちを読む", "直後|{{But}} で流れがかわる。", "判断|その前は{{疑い}}の気持ち。"),
    C("b2", 2, R, "空所( 2 )に入る最も適切なものを選べ。", ["We'd have to wait in line all day.", "So everyone could use one at once.", "That's why the library is so quiet.", "I've never been to the library."], ["正解。600人に20台では足りない、という心配。", "20台では全員が同時に使えない。", "台数の話とつながらない。", "Mika の You have a point（もっともだ）につながらない。"], "数字の対比（20台と600人）が言いたいこと", "数字|{{20台}}に600人。", "直後|You have a point＝{{もっともだ}}。"),
    W("essay", 3, F, "Mika と Noah の会話をふまえて、「学校は、週に1日、スマートフォンを使わない日をつくるべきだ」という意見に賛成か反対か、理由を二つ挙げて書け。（50〜70語の英語で）", { min: 50, max: 70, unit: "語" },
      "I agree with this idea. First, students would talk more with their classmates during breaks, and this could help them build stronger friendships. Second, they could concentrate better in class because they would not worry about new messages. If students need to look something up, they can ask a teacher or use the library. One day a week without phones is not too long.",
      [["賛成か反対かをはっきり述べている", 4, ["I agree", "I disagree", "I think", "should"]], ["理由を2つ、区別して述べている", 8, ["First", "Second", "Also", "In addition"]], ["会話の内容とつながりのある具体的な説明がある", 4, ["talk", "library", "computers", "class"]], ["語数と文法が正しい", 4, []]],
      "賛否 → 理由1 → 理由2 →（まとめ）の順", "賛否|最初の文で{{立場}}を示す。", "理由|{{First}} / {{Second}} で分ける。", "具体|会話に出た話を{{自分のことば}}で使う。"),
  ]),
  // ===== 名古屋大 第3問 =====
  sec("nagoya-eigo:3", "kitchen", K, "会話文（文化祭の出し物）", en(
    `Yuna: We have to decide on something for the school festival by tomorrow. Any ideas?
Tom: How about a café? Everybody likes food.
Yuna: Three other classes are already doing cafés. ( 1 )
Tom: Hmm. In that case, what about a small cinema? We could make a short film ourselves.
Yuna: In two weeks? {{(a) That's easier said than done.}} Who would write the story? And none of us has a good camera.
Tom: My sister studies film at university. She'd probably lend us one, and she loves giving advice. {{(b) She never knows when to stop}}, actually.
Yuna: That would be a big help. But I still think two weeks is too short.
Tom: Then let's keep it really simple. We could interview people in the neighborhood about what our town was like fifty years ago. No script, no actors.
Yuna: Oh, I like that. My grandfather used to run the bakery by the station. ( 2 )
Tom: Perfect! He can be our first interview. And we could show old photographs together with the film.
Yuna: The people we interview might even come to the festival to see themselves on the screen.
Tom: ( 3 )
Yuna: Great. I'll talk to my grandfather tonight, and you call your sister.`), [
    C("b1", 1, K, "空所( 1 )に入る最も適切なものを選べ。", ["We need something different.", "Let's open one more café.", "I don't like the food there.", "They are looking for more students."], ["正解。3つのクラスがもう行うので、ちがうものが必要という流れ。次の In that case にも合う。", "同じものをふやすのは、流れと逆。", "味の話ではない。", "人を集めているという話はない。"], "直後の In that case（それなら）が、別の案につながる", "直前|もう{{3クラス}}がカフェ。", "直後|{{In that case}} → 別の案。"),
    C("a", 2, K, "下線部(a) That's easier said than done. の意味として最も適切なものを選べ。", ["言うのは簡単だが、実際に行うのは難しい。", "言われたとおりに行うのが一番よい。", "人に言うより、自分で行うほうが早い。", "話し合いは、もう終わっている。"], ["正解。直後に、時間・脚本・カメラの問題をあげている。", "命令にしたがう話ではない。", "速さをくらべているのではない。", "まだ話し合っている。"], "easier said than done＝言うはやすく、行うはかたし", "形|{{easier}} said {{than}} done。", "直後|むずかしい理由がならぶ。"),
    C("b", 2, K, "下線部(b)から、Tom の姉（妹）について言えることとして最も適切なものを選べ。", ["助言を始めると、なかなか終わらない。", "いつ大学に行けばよいかを知らない。", "カメラの止め方を知らない。", "助言をするのがきらいである。"], ["正解。loves giving advice に続く、少しからかう言い方。", "時刻の話ではない。", "カメラの操作の話ではない。", "loves と反対。"], "not know when to stop＝やめ時を知らない", "直前|{{loves giving advice}}。", "意味|話し始めると{{止まらない}}。"),
    C("b2", 2, K, "空所( 2 )に入る最も適切なものを選べ。", ["He has hundreds of stories about those days.", "He moved to this town last month.", "He doesn't like talking to young people.", "He is going to be an actor in our film."], ["正解。50年前の町の話を聞く相手としてふさわしい。Tom の Perfect! にも合う。", "昔の町を知らないことになる。", "インタビューの相手に向かない。", "俳優は使わないと言っている。"], "直後の Perfect! He can be our first interview. の理由になる文", "直前|駅のそばで{{パン屋}}をしていた。", "直後|{{最初の相手}}にぴったり。"),
    W("b3", 2, F, "空所( 3 )に入る英文を、会話の流れに合うように8〜15語で書け。", { min: 8, max: 15, unit: "語" }, "That's a wonderful idea. Let's invite all of them to the festival.",
      [["Yuna の発言を受けて、来てもらうことに賛成する内容である", 5, ["idea", "invite", "sounds", "great"]], ["次の Great. につながる提案や返事になっている", 3, ["Let's", "We should", "we can", "I'll"]], ["語数と文法が正しい", 2, []]],
      "前の文への反応＋次の行動の提案", "反応|That's a {{wonderful idea}}。", "提案|{{Let's invite}} ～。"),
    W("op", 3, F, "会話の内容をふまえ、次の問いに対するあなたの考えを30〜50語の英語で書け。\n問い：Is it important for young people to learn about the history of their own town? Explain your opinion.", { min: 30, max: 50, unit: "語" },
      "I think it is important. By listening to older people, we can learn how our town has changed and what they worked hard to protect. This makes us feel closer to our neighbors and helps us think about what kind of town we want in the future.",
      [["自分の考えをはっきり述べている", 4, ["I think", "I believe", "I don't think"]], ["理由や具体例を述べている", 6, ["because", "By", "For example", "learn"]], ["語数と文法が正しい", 4, []]],
      "考え → 理由 → よいこと、の順に3文", "考え|I think it is {{important}}.", "理由|{{By listening}} to older people ～。", "結び|{{future}} につなげる。"),
  ]),
  // ===== 名古屋大 第4問 =====
  sec("nagoya-eigo:4", "library", F, "資料英作文（町の図書館）", [{ kind: "table", caption: "表　4つの町の図書館（架空の数字）", head: ["町", "開館時間（時間／週）", "利用者（人／週）", "「町に知り合いが多い」と答えた人（%）"], rows: [["Town A", "70", "2,100", "68"], ["Town B", "56", "1,600", "61"], ["Town C", "40", "900", "47"], ["Town D", "38", "1,700", "64"]] } as Material], [
    W("trend", 3, F, "表から読み取れる全体の傾向を述べ、その傾向にあてはまらない町を一つ挙げて、その理由として考えられることを書け。（50〜70語）", { min: 50, max: 70, unit: "語" },
      "In general, the longer a library is open, the more people use it, and the more residents have friends in town. However, Town D is an exception. Its library is open for only 38 hours a week, but 1,700 people visit it. Perhaps the library holds popular events, such as reading clubs, or stands near a busy station.",
      [["開館時間が長いほど利用者が多いなど、全体の傾向を述べている", 7, ["longer", "more", "In general"]], ["あてはまらない町として Town D をあげ、数値などで示している", 5, ["Town D", "38", "1,700"]], ["その理由を考えて述べている", 5, ["Perhaps", "because", "may", "might"]], ["語数と文法が正しい", 3, []]],
      "傾向（the 比較級, the 比較級）→ However → 例外 → 理由", "傾向|{{the longer ～, the more …}}。", "例外|{{Town D}}：短いのに多い。", "理由|{{Perhaps}} ～。"),
    W("merit", 2, F, "図書館の開館時間を長くすることの利点を一つ挙げ、説明せよ。（30〜40語）", { min: 30, max: 40, unit: "語" },
      "One advantage is that people who work during the day can use the library. If it stays open until nine in the evening, they can borrow books or study there after work, so more residents will benefit from it.",
      [["利点を1つはっきり述べている", 4, ["advantage", "can"]], ["具体的な説明がある", 4, ["after work", "evening", "students", "people who"]], ["語数と文法が正しい", 2, []]],
      "「だれが」「どう助かるか」を書く", "だれ|{{people who work}} during the day。", "どう|仕事のあとに{{借りられる}}。"),
    W("demerit", 2, F, "図書館の開館時間を長くすることの欠点を一つ挙げ、説明せよ。（30〜40語）", { min: 30, max: 40, unit: "語" },
      "One disadvantage is that it costs more money. The town has to hire more staff and pay for lighting and heating. As a result, the library may have less money to buy new books or to hold events for children.",
      [["欠点を1つはっきり述べている", 4, ["disadvantage", "cost"]], ["具体的な説明がある", 4, ["staff", "money", "As a result"]], ["語数と文法が正しい", 2, []]],
      "費用 → その結果どうなるか", "費用|{{staff}}・{{lighting}}。", "結果|{{As a result}} 本を買うお金がへる。"),
  ]),
  // ===== 神戸大 第3問 =====
  sec("kobe-eigo:3", "zoo", R, "動物園の役割をめぐる議論", en(
    `Professor Hale: Last week we read about a zoo that has decided to stop keeping elephants. Today I'd like to hear what you think. Daichi, could you start?
Daichi: I support the decision. In the wild, elephants walk many kilometers a day. The zoo in the article had an area about the size of two tennis courts. I don't think any amount of care can make up for that.
Lucia: I see your point, but I wonder what we lose. My first memory of a zoo is standing in front of an elephant. I was five. No video could have given me that feeling, and I think it's the reason I study biology now.
Professor Hale: So you're saying that zoos have an educational value that can't be replaced.
Lucia: Yes. {{(1) People are more likely to protect what they have seen with their own eyes than what they have only read about.}}
Kenji: Is that really true, though? The article mentioned a survey of visitors. Most of them spent less than two minutes in front of each animal, and few of them could remember what was written on the signs.
Lucia: [ A ] But that may be a problem with how zoos present animals, not with zoos themselves.
Daichi: Then maybe the question isn't whether to keep zoos, but which animals they should keep. Small animals, or ones that can live well in a limited space, are different from elephants.
Kenji: And some zoos raise endangered frogs and birds and return them to the wild. That kind of work isn't noticed by most visitors, but it matters.
Professor Hale: Interesting. So we've moved from "Are zoos good or bad?" to "What should a zoo be for?" Lucia, how would you answer that?
Lucia: I'd say a zoo should be a place that needs animals less for display and more for protection. If that means there are no elephants, I'd be sad, but I could accept it, as long as the zoo explained the reason to children.
Professor Hale: That last point is worth thinking about. For next week, please write about how you would explain an empty elephant house to a five-year-old.`, "Seminar: What Is a Zoo For?"), [
    C("ba", 2, V, "空所［ A ］に入る最も適切なものを選べ。", ["I can't deny that.", "You're welcome.", "It's none of your business.", "I couldn't agree less with the zoo."], ["正解。調査の結果は認めたうえで、But … と続ける。", "お礼への返事。", "失礼な言い方で、議論に合わない。", "動物園に反対する流れではない。"], "But の前には、相手の言い分を認めることばが来る", "直後|{{But}} that may be ～。", "判断|まず{{認める}}。"),
    C("intent", 2, R, "Daichi の発言 I don't think any amount of care can make up for that. の意図として最も適切なものを選べ。", ["どれほど世話をしても、せまさの問題は埋め合わせられない。", "世話をする人の数を、もっとふやすべきだ。", "世話の費用が、高すぎる。", "ゾウは、世話をしなくても生きていける。"], ["正解。that は、野生で歩く距離にくらべて場所がせますぎること。", "人数の話ではない。", "費用の話ではない。", "そのようなことは述べていない。"], "make up for ～＝～を埋め合わせる", "that|場所が{{せまい}}こと。", "make up for|{{埋め合わせる}}。"),
    W("tr1", 3, HK, "下線部(1)を和訳せよ。", undefined, "人は、読んだことがあるだけのものよりも、自分の目で見たことのあるもののほうを、守ろうとする可能性が高い。",
      [["be more likely to を「～する可能性が高い／しやすい」と訳している", 4, ["可能性", "しやすい", "傾向"]], ["what they have seen with their own eyes を正しく訳している", 4, ["自分の目で見た"]], ["than what they have only read about を正しく訳している", 4, ["読んだ"]]],
      "what の節が2つ、than をはさんで並ぶ", "骨組み|{{more likely to protect A than B}}。", "A|{{自分の目で見た}}もの。", "B|{{読んだだけ}}のもの。"),
    W("kenji", 2, R, "Kenji は、記事の調査結果をもとに、どのような疑問を示しているか。説明せよ。（90字以内の日本語で）", { max: 90, unit: "字" }, "多くの客は、1種類の動物の前に2分もとどまらず、説明の内容もほとんど覚えていない。実物を見れば動物を守ろうとするようになるというのは、本当なのかという疑問。",
      [["客が動物の前にいる時間が短いことを述べている", 3, ["2分", "短"]], ["説明の内容を覚えていないことを述べている", 3, ["覚えて"]], ["見ることが保護につながるという考えへの疑問だと述べている", 4, ["本当", "疑問"]]],
      "調査の中身 → だから何が疑わしいか", "調査|{{2分もいない}}・覚えていない。", "疑問|見れば守る、は{{本当か}}。"),
    W("sum", 3, F, "議論の最後に、Lucia は動物園がどのような場所であるべきだと述べているか。ゾウについての考えも含めて英語でまとめよ。（35〜45語の英語で）", { min: 35, max: 45, unit: "語" }, "Lucia thinks that a zoo should exist more to protect animals than to show them to visitors. Although she would be sad to see the elephants go, she could accept it if the zoo explained the reason to children.",
      [["展示よりも保護のための場所であるべきだと述べている", 6, ["protect"]], ["ゾウがいなくなることを、悲しいが受け入れられると述べている", 5, ["sad", "accept"]], ["子どもに理由を説明するという条件にふれている", 4, ["explain", "children"]], ["語数と文法が正しい", 3, []]],
      "役割 → ゾウ → 条件、の3つを入れる", "役割|{{protection}}。", "ゾウ|悲しいが{{受け入れる}}。", "条件|{{子どもに説明}}すること。"),
    C("match", 2, R, "本文の内容と一致するものを選べ。", ["Some zoos raise endangered animals and release them into the wild.", "Lucia became interested in biology after watching a video of an elephant.", "Kenji says that most visitors read the signs carefully.", "Daichi thinks that all zoos should be closed."], ["正解。Kenji の発言（カエルや鳥）。", "ビデオではなく、実物を見たこと。", "ほとんど覚えていない、という調査。", "どの動物を飼うべきかが問題だと言っている。"], "発言した人と内容を対応させる", "Kenji|{{endangered frogs and birds}}。", "Daichi|{{which animals}} を飼うべきか。"),
  ], 5),
  // ===== 九州大 第3問 =====
  sec("kyushu-eigo:3", "silence", R, "長文読解（待つことのデザイン）", en(
    `Few people enjoy waiting. At airports, hospitals, and theme parks, visitors complain about it more than about almost anything else. It is natural, then, for managers to try to make waiting times shorter. Yet researchers who study waiting have found that how long people wait and how long they feel they have waited are two quite different things.

One often-told example concerns an office building whose tenants complained that the lifts were too slow. Engineers were asked to install faster ones, but the cost was enormous. Then someone suggested putting large mirrors beside the lift doors. The lifts were no faster than before, but the complaints almost disappeared. {{(A) People who had nothing to do but watch the numbers change now had something to look at, and the same two minutes no longer seemed worth complaining about.}}

Other studies point in the same direction. Time passes more slowly when we do not know how long we will have to wait, or why. A short message such as "The train is ten minutes late because of strong winds" does nothing to bring the train sooner, [ 1 ] it can make those ten minutes much easier to bear. {{(B) We are also far less patient when we see someone who arrived after us being served first.}} In such cases it is not the length of the wait that hurts, but the sense that we have been treated unfairly.

Knowing this gives designers a powerful tool, and also a responsibility. If the feeling of waiting can be improved so cheaply, a company may be tempted to do nothing about the wait itself. A hospital that fills its waiting room with pleasant music and beautiful pictures, but leaves patients there for three hours, has not solved the problem; it has merely hidden it. {{(C) For someone in pain, a comfortable chair is not a substitute for a doctor.}}

Perhaps the best approach is to ask what people could gain from the time. In one town library, visitors waiting for a computer are offered a shelf of very short stories, each of which can be read in five minutes. Some of them, the librarian says, let others go ahead so that they can finish the page. Waiting, it seems, is not always time taken away from us. Sometimes it is time given to us, if only somebody has thought about what to put in it.`, "The Art of Waiting", [["tenant", "入居者"], ["substitute", "代わりになるもの"]]), [
    C("b1", 1, SZ, "空所［ 1 ］に入る最も適切なものを選べ。", ["but", "so", "because", "unless"], ["正解。「列車が早く来るわけではない」と「待つのが楽になる」は逆の関係。", "結果の関係ではない。", "理由の関係ではない。", "条件の関係ではない。"], "does nothing … と can make … easier の関係を見る", "前|列車は{{早くならない}}。", "後|待つのは{{楽になる}}。"),
    W("tra", 3, R, "下線部(A)を日本語に訳せ。", undefined, "数字が変わるのを見ているほかにすることのなかった人々に、今や見るものができて、同じ2分間が、もう文句を言うほどのものとは思えなくなった。",
      [["had nothing to do but watch を「見るほかにすることがなかった」と訳している", 5, ["ほか", "以外", "しか"]], ["now had something to look at を訳している", 3, ["見るもの"]], ["no longer seemed worth complaining about を訳している", 5, ["文句", "不満", "価値", "ほど"]]],
      "nothing to do but V＝V するほかに何もすることがない", "but|「{{～以外に}}」の意味。", "worth|{{worth V-ing}}＝～する価値がある。"),
    W("exb", 2, R, "下線部(B)のように感じるのはなぜだと、筆者は述べているか。（50字以内の日本語で）", { max: 50, unit: "字" }, "待ち時間の長さではなく、自分が不公平にあつかわれたと感じることが、つらさの原因だから。",
      [["待ち時間の長さが問題ではないことを述べている", 4, ["長さ"]], ["不公平にあつかわれたという感覚だと述べている", 6, ["不公平", "公平"]]],
      "直後の it is not A that …, but B", "形|{{not A but B}}。", "B|{{treated unfairly}}。"),
    C("why", 2, R, "下線部(C)で筆者が言おうとしていることとして最も適切なものを選べ。", ["待つ環境をよくしても、必要な診察が早く受けられなければ解決にならない。", "病院のいすは、もっとすわりやすくするべきだ。", "医者は、患者の話をもっと聞くべきだ。", "痛みのある人には、音楽や絵がよくきく。"], ["正解。前の文の merely hidden it（問題をかくしただけ）を言いかえている。", "いすの質の話ではない。", "話を聞くかどうかの話ではない。", "筆者の考えと逆。"], "具体例は、直前の主張の言いかえ", "直前|{{hidden}}＝かくしただけ。", "例|いすは{{医者の代わり}}にならない。"),
    C("agree", 2, R, "本文の内容と一致するものを選べ。", ["The mirrors reduced complaints even though the lifts did not become faster.", "The engineers finally installed faster lifts in the building.", "People feel that time passes more quickly when they do not know the reason for waiting.", "Visitors to the library complained that the stories were too short."], ["正解。第2段落。", "費用が高く、鏡を置いた。", "理由がわからないと、長く感じる。", "順番をゆずる人もいるほどだった。"], "段落ごとの例と照らし合わせる", "第2段落|鏡で{{苦情がへった}}。", "第3段落|理由がわからないと{{長く}}感じる。"),
    W("sum", 3, F, "本文の要旨を30〜40語の英語でまとめよ。", { min: 30, max: 40, unit: "語" }, "How long a wait feels depends on what people can do, know, and see while waiting. Designers can make waiting easier, but they should not hide real problems; they should make the time valuable for people.",
      [["待つ長さの感じ方は変えられることを述べている", 6, ["feel", "seem"]], ["問題をかくすために使うべきではないことを述べている", 5, ["hide", "real problem", "solve"]], ["時間を価値あるものにするという結論にふれている", 4, ["valuable", "useful", "gain", "worth"]], ["語数と文法が正しい", 3, []]],
      "発見 → 注意点 → よい使い方", "発見|感じる長さは{{変えられる}}。", "注意|問題を{{かくさない}}。", "結論|時間に{{価値}}をもたせる。"),
  ]),
  // ===== 北海道大 第2問 =====
  sec("hokudai-eigo:2", "ice", R, "凍った湖の道を論じた文章", en(
    `In a cold region of lakes and forests, there is a village that becomes easier to reach in winter. In summer, the only way in is by boat or by a long road around the shore. In January, however, when the ice on the lake is thick enough, the villagers mark out a road across it. A trip that takes two hours in July takes twenty minutes in February. Trucks bring building materials, and families visit relatives whom they rarely see at other times of the year.

Deciding when the ice road can be opened is a serious matter. The rule in the village is that the ice must be at least forty centimeters thick at every point that is checked. But thickness is not the only thing that matters. {{(1) Clear, dark ice that has formed slowly is about twice as strong as white ice that contains air and snow.}} Experienced villagers judge the ice by its color and even by the sound it makes under a stick, and their judgment usually [ A ] the measurements made by machines.

In recent years, the season of the ice road has become shorter. Records kept by the village show that forty years ago the road was open for about ninety days; in the last ten years, the average has been fifty-five. The change is not only a matter of numbers. [ B ], the ice now melts and freezes again several times in one winter, which produces more of the weak, white kind. A winter that looks cold enough on paper may still not produce a safe road.

For the village, a shorter season means higher prices, because goods must be carried by the long way around. It also means something less visible. Many weddings and festivals used to be held in February, when guests could come easily. Some of these have been moved to summer, and others have simply stopped.

The villagers have not given up. They clear the snow from the ice, because snow keeps it warm, and they pour water on weak places at night so that new layers will freeze. They have also begun to share their records with a university, which uses them to study how lakes across the region are changing. "We used to think of the ice as something that was simply there," one villager says. "Now we know that we have to look after it."`, "A Road Made of Winter"), [
    C("ba", 2, V, "空所［ A ］に入る最も適切な語を選べ。", ["matches", "ignores", "delays", "repeats"], ["正解。経験による判断が、機械の測定と一致する。", "無視するでは、判断の確かさの話にならない。", "おくらせる、では意味が通らない。", "くり返す、では意味が通らない。"], "match＝～と一致する", "主語|経験による{{判断}}。", "関係|機械の測定と{{一致}}する。"),
    C("bb", 2, SZ, "空所［ B ］に入る最も適切なものを選べ。", ["In addition", "In contrast", "For this reason", "Instead"], ["正解。日数がへるだけでなく、氷の質も変わったと付け加える。", "対比ではない。", "直前が理由になっていない。", "「代わりに」ではない。"], "not only … のあとの、付け足し", "直前|{{not only}} a matter of numbers。", "判断|もう1つの変化を{{足す}}。"),
    C("paper", 2, R, "第3段落の A winter that looks cold enough on paper may still not produce a safe road. とはどういうことか。最も適切なものを選べ。", ["気温の記録では十分に寒くても、氷がとけたり凍ったりして弱くなり、道に使えないことがある。", "紙に書かれた記録は、まちがっていることが多い。", "寒い冬ほど、氷の道を開くのがおそくなる。", "氷の道の地図が、正しく作られていない。"], ["正解。on paper＝数字の上では。前の文の「弱い白い氷がふえる」とつながる。", "記録の正しさを疑う話ではない。", "寒さとおそさの関係は述べていない。", "地図の話ではない。"], "on paper＝記録・数字の上では", "on paper|{{数字の上では}}。", "理由|とけて凍ると{{白い氷}}がふえる。"),
    W("tr1", 3, HK, "下線部(1)を和訳せよ。", undefined, "ゆっくりとできた、透明で暗い色の氷は、空気や雪をふくむ白い氷の、およそ2倍の強さがある。",
      [["that has formed slowly を ice にかけて訳している", 4, ["ゆっくり"]], ["twice as strong as を「2倍の強さ」と訳している", 5, ["2倍", "二倍"]], ["that contains air and snow を正しく訳している", 3, ["空気", "雪", "ふく", "含"]]],
      "倍数＋as ～ as", "骨組み|ice is {{twice as strong as}} ice。", "修飾|2つの {{that}} の節が、それぞれの ice にかかる。"),
    W("less", 2, R, "第4段落で、氷の道の期間が短くなったことは村にどのような影響をあたえたと述べられているか。2つの面から説明せよ。（80字以内）", { max: 80, unit: "字" }, "遠回りをして物を運ばなければならないので、物の値段が上がった。また、客が来やすい2月に行っていた結婚式や祭りが、夏に移されたり、なくなったりした。",
      [["物の値段が上がったことと、その理由を述べている", 5, ["値段", "遠回り"]], ["結婚式や祭りが移された・なくなったことを述べている", 5, ["結婚式", "祭り"]]],
      "higher prices と something less visible の2つ", "1つめ|{{値段}}が上がる。", "2つめ|{{結婚式・祭り}}がかわる。"),
    C("match", 2, R, "本文の内容と一致するものを選べ。", ["The villagers remove snow from the ice because snow prevents it from getting colder.", "The road around the lake is closed in summer.", "White ice is stronger than dark ice because it contains air.", "The university taught the villagers how to judge the ice."], ["正解。最終段落の snow keeps it warm。", "夏は船か、岸を回る道で行く。", "反対。暗い色の氷のほうが強い。", "村の記録を大学に渡している。"], "言いかえ（keep warm → prevent … from getting colder）に気づく", "本文|{{snow keeps it warm}}。", "選択肢|冷えるのを{{さまたげる}}。"),
    C("sum", 2, R, "次は本文の要約である。空所に入る最も適切なものを選べ。\nThe ice road once connected the village with the outside world for much of the winter. As winters change, the season has become shorter, and (　　　).", ["the villagers now work to protect the ice and share what they know", "the villagers have decided to leave the village for good", "the road is now open all year round", "the ice has become thicker than it was forty years ago"], ["正解。最終段落の内容。", "あきらめていない、と述べている。", "冬だけの道である。", "本文と逆。"], "最終段落の「あきらめていない」を入れる", "結び|{{have not given up}}。", "行動|氷を守り、{{記録を共有}}。"),
  ], 5),
  // ===== 大阪大 第2問 =====
  sec("handai-eigo:2", "handwriting", R, "長文読解（方言をしゃべる機械）", en(
    `When a company began to develop a voice assistant for elderly people living in a mountain district, its engineers faced an unexpected problem. The device understood the standard language almost perfectly. It could give the weather forecast, read the news aloud, and call a family member. Yet after a few weeks, many of the users had stopped talking to it. They were not confused by the technology. They simply said that it was "like having a guest from the city in the house."

The engineers visited the users and listened to them. What they noticed was that the people spoke quite differently when a neighbor dropped in. Their sentences became shorter, their voices warmer, and words appeared that [ 1 ] of the engineers had ever heard. {{(A) The local dialect was not just another way of saying the same things; it was a sign that the speaker could relax.}}

So the team decided to teach the machine the dialect. This turned out to be far harder than they had imagined. There were few written records, because the dialect had been used almost entirely in speech. The younger people in the district could understand it but could no longer speak it with confidence. In the end, the best teachers were the users themselves. {{(B) Asked to correct the machine's mistakes, people who had been silent for weeks began to talk, laugh, and argue with one another about the right word for a particular kind of rain.}}

When the new version was ready, the results were mixed. Some users were delighted and talked to it every day. Others found it strange. One woman, aged ninety-one, put it this way: "It uses my grandmother's words, but it never had a grandmother." {{(C) The closer the machine came to sounding like a neighbor, the more clearly she felt that it was not one.}}

What nobody had expected was the effect on the young. The recordings made for the project were played at the local school, and the children began to ask their grandparents about words they had heard. A small dictionary was made. The machine itself may be replaced by a newer model in a few years, but the dictionary is still growing. Perhaps, then, the most [ 2 ] thing the machine did was not to speak the dialect, but to give people a reason to {{(D) speak it to each other}}.`, "A Machine with an Accent", [["dialect", "方言"], ["district", "地区"]]), [
    C("b1", 2, "h-eng-gram-daimeishi", "空所［ 1 ］に入る最も適切なものを選べ。", ["none", "no", "nothing", "never"], ["正解。none of ＋ 複数名詞＝～のだれも…ない。", "no は of の前に置けない。", "nothing は人をさせない。", "never は副詞で、of の前に置けない。"], "none of the ～s", "形|{{_ of the engineers}}。", "意味|技術者の{{だれも}}聞いたことがない。"),
    C("b2", 2, V, "空所［ 2 ］に入る最も適切なものを選べ。", ["valuable", "harmful", "expensive", "ordinary"], ["正解。人々が話し合うきっかけになったことを高く評価している。", "よい効果の話なので合わない。", "費用の話ではない。", "「思いがけない効果」の流れに合わない。"], "最後の文は、筆者の評価", "流れ|子ども・辞書に{{よい効果}}。", "判断|最も{{価値ある}}こと。"),
    W("tra", 3, R, "下線部(A)を日本語に訳せ。", undefined, "その土地の方言は、同じことを言うための別の言い方にすぎないのではなく、話し手がくつろげているというしるしだった。",
      [["not just を「～にすぎないのではない／だけではない」と訳している", 4, ["だけ", "すぎない"]], ["another way of saying the same things を訳している", 4, ["同じこと", "別の", "もう1つの"]], ["a sign that ～（同格）を訳している", 4, ["しるし", "あかし", "合図"]]],
      "sign that ～ は同格の that", "前半|{{not just}} ～＝ただの～ではない。", "後半|a sign {{that}} ～＝～という{{しるし}}。"),
    W("exb", 2, R, "下線部(B)から、機械のまちがいを直すようたのまれたことで、人々にどのような変化が起きたか。（60字以内の日本語で）", { max: 60, unit: "字" }, "何週間もだまっていた人々が、話し、笑い、ある雨を表す正しいことばは何かをめぐって言い合うようになった。",
      [["だまっていた人々が話すようになったことを述べている", 5, ["だまって", "話"]], ["ことばについて互いに議論したことを述べている", 5, ["ことば", "言い合", "議論"]]],
      "前（silent）と後（talk, laugh, argue）をくらべる", "前|{{何週間もだまっていた}}。", "後|{{話し・笑い・言い合う}}。"),
    W("trc", 3, HK, "下線部(C)を日本語に訳せ。", undefined, "機械の話し方が隣人のようになればなるほど、それが隣人ではないことを、彼女はますますはっきりと感じた。",
      [["the 比較級 ～, the 比較級 … を「～すればするほど」と訳している", 6, ["ほど"]], ["came to sounding like を「～のように聞こえることに近づく」の意味で訳している", 3, ["近づ", "ように"]], ["it was not one を「隣人ではない」と訳している", 3, ["隣人ではない", "近所の人ではない"]]],
      "The 比較級 ～, the 比較級 …。one＝a neighbor", "骨組み|{{The closer ～, the more clearly …}}。", "one|＝{{a neighbor}}。"),
    W("exd", 2, R, "下線部(D)の内容を、本文にある具体的な例をあげて説明せよ。（60字以内の日本語で）", { max: 60, unit: "字" }, "学校で録音を聞いた子どもたちが、知らないことばを祖父母にたずねるようになり、小さな辞書も作られたこと。",
      [["子どもが祖父母にことばをたずねたことを述べている", 6, ["子ども", "祖父母"]], ["録音・辞書などの具体例にふれている", 4, ["録音", "辞書"]]],
      "最終段落の前半が具体例", "きっかけ|学校で{{録音}}を聞く。", "結果|{{祖父母}}にたずね、{{辞書}}ができた。"),
    C("guest", 2, R, "利用者が最初の機械を「町から来た客がいるようだ」と言った理由として、本文に合うものを選べ。", ["標準語を話すので、くつろいで話せなかったから。", "使い方がむずかしく、だれも動かせなかったから。", "声が小さくて、聞き取れなかったから。", "都会のニュースばかり読み上げたから。"], ["正解。第2段落の「方言はくつろげるしるし」とつながる。", "技術にとまどったのではない、とある。", "声の大きさの話はない。", "ニュースの内容の話はない。"], "They were not confused by the technology. が手がかり", "ちがう|{{技術}}の問題ではない。", "理由|{{標準語}}＝よそよそしい。"),
    C("agree", 2, R, "本文の内容と一致するものを選べ。", ["The dialect was difficult to teach partly because there were few written records of it.", "All the users were pleased with the new version of the machine.", "The young people in the district spoke the dialect better than their grandparents.", "The company stopped the project before the new version was ready."], ["正解。第3段落。", "結果はさまざまだった（mixed）。", "わかるが、自信をもって話せない。", "新しい版は完成した。"], "mixed・few・no longer などの語に注意", "第3段落|{{few written records}}。", "第4段落|結果は {{mixed}}。"),
    C("title", 1, R, "本文の内容を最もよく表す題を選べ。", ["How Teaching a Machine a Dialect Brought People Together", "Why Elderly People Cannot Use New Technology", "The Best Way to Learn a Foreign Language", "A History of Voice Machines in the City"], ["正解。機械に教えることが、人どうしの会話を生んだ。", "技術が使えないという話ではない。", "外国語の話ではない。", "都会での歴史の話ではない。"], "最後の段落の結論を入れた題を選ぶ", "結論|{{人どうし}}が話すきっかけ。"),
  ], 7),
  // ===== 一橋大 第2問 =====
  sec("hitotsubashi-eigo:2", "salt", R, "塩がつくった道", en(
    `Salt is so cheap today that restaurants give it away. For most of human history, however, it was a treasure. Before refrigerators were invented, salt was the main means [ 1 ] which people kept meat and fish from going bad. A town without salt could not store food for the winter, and an army without it could not travel far. It is not surprising, then, that salt had the power to move people, build cities, and even start wars.

Look at a map of old roads in many parts of the world, and you will find that a number of them lead from the sea, or from a salt mine, into the interior. Traders carried salt inland and came back with grain, cloth, or gold. Towns grew up where the roads crossed a river, [ 2 ] merchants had to stop and pay a tax. {{Some of these towns owe their very names to salt}}, though few of the people who live there now are aware of it.

Governments were quick to see the possibilities. Since everyone needed salt, a tax on it reached everyone, rich and poor alike. [ 3 ] a tax on silk, which poor people never bought, a tax on salt could not be avoided. For a poor family, it might take away a large part of a month's income. In several countries, anger at the salt tax [ 4 ] protests that shook the government itself.

In the nineteenth century, two changes brought this long story to an end. Better drilling methods made it possible to reach huge amounts of salt underground, and new ways of preserving food, such as canning and freezing, made salt less necessary. Within a few generations, a substance people had once fought over became something they hardly noticed.

There is a lesson here for our own time. We tend to assume that the things we fight over today, such as oil or rare metals, will always matter as much as they do now. The history of salt suggests otherwise. {{(ア) What makes something precious is not the thing itself but the needs of the age that uses it.}} When those needs change, even a treasure can end up in a small paper packet on a restaurant table.`, "The Roads That Salt Made", [["merchant", "商人"], ["preserve", "保存する"]]), [
    C("b1", 2, KD, "空所［ 1 ］に入る最も適切なものを選べ。", ["by", "to", "of", "at"], ["正解。means by which ～＝～する手段。by this means がもとの形。", "means to which とは言わない。", "means of ＋名詞の形で、関係代名詞の前には使わない。", "at は手段を表さない。"], "the means by which ＋ 文", "もとの形|keep meat fresh {{by}} this means。", "関係詞|the means {{by which}} ～。"),
    C("b2", 1, KF, "空所［ 2 ］に入る最も適切なものを選べ。", ["where", "which", "what", "who"], ["正解。先行詞は場所（川をわたる所）で、後ろは完全な文。", "後ろに主語も目的語もそろっているので、代名詞は入らない。", "先行詞があるので使えない。", "人をさす語ではない。"], "後ろの文が完全なら関係副詞", "後ろ|merchants had to stop … ＝{{完全な文}}。", "場所|{{where}}。"),
    C("b3", 2, "h-eng-gram-zenchishi", "空所［ 3 ］に入る最も適切なものを選べ。", ["Unlike", "Despite", "Besides", "Through"], ["正解。絹の税とちがって、塩の税はさけられない、という対比。", "「～にもかかわらず」では意味が通らない。", "「～に加えて」では対比にならない。", "「～を通して」では意味が通らない。"], "2つの税のちがいを示す前置詞", "絹|貧しい人は{{買わない}}。", "塩|{{さけられない}} → 対比。"),
    C("b4", 2, J, "空所［ 4 ］に入る最も適切なものを選べ。", ["led to", "resulted from", "took after", "put off"], ["正解。怒りが抗議を引き起こした。", "原因と結果が逆になる。", "「～に似ている」で意味が通らない。", "「延期する」で意味が通らない。"], "lead to 結果／result from 原因", "主語|{{怒り}}（原因）。", "目的語|{{抗議}}（結果）→ led to。"),
    C("owe", 2, J, "下線部 Some of these towns owe their very names to salt の意味に最も近いものを選べ。", ["The names of some towns come from salt.", "Some towns had to pay money for salt.", "Some towns are proud of their old names.", "Some towns changed their names because of a tax."], ["正解。owe A to B＝A は B のおかげ、B に由来する。", "お金を払う話ではない。", "誇りの話ではない。", "税で変えたとは述べていない。"], "owe A to B＝A は B による", "形|{{owe A to B}}。", "very|「まさにその{{名前}}も」と強める。"),
    C("tax", 2, R, "第3段落によると、政府が塩に税をかけたのはなぜか。", ["Because everyone had to buy salt, so everyone would pay the tax.", "Because rich people bought more salt than poor people.", "Because salt was more expensive than silk.", "Because the government wanted people to use less salt."], ["正解。everyone needed salt。", "貧富を問わず、とある。", "絹より高いとは述べていない。", "使う量をへらすためではない。"], "Since everyone needed salt が理由", "理由|{{だれもが}}必要。", "結果|税が{{全員}}に届く。"),
    C("end", 2, R, "第4段落で述べられている、塩の価値が下がった理由の組合せとして正しいものを選べ。", ["大量に採れるようになったことと、塩を使わない保存の方法が広まったこと。", "塩の税がなくなったことと、戦争が終わったこと。", "海から遠い町がふえたことと、道がこわれたこと。", "人口がへったことと、肉を食べなくなったこと。"], ["正解。drilling methods と canning and freezing。", "税や戦争の終わりは理由にあがっていない。", "道の話は第2段落。", "そのような話はない。"], "two changes の中身を2つ拾う", "1つめ|{{掘る技術}}。", "2つめ|{{缶づめ・冷凍}}。"),
    C("lesson", 3, R, "下線部(ア)の内容に最も近いものを選べ。", ["Whether something is valued depends on what people need at a particular time.", "Precious things never lose their value, however much time passes.", "People should not fight over things such as oil or metals.", "Only things found underground can become truly precious."], ["正解。the needs of the age の言いかえ。", "塩の歴史と逆。", "争うべきではない、とまでは述べていない。", "地下にあるかどうかは関係ない。"], "not A but B の B を言いかえた選択肢", "形|{{not}} the thing itself {{but}} the needs。", "言いかえ|{{その時代に必要か}}どうか。"),
  ], 7),
  // ===== 大阪大（外国語）第5問 リスニング =====
  sec("handai-eigo-gaikokugo:5", "ls-bell", L, "リスニング（鳴らなくなった鐘）", en(
    `〔放送〕Good morning. I'm a clock repairer, and today I want to talk about a bell that stopped ringing.

For more than a hundred years, the bell in our town hall rang every hour, day and night. Eight years ago, a new hotel opened across the square, and some of its guests complained that they couldn't sleep. The town council decided to stop the bell between ten at night and seven in the morning. It seemed a reasonable decision, and nobody objected.

About a month later, letters began to arrive at the town hall. They were not from the hotel. They were from people who had lived near the square all their lives. An old baker wrote that he had never owned an alarm clock. For forty years, he had woken up at three o'clock without hearing the bell, or so he believed. Now he was waking up late. A nurse wrote that during her night shifts at the hospital, the bell had made her feel that the town was awake with her. These people had not known that they were listening until there was nothing to hear.

The council asked me whether the bell could be made quieter. I found that it could. We covered the hammer with a piece of thick leather, so that at night it makes a soft sound, more like a knock than a ring. You can't hear it inside the hotel if the windows are closed. But the baker says it's enough.

People often ask me whether anyone needs a town clock now that everybody carries a phone. My answer is this. A phone tells you what time it is for you. A bell tells you that it is the same time for everyone.〔/放送〕`, undefined, [["town council", "町議会"], ["hammer", "鐘を打つつち"], ["leather", "革"]]), [
    W("l1", 1, L, "夜の間、鐘を鳴らすのをやめることになったのはなぜか。日本語で説明せよ。", undefined, "広場の向かいに新しくできたホテルの客の一部が、鐘の音で眠れないと苦情を言ったから。",
      [["新しいホテルの客からの苦情だと述べている", 5, ["ホテル", "客"]], ["眠れないという理由を述べている", 3, ["眠れ"]]],
      "some of its guests complained that ～ を聞き取る", "だれ|新しい{{ホテルの客}}。", "理由|{{眠れない}}。"),
    W("l2", 2, L, "鐘が止まって約1か月後に届いた手紙から、町の人々について何がわかったか。パン屋か看護師の例をあげて、日本語で説明せよ。", undefined, "鐘を聞いていることに自分では気づいていなかったが、なくなってはじめて、聞いていたのだとわかった。たとえばパン屋は、鐘を聞かずに3時に起きていると思っていたのに、鐘が止まると寝すごすようになった。",
      [["気づかないうちに鐘を聞いていたことを述べている", 6, ["気づ", "知らな"]], ["パン屋（寝すごす）または看護師（町がいっしょに起きていると感じた）の例を述べている", 5, ["パン屋", "看護師"]]],
      "These people had not known that they were listening until … がまとめの文", "まとめ|なくなって{{はじめて気づく}}。", "例|パン屋は{{寝すごす}}ように。"),
    W("l3", 2, L, "話し手は、鐘にどのようなくふうをしたか。また、その結果どうなったか。日本語で説明せよ。", undefined, "鐘を打つつちを厚い革でおおい、夜は、ノックのようなやわらかい音が出るようにした。その結果、窓を閉めればホテルの中では聞こえないが、パン屋には十分に聞こえるようになった。",
      [["つちを革でおおって音をやわらかくしたことを述べている", 6, ["革", "やわらか"]], ["ホテルの中では聞こえず、パン屋には十分であることを述べている", 5, ["ホテル", "パン屋", "十分"]]],
      "方法（leather）→ 音 → 2つの相手への結果", "方法|{{厚い革}}でおおう。", "結果|ホテルでは{{聞こえない}}・パン屋には{{十分}}。"),
    W("l4", 3, L, "だれもが電話をもつ今でも、町の時計（鐘）に意味があると話し手が考えるのはなぜか。最後の部分の内容をもとに、日本語で説明せよ。", undefined, "電話は、自分にとっての時刻を1人ひとりに教えるだけだが、鐘は、町のすべての人にとって同じ時刻であることを知らせ、みんなが同じ時間を生きていると感じさせてくれるから。",
      [["電話は個人に時刻を教えるものだと述べている", 4, ["電話", "自分", "1人"]], ["鐘は全員にとって同じ時刻だと知らせるものだと述べている", 6, ["同じ", "みんな", "すべての人", "全員"]]],
      "for you と for everyone の対比", "電話|{{for you}}。", "鐘|{{for everyone}}。"),
  ], undefined, "C"),
  // ===== 立教大 第2問 =====
  sec("rikkyo-eigo:2", "names", R, "通りの名前（歴史・社会）", en(
    `Most of us use street names every day without giving them a second thought. They help us find a shop or tell a taxi driver where to go. Yet a street name is more than a label. Someone chose it, and that choice says something about what a community wanted to remember.

In the oldest parts of many towns, streets were not named by anyone in particular. People simply called them by what could be found there. Bakers worked in Bread Street; Mill Lane led to the mill. (A)Such names were useful precisely because everyone could see the reason for them. When the bakers moved away, the name often stayed, like a footprint left by someone who had already gone.

Things changed when governments ( ア ) the job of naming. New streets were given the names of rulers, battles, and famous people. A name could now be used to (a)honour someone, and it could also be used to send a message. When a government fell, its street names often fell with it. In some cities, there are elderly residents who have lived at four different addresses without ever moving house.

Even today, street names can cause heated arguments. In one town, a group of students counted the streets named after people and found that nine out of ten honoured men. They did not demand that all of the old names be changed. ( イ ), they asked that women who had helped the town be considered when new streets were built. Some residents (b)welcomed the idea; others said that a street name was not the place for politics.

Numbers might seem to offer a way out. In a city whose streets are called First, Second, and Third, nobody is honoured and nobody is offended. Visitors can work out where they are at once. (B)But it is hard to feel affection for a number, and few people write songs about Forty-Seventh Street unless something has happened there. In the end, perhaps, a street gets its real name not from the sign on the corner but from the lives of the people who walk along it.`, "What's in a Street Name?"), [
    W("wa", 3, R, "下線部(A)を日本語に訳せ。", { max: 120, unit: "字" }, "そのような名前は、だれもがその理由を見てとることができたからこそ、役に立ったのである。",
      [["precisely because を「～だからこそ／まさに～だから」と訳している", 5, ["からこそ", "まさに"]], ["everyone could see the reason for them を訳している", 5, ["理由"]], ["Such names were useful を訳している", 2, ["役に立"]]],
      "precisely because＝まさに～だから", "強め|{{precisely because}}＝～だからこそ。", "them|＝{{そのような名前}}。"),
    W("wb", 3, R, "下線部(B)を日本語に訳せ。", { max: 120, unit: "字" }, "しかし、数字に愛着を感じるのは難しく、そこで何かが起こったのでないかぎり、47番通りについて歌を書く人はほとんどいない。",
      [["feel affection for を「愛着（愛情）を感じる」と訳している", 4, ["愛着", "愛情", "親しみ"]], ["few people を「ほとんどいない」と訳している", 4, ["ほとんど"]], ["unless を「～でないかぎり」と訳している", 4, ["かぎり", "なければ"]]],
      "few＝ほとんど～ない、unless＝～でないかぎり", "few|{{ほとんどいない}}（否定）。", "unless|{{～でないかぎり}}。"),
    C("honour", 1, V, "下線部(a)の意味に最も近いものを選べ。", ["show respect for", "make fun of", "ask questions about", "keep away from"], ["正解。honour＝敬意を表す。", "からかう、の意味。", "質問する、の意味。", "遠ざける、の意味。"], "honour＝～に敬意を表す", "文脈|支配者や有名な人の{{名前をつける}}。"),
    C("welcome", 1, V, "下線部(b)の意味に最も近いものを選べ。", ["gladly accepted", "quickly forgot", "strongly refused", "secretly copied"], ["正解。others said … と対比されている。", "忘れる話ではない。", "反対の意味。", "写す話ではない。"], "some … ; others … の対比", "対比|others は{{反対}} → some は{{賛成}}。"),
    C("ba", 2, J, "空所（ア）に入る最も適切なものを選べ。", ["took over", "gave up", "ran out of", "looked down on"], ["正解。take over＝引きつぐ。人々が自然につけていた名前を、政府がつけるようになった。", "あきらめる、では逆になる。", "使い果たす、の意味。", "見下す、の意味。"], "take over＝仕事を引きつぐ", "前|人々が{{自然に}}呼ぶ。", "後|{{政府}}が名前をつける。"),
    C("bi", 2, SZ, "空所（イ）に入る最も適切なものを選べ。", ["Instead", "Therefore", "For example", "Similarly"], ["正解。「全部変えろとは言わなかった。代わりに～を求めた」。", "結果の関係ではない。", "例をあげているのではない。", "同じことの付け足しではない。"], "not A. Instead, B.", "直前|{{did not demand}} ～。", "直後|代わりに{{求めたこと}}。"),
    C("four", 2, R, "第3段落の four different addresses without ever moving house とは、どういうことか。最も適切なものを選べ。", ["The names of their streets were changed several times while they stayed in the same home.", "They moved from one house to another four times.", "They owned four houses in different parts of the city.", "Their houses were given numbers instead of names."], ["正解。政府が変わるたびに、通りの名前が変わった。", "引っこしていない、とある。", "家をいくつももつ話ではない。", "番号の話は最終段落。"], "政府が倒れると、通りの名前も変わる", "直前|{{its street names often fell with it}}。", "結果|家は同じで{{住所だけ}}変わる。"),
    C("match", 2, R, "本文の内容と一致するものを選べ。", ["In the oldest parts of towns, streets were often called by what could be found there.", "The students wanted to change every street name in the town.", "The writer thinks that numbers are the best names for streets.", "Street names have never caused disagreement in modern times."], ["正解。第2段落。", "全部を変えることは求めなかった。", "数字には愛着がわきにくい、と述べている。", "今でも激しい議論になる、とある。"], "第2段落の Bread Street・Mill Lane の説明", "第2段落|{{what could be found there}}。"),
  ], 6),
  // ===== 立教大 第2問（長文読解と英文和訳）2027-01-01：題を6つにした（書き下ろし。筆者の意見文で、調査や数字は出していない） =====
  sec("rikkyo-eigo:2", "gift", R, "贈り物と「借り」（社会・文化）", en(
    `When a friend hands us a present, we say "You shouldn't have," and we do not mean it. We are pleased. Yet, within a few seconds, another feeling arrives: we begin to wonder what we should give in return, and when. (A)A gift, it seems, is never simply a thing that passes from one person to another; it is also the beginning of a debt.

People who study human societies have long been interested in this second feeling. In communities all over the world, they have found that gifts are expected to be answered. The answer need not come at once, and it need not be equal in price. Indeed, to return a gift too quickly, or with exactly the same value, can be (a)rude. It suggests that we want to ( ア ) the relationship, as if we were paying a bill and closing an account.

This is the difference between a gift and a purchase. When I buy bread, the baker and I owe each other nothing once the money has changed hands. We may never meet again. ( イ ), when a neighbor brings me vegetables from her garden, something remains unfinished between us, and it is precisely this unfinished business that keeps us in touch. Next month I will take her some jam, and the month after she will lend me a ladder.

Seen in this way, the small (b)burden that a gift places on us is not a fault in the custom. It is the point of it. (B)A society in which nobody owed anybody anything would be a society in which nobody had any reason to knock on anybody's door.

Of course, the custom can be abused. A gift can be used to make someone feel small, or to demand a favor that cannot politely be refused. This is why many organizations forbid their workers to accept presents from customers. The rule does not deny the power of gifts. On the contrary, it shows how seriously that power is taken.`, "A Gift Is Never Free"), [
    W("wa", 3, R, "下線部(A)を日本語に訳せ。", { max: 120, unit: "字" }, "贈り物とは、どうやら、ある人から別の人へ移っていくただの物ではけっしてなく、借りの始まりでもあるらしい。",
      [["never simply を「ただの～ではけっしてない」と訳している", 4, ["ただの", "けっして", "単に"]], ["a thing that passes from one person to another を訳している", 4, ["移", "渡"]], ["the beginning of a debt を訳している", 4, ["借り", "負い目"]]],
      "never simply A; also B＝ただのAでなく、Bでもある", "挿入|{{it seems}}＝どうやら～らしい。", "対|never simply {{a thing}} … ; also {{the beginning of a debt}}。"),
    W("wb", 3, R, "下線部(B)を日本語に訳せ。", { max: 120, unit: "字" }, "だれもだれにも何の借りもない社会は、だれにも、だれかの家のドアをたたく理由が何もない社会だろう。",
      [["in which の節を a society にかけて訳している", 4, ["社会"]], ["nobody owed anybody anything を「借りがない」と訳している", 4, ["借り"]], ["would be（仮定）を「だろう」と訳している", 4, ["だろう", "であろう"]]],
      "in which の節が society を説明。would be は仮定", "主語|A society {{in which nobody owed anybody anything}}。", "仮定|owed・had（過去形）と {{would be}}。"),
    C("rude", 1, V, "下線部(a)の意味に最も近いものを選べ。", ["impolite", "generous", "honest", "careful"], ["正解。rude＝失礼な。", "気前のよい、の意味。", "正直な、の意味。", "注意深い、の意味。"], "rude＝失礼な", "文脈|早すぎるお返しは、関係を{{終わらせたい}}ように見える。"),
    C("burden", 2, V, "下線部(b)の意味に最も近いものを選べ。", ["weight to carry", "pleasant surprise", "useful tool", "clear answer"], ["正解。burden＝重荷。お返しをしなければという気持ちのこと。", "うれしいおどろき、ではない。", "道具の話ではない。", "答えの話ではない。"], "burden＝重荷・負担", "指すもの|第1段落の {{a debt}}（借り）の気持ち。"),
    C("ba", 2, V, "空所（ア）に入る最も適切なものを選べ。", ["end", "begin", "improve", "protect"], ["正解。「勘定をはらって口座を閉じるかのように」関係を終わらせたい、と受け取られる。", "始める、では as if 以下と合わない。", "よくする、なら失礼にならない。", "守る、なら失礼にならない。"], "as if 以下のたとえ（closing an account）と合わせる", "たとえ|paying a bill and {{closing an account}}。", "つまり|関係を{{終わらせる}}。"),
    C("bi", 2, SZ, "空所（イ）に入る最も適切なものを選べ。", ["By contrast", "Therefore", "For instance", "In short"], ["正解。パンを買う場合（何も残らない）と、野菜をもらう場合（何かが残る）を対比している。", "結果の関係ではない。", "前の文の例ではない。", "まとめではない。"], "買い物と贈り物の対比", "前|owe each other {{nothing}}。", "後|something remains {{unfinished}}。"),
    C("quick", 2, R, "第2段落によると、贈り物をすぐに、同じ値段の物で返すと失礼になりうるのはなぜか。最も適切なものを選べ。", ["It looks as if we wished to finish the relationship, like paying a bill.", "It shows that we did not like the gift.", "It forces the first giver to spend more money next time.", "It is against the law in many communities."], ["正解。It suggests that we want to end the relationship, as if we were paying a bill。", "気に入らなかった、という話ではない。", "相手にお金を使わせる話ではない。", "法律の話ではない。"], "It suggests that ～ が理由", "理由|関係を{{清算}}したいように見える。"),
    C("match", 2, R, "本文の内容と一致するものを選べ。", ["Rules against accepting presents from customers show that the power of gifts is taken seriously.", "The writer thinks that the feeling of debt is a fault that should be removed.", "After buying bread, the customer and the baker still owe each other something.", "A gift must always be answered with one of exactly the same price."], ["正解。最終段落：it shows how seriously that power is taken。", "not a fault … It is the point of it とある。", "owe each other nothing とある。", "it need not be equal in price とある。"], "On the contrary（それどころか）のあとを読む", "最終段落|{{how seriously that power is taken}}。"),
  ], 6),
  sec("rikkyo-eigo:2", "average", R, "平均という数字（社会・科学）", en(
    `An old joke tells of a man who had his head in an oven and his feet in a freezer and who said that, on average, he felt quite comfortable. We laugh, but we make the same mistake every day. (A)Whenever a large group of people is described by a single number, something true about the group is gained and something true about each of its members is lost.

Consider a town in which the average family has two children. It does not follow that most families have two. Half the families might have none and the other half four. A builder who (a)relied on the average and built only houses with two children's bedrooms would ( ア ) almost nobody.

The danger grows when averages are used to design things for human beings. A chair made for a person of average height, average weight, and average length of leg may fit no one well, because few people are average in every measurement at once. ( イ ), the more measurements we add, the fewer people remain close to the middle on all of them. The "average person" is a useful idea, but it is not a person you will ever meet.

None of this means that averages should be thrown away. A doctor who knows the average temperature of a healthy body can tell at once that a patient has a fever. A teacher who knows the class average can see whether a test was too hard. An average is a good (b)servant. (B)It becomes a bad master only when we forget that it was calculated from differences and begin to treat those differences as errors.

The next time you read that the average worker, student, or customer wants this or that, it is worth asking a simple question: how far from the average are the people it is supposed to describe?`, "The Trouble with Averages"), [
    W("wa", 3, R, "下線部(A)を日本語に訳せ。", { max: 120, unit: "字" }, "大きな集団が一つの数字で言い表されるときはいつでも、その集団について何か本当のことが得られ、そのひとりひとりについての何か本当のことが失われる。",
      [["Whenever を「～するときはいつでも」と訳している", 4, ["いつでも", "たびに"]], ["is described by a single number を訳している", 4, ["一つの数字", "1つの数字"]], ["gained と lost の対比を訳している", 4, ["得られ", "失われ"]]],
      "gained（得る）と lost（失う）の対", "接続詞|{{Whenever}}＝～するときはいつでも。", "対|the group について{{得る}}／each of its members について{{失う}}。"),
    W("wb", 3, R, "下線部(B)を日本語に訳せ。", { max: 120, unit: "字" }, "平均が悪い主人になるのは、それがちがいから計算されたものだということを私たちが忘れ、そのちがいを誤りとしてあつかい始めるときだけである。",
      [["only when を「～するときだけ」と訳している", 4, ["ときだけ", "場合だけ", "かぎ"]], ["it was calculated from differences を訳している", 4, ["計算"]], ["treat those differences as errors を訳している", 4, ["誤り", "まちがい"]]],
      "only when A and B＝AしてBするときだけ", "骨組み|It becomes a bad master {{only when}} we forget … and begin …。", "語法|treat A {{as}} B＝AをBとしてあつかう。"),
    C("rely", 1, J, "下線部(a)の意味に最も近いものを選べ。", ["depended on", "argued against", "paid for", "looked down on"], ["正解。rely on＝～にたよる。", "反対する、の意味。", "代金をはらう、の意味。", "見下す、の意味。"], "rely on＝～にたよる", "文脈|平均に{{たよって}}、子ども部屋2つの家だけを建てる。"),
    C("servant", 2, R, "下線部(b)は、ここではどのような意味で使われているか。最も適切なものを選べ。", ["something that helps us when we use it properly", "a person who works in a large house", "a rule that must always be obeyed", "a number that is always correct"], ["正解。医者や教師の例のように、正しく使えば役に立つもの、というたとえ。", "文字どおりの意味で、ここでは数字のたとえ。", "従うべき決まり、は master（主人）のほう。", "いつも正しい、とは述べていない。"], "good servant ↔ bad master のたとえ", "servant|医者・教師の例＝{{役に立つ}}。", "master|ちがいを{{誤り}}あつかいするとき。"),
    C("ba", 2, V, "空所（ア）に入る最も適切なものを選べ。", ["satisfy", "surprise", "employ", "forget"], ["正解。子どもが0人か4人の家族ばかりなので、子ども部屋2つの家は、ほとんどだれも満足させない。", "おどろかせる、では建てる人の失敗の説明にならない。", "やとう、の意味で合わない。", "忘れる、の意味で合わない。"], "直前の「半分は0人、半分は4人」から考える", "町|{{none}} と {{four}} だけ。", "家|子ども部屋2つ → だれにも{{合わない}}。"),
    C("bi", 2, SZ, "空所（イ）に入る最も適切なものを選べ。", ["In fact", "However", "Instead", "Otherwise"], ["正解。前の文（すべてが平均の人は少ない）を、さらに強めて言い直している。", "前後は逆の内容ではない。", "代わりの内容ではない。", "「さもなければ」では意味が通らない。"], "前の文を強めて言い直す In fact", "前|すべてが平均の人は{{少ない}}。", "後|はかる所がふえるほど、{{さらに少なく}}なる。"),
    C("town", 2, R, "第2段落の町の例が示していることとして、最も適切なものを選べ。", ["An average may describe a case that is rare or does not exist at all.", "Most families in every town have exactly two children.", "Builders should stop building houses for families.", "Averages can be calculated only for small groups."], ["正解。平均は2人でも、2人の家族が1つもないことがありうる。", "It does not follow that most families have two とある。", "家を建てるな、という話ではない。", "集団の大きさの話ではない。"], "It does not follow that ～＝～ということにはならない", "例|平均2人 ≠ {{2人の家族が多い}}。"),
    C("match", 2, R, "本文の内容と一致するものを選べ。", ["A doctor can use the average body temperature to notice that a patient has a fever.", "The writer thinks that averages are useless and should be abandoned.", "A chair made for the average person fits most people perfectly.", "The man in the joke was in fact quite comfortable."], ["正解。第4段落：can tell at once that a patient has a fever。", "None of this means that averages should be thrown away とある。", "may fit no one well とある。", "じょうだんで、実際に快適なはずがない、という話。"], "None of this means that ～＝だからといって～ではない", "第4段落|平均は{{役に立つ}}（医者・教師）。"),
  ], 6),
  // ===== 立教大 第5問 =====
  sec("rikkyo-eigo:5", "fill-water", V, "適語記述（町の水飲み場）", en(
    `A small city by the sea has put thirty new drinking fountains in its parks and stations. The aim is to reduce the number of plastic bottles that people throw （ア）a________ after using them once. At each fountain, visitors can fill their own bottles for （イ）f________. A small screen shows how many bottles have been （ウ）s________ so far, and children enjoy watching the number go up. Not everyone was in favor of the plan at first. Some shop owners were worried that they would （エ）l________ customers. In fact, the opposite happened: people who stopped to drink often stayed longer and bought something to eat. The city also had to make sure that the water was clean and （オ）s________ to drink, so workers check it every morning. The project was not cheap, but the city （カ）b________ that it will pay for itself, because it now spends less money on collecting （キ）g________. Other cities have already sent people to see the fountains, and some are planning to （ク）f________ this example.`, "Water for Everyone"), [
    T("away", 1, "ア", "a", ["away"], "throw away＝捨てる", "熟語|{{throw ～ away}}＝～を捨てる。"),
    T("free", 1, "イ", "f", ["free"], "for free＝無料で", "熟語|{{for free}}＝無料で。"),
    T("saved", 2, "ウ", "s", ["saved"], "have been ＋過去分詞（受動態の現在完了）", "形|have been の後は{{過去分詞}}。", "意味|使わずにすんだ＝{{saved}}。"),
    T("lose", 2, "エ", "l", ["lose"], "lose customers＝客を失う", "形|would の後は{{原形}}。", "意味|客を{{失う}}のを心配。"),
    T("safe", 1, "オ", "s", ["safe"], "safe to drink＝飲んでも安全な", "形|clean and ＿＝{{形容詞}}。", "意味|飲んでも{{安全}}。"),
    T("believes", 2, "カ", "b", ["believes"], "三人称単数の -s", "形|主語 the city は{{単数}}、現在形。", "意味|{{believes}} that ～。"),
    T("garbage", 2, "キ", "g", ["garbage"], "collect garbage＝ごみを集める", "意味|ペットボトルがへる → {{ごみ}}の収集費がへる。"),
    T("follow", 2, "ク", "f", ["follow"], "follow an example＝手本にならう", "熟語|{{follow this example}}＝この例にならう。", "形|plan to の後は{{原形}}。"),
  ], 5),
  // ===== 立教大 第5問（適語記述）2027-01-01：題を6つにした（書き下ろし。村・市・人物は架空） =====
  sec("rikkyo-eigo:5", "fill-bus", V, "適語記述（走る図書館）", en(
    `In a mountain village where the nearest bookstore is two hours （ア）a________, a small bus arrives on the first Tuesday of every month. It is a library on wheels, and it carries about two thousand books. The children （イ）w________ in line for it long before it comes. Each person may （ウ）b________ up to five books and keep them until the next visit. The driver, who is also the librarian, remembers what each reader likes and often （エ）r________ a new title. Older people who cannot walk far are not forgotten: the bus stops in （オ）f________ of their houses. Running the service costs the town a great deal of money, and some people say it should be （カ）r________ by electronic books. But the mayor points out that many of the villagers are not used to reading words on a glass （キ）s________, and that the bus also gives neighbors a chance to （ク）m________ and talk.`, "A Library on Wheels"), [
    T("away", 1, "ア", "a", ["away"], "two hours away＝2時間はなれた所に", "意味|きょり・時間＋{{away}}＝それだけはなれて。"),
    T("wait", 1, "イ", "w", ["wait"], "wait in line＝列に並んで待つ", "熟語|{{wait in line}} for ～。", "形|主語 The children は複数、現在形。"),
    T("borrow", 1, "ウ", "b", ["borrow"], "borrow＝（無料で）借りる", "形|may の後は{{原形}}。", "意味|5冊まで{{借りて}}、次の回まで持っていられる。"),
    T("recommends", 2, "エ", "r", ["recommends"], "三人称単数の -s をわすれない", "形|主語 The driver は{{単数}}。remembers と並ぶ現在形。", "意味|新しい本を{{すすめる}}。"),
    T("front", 1, "オ", "f", ["front"], "in front of＝～の前に", "熟語|{{in front of}} their houses＝家の前に。"),
    T("replaced", 2, "カ", "r", ["replaced"], "be replaced by＝～に取りかえられる", "形|should be の後は{{過去分詞}}。", "意味|電子の本に{{取りかえる}}。"),
    T("screen", 2, "キ", "s", ["screen"], "read on a screen＝画面で読む", "意味|電子の本を読む、ガラスの{{画面}}。"),
    T("meet", 1, "ク", "m", ["meet"], "a chance to do＝～する機会", "形|to の後は{{原形}}。", "意味|近所の人が{{会って}}話す。"),
  ], 5),
  sec("rikkyo-eigo:5", "fill-market", V, "適語記述（金曜の夜の市）", en(
    `Every Friday evening, the open space behind the city hall turns （ア）i________ a market. About fifty stalls sell vegetables, bread, and hot food, and the smell of grilled fish （イ）f________ the air. The market began five years ago, when a group of young farmers were looking for a way to sell their products （ウ）d________ to customers, without going through large stores. At first, only a few people came, and the farmers thought of （エ）q________. Then a local radio station introduced the market, and the number of visitors （オ）d________ in a single month. Today the market is so popular that it is hard to find a place to （カ）p________ a bicycle nearby. The city does not charge the farmers any rent. In （キ）r________, they give the vegetables they could not sell to a group that cooks meals for elderly people living （ク）a________.`, "The Friday Night Market"), [
    T("into", 1, "ア", "i", ["into"], "turn into＝～に変わる", "熟語|{{turn into}} a market＝市場に変わる。"),
    T("fills", 2, "イ", "f", ["fills"], "fill the air＝あたりに満ちる", "形|主語 the smell は{{単数}}、現在形。", "意味|においが空気を{{満たす}}。"),
    T("directly", 2, "ウ", "d", ["directly"], "sell directly to＝～に直接売る", "意味|大きな店を通さずに＝{{直接}}。", "形|動詞 sell を説明する{{副詞}}。"),
    T("quitting", 2, "エ", "q", ["quitting"], "think of -ing＝～しようかと考える", "形|前置詞 of の後は{{動名詞}}。", "意味|客が少ない → {{やめる}}ことを考えた。"),
    T("doubled", 2, "オ", "d", ["doubled"], "double＝2倍になる", "意味|ラジオで紹介 → 客が{{2倍に}}。次の文の so popular と合う。", "形|introduced と並ぶ{{過去形}}。"),
    T("park", 1, "カ", "p", ["park", "put"], "a place to park＝とめる場所", "形|to の後は{{原形}}。", "意味|自転車を{{とめる}}場所。"),
    T("return", 2, "キ", "r", ["return"], "in return＝お返しに", "熟語|{{In return}}＝そのお返しに。場所代をとらない代わり。"),
    T("alone", 1, "ク", "a", ["alone"], "live alone＝ひとりで暮らす", "意味|{{ひとりで}}暮らす高齢の人。"),
  ], 5),
  // ===== 中央大 第3問 =====
  sec("chuo-eigo:3", "poly-4", V, "多義語の空所補充（4）", [{ kind: "text", body: "各組の(a)(b)には、同じ綴りの語が入る（意味や品詞はちがってよい）。" }], [
    C("charge", 2, V, "(a) There is no (　) for using this room.\n(b) My sister is in (　) of the project.", ["charge", "price", "cost", "control"], ["正解。(a) 料金、(b) in charge of ～＝～を担当して。", "(b) が成り立たない。", "(b) が成り立たない。", "(a) が成り立たない。"], "charge＝料金／in charge of＝担当して", "(a)|{{料金}}。", "(b)|{{in charge of}}。"),
    C("order", 1, V, "(a) The elevator is out of (　).\n(b) Are you ready to (　)? The soup here is very good.", ["order", "use", "work", "choose"], ["正解。(a) out of order＝故障して、(b) 注文する。", "(b) が成り立たない。", "(b) が成り立たない。", "(a) が成り立たない。"], "out of order＝故障中／order＝注文する", "(a)|{{out of order}}。", "(b)|{{注文する}}。"),
    C("right", 1, V, "(a) Everyone has the (　) to speak freely.\n(b) Turn (　) at the next corner.", ["right", "chance", "left", "power"], ["正解。(a) 権利、(b) 右に。", "(b) が成り立たない。", "(a) が成り立たない。", "(b) が成り立たない。"], "right＝権利／右に", "(a)|{{権利}}。", "(b)|{{右に}}。"),
    C("present", 2, V, "(a) At (　), we have no plans to move.\n(b) She will (　) her report to the class tomorrow.", ["present", "last", "show", "once"], ["正解。(a) at present＝今のところ、(b) 発表する。", "(b) が成り立たない。", "(a) が成り立たない。", "(b) が成り立たない。"], "at present＝今のところ／present＝発表する", "(a)|{{at present}}。", "(b)|動詞の present＝{{発表する}}。"),
    C("mean", 2, V, "(a) I didn't (　) to hurt your feelings.\n(b) Don't be so (　) to your little brother.", ["mean", "want", "kind", "intend"], ["正解。(a) mean to V＝～するつもりである、(b) 意地の悪い。", "(b) が成り立たない。", "(a) が成り立たない。", "(b) が成り立たない。"], "mean to V＝～するつもり／mean＝意地悪な", "(a)|{{mean to V}}。", "(b)|形容詞の mean＝{{意地悪な}}。"),
    C("subject", 2, V, "(a) What is your favorite (　) at school?\n(b) The schedule is (　) to change without notice.", ["subject", "lesson", "open", "likely"], ["正解。(a) 教科、(b) be subject to ～＝～することがある。", "(b) が成り立たない。", "(a) が成り立たない。", "(a) が成り立たない。"], "subject＝教科／be subject to＝～を受けやすい", "(a)|{{教科}}。", "(b)|{{be subject to change}}＝変わることがある。"),
    C("last", 2, V, "(a) The meeting will (　) for two hours.\n(b) He is the (　) person to tell a lie.", ["last", "continue", "first", "take"], ["正解。(a) 続く、(b) the last person to V＝最も～しそうにない人。", "(b) が成り立たない。", "(a) が成り立たない。", "(b) が成り立たない。"], "last＝続く／the last ～ to V＝決して～しない", "(a)|動詞の last＝{{続く}}。", "(b)|{{the last person to V}}。"),
  ], 4),
  // ===== 早稲田大 第3問（文の補充） =====
  sec("waseda-eigo:3", "bridge", R, "橋を守る人たち", en(
    `When a bridge falls down, it is on the front page of every newspaper. When a bridge stands for another year, nobody writes a word about it. [ A ] As a result, politicians are often more eager to build new bridges than to repair old ones.

This is a costly habit. Steel that is painted regularly can last for more than a century, but steel that is left alone begins to rust within a few years. [ B ] Engineers like to say that one coin spent on care today saves five coins spent on repair tomorrow.

Part of the difficulty is that good maintenance is invisible. A driver who crosses a bridge every morning sees no difference between one that was checked last week and one that has not been checked for ten years. [ C ] By the time a problem can be seen from the road, it is usually too late for a cheap solution.

One town has tried an unusual way of dealing with this. Every spring, it invites residents to help wash its smaller bridges. [ D ] They scrub off the salt and mud that winter has left behind, and an engineer walks with them, pointing out cracks and explaining what they mean. The work itself saves only a little money. [ E ] People who have cleaned a bridge with their own hands tend to notice when something is wrong, and they call the town office.

The mayor admits that the idea was laughed at in the beginning. [ F ] Last year, a ten-year-old girl reported a loose bolt that the official inspection had missed. A new sign now stands beside that bridge. It does not give the name of the mayor who built it, as such signs usually do. [ G ]`, "The People Who Wash Bridges", [["maintenance", "手入れ・維持"], ["bolt", "ボルト"], ["inspection", "点検"]]), ([
      ["a", 2, "A", ["Success, in this field, is silence.", "The engineer was not surprised by the news.", "They bring brushes, buckets, and packed lunches.", "Newspapers are read by fewer people every year."], ["正解。「立ち続けても、だれも書かない」をまとめ、次の As a result につながる。", "engineer がまだ出ていない。", "住民の話は第4段落。", "新聞の読者の数の話ではない。"], "前の2文のまとめになる文", "直前|立っていても{{記事にならない}}。", "まとめ|うまくいくと{{何も起こらない}}。"],
      ["b", 2, "B", ["Once that happens, the cost of fixing it rises quickly.", "Success, in this field, is silence.", "The real benefit lies elsewhere.", "Paint is available in many different colors."], ["正解。that は「さび始めること」。次の1枚と5枚のたとえにつながる。", "記事にならない話は第1段落。", "利点の話は第4段落。", "色の話ではない。"], "that が指すものが直前にあるか", "直前|{{さび始める}}。", "直後|今の1枚が、あとの{{5枚}}を救う。"],
      ["c", 2, "C", ["The danger grows quietly, out of sight.", "It gives the name of the girl.", "They bring brushes, buckets, and packed lunches.", "Most drivers prefer trains to cars."], ["正解。見た目ではわからない → 道から見えるころにはおそい。", "女の子はまだ出ていない。", "They が指す住民がまだ出ていない。", "本文の話題ではない。"], "「見えない」と「見えるころには」をつなぐ", "直前|{{ちがいが見えない}}。", "直後|{{見えるころには}}おそい。"],
      ["d", 1, "D", ["They bring brushes, buckets, and packed lunches.", "The danger grows quietly, out of sight.", "Once that happens, the cost of fixing it rises quickly.", "None of them had ever seen a bridge before."], ["正解。They＝住民。直後の They scrub off … と道具がつながる。", "住民の活動の話に合わない。", "that が指すものがない。", "本文と食いちがう。"], "They＝residents、道具 → 作業の順", "直前|{{residents}} を招く。", "直後|塩や泥を{{こすり落とす}}。"],
      ["e", 2, "E", ["The real benefit lies elsewhere.", "Success, in this field, is silence.", "Nobody is laughing now.", "The town therefore stopped inviting them."], ["正解。「節約はわずか」→「本当の利点は別にある」→ 住民が異変に気づく。", "第1段落のまとめの文。", "笑われた話は次の段落。", "続けている活動なので合わない。"], "only a little money の次に「ほんとうは」", "直前|節約は{{少しだけ}}。", "直後|住民が{{気づく}}ようになる。"],
      ["f", 1, "F", ["Nobody is laughing now.", "The real benefit lies elsewhere.", "Once that happens, the cost of fixing it rises quickly.", "He has decided to build a larger office."], ["正解。was laughed at in the beginning と対になる。次の例が、その理由。", "利点の話は前の段落。", "that が指すものがない。", "役所の建物の話ではない。"], "in the beginning ↔ now", "直前|{{初めは}}笑われた。", "対比|{{今は}}だれも笑わない。"],
      ["g", 2, "G", ["It gives the name of the girl.", "Nobody is laughing now.", "The real benefit lies elsewhere.", "It tells drivers how far it is to the next town."], ["正解。not the name of the mayor … の次に、代わりにだれの名前かを述べる。", "前の空所の文。", "利点の話ではない。", "名前の話とつながらない。"], "It does not ～. のあとは「代わりに何を」", "直前|{{市長の名前}}ではない。", "結び|{{女の子の名前}}。"],
    ] as [string, D, string, string[], string[], string, ...string[]][]).map(([id, d, no, opts, why, point, ...how]) => C(id, d, R, `空所［ ${no} ］に入る最も適切な文を選べ。`, opts, why, point, ...how)), 5),
  // ===== 早稲田大 第3問（文の補充）2027-01-01：題を6つにした（書き下ろし。店・人物・できごとは架空） =====
  sec("waseda-eigo:3", "bakery", R, "売り切れたら閉めるパン屋", en(
    `Most shops hate to disappoint a customer. A baker who runs out of bread at three in the afternoon has, according to common sense, made a mistake. [ A ] One small bakery in my town does exactly the opposite, and it has done so for twenty years.

The owner bakes two hundred loaves each morning and not one more. When they are gone, she turns the sign on the door and goes home. [ B ] In summer it may be as early as noon.

Her reasons are partly practical. Bread that is not sold must be thrown away or sold cheaply the next day, and either choice costs money. [ C ] She would rather lose a sale than sell something she is not proud of.

But there is a second effect, which she says she did not plan. [ D ] They know that if they wait until evening, the shelves will be bare. A loaf that might not be there tomorrow seems more valuable than one that is always available.

Not everyone approves. A man who drove across town last month and found the door locked wrote an angry letter to the local newspaper. [ E ] The owner's reply was printed the following week. She apologized for his wasted trip, but she did not promise to change.

"I could bake three hundred loaves," she wrote. "I would have to start at two in the morning instead of four, and hire someone I cannot afford. [ F ] I do not think that would be a better bakery. I think it would only be a bigger one."

The man, it is said, now comes on Saturdays at eight. [ G ]`, "Selling Out on Purpose", [["loaf", "（パンの）ひとかたまり。複数形は loaves"], ["bare", "からの・何もない"]]), ([
      ["a", 2, "A", ["The sensible thing, we assume, is to bake a little more than you expect to sell.", "Some days that happens at four o'clock.", "Her customers have learned to come early.", "Bread has been eaten in this region for many centuries."], ["正解。「売り切れはまちがい」という常識を言い直し、次の「正反対のことをする店」につながる。", "that が指すものが、まだ出ていない。", "Her が指す店主が、まだ出ていない。", "パンの歴史の話ではない。"], "次の exactly the opposite が受けられる文", "直前|売り切れ＝{{まちがい}}（常識）。", "直後|{{exactly the opposite}} → 多めに焼く、の逆。"],
      ["b", 1, "B", ["Some days that happens at four o'clock.", "Her customers have learned to come early.", "The bread would be made faster and by more tired hands.", "She has never taken a holiday."], ["正解。that は「売り切れて店を閉めること」。次の「夏は正午のことも」と時刻でつながる。", "客の話は第4段落。", "多く焼く場合の話は第6段落。", "休みの話ではない。"], "直後の「夏は正午のことも」と、時刻で並ぶ", "直前|{{売り切れたら}}閉めて帰る。", "直後|夏は{{正午}}のことも。"],
      ["c", 2, "C", ["Day-old bread, moreover, is simply not as good.", "Her customers have learned to come early.", "A shop, he argued, exists to serve its customers, not the other way round.", "Flour has become more expensive every year."], ["正解。moreover で、お金の理由に、味の理由を足している。次の「ほこれない物は売りたくない」につながる。", "客の話は、次の段落の「2つ目の効果」。", "he が指す男性が、まだ出ていない。", "小麦粉の値段の話ではない。"], "moreover（そのうえ）は、理由をもう1つ足す", "理由1|すてる・安く売る → {{お金がかかる}}。", "理由2|前の日のパンは{{おいしくない}}。"],
      ["d", 2, "D", ["Her customers have learned to come early.", "Some days that happens at four o'clock.", "Day-old bread, moreover, is simply not as good.", "The shop has moved three times."], ["正解。次の They は customers。夕方まで待つと棚がからだと知っている。", "閉店の時刻の話は第2段落。", "味の話は前の段落の理由。", "店の移転の話ではない。"], "次の文の They が指す複数の人がいる文", "直後|{{They}} know that if they wait until evening …。", "効果|早く来る → パンが{{より値打ちがある}}ように見える。"],
      ["e", 2, "E", ["A shop, he argued, exists to serve its customers, not the other way round.", "The bread would be made faster and by more tired hands.", "He is usually third in line.", "The newspaper is delivered before six every morning."], ["正解。he は手紙を書いた男性。手紙の中身を述べ、次の「店主の返事」につながる。", "店主の言葉の中の文。", "最後の段落の、その後の話。", "新聞の配達の話ではない。"], "手紙 → その中身 → 返事、の順", "直前|an {{angry letter}}。", "直後|The owner's {{reply}}。"],
      ["f", 3, "F", ["The bread would be made faster and by more tired hands.", "Day-old bread, moreover, is simply not as good.", "Her customers have learned to come early.", "I have always wanted to open a second shop."], ["正解。300個焼くとどうなるかを述べ、次の that（そういう店）につながる。", "売れ残りの話で、多く焼く話の続きにならない。", "店主自身の言葉の中なので、Her は合わない。", "もっと大きくしたいという話と逆。"], "仮定の would が続く文", "直前|2時に始め、人をやとう{{ことになる}}。", "直後|{{that}} would not be a better bakery。"],
      ["g", 1, "G", ["He is usually third in line.", "Some days that happens at four o'clock.", "A shop, he argued, exists to serve its customers, not the other way round.", "He has never eaten bread since."], ["正解。土曜の8時に来るようになった男性の、今のようす。", "閉店の時刻の話は第2段落。", "手紙の中身は第5段落。", "now comes on Saturdays と食いちがう。"], "now comes … のあとに、今のようすを足す", "直前|今は土曜の{{8時}}に来る。", "結び|列の{{3番目}}。"],
    ] as [string, D, string, string[], string[], string, ...string[]][]).map(([id, d, no, opts, why, point, ...how]) => C(id, d, R, `空所［ ${no} ］に入る最も適切な文を選べ。`, opts, why, point, ...how)), 5),
  sec("waseda-eigo:3", "route", R, "近道が教えてくれないこと", en(
    `My grandfather drove a delivery truck in the same city for forty years. He never owned a map, and he distrusted the navigation system that my father installed for him. [ A ] He simply preferred to ask the city itself.

When I rode with him as a child, I noticed that he rarely took the shortest way. He would turn down a narrow street to see whether the fish shop had opened yet, or pass the school to learn whether classes had finished. [ B ] A crowd outside the fish shop meant that the market road would be busy; children on the pavement meant that he should avoid the bridge for the next twenty minutes.

A navigation system knows far more than he did. It can see traffic in every part of the city at once, and it corrects itself every few seconds. [ C ] On an ordinary day, it would have beaten him easily.

But the system answers only the question it is asked. It tells the driver how to reach a place quickly. [ D ] My grandfather, wandering past the fish shop, was asking a different question: what is this city doing today?

The difference showed on unusual days. Once, a water pipe burst under a main road before dawn. [ E ] My grandfather had already noticed, on his way to work, that the baker on that street was sweeping water from his doorstep, and he planned his whole morning around it.

I do not want to be sentimental about this. He also got lost in new suburbs, and he refused to believe that a road he had used for decades was now one-way. [ F ] Knowledge that is built slowly is also slow to change.

Still, when I use my phone to cross a city I have lived in for ten years and realize that I could not draw a map of it, I think of him. [ G ]`, "What the Shortcut Leaves Out", [["pavement", "歩道"], ["sentimental", "感傷的な"]]), ([
      ["a", 2, "A", ["It was not that he thought the machine was wrong.", "No human memory can compete with that.", "He was fined twice for that.", "The truck was painted green."], ["正解。It was not that ～. He simply …（～というわけではない。ただ…）と、次の文と組になる。", "that が指す機械の力の説明が、まだ出ていない。", "that が指すできごとが、まだ出ていない。", "トラックの色の話ではない。"], "It was not that ～. … simply ～. の組", "直前|機械を{{信用しなかった}}。", "直後|He {{simply}} preferred to ask the city itself。"],
      ["b", 2, "B", ["Each of these small signs told him something about the roads ahead.", "It says nothing about what lies on either side of the route.", "No human memory can compete with that.", "He always stopped to buy fish for dinner."], ["正解。these small signs＝魚屋・学校のようす。次の文が、その読み取り方の例。", "It が指す機械の話は、あとの段落。", "that が指すものがない。", "魚を買う話ではなく、ようすを見る話。"], "these が指す例が直前にあり、直後がその説明", "直前|魚屋が開いたか・授業が終わったか。", "直後|人だかり → {{市場の道がこむ}}。"],
      ["c", 1, "C", ["No human memory can compete with that.", "He was fined twice for that.", "Each of these small signs told him something about the roads ahead.", "It was invented in the last century."], ["正解。that＝町じゅうを一度に見て、数秒ごとに直す力。次の「ふつうの日なら、たやすく勝っただろう」につながる。", "罰金の話は第6段落。", "祖父の読み取りの話は前の段落。", "発明の時期の話ではない。"], "that が、直前の機械の力を指す", "直前|町じゅうを{{一度に}}見る・{{数秒ごと}}に直す。", "直後|would have {{beaten him easily}}。"],
      ["d", 3, "D", ["It says nothing about what lies on either side of the route.", "No human memory can compete with that.", "For the first hour, no system knew, because no cars had yet been delayed.", "It can also play music."], ["正解。「速く着く道は教える」の次に、「道の両側のことは何も言わない」と限界を述べ、祖父の「別の問い」につながる。", "機械をほめる文で、But で始まるこの段落に合わない。", "水道管のできごとは、次の段落。", "音楽の話ではない。"], "It tells ～. It says nothing about ～. の対", "できる|{{how to reach a place quickly}}。", "できない|道の{{両側}}のこと → 祖父の問いへ。"],
      ["e", 3, "E", ["For the first hour, no system knew, because no cars had yet been delayed.", "It says nothing about what lies on either side of the route.", "He was fined twice for that.", "The pipe had been laid fifty years earlier."], ["正解。夜明け前に水道管がこわれた直後は、まだ車のおくれがなく、機械にはわからなかった。次の「祖父はもう気づいていた」と対になる。", "一般的な限界の話で、できごとの流れに入らない。", "罰金の話は第6段落。", "水道管の古さの話ではない。"], "no system knew ↔ 祖父は already noticed", "直前|水道管が{{夜明け前}}にこわれた。", "直後|祖父は{{もう気づいていた}}。"],
      ["f", 2, "F", ["He was fined twice for that.", "No human memory can compete with that.", "Each of these small signs told him something about the roads ahead.", "He sold the truck the following year."], ["正解。that＝一方通行になったと信じなかったこと。次の「ゆっくり作られた知識は、変わるのもおそい」につながる。", "機械の力の話は第3段落。", "祖父のよい面の話で、弱点を述べるこの段落に合わない。", "トラックを売る話ではない。"], "that が、直前の「信じなかったこと」を指す", "直前|一方通行だと{{信じなかった}}。", "直後|知識は{{変わるのもおそい}}。"],
      ["g", 2, "G", ["I arrive on time, and I have seen nothing.", "He was fined twice for that.", "It says nothing about what lies on either side of the route.", "I have never been late for work."], ["正解。10年住んだ町の地図もかけない自分。時間どおりに着くが、何も見ていない、と結ぶ。", "祖父の罰金の話は前の段落。", "機械の説明で、筆者自身の結びにならない。", "おくれない話だけでは、祖父を思い出す理由にならない。"], "題（近道が教えてくれないこと）に答える結びの文", "直前|地図が{{かけない}}と気づく。", "結び|{{着く}}が、{{何も見ていない}}。"],
    ] as [string, D, string, string[], string[], string, ...string[]][]).map(([id, d, no, opts, why, point, ...how]) => C(id, d, R, `空所［ ${no} ］に入る最も適切な文を選べ。`, opts, why, point, ...how)), 5),
  // ===== 一橋大 第2問（2027-01-02：6回のうちに同じ題がもう一度出ないように、2つ足す。どちらも書き下ろし。人物・工場は架空で、事実はふくまない） =====
  sec("hitotsubashi-eigo:2", "draft", R, "二度めの下書き", en(
    `Many people who dislike writing believe that good writers get their sentences right the first time. They imagine a novelist sitting down at a desk and simply letting the finished page pour out. Nothing could be further from the truth. Almost everything worth reading has been written at least twice, and the second version differs from the first in more than spelling and commas. The two are addressed to different people.

A first draft is a conversation with oneself. While we write it, we are finding out what we think, and so the page is full of things [ 1 ] only we can follow: steps that are missing because they seemed obvious, words that mean something special to us, examples that are vivid only because we were there. None of this is a fault. It is simply what thinking looks like before it has been tidied up. The trouble begins when we hand such a page to someone else and are surprised that they do not understand it.

The second draft begins with a small act of imagination. We read what we have written [ 2 ] we were a stranger: intelligent, willing, but knowing nothing of what was in our head. At once the gaps appear. Here a term is used before it has been explained; there an argument jumps from the second step to the fifth. {{The writer's task is no longer to discover but to guide}}, and guiding requires a kind of modesty. We must accept that what is clear to us is not, for that reason alone, clear to anyone else.

This is harder than it sounds, because knowledge cannot easily be forgotten on purpose. Once we understand something, it is difficult to remember [ 3 ] it was like not to understand it. A teacher who has taught the same lesson for twenty years may honestly be unable to see why a beginner is confused. The only reliable cure is time. A draft that is put away for a week comes back half unfamiliar, and its weak points, which were invisible on the day it was written, now stand [ 4 ] as clearly as someone else's would.

Seen in this way, rewriting is not a punishment for having written badly. {{(ア) It is the stage at which a piece of writing stops belonging to its author and starts belonging to its reader.}} Those who skip it have not saved time. They have only passed the work on to the reader, who must now do the rewriting alone, and who, unlike the author, cannot ask what was meant.`, "The Second Draft", [["draft", "下書き"], ["modesty", "ひかえめな態度"]]), [
    C("b1", 1, KD, "空所［ 1 ］に入る最も適切なものを選べ。", ["that", "what", "where", "whose"], ["正解。先行詞 things を受け、follow の目的語になる関係代名詞。", "what は、先行詞をとらない。", "後ろに follow の目的語がないので、関係副詞は入らない。", "whose のあとには、名詞が必要。"], "先行詞＋that＋目的語のない文", "先行詞|{{things}}。", "後ろ|only we can follow（{{目的語}}がない）。"),
    C("b2", 2, SZ, "空所［ 2 ］に入る最も適切なものを選べ。", ["as if", "even if", "unless", "so that"], ["正解。「まるで、知らない人であるかのように」読む。were は仮定法。", "「たとえ知らない人だとしても」では、前の文とつながらない。", "「知らない人でないかぎり」では、意味が通らない。", "「知らない人になるように」では、were と合わない。"], "as if S were ～＝まるで～であるかのように", "前|a small act of {{imagination}}（想像）。", "形|as if we {{were}} a stranger。"),
    C("b3", 2, KD, "空所［ 3 ］に入る最も適切なものを選べ。", ["what", "how", "which", "that"], ["正解。what it was like ～＝～がどんなふうだったか。like の目的語になる。", "how のときは、like をつけない（how it was）。", "which は、選ぶもとになる先行詞がない。", "that では、like の目的語がなくなる。"], "what S is like＝S がどんなふうか", "形|{{what}} it was {{like}} not to understand it。", "注意|how と like は、いっしょに使わない。"),
    C("b4", 2, J, "空所［ 4 ］に入る最も適切なものを選べ。", ["out", "by", "for", "up"], ["正解。stand out＝目立つ。書いた日には見えなかった弱い所が、はっきり見える。", "stand by は「そばにいる・待機する」。", "stand for は「～を表す」で、あとに目的語が必要。", "stand up は「立ち上がる」。"], "stand out＝目立つ", "前|invisible（{{見えなかった}}）。", "今|{{はっきり}}見える → stand out。"),
    C("guide", 2, R, "下線部 The writer's task is no longer to discover but to guide の意味に最も近いものを選べ。", ["The writer must now lead a reader through ideas that the writer already has.", "The writer must now find ideas that nobody has ever had before.", "The writer must now ask the reader what to write next.", "The writer must now stop writing and begin to travel."], ["正解。考えを見つける段階は終わり、読み手を案内する段階になる。", "見つけるのは、最初の下書きの仕事。", "読み手にたずねる話ではない。", "旅の話ではない。guide は、たとえ。"], "no longer A but B＝もう A ではなく B", "最初の下書き|考えを{{見つける}}。", "二度め|読み手を{{案内する}}。"),
    C("self", 2, R, "第2段落によると、最初の下書きに、書いた本人にしかわからないことが多いのはなぜか。", ["Because it is written while the writer is still finding out what he or she thinks.", "Because the writer wants to hide the main point from other people.", "Because first drafts are usually written in a great hurry.", "Because most readers are not intelligent enough to follow it."], ["正解。we are finding out what we think, and so … とある。", "かくそうとしている、とは述べていない。", "急いで書くから、とは述べていない。", "読み手は intelligent だと想定している（第3段落）。"], "and so の前が理由", "理由|書きながら、考えを{{見つけている}}。", "結果|自分にしか{{わからない}}ことが多い。"),
    C("time", 2, R, "第4段落で、筆者が、下書きをしばらく置いておくことをすすめる理由として正しいものを選べ。", ["時間がたつと、自分の文章を他人の文章のように読めて、弱い所が見えるようになるから。", "時間がたつと、書いた内容をすっかり忘れて、最初から書き直せるから。", "時間がたつと、読み手のほうが知識をふやして、わかってくれるようになるから。", "時間がたつと、20年の経験がある先生が、かわりに直してくれるから。"], ["正解。comes back half unfamiliar／as clearly as someone else's would。", "「半分」見知らぬものになる、とあるだけで、すっかり忘れるのではない。", "読み手が変わる、とは述べていない。", "先生は、わからなくなる側の例として出てくる。"], "The only reliable cure is time. のあとを読む", "時間|1週間{{置く}}。", "結果|{{他人の文章}}のように、弱い所が見える。"),
    C("reader", 3, R, "下線部(ア)の内容に最も近いものを選べ。", ["In rewriting, the author changes the text so that it serves the reader rather than the author.", "In rewriting, the author gives up the right to be paid for the text.", "Rewriting is needed only when a first draft is full of spelling mistakes.", "A text should be rewritten by its readers, not by its author."], ["正解。自分のための文章から、読み手のための文章になる。", "お金や権利の話ではない。belong は、たとえ。", "つづりや句読点だけのちがいではない、とある（第1段落）。", "読み手に書き直しをさせるのは、よくない例として最後に出てくる。"], "「作者のもの」から「読み手のもの」へ", "最初の下書き|{{自分}}との会話。", "書き直し|{{読み手}}のための文章にする。"),
  ], 7),
  sec("hitotsubashi-eigo:2", "manual", R, "手引きに書けないこと", en(
    `When Mr. Ito retired from the small factory where he had worked for forty years, the owner asked him to write down everything he knew about the old cutting machine. He did his best. He produced eleven pages, with diagrams, and handed them over on his last day. Within a month the machine was turning out parts that had to be thrown away, and nobody could say why. The young man who had replaced him had followed every page.

What the manual left out was not a secret. Mr. Ito had simply never known that he knew it. Over the years he had learned to hear a slight change in the sound of the motor a few seconds before the blade began to slip, and to slow the machine [ 1 ] thinking. Asked about it later, he was puzzled. He had not mentioned it [ 2 ] it had never occurred to him that it was something a person could fail to do.

A great deal of skill is of this kind. We can recognize a friend's face in a crowd but cannot say how we do it. A cook knows when the oil is hot enough, and an experienced nurse may sense that a patient "does not look right" before any instrument shows it. {{Such knowledge lives in the hands and the eyes rather than in sentences}}, and it resists being written down, not because its owners are unwilling to share it but because they have no words [ 3 ] to put it.

How, then, is it passed on? The old answer was apprenticeship. A beginner stood beside a master for years, first watching, then doing the easy parts, then being corrected, often by nothing more than a hand placed over a hand. It was slow and it was expensive, which is [ 4 ] modern organizations prefer manuals, courses and videos. These are excellent for what can be said. They are silent about the rest, and the rest is often the part that matters when something goes wrong.

The factory, in the end, telephoned Mr. Ito. He came in two mornings a week for three months and stood beside the young man, saying very little. By spring the machine was running well again. {{(ア) The eleven pages are still in the office drawer, correct in every detail and of almost no use to anyone.}} What the owner had wanted was to keep the knowledge and let the man go. He discovered that, for some kinds of knowledge, the two cannot be separated so easily.`, "What the Manual Leaves Out", [["blade", "刃"], ["apprenticeship", "親方のそばで働きながら習うこと"]]), [
    C("b1", 1, "h-eng-gram-zenchishi", "空所［ 1 ］に入る最も適切なものを選べ。", ["without", "despite", "except", "unless"], ["正解。without thinking＝考えずに、ひとりでに。", "「考えているにもかかわらず」では、意味が通らない。", "「考えることをのぞいて」では、意味が通らない。", "unless は接続詞で、あとに S V が必要。"], "without ～ing＝～せずに", "前の文|自分が知っていると、{{知らなかった}}。", "だから|{{考えずに}}、機械をおそくしていた。"),
    C("b2", 1, SZ, "空所［ 2 ］に入る最も適切なものを選べ。", ["because", "although", "unless", "until"], ["正解。書かなかった理由を述べている。", "「～だけれども」では、理由にならない。", "「～でないかぎり」では、意味が通らない。", "「～するまで」では、never と合わない。"], "書かなかった「理由」が続く", "結果|手引きに{{書かなかった}}。", "理由|できない人がいるとは、{{思いもしなかった}}。"),
    C("b3", 3, KD, "空所［ 3 ］に入る最も適切なものを選べ。", ["in which", "which", "in what", "where"], ["正解。put it in words（ことばにする）がもと。words in which to put it＝それを入れることば。", "in がないと、put it のあとにつながらない。", "what は、先行詞 words のあとに使えない。", "words は場所ではない。"], "名詞＋前置詞＋which＋to do", "もとの形|put it {{in words}}。", "関係詞|words {{in which}} to put it。"),
    C("b4", 2, KF, "空所［ 4 ］に入る最も適切なものを選べ。", ["why", "because", "how", "what"], ["正解。おそくて高い「だから」、手引きのほうが好まれる。which is why ～＝そういうわけで～。", "which is because ～ だと、原因と結果が逆になる。", "方法の話ではない。", "what では、後ろの文とつながらない。"], "which is why ～＝そういうわけで～", "原因|{{おそい・高い}}。", "結果|手引き・講習・動画が{{好まれる}}。"),
    C("hands", 2, R, "下線部 Such knowledge lives in the hands and the eyes rather than in sentences の意味に最も近いものを選べ。", ["This kind of knowledge shows in what people do, and is hard to express in words.", "This kind of knowledge is written in books that only experts can read.", "This kind of knowledge is lost when people injure their hands or eyes.", "This kind of knowledge is learned by reading sentences aloud."], ["正解。することの中にあって、文にはしにくい知識。", "本に書かれている、という話ではない。", "けがの話ではない。", "文を読んで身につく、という話とは逆。"], "A rather than B＝B よりむしろ A", "ある場所|{{手と目}}（することの中）。", "ない場所|{{文}}（ことば）。"),
    C("unaware", 2, R, "第2段落によると、伊藤さんが、モーターの音のことを手引きに書かなかったのはなぜか。", ["He was not aware that it was something he knew.", "He wanted to keep it secret from the company.", "He had forgotten how to do it himself.", "The owner told him to keep the manual short."], ["正解。had simply never known that he knew it とある。", "秘密ではなかった、とある。", "忘れたのではない。考えずにできていた。", "短くせよ、とは言われていない。"], "never known that he knew it＝知っていると知らなかった", "秘密？|{{not a secret}}。", "理由|自分が知っていることに、{{気づいていなかった}}。"),
    C("limit", 2, R, "第4段落で述べられている、手引きや講習の限界として正しいものを選べ。", ["ことばにできることは伝えられるが、ことばにならない部分は伝えられない。", "作るのにお金と時間がかかりすぎて、小さな工場では使えない。", "若い人は、手引きを最後まで読もうとしない。", "まちがいが多く、書かれたとおりにすると機械がこわれる。"], ["正解。excellent for what can be said／silent about the rest。", "お金と時間がかかるのは、親方のそばで習うほう。", "若い人は、全部のページにしたがった（第1段落）。", "手引きは、細かい所まで正しかった（最終段落）。"], "what can be said ⇔ the rest", "伝えられる|{{ことばにできる}}こと。", "伝えられない|{{残り}}（うまくいかないときに大切な部分）。"),
    C("drawer", 3, R, "下線部(ア)から読み取れることとして最も適切なものを選べ。", ["The manual had no mistakes in it, but the knowledge that was needed was not the kind that can be written down.", "The manual was full of mistakes, so nobody was able to use it.", "The manual was lost, so the factory had to telephone Mr. Ito.", "The manual was so useful that the factory no longer needed Mr. Ito."], ["正解。correct in every detail（正しい）のに of almost no use（役に立たない）。", "細かい所まで正しい、とある。", "引き出しに、今もある。", "役に立たなかったので、伊藤さんを呼んだ。"], "correct なのに of no use、という組み合わせ", "正しさ|{{correct}} in every detail。", "役に立つか|of almost {{no use}}。"),
  ], 7),
  // ===== 大阪大（外国語）第5問 リスニング（2027-01-02：1つ足す。書き下ろし。話し手・森さんは架空） =====
  sec("handai-eigo-gaikokugo:5", "ls-float", L, "リスニング（うくことから教える）", en(
    `〔放送〕Hello, everyone. I teach swimming, but not to children. All of my students are adults, and most of them are over fifty. Today I'd like to tell you what I have learned from them.

When people hear about my class, they usually think that adults must be slow learners. That's not my experience. Adults listen carefully, they practice, and they never miss a lesson. What makes it hard for them is something else. A child who can't swim simply doesn't know how. An adult who can't swim has usually spent forty years being afraid of the water, and fear is much harder to remove than ignorance.

So in the first month, I don't teach swimming at all. Nobody moves their arms, and nobody kicks. We only practice floating. I ask each student to lie back in the shallow end, and I keep one hand under their shoulders. Then, little by little, I take the hand away. Most people go under the first few times. Their bodies become stiff, they lift their heads to look around, and their legs sink. It is hard to float while you are fighting the water.

One of my students was a retired bus driver named Mr. Mori. He was seventy-two. For five weeks he couldn't float for even three seconds. He told me he had driven through snow and heavy traffic for thirty-five years, and that he had never once let go of the wheel. Then one morning, for no clear reason, he let his head rest on the water, his shoulders dropped, and he floated. He stayed there for almost a minute, looking at the ceiling. When he stood up, he didn't say anything about swimming. He said, "So I didn't have to do everything myself."

He learned the strokes in two months after that. They are the easy part. I've come to think that what I really teach is not how to move through the water but how to stop trying to control it.〔/放送〕`, undefined, [["shallow end", "プールの浅いほう"], ["stiff", "かたい"], ["stroke", "泳ぐときの、うでの動かし方"]]), [
    W("l1", 1, L, "話し手は、大人が泳ぎを習うのがむずかしい理由を、何だと考えているか。日本語で説明せよ。", undefined, "大人は覚えがおそいからではなく、長いあいだ水をこわがってきたからで、こわさは、知らないことよりも取りのぞくのがむずかしいから。",
      [["覚えがおそいからではない（よく聞き、練習する）と述べている", 3, ["おそ", "練習", "聞"]], ["長年の、水へのこわさが理由だと述べている", 5, ["こわ", "おそれ", "恐"]]],
      "something else のあと（本当の理由）を聞き取る", "ちがう|覚えが{{おそい}}からではない。", "理由|40年分の、水への{{こわさ}}。"),
    W("l2", 2, L, "最初の1か月、話し手は何を、どのように教えるか。日本語で説明せよ。", undefined, "泳ぎ方は教えず、うくことだけを練習する。プールの浅いほうであお向けになってもらい、肩の下に手をそえて、少しずつその手をはなしていく。",
      [["泳ぎ（手足の動き）は教えず、うく練習だけをすると述べている", 5, ["うく", "浮"]], ["肩の下に手をそえ、少しずつはなすことを述べている", 6, ["手", "肩", "はな"]]],
      "教えないこと（arms・kick）と、教えること（floating）を分けて聞く", "教えない|{{うで}}も{{足}}も動かさない。", "教える|{{うく}}こと。手を少しずつ{{はなす}}。"),
    W("l3", 2, L, "森さんは、なぜ、なかなかうくことができなかったと考えられるか。本人の話をもとに、日本語で説明せよ。", undefined, "35年間、雪や混雑の中でも、ハンドルから一度も手をはなさずにバスを運転してきた人で、何でも自分で制御しようとして体に力が入り、水に身をまかせることができなかったから。",
      [["35年間バスを運転し、ハンドルをはなさなかったことを述べている", 5, ["ハンドル", "運転"]], ["力が入る・水にまかせられない、という点を述べている", 6, ["力", "まかせ", "かた", "制御", "コントロール"]]],
      "never once let go of the wheel が手がかり", "本人の話|{{ハンドル}}を一度もはなさなかった。", "水の中|力が入ると、{{うけない}}。"),
    W("l4", 3, L, "話し手は、自分が本当に教えているものは何だと考えるようになったか。森さんのことばにもふれて、日本語で説明せよ。", undefined, "水の中の進み方ではなく、水を思いどおりにしようとするのをやめること。森さんが、ういたあとに「全部を自分でやらなくてもよかったのだ」と言ったように、まかせることを教えている。",
      [["進み方（泳ぎ方）ではない、と述べている", 3, ["泳ぎ方", "進み方", "動き"]], ["思いどおりにしようとするのをやめる・まかせることだと述べている", 5, ["やめ", "まかせ", "力をぬ"]], ["森さんのことば（全部を自分でやらなくてよかった）にふれている", 3, ["全部", "自分で"]]],
      "not A but B の B が答え", "A|水の中の{{進み方}}。", "B|水を{{制御しようとするのをやめる}}こと。"),
  ], undefined, "C"),
];

export const eigoTasu2 = (key: string) => POOL.filter((p) => p.tag.startsWith(`${key}:`));
