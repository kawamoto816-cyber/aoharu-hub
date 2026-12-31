import type { UnivExam } from "./types";
import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { pickUniv } from "./kankan-eigo-kit";
import { TALK_2 } from "./kankan-eigo-talk-2";
import { READ } from "./kankan-eigo-read";
import { READ_2 } from "./kankan-eigo-read-2";
import { NARABE, TALK } from "./kankan-eigo-talk";

// 関西大学型 英語（関関同立）。一般入試（全学日程・3教科型）の傾向を参考にした練習用の形式。
// 参考にした公式の情報:
//   https://www.nyusi.kansai-u.ac.jp/admission/general/  （2027年度 一般入試の日程：全学日程1 2/1〜2/3、学部独自日程 2/4、全学日程2 2/5〜2/7）
//   https://www.nyusi.kansai-u.ac.jp/lp-admission/about/  （基礎・基本レベルが中心。日程・学部による出題形式や難易度の差はないという説明）
// 確かめた（2026-12-29、2027年度の入学試験要項を画面で読んだ）: 本番は90分・200点。
// https://www.nyusi.kansai-u.ac.jp/pdf/admission/general-common/yoko_set_2027.pdf
// 確かめられなかったこと（目安として書く）: 大問の数・解答方式。
// この模試は 大問4題（会話文・文章の並べかえ・空所補充と内容の長文・下線部と内容の長文）にした。英文・設問はすべてこの模試のための書き下ろし（人物の入った話は架空）。

const K = "kansai-eigo";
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

/** 段落の並べかえ：from の次に来る段落をえらぶ（選択肢は記号の順のまま） */
function nx(id: string, d: 1 | 2 | 3, from: string, letters: string[], answer: string, why: Record<string, string>, point: string, st: St): Question {
  return ch(
    id, d, CHO, 60, `段落 ${from} の次に来るものを選べ。`,
    letters.map((l) => (l === "×" ? "この段落が最後である" : l)), letters.indexOf(answer),
    letters.map((l) => (l === answer ? `正しい。${why[l]}` : `誤り。${why[l]}`)), point, st, { think: true, keep: true },
  );
}

const bl = (id: string, d: 1 | 2 | 3, unit: string, no: number, options: string[], why: string[], point: string, st: St) =>
  ch(id, d, unit, 45, `空所（　${no}　）に入る最も適切なものを選べ。`, options, 0, why, point, st);

function P(n: number, id: string, unit: string, title: string, lead: string, ptitle: string, body: string, questions: Question[]): ExamPoolSection {
  return {
    unit,
    tag: `${K}:${n}`,
    section: {
      id: `kde-${id}`,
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

// =====================================================================
// 第1問　会話文（空所補充）
// =====================================================================

const L1 = "次の対話文を読み、空所に入る最も適切なものを選べ。";

const T1: ExamPoolSection[] = [
  P(1, "bike", KAIWA, "こわれた自転車", L1, "At the Bicycle Shop",
    `Haruka, an exchange student, takes her bicycle to a shop near the university.

Haruka: Hello. I bought this bicycle here in April, but the brakes don't work well.
Mr. Reed: Let me have a look. ( 1 )
Haruka: About a week ago. At first it was only a strange noise.
Mr. Reed: I see the problem. This part is worn out and needs to be replaced.
Haruka: Oh dear. ( 2 )
Mr. Reed: Nothing for the part, because it is still under guarantee. You only pay ten dollars for the work.
Haruka: That's a relief. Can you fix it today?
Mr. Reed: ( 3 ) I have to order the part, and it won't arrive until Thursday.
Haruka: But I need it to get to my classes. The bus from my house only comes once an hour.
Mr. Reed: ( 4 ) We have a few old ones that customers can borrow for free.
Haruka: Really? That would be wonderful. I promise to take good care of it.
Mr. Reed: Just remember to lock it. ( 5 )
Haruka: Don't worry. I'll be careful. See you on Thursday.`,
    [
      bl("b1", 1, KAIWA, 1, ["When did you first notice it?", "How long have you lived here?", "Where did you leave it?", "How often do you ride it?"],
        ["正しい。Haruka が「1週間くらい前」と答えている。", "誤り。住んでいる期間なら for ～ の答えになる。", "誤り。場所の答えではない。", "誤り。ひんどの答えではない。"],
        "答えから質問を決める", [["答え", "{{About a week ago}}：過去のある時点。"], ["質問", "いつ気づいたか。次の At first …（はじめは）ともつながる。"]]),
      bl("b2", 1, KAIWA, 2, ["How much will it cost?", "How did it happen?", "Who made this part?", "Which part is it?"],
        ["正しい。Mr. Reed が料金を答えている。", "誤り。原因の答えではない。", "誤り。作った人の答えではない。", "誤り。どの部品かの答えではない。"],
        "Nothing for the part＝部品代は0", [["答え", "Nothing for the part … You only pay {{ten dollars}}。"], ["質問", "いくらかかるか。"]]),
      bl("b3", 2, KAIWA, 3, ["I'm afraid not.", "Yes, right away.", "Not at all.", "It's up to you."],
        ["正しい。部品が木曜まで届かないので、きょうは直せない。", "誤り。「すぐに」はあとの説明と合わない。", "誤り。Not at all. は「どういたしまして・ぜんぜん」。", "誤り。「あなたしだい」は、直せない理由と合わない。"],
        "I'm afraid not.＝残念ながら、できません", [["あとの説明", "部品は木曜まで届かない。"], ["返事", "ていねいな否定 {{I'm afraid not}}。"]]),
      bl("b4", 2, KAIWA, 4, ["Why don't you use one of ours until then?", "Why don't you buy a car instead?", "You should have come earlier.", "You can walk to the bus stop."],
        ["正しい。直後で、無料で借りられる自転車があると言っている。", "誤り。車を買う話ではない。", "誤り。おそいと責める発言は、あとの提案と合わない。", "誤り。Haruka の返事（すばらしい）と合わない。"],
        "ones が何を指すかを見る", [["あとの文", "a few old {{ones}} that customers can borrow＝古い自転車。"], ["つまり", "それまで店のものを使っては、という提案。"]]),
      bl("b5", 3, KAIWA, 5, ["Several bicycles have been stolen around here lately.", "The brakes on it are brand new.", "You can keep it as long as you like.", "We close early on Thursdays."],
        ["正しい。「かぎをかけて」の理由になる。", "誤り。ブレーキが新しいことは、かぎの理由にならない。", "誤り。ずっと持っていてよい話ではない。", "誤り。閉店の時刻は、かぎの理由にならない。"],
        "直前の助言の理由を選ぶ", [["助言", "remember to {{lock}} it。"], ["理由", "近くで自転車がぬすまれている。Haruka の I'll be careful. とも合う。"]]),
    ]),

  P(1, "museum", KAIWA, "美術館へ行く前に", L1, "Before the Museum",
    `Sota and his roommate Ben are talking in their kitchen on Saturday morning.

Ben: Are you doing anything this afternoon?
Sota: ( 1 ) Why do you ask?
Ben: I've got two tickets for the new photography show at the city museum. My sister was going to come, but she caught a cold.
Sota: That's too bad. ( 2 )
Ben: Much better, thanks. She just needs to rest. So, are you interested?
Sota: I'd love to go. I don't know much about photography, though.
Ben: ( 3 ) There's a free audio guide, and it explains everything in simple English.
Sota: That sounds perfect. How do we get there?
Ben: It's twenty minutes on foot, or two stops on the subway.
Sota: ( 4 ) The weather is lovely, and I've been sitting at my desk all week.
Ben: All right. We should leave by one, then. The last entry is at three.
Sota: Let me pay for my ticket, at least.
Ben: ( 5 ) You can buy me a coffee afterward, if you like.`,
    [
      bl("c1", 1, KAIWA, 1, ["Nothing special.", "Yes, every afternoon.", "I did it yesterday.", "Of course you are."],
        ["正しい。予定を聞かれ「とくにない。どうして？」と返している。", "誤り。毎日の習慣を聞かれてはいない。", "誤り。きのうの話ではない。", "誤り。主語が合わない。"],
        "予定を聞かれたときの返事", [["質問", "きょうの午後、何かする？"], ["返事", "{{Nothing special}}. Why do you ask?"]]),
      bl("c2", 2, KAIWA, 2, ["How is she feeling now?", "When will she arrive?", "What does she look like?", "Did she like the show?"],
        ["正しい。Ben が「だいぶよくなった」と答えている。", "誤り。来る時刻の答えではない。", "誤り。見た目の答えではない。", "誤り。まだ行っていない。"],
        "Much better に合う質問", [["答え", "{{Much better}}, thanks."], ["質問", "体の具合を聞いている。"]]),
      bl("c3", 2, KAIWA, 3, ["That doesn't matter.", "That's what I was afraid of.", "Then you can't come in.", "I don't think so, either."],
        ["正しい。無料の音声ガイドがあるので、くわしくなくても大丈夫。", "誤り。「それを心配していた」は、あとの助けになる説明と合わない。", "誤り。入れないという話ではない。", "誤り。意見に反対・同意する場面ではない。"],
        "あとの説明が安心させる内容かを見る", [["あとの説明", "音声ガイドが、やさしい英語で全部説明してくれる。"], ["返事", "{{That doesn't matter}}.（問題ないよ）"]]),
      bl("c4", 2, KAIWA, 4, ["Let's walk, then.", "Let's take the subway.", "Let's go another day.", "Let's call a taxi."],
        ["正しい。天気がよく、1週間ずっとすわっていた、という理由に合う。", "誤り。天気のよさや、すわりつづけたことと合わない。", "誤り。このあと出発の時刻を決めている。", "誤り。タクシーの話は出ていない。"],
        "理由から行き方を決める", [["理由", "天気がよい。ずっと机に向かっていた。"], ["結論", "20分{{歩く}}。"]]),
      bl("c5", 3, KAIWA, 5, ["Don't be silly.", "That's very expensive.", "You owe me two tickets.", "Here is your change."],
        ["正しい。「気にするな」と断り、代わりにコーヒーでいい、と言っている。", "誤り。値段が高いという話は、あとの文と合わない。", "誤り。チケットを2枚返す話ではない。", "誤り。おつりをわたす場面ではない。"],
        "Don't be silly.＝（親しい間で）そんなこと気にしないで", [["申し出", "自分のぶんは払わせて。"], ["返事", "軽く断る → あとでコーヒーをおごって。"]]),
    ]),
];

// =====================================================================
// 第2問　文章の並べかえ
// =====================================================================

const L2 = "次の段落A〜Fは、Aを最初として正しい順に並べると、1つのまとまった文章になる。問いに答えよ。";

const T2: ExamPoolSection[] = [
  P(2, "pencil", CHO, "えんぴつの話", L2, "A–F（順番はばらばら）",
    `[A] People often speak of the "lead" in a pencil, but there is no lead in it at all. The dark material is graphite, a soft form of carbon. How did this mistake come about?

[B] These people had never seen such a material before. Because it was dark and left a gray mark, they supposed that it was a kind of lead, and the name stayed.

[C] This wooden case solved the trouble of dirty hands, but another difficulty remained. Pure graphite was rare, and countries that could not easily get it from England had to find a way of using less.

[D] The answer goes back to the sixteenth century, when a large amount of very pure graphite was found in the north of England. Local farmers are said to have used it to mark their sheep.

[E] In the 1790s a French inventor did exactly that. He mixed powdered graphite with clay and baked it, and found that by changing the amount of clay he could make the line harder or softer. Pencils are still made in much the same way today.

[F] The name was not the only problem, however. A piece of graphite breaks easily and makes the hands dirty, so users began to wrap it in string, and later to put it between pieces of wood.`,
    [
      nx("pa", 1, "A", ["B", "C", "D", "F"], "D", {
        B: "These people が指す人が、A にはまだ出てきていない。",
        C: "This wooden case（この木のケース）が、まだ出てきていない。",
        D: "A の最後の質問 How did this mistake come about? に、The answer goes back to … と答えている。",
        F: "The name の話（なぜ lead と呼ぶようになったか）が、まだすんでいない。",
      }, "質問のあとには答え", [["A の終わり", "How did this mistake come about?"], ["受ける語", "D の {{The answer}} goes back to …。"]]),
      nx("pd", 2, "D", ["B", "C", "E", "F"], "B", {
        B: "These people は D の Local farmers を、such a material は graphite を指す。",
        C: "木のケースはまだ出てきていない。",
        E: "did exactly that（まさにそれをした）の that が、D にはない。",
        F: "The name was not the only problem は、名前の話がすんだあとに来る。",
      }, "These people＝だれかを前にさがす", [["指示語", "{{These people}} ← Local farmers。"], ["内容", "鉛の一種だと思い、その名前が残った → A の質問の答えになる。"]]),
      nx("pf", 2, "F", ["B", "C", "D", "E"], "C", {
        B: "These people had never seen … は、graphite が見つかった D のあと。",
        C: "This wooden case は、F の put it between pieces of wood を受ける。",
        D: "The answer は A の質問への答え。",
        E: "did exactly that の that は「使う量をへらすこと」で、C のあとに来る。",
      }, "This wooden case ← pieces of wood", [["指示語", "{{This wooden case}}：F の「木ではさむ」こと。"], ["つながり", "手がよごれる問題は解決 → でも別の問題が残った。"]]),
      nx("pc", 3, "C", ["B", "D", "E", "×"], "E", {
        B: "These people が指す人は C にいない。",
        D: "The answer は A の質問への答え。",
        E: "that は C の find a way of using less（使う量をへらす方法を見つける）を指す。",
        "×": "C は「へらす方法を見つけなければならなかった」で終わり、その答えが E にある。",
      }, "did exactly that の that をさがす", [["C の終わり", "使う量をへらす方法が必要。"], ["E", "ねん土をまぜた＝{{まさにそれ}}をした。全体は A→D→B→F→C→E。"]]),
      ch("psum", 2, CHO, 70, "並べかえた文章の内容に合うものを選べ。",
        ["Graphite was called lead because people thought that it was a kind of lead.", "Pencils once contained a small amount of real lead.", "Farmers in England invented the wooden pencil to count sheep.", "Adding clay made it impossible to change how hard the line was."], 0,
        ["正しい。they supposed that it was a kind of lead, and the name stayed に合う。", "誤り。この文章では、えんぴつのしんは鉛ではなく graphite。", "誤り。羊に印をつけたのは graphite のかたまりで、木のえんぴつを作った話ではない。", "誤り。逆。ねん土の量で、かたさを変えられた。"],
        "名前の由来は段落 B", [["理由", "暗い色で、灰色のあとが残る → 鉛の一種だと思った。"], ["結果", "名前だけが{{残った}}。"]], { think: true }),
    ]),

  P(2, "umbrella", CHO, "駅のかさ", L2, "A–F（順番はばらばら）",
    `[A] Every rainy season, the small station near my grandmother's house used to collect dozens of forgotten umbrellas. Nobody came back for most of them, and the station master did not know what to do with them.

[B] For the first few days the box was soon empty, and some people told him that he would never see those umbrellas again. He began to think so himself.

[C] One day a high school student who used the station every morning made a suggestion to him. Why not lend them to people who had been caught in the rain?

[D] The reason was simple: people had started to bring in umbrellas that they no longer used at home. "I only wanted to get rid of a few," the station master told my grandmother, laughing. "Now I need a bigger box."

[E] They were wrong. When the rain stopped, the box slowly filled up again, and by the end of the month it held even more umbrellas than at the beginning.

[F] He liked the idea at once. The next week he put the umbrellas in a box by the exit, with a sign that said, "Take one. Bring it back when the sky is blue."`,
    [
      nx("ua", 1, "A", ["B", "C", "E", "F"], "C", {
        B: "the box（その箱）が、まだ出てきていない。",
        C: "him は A の station master、them は忘れ物のかさを指す。困っている → 提案、とつながる。",
        E: "They were wrong. の They が指す人が、まだいない。",
        F: "the idea（その考え）が、まだ出てきていない。",
      }, "困りごと → 提案", [["A の終わり", "駅長は、かさをどうすればよいかわからない。"], ["C", "高校生が {{suggestion}} をした。"]]),
      nx("uc", 1, "C", ["B", "D", "E", "F"], "F", {
        B: "the box は F で初めて出てくる。",
        D: "The reason（その理由）で説明される結果が、まだない。",
        E: "They が指す人が、まだいない。",
        F: "the idea は C の「かさを貸す」という提案を受ける。",
      }, "the idea ← 提案の中身", [["提案", "雨にふられた人に貸しては？"], ["受ける語", "He liked {{the idea}} at once."]]),
      nx("ub", 2, "B", ["C", "D", "E", "F"], "E", {
        C: "提案は、箱を置く前の話。",
        D: "The reason は「かさがふえた」理由で、ふえたという結果（E）のあとに来る。",
        E: "They were wrong. の They は、B の some people を指す。",
        F: "箱を置く話は、B の前。",
      }, "They＝二度ともどらないと言った人たち", [["B", "「もうもどってこない」と言う人がいた。"], ["E", "{{They were wrong}}. → 箱はまたいっぱいになった。"]]),
      nx("ue", 2, "E", ["B", "C", "D", "×"], "D", {
        B: "For the first few days は、箱を置いた直後の話。",
        C: "提案は、箱を置く前の話。",
        D: "The reason は「はじめより多くなった」理由の説明。",
        "×": "なぜふえたのかが、まだ説明されていない。",
      }, "The reason ← おどろく結果", [["結果", "月の終わりには、はじめ{{より多い}}。"], ["理由", "家で使わないかさを持ってきた。全体は A→C→F→B→E→D。"]]),
      ch("usum", 2, CHO, 70, "並べかえた文章の内容に合うものを選べ。",
        ["The number of umbrellas grew because people gave the station ones they did not need.", "The station master thought of the plan by himself.", "Most of the umbrellas in the box were never returned.", "The station master sold the umbrellas to buy a bigger box."], 0,
        ["正しい。people had started to bring in umbrellas that they no longer used に合う。", "誤り。考えたのは高校生。", "誤り。箱はまたいっぱいになった。", "誤り。売った話はない。"],
        "人物と行動を取りちがえない", [["考えた人", "{{高校生}}。"], ["ふえた理由", "使わないかさを、町の人が持ってきた。"]], { think: true }),
    ]),
];

// =====================================================================
// 第3問　長文読解（空所補充・内容理解）
// =====================================================================

const L3 = "次の英文を読み、空所に入る最も適切なものを選べ。また、内容に関する問いに答えよ。";

const T3: ExamPoolSection[] = [
  P(3, "cello", CHO, "43歳のチェロ", L3, "A Beginner at Forty-Three",
    `When I was forty-three, I decided to learn the cello. I had never played any instrument before, and I could not read a note of music. My friends were kind about it, but I could see that they were ( 1 ). "Isn't it a little late?" one of them asked. I told her that in ten years I would be fifty-three ( 2 ) I learned the cello or not.

My teacher was a woman named Mrs. Alvarez, who was twenty years younger than I was. In the first lesson she did not let me play a single tune. ( 3 ), she asked me to sit still, hold the bow, and draw it slowly across one string. The sound that came out was terrible. It was like a door that needed oil. "Good," she said. "Now you know what it sounds like. Do it again."

For the first few months I practiced every evening after dinner, and every evening I was disappointed. I knew exactly how the cello ( 4 ) sound, because I had listened to great players all my life. My ears were forty-three years old, but my hands had just been born. The distance between the two was hard to ( 5 ). I later learned that many adults give up at this stage. Children do not suffer in the same way, because their ears and their hands grow up together.

What saved me was a small notebook. Mrs. Alvarez told me to write down one thing each day that had gone better than the day before. Some days it was ( 6 ) to find anything. But I always wrote something, even if it was only "I remembered to breathe." After half a year, I read the notebook from the beginning and was astonished. Things that had once filled a whole week were now so easy that I did them ( 7 ) thinking.

I am fifty now. I will never play in a concert hall, and I no longer mind. On Sunday evenings I play with three other people in a room above a bakery. None of us is very good. But for an hour, we listen to one another more carefully than most people ever do, and when the last note ends, nobody speaks for a while. I once thought that the point of learning was to become an expert. I now think it is to become the kind of person who can still be a beginner.`,
    [
      bl("d1", 2, V2000, 1, ["doubtful", "jealous", "delighted", "asleep"],
        ["正しい。「少しおそくない？」と聞いているので、うまくいくかを疑っている。", "誤り。うらやんでいるとは読めない。", "誤り。but で「親切だった」と逆になる内容が入る。大喜びは合わない。", "誤り。「ねむっている」は合わない。"],
        "but と、あとの発言から決める", [["逆接", "kind about it, {{but}} …：親切だったが、実は。"], ["発言", "Isn't it a little late? → 疑っている。"]]),
      bl("d2", 2, G("setsuzokushi"), 2, ["whether", "if", "unless", "because"],
        ["正しい。whether A or not「A であってもなくても」。", "誤り。「～しようとしまいと」の譲歩では、if ではなく whether を使うのがふつう。", "誤り。「～しないかぎり」では or not と合わない。", "誤り。「～なので」では or not と合わない。"],
        "whether ～ or not＝～してもしなくても", [["目印", "文末の {{or not}}。"], ["意味", "習っても習わなくても、10年後は53歳。"]]),
      bl("d3", 2, V2000, 3, ["Instead", "Therefore", "For example", "Besides"],
        ["正しい。「曲はひかせなかった。その代わりに～」とつながる。", "誤り。「したがって」では前後が合わない。", "誤り。例を挙げているのではない。", "誤り。「そのうえ」では、否定のあとの代わりの行動にならない。"],
        "否定文 → Instead（その代わりに）", [["前", "曲を1つもひかせて{{くれなかった}}。"], ["あと", "代わりに、弓を引かせた。"]]),
      bl("d4", 2, G("jodoshi"), 4, ["was supposed to", "was afraid to", "used to", "happened to"],
        ["正しい。be supposed to do「～するはずだ・～することになっている」。", "誤り。「～するのをこわがる」は合わない。", "誤り。「以前は～だった」では、いまはちがうことになる。", "誤り。「たまたま～した」は合わない。"],
        "be supposed to＝～するはず", [["理由", "名演奏をずっと聞いてきた → どんな音がするはずか知っている。"], ["形", "how the cello {{was supposed to}} sound。"]]),
      bl("d5", 2, V2000, 5, ["bear", "cause", "enter", "borrow"],
        ["正しい。bear「がまんする」。理想の音と自分の音の差が、つらい。", "誤り。「引き起こす」は合わない。", "誤り。「入る」は合わない。", "誤り。「借りる」は合わない。"],
        "bear＝がまんする", [["差", "耳は43歳、手は{{生まれたばかり}}。"], ["あと", "many adults give up → つらくてがまんできない。"]]),
      bl("d6", 1, V2000, 6, ["hard", "fun", "wrong", "safe"],
        ["正しい。But I always wrote something につながる。見つけるのがむずかしい日もあった。", "誤り。「楽しい」では But と合わない。", "誤り。「まちがい」は合わない。", "誤り。「安全」は合わない。"],
        "次の But と反対の内容", [["あと", "{{But}} I always wrote something。"], ["前", "見つけるのが{{むずかしい}}日もあった。"]]),
      bl("d7", 1, G("zenchishi"), 7, ["without", "by", "from", "while"],
        ["正しい。without ～ing「～せずに」。考えずにできるほど簡単になった。", "誤り。「考えることによって」では、簡単になった話と合わない。", "誤り。from thinking では意味が通らない。", "誤り。「考えながら」では、簡単という内容と合わない。"],
        "without ～ing＝～しないで", [["前", "so easy that …：とても簡単なので。"], ["形", "{{without}} thinking。"]]),
      ch("dfriend", 2, CHO, 80, "第1段落で筆者が友人に言ったことの意味として、最も適切なものを選べ。",
        ["Time would pass anyway, so there was no reason not to start.", "Ten years would be too short to learn the cello.", "She would give up the cello when she became fifty-three.", "Her friend should also start learning an instrument."], 0,
        ["正しい。習っても習わなくても10年後は53歳。それなら始めたほうがよい、という返事。", "誤り。短すぎるとは言っていない。", "誤り。やめる予定の話ではない。", "誤り。友人にすすめてはいない。"],
        "「どちらにしても同じ」が言いたいこと", [["事実", "10年後に53歳になるのは、どちらでも同じ。"], ["言いたいこと", "年れいは、{{始めない理由にならない}}。"]], { think: true }),
      ch("dadult", 3, CHO, 90, "第3段落によると、大人が子どもよりやめやすいのはなぜか。",
        ["They already know how good music should sound, but they cannot yet make that sound.", "They have less time to practice in the evening than children.", "Their teachers are often younger than they are.", "They have never listened carefully to music before."], 0,
        ["正しい。耳は育っているのに手が追いつかない、その差がつらい。", "誤り。練習時間の比較はない。", "誤り。先生の年れいは、やめる理由として述べられていない。", "誤り。逆。ずっと聞いてきたからこそ、差がわかる。"],
        "大人は「耳」だけが先に育っている", [["大人", "{{耳}}は43歳、{{手}}は0歳。差が大きい。"], ["子ども", "耳と手がいっしょに育つので、差に苦しまない。"]], { think: true }),
      ch("dnote", 2, CHO, 80, "第4段落のノートについて、本文の内容に合うものを選べ。",
        ["It showed her how much she had improved over six months.", "It was used to write down the mistakes she made each day.", "She stopped writing in it because she found nothing to write.", "Her teacher read it aloud at the end of every lesson."], 0,
        ["正しい。読み返して、前は1週間かかったことが簡単になっていると気づいた。", "誤り。書いたのは、前の日よりよくなったこと。", "誤り。I always wrote something とある。", "誤り。先生が読む話はない。"],
        "何を書いたノートか", [["書いたこと", "前の日より{{よくなったこと}}を1つ。"], ["効果", "半年後に読み返して、進歩におどろいた。"]], { think: true }),
      ch("dpoint", 3, CHO, 90, "最終段落で、筆者は学ぶことの意味をどう考えているか。",
        ["It lies in staying open to being a beginner, rather than in becoming an expert.", "It lies in playing in front of many people in a concert hall.", "It lies in finding friends who play better than oneself.", "It lies in finishing what one started as quickly as possible."], 0,
        ["正しい。最後の2文（once thought … / now think …）に合う。", "誤り。コンサートホールでひくことは、もう気にしていない。", "誤り。None of us is very good とある。", "誤り。早く終える話はない。"],
        "I once thought ～. I now think … の後半", [["前の考え", "専門家になること。"], ["いまの考え", "いつまでも{{初心者になれる人}}になること。"]], { think: true }),
    ]),

  P(3, "sound", CHO, "町の音を聞く", L3, "What a Town Sounds Like",
    `Close your eyes for a moment and think of a place you know well. Most people first see a picture: a street, a tree, a front door. But if you wait a little longer, something else begins to ( 1 ). You may hear a train crossing a bridge, a neighbor's dog, or the bell of a school. Every place has its own set of sounds, and there is a word for it: a soundscape.

We usually pay ( 2 ) attention to the sounds around us. The brain is good at ignoring whatever does not change, and this is a useful skill, for we would be exhausted if we noticed every car that passed. The result, however, is that sounds can disappear from our lives without anyone ( 3 ) that they are gone. A market closes, a factory moves away, a river is covered by a road, and the town becomes a slightly different place to the ear.

For this reason, some teachers have begun to take their students on "sound walks." The rules are simple. Students walk through their own neighborhood for thirty minutes without ( 4 ) a word, and they write down everything they hear. At first most of them list only cars. After ten minutes the lists begin to change. They ( 5 ) wind in the leaves, a radio in a kitchen, their own shoes. One student wrote that she had lived on the same street for fourteen years and had never known that there was water running under it.

Sound walks can also lead to practical questions. Which sounds would you like to keep? Which would you like to be rid of? The answers are often surprising. An old man may love the noise of the evening trains ( 6 ) it reminds him of coming home from work, while a young mother next door cannot stand it. There is no such thing as a sound that is pleasant to everyone, and a town that hopes to become quieter must first ask ( 7 ) quiet it wants.

None of this requires any special equipment. A photograph can tell us what a street looked like fifty years ago, but in most cases nobody thought to record how it sounded. The people who remember are growing older. To listen carefully to the place where we live, and to write down what we hear, may be a small gift to those who will live there after us.`,
    [
      bl("e1", 2, V2000, 1, ["appear", "break", "cost", "refuse"],
        ["正しい。少し待つと、別のもの（音）があらわれはじめる。", "誤り。「こわれる」は合わない。", "誤り。「（お金が）かかる」は合わない。", "誤り。「ことわる」は合わない。"],
        "次の文 You may hear … が中身", [["前", "まず絵がうかぶ。"], ["あと", "もう少し待つと、音が{{あらわれる}}。"]]),
      bl("e2", 2, G("keiyoshi"), 2, ["little", "few", "many", "a number of"],
        ["正しい。attention は数えられない名詞。little で「ほとんど～ない」。", "誤り。few は数えられる名詞につく。", "誤り。many は数えられる名詞につく。", "誤り。a number of は数えられる名詞の複数形につく。"],
        "数えられない名詞 → little / much", [["名詞", "{{attention}} は数えられない。"], ["文脈", "脳は変わらないものを無視する → ほとんど注意をはらわない。"]]),
      bl("e3", 2, G("domeishi"), 3, ["noticing", "to notice", "notice", "noticed"],
        ["正しい。without＋意味上の主語（anyone）＋～ing「だれも気づかないうちに」。", "誤り。without のあとに to 不定詞は来ない。", "誤り。前置詞のあとに原形は来ない。", "誤り。過去分詞では意味が通らない。"],
        "前置詞＋意味上の主語＋動名詞", [["前置詞", "{{without}}。"], ["形", "without {{anyone noticing}} that …。"]]),
      bl("e4", 1, V2000, 4, ["saying", "telling", "talking", "speaking to"],
        ["正しい。say a word「ひとこと言う」。", "誤り。tell は「人に」を続ける形がふつうで、tell a word とは言わない。", "誤り。talk は自動詞で a word を目的語にとらない。", "誤り。speak to のあとは人が来る。"],
        "say a word＝ひとこと言う", [["決まった言い方", "without {{saying a word}}：ひとことも言わずに。"], ["比べる", "tell 人 ～／talk to 人／speak to 人。"]]),
      bl("e5", 3, JUKU, 5, ["pick out", "put off", "give up", "take after"],
        ["正しい。pick out「聞き分ける・見つけ出す」。", "誤り。「延期する」は合わない。", "誤り。「あきらめる」は合わない。", "誤り。「（親に）似ている」は合わない。"],
        "pick out＝（多くの中から）聞き分ける", [["変化", "はじめは車だけ → 10分後にリストが変わる。"], ["意味", "葉の風の音、ラジオ、自分のくつ音を{{聞き分ける}}。"]]),
      bl("e6", 1, G("setsuzokushi"), 6, ["because", "although", "unless", "until"],
        ["正しい。仕事から帰るころを思い出させるから、好き。", "誤り。「～だけれども」では、好きな理由にならない。", "誤り。「～しないかぎり」は合わない。", "誤り。「～まで」は合わない。"],
        "好きな理由が続く", [["結果", "夕方の電車の音が好き。"], ["理由", "仕事帰りを{{思い出させる}}。"]]),
      bl("e7", 3, G("kandai"), 7, ["what kind of", "how much of", "that kind of", "which of"],
        ["正しい。「どんな種類の静けさを望むか」という間接疑問。", "誤り。how much of のあとに、限定する語のない quiet は続かない。", "誤り。that kind of では ask のあとの疑問の意味にならない。", "誤り。which of のあとは the ～ や these ～ が来る。"],
        "ask のあとは疑問詞の節", [["前の文", "だれにも心地よい音はない。"], ["結論", "まず「{{どんな}}静けさがほしいか」を問う必要がある。"]]),
      ch("ebrain", 2, CHO, 80, "第2段落によると、私たちが音の多くに気づかないのはなぜか。",
        ["The brain tends to ignore things that stay the same.", "Most towns have become completely quiet.", "Our ears become weaker because of passing cars.", "We are too interested in looking at photographs."], 0,
        ["正しい。The brain is good at ignoring whatever does not change に合う。", "誤り。町が静かになったとは述べていない。", "誤り。耳が弱るとは述べていない。", "誤り。写真の話は最終段落の別の話。"],
        "whatever does not change＝変わらないものは何でも", [["はたらき", "脳は{{変わらないもの}}を無視するのがうまい。"], ["よい面・悪い面", "つかれないですむ。でも、音が消えても気づかない。"]], { think: true }),
      ch("ewalk", 2, CHO, 80, "sound walks について、本文の内容に合うものを選べ。",
        ["Students notice more kinds of sounds as time passes.", "Students talk with their classmates about what they hear while walking.", "Students visit a town that they have never been to.", "Students record the sounds with special machines."], 0,
        ["正しい。はじめは車だけ、10分後にはほかの音も書くようになる。", "誤り。ひとことも話さずに歩く。", "誤り。自分の住む地域を歩く。", "誤り。None of this requires any special equipment とある。"],
        "決まりと、時間による変化を読む", [["決まり", "自分の町を30分、{{話さずに}}歩き、聞こえた音を書く。"], ["変化", "10分をすぎると、リストが変わりはじめる。"]], { think: true }),
      ch("etrain", 2, CHO, 80, "第4段落で、おじいさんと若い母親の例が出されているのはなぜか。",
        ["To show that people can feel differently about the same sound.", "To show that trains should not run in the evening.", "To show that old people cannot hear very well.", "To show that neighbors should talk to each other more often."], 0,
        ["正しい。There is no such thing as a sound that is pleasant to everyone に合う。", "誤り。電車をやめるべきだという話ではない。", "誤り。聞こえにくさの話ではない。", "誤り。近所づきあいの話ではない。"],
        "例のあとの文が「言いたいこと」", [["例", "電車の音：好きな人と、がまんできない人。"], ["まとめ", "{{みんなに心地よい音はない}}。"]], { think: true }),
      ch("egift", 3, CHO, 90, "最終段落の内容に合うものを選べ。",
        ["The sounds of the past are often lost because few people recorded them.", "Photographs are more useful than sound recordings.", "Older people should stop talking about the past.", "Special equipment is needed to describe a soundscape."], 0,
        ["正しい。in most cases nobody thought to record how it sounded に合う。", "誤り。写真のほうが役に立つとは言っていない。音は残っていない、という話。", "誤り。覚えている人が年をとっていく、とあるだけ。", "誤り。道具はいらない。"],
        "写真は残るが、音は残っていない", [["写真", "50年前の通りの見た目がわかる。"], ["音", "記録しようと{{だれも思わなかった}} → だから、いま書いておくことが贈り物になる。"]], { think: true }),
    ]),
];

// =====================================================================
// 第4問　長文読解（下線部・内容理解）
// =====================================================================

const L4 = "次の英文を読み、問いに答えよ。";

const T4: ExamPoolSection[] = [
  P(4, "repair", CHO, "直して使う", L4, "The Broken Toaster",
    `A toaster stops working. What do you do? For most people in rich countries the answer comes without much thought: they throw it away and buy another. A new one costs little, and finding someone to repair the old one is ①{{more trouble than it is worth}}. The decision seems so natural that it hardly feels like a decision.

In 2009, a different answer appeared in Amsterdam. A group of volunteers set up tables in a public space, brought out their tools, and invited neighbors to come with their broken things. There was coffee, and there was no charge. The idea of the "repair café" soon spread, and similar events are now held in many countries. On a typical afternoon one may see a retired engineer opening a radio, a student sewing a torn jacket, and a child watching both with wide eyes.

What makes these events unusual is that the visitors do not simply hand over their things and leave. They are expected to sit down and ②{{take part}}. The volunteer shows them where the problem is, and, if possible, lets them do the work with their own hands. Organizers often say that the purpose is not only to fix objects but to pass on skills that are ③{{dying out}}. Many people who come to have a lamp repaired go home with the lamp, and also with the feeling that the things around them are not as mysterious as they had thought.

Not everything can be saved. Some modern products are closed with glue instead of screws, and others need a part that the maker no longer sells. Volunteers may spend an hour on a machine only to say, with regret, that nothing can be done. Yet even these failures are useful. ④{{They raise a question}} that few of us ask in a shop: was this thing ever meant to be repaired? In several countries, new laws now ask makers to keep spare parts for a certain number of years, and the experience of people who actually try to repair things has been part of that discussion.

It would be easy to exaggerate the effect of all this. A few hundred repaired toasters will not solve the problem of waste. But the value of a repair café may lie elsewhere. When we have opened something, understood it, and made it work again, we look at it differently. We are less likely to throw it away the next time, and a little more careful about what we bring home in the first place.`,
    [
      ch("rworth", 2, JUKU, 60, "下線部①の意味に最も近いものを選べ。",
        ["not worth the time and effort", "less difficult than people think", "more interesting than buying a new one", "worth a great deal of money"], 0,
        ["正しい。「その価値より手間のほうが大きい」＝手間をかけるだけの価値がない。", "誤り。むずかしさが小さいという意味ではない。", "誤り。おもしろさの比較ではない。", "誤り。価値が高いという意味ではない。"],
        "A is more trouble than it is worth＝手間に見合わない", [["比較", "{{trouble}}（手間）＞ {{worth}}（価値）。"], ["文脈", "だから、すてて新しいものを買う。"]]),
      ch("rdecision", 3, CHO, 80, "第1段落の it hardly feels like a decision の説明として、最も適切なものを選べ。",
        ["People replace broken things almost without thinking about it.", "People find it very hard to decide which toaster to buy.", "People feel sorry whenever they throw something away.", "People are not allowed to decide what to do with old things."], 0,
        ["正しい。without much thought ／ so natural に合う。考えずに買いかえている。", "誤り。どれを買うかで迷う話ではない。", "誤り。後悔の話ではない。", "誤り。決めることを禁じられているのではない。"],
        "hardly＝ほとんど～ない", [["語", "{{hardly}} feels like a decision：決めたという感じがほとんどしない。"], ["同じ段落", "the answer comes without much thought。"]], { think: true }),
      ch("rcafe", 2, CHO, 80, "第2段落の内容に合うものを選べ。",
        ["The first event was held by volunteers, and visitors did not have to pay.", "The first event was a course for training engineers.", "Repair cafés are found only in the Netherlands.", "Only children are allowed to use the tools."], 0,
        ["正しい。A group of volunteers ／ there was no charge に合う。", "誤り。技術者を育てる講座ではない。", "誤り。いまは多くの国で開かれている。", "誤り。子どもだけが使うとは述べていない。"],
        "charge＝料金", [["だれが", "{{volunteers}}（ボランティア）。"], ["いくら", "{{no charge}}＝無料。"]], { think: true }),
      ch("rtake", 1, JUKU, 40, "下線部②の意味に最も近いものを選べ。",
        ["join in", "take a rest", "go away", "pay money"], 0,
        ["正しい。take part (in)「参加する」＝ join in。", "誤り。「休む」は take a rest。", "誤り。「去る」は逆。", "誤り。無料なので払わない。"],
        "take part＝参加する", [["語句", "{{take part}} in ～＝participate in ～。"], ["文脈", "置いて帰るのではなく、いっしょに直す。"]]),
      ch("rdie", 1, JUKU, 45, "下線部③の意味に最も近いものを選べ。",
        ["disappearing", "becoming popular", "getting expensive", "improving"], 0,
        ["正しい。die out「なくなっていく・すたれる」。", "誤り。「人気が出る」は逆。", "誤り。値段の話ではない。", "誤り。「よくなる」ではない。"],
        "die out＝すたれる", [["語句", "{{die out}}：（習慣や技術が）なくなっていく。"], ["文脈", "だから pass on（伝える）必要がある。"]]),
      ch("rfeel", 2, CHO, 80, "第3段落によると、参加した人の多くは、直した物のほかに何を得て帰るか。",
        ["a sense that everyday objects can be understood", "a certificate showing that they are engineers", "a new product given by the maker", "a list of shops that sell cheap lamps"], 0,
        ["正しい。the things around them are not as mysterious as they had thought に合う。", "誤り。証明書の話はない。", "誤り。新しい製品をもらう話はない。", "誤り。店のリストの話はない。"],
        "not as mysterious as ～＝～ほどなぞではない", [["本文", "身の回りの物は、思っていたほど{{なぞではない}}。"], ["言いかえ", "しくみは理解できる、という感覚。"]], { think: true }),
      ch("rquestion", 3, CHO, 90, "下線部④の They が指すものとして最も適切なものを選べ。",
        ["cases in which something could not be repaired", "people who sell products in shops", "new laws about spare parts", "volunteers who arrive late"], 0,
        ["正しい。直前の these failures（直せなかったこと）を指す。", "誤り。店の人のことではない。", "誤り。法律の話はあとに出てくる。", "誤り。おくれて来る人の話はない。"],
        "They ← these failures", [["直前", "Yet even {{these failures}} are useful."], ["内容", "のりづけ・部品がない、などで直せなかったこと。"]], { think: true }),
      ch("rlaw", 2, CHO, 80, "第4段落の内容に合うものを選べ。",
        ["Some countries have made rules about keeping spare parts available.", "Volunteers can repair every product if they have enough time.", "Products closed with glue are easier to repair than those with screws.", "Makers have promised never to stop selling old products."], 0,
        ["正しい。new laws now ask makers to keep spare parts for a certain number of years に合う。", "誤り。Not everything can be saved とある。", "誤り。のりづけは直しにくい例。", "誤り。そのような約束の話はない。"],
        "a certain number of years＝一定の年数", [["直せない理由", "のりづけ・部品がもう売られていない。"], ["動き", "部品を{{一定の年数}}そなえるよう、作り手に求める法律。"]], { think: true }),
      ch("rvalue", 3, CHO, 90, "最終段落で、筆者は repair café の価値はどこにあると考えているか。",
        ["It changes the way people look at their belongings and what they buy.", "It has almost solved the problem of waste in cities.", "It helps makers sell more toasters.", "It allows volunteers to earn extra money."], 0,
        ["正しい。we look at it differently ／ more careful about what we bring home に合う。", "誤り。will not solve the problem of waste とある。", "誤り。売り上げの話ではない。", "誤り。お金の話ではない。"],
        "But the value … may lie elsewhere のあと", [["できないこと", "ごみの問題の解決。"], ["価値", "物の{{見方}}と、買うときの{{注意}}が変わる。"]], { think: true }),
      ch("rtitle", 2, CHO, 70, "本文の主旨として最も適切なものを選べ。",
        ["Repairing things together can teach skills and change our relationship with what we own.", "Old toasters are better made than new ones.", "Laws are the only way to reduce the amount of waste.", "Children should learn sewing at school."], 0,
        ["正しい。技術を伝えること（第3段落）と、見方が変わること（第5段落）をまとめている。", "誤り。古い物と新しい物の質の比較はない。", "誤り。法律だけが方法だとは述べていない。", "誤り。学校の授業の話ではない。"],
        "各段落の要点をつなぐ", [["第3段落", "技術を{{伝える}}。"], ["第5段落", "物との{{つきあい方}}が変わる。"]], { think: true }),
    ]),

  P(4, "dawn", CHO, "夜明けの鳥", L4, "Singing Before Sunrise",
    `Anyone who has woken up very early in spring knows the sound. It begins with a single bird, perhaps an hour before sunrise. Then another joins, and another, until the whole garden is singing. An hour or two later the noise ①{{dies down}}, and the birds go about their day. This event is called the dawn chorus, and it raises a question that is easier to ask than to answer: why do birds sing so much at that hour?

We know, at least, what the songs are for. In many species it is mainly the males that sing in spring, and they do so for two reasons: to attract a partner and to warn other males to keep away. A song is a kind of notice that says, "This place is taken." But the same message could be sent at noon. ②{{The puzzle is the timing.}}

One explanation has to do with light. In the hour before sunrise it is too dark to look for food, and insects are not yet moving in the cold air. A bird that cannot eat can still sing. In other words, dawn may be popular not because it is the best time for singing but because it is ③{{a poor time for anything else}}.

Another explanation has to do with sound. Early in the morning there is usually less wind and less noise, and a song may be heard clearly at a greater distance. This idea was long accepted, but some measurements have shown that sound does not always travel farther at dawn than later in the day. What does seem to be true is that the song reaches the listener in a more ④{{consistent}} way, so that neighbors can recognize who is singing.

A third explanation looks at the singer himself. A small bird uses a great deal of energy just to stay alive through a cold night. By morning he is hungry and light. A male who can sing loudly at such a moment is showing that he has strength to spare, and this may be exactly what a female wants to know. The song is not only a message; it is ⑤{{proof}}.

These explanations do not exclude one another, and most scientists think that more than one of them is at work. There is also a new question to consider. In cities, where street lights burn all night, some birds have been found to begin singing earlier than their relatives in the forest. Whether this does them any harm is not yet well understood. For now, the best advice may be the simplest. Set your alarm for an hour before sunrise one morning in May, open the window, and listen.`,
    [
      ch("wdown", 1, JUKU, 40, "下線部①の意味に最も近いものを選べ。",
        ["becomes quieter", "grows louder", "starts again", "moves away from the garden"], 0,
        ["正しい。die down「（音・風などが）おさまる」。", "誤り。逆。", "誤り。「また始まる」ではない。", "誤り。場所が動くのではない。"],
        "die down＝おさまる", [["語句", "{{die down}}：しだいに弱くなる。"], ["文脈", "そのあと鳥たちは、ふだんの1日を始める。"]]),
      ch("wfor", 2, CHO, 80, "第2段落によると、春に鳥が鳴く目的は何か。",
        ["to find a partner and to keep other males away", "to wake up other birds and to look for food", "to teach young birds how to fly", "to warn people that spring has come"], 0,
        ["正しい。to attract a partner and to warn other males to keep away に合う。", "誤り。起こすため、食べ物のためとは述べていない。", "誤り。飛び方を教える話はない。", "誤り。人に知らせる話ではない。"],
        "for two reasons: のあと", [["1つ目", "{{attract a partner}}：相手を引きつける。"], ["2つ目", "{{warn other males}}：ほかのオスを近づけない。"]], { think: true }),
      ch("wpuzzle", 3, CHO, 90, "下線部②の内容として最も適切なものを選べ。",
        ["It is not clear why birds choose the early morning to sing.", "It is not clear what the songs of birds mean.", "It is not clear which birds sing the loudest.", "It is not clear how long the dawn chorus lasts."], 0,
        ["正しい。目的はわかっている。同じことは昼でも伝えられるのに、なぜ夜明けなのかがなぞ。", "誤り。目的（意味）はわかっている、と述べている。", "誤り。どの鳥が大きな声かは問題になっていない。", "誤り。続く長さは An hour or two later とある。"],
        "わかっていること／いないことを分ける", [["わかっている", "何のために鳴くか。"], ["なぞ", "なぜ{{その時刻}}か。昼でも同じことは伝えられる。"]], { think: true }),
      ch("wpoor", 2, CHO, 80, "下線部③のように言えるのはなぜか。",
        ["It is too dark and cold for birds to find food.", "It is the time when birds are most afraid of people.", "It is the time when birds usually sleep deeply.", "It is too noisy for birds to hear one another."], 0,
        ["正しい。too dark to look for food ／ insects are not yet moving in the cold air に合う。", "誤り。人をこわがる話はない。", "誤り。ねむっているとは述べていない。", "誤り。第4段落では、朝は雑音が少ないとされている。"],
        "ほかのことができない時間 → 歌う", [["できないこと", "暗くてえさをさがせない。虫も{{動いていない}}。"], ["できること", "歌うこと。"]], { think: true }),
      ch("wsound", 3, CHO, 90, "第4段落の内容に合うものを選べ。",
        ["The idea that sound always travels farther at dawn has been questioned.", "Scientists have proved that songs travel farthest at noon.", "Wind is usually stronger early in the morning.", "Birds cannot recognize the songs of their neighbors."], 0,
        ["正しい。some measurements have shown that sound does not always travel farther at dawn に合う。", "誤り。昼がいちばん遠くまで届くとは述べていない。", "誤り。朝は風が弱いことが多い。", "誤り。だれが歌っているかを聞き分けられる、とある。"],
        "This idea was long accepted, but … の but に注目", [["昔からの考え", "朝は音が遠くまで届く。"], ["測ってみると", "{{いつもそうとはかぎらない}}。ただし、安定して届く。"]], { think: true }),
      ch("wcons", 2, V2000, 50, "下線部④の consistent の意味に最も近いものを選べ。",
        ["steady", "beautiful", "sudden", "secret"], 0,
        ["正しい。consistent「一定の・安定した」。だから、だれの歌かがわかる。", "誤り。美しさの話ではない。", "誤り。「とつぜんの」は逆に近い。", "誤り。「秘密の」ではない。"],
        "consistent＝一定した", [["結果", "so that neighbors can {{recognize}} who is singing。"], ["意味", "いつも同じように届くから、聞き分けられる。"]]),
      ch("wproof", 3, CHO, 90, "下線部⑤で、鳥の歌は何の proof（しょうこ）だと述べられているか。",
        ["that the male is strong enough to have energy left after a cold night", "that the male has already found a partner", "that the male has eaten well before sunrise", "that the male is older than the others"], 0,
        ["正しい。he has strength to spare（余力がある）に合う。", "誤り。相手をさがしている段階。", "誤り。朝は空腹で体重もへっている。", "誤り。年れいの話ではない。"],
        "strength to spare＝余っている力", [["状況", "寒い夜をこえ、空腹で{{軽く}}なっている。"], ["しょうこ", "それでも大きな声で歌える＝余力がある。"]], { think: true }),
      ch("wexcl", 2, CHO, 80, "3つの説明について、最終段落で筆者はどう述べているか。",
        ["More than one of them may be correct at the same time.", "Only the third one is accepted by scientists.", "All of them have turned out to be false.", "They can be used only for birds in cities."], 0,
        ["正しい。do not exclude one another ／ more than one of them is at work に合う。", "誤り。3つ目だけとは述べていない。", "誤り。まちがいだとは述べていない。", "誤り。都市の鳥だけの話ではない。"],
        "exclude one another＝たがいに打ち消し合う", [["語", "do {{not}} exclude one another：両立する。"], ["まとめ", "いくつかが{{同時に}}はたらいていると考えられている。"]], { think: true }),
      ch("wcity", 2, CHO, 80, "都市の鳥について、本文の内容に合うものを選べ。",
        ["Some of them start singing earlier than birds of the same kind in the forest.", "They have stopped singing because of street lights.", "It is well known that street lights are harmful to them.", "They sing only when people open their windows."], 0,
        ["正しい。begin singing earlier than their relatives in the forest に合う。", "誤り。歌うのをやめたとは述べていない。", "誤り。害があるかは not yet well understood とある。", "誤り。窓を開けるのは筆者のすすめ。"],
        "わかったことと、まだわからないこと", [["わかったこと", "森の仲間より{{早く}}鳴きはじめる鳥がいる。"], ["まだ", "それが害になるかは、よくわかっていない。"]], { think: true }),
      ch("wtitle", 2, CHO, 70, "本文の主旨として最も適切なものを選べ。",
        ["There are several possible reasons why birds sing so much at dawn, and they may work together.", "Birds sing at dawn only because they are hungry.", "People in cities should turn off all street lights in May.", "Female birds sing more often than males in spring."], 0,
        ["正しい。3つの説明を順に示し、両立しうるとまとめている。", "誤り。空腹だけが理由ではない。", "誤り。街灯を消せという主張はない。", "誤り。春に鳴くのは主にオス。"],
        "文章の組み立て＝なぞ → 3つの説明 → まとめ", [["なぞ", "なぜ夜明けか。"], ["説明", "{{光}}・{{音}}・{{歌い手の力}}。どれか1つとはかぎらない。"]], { think: true }),
    ]),
];

export const U_KANSAI_EIGO: UnivExam = {
  key: K,
  univ: "関西大学",
  kamoku: "英語",
  tier: "関関同立",
  order: 204,
  basis: "一般入試（全学日程・3教科型）の傾向を参考（本番の90分・200点は2027年度の入学試験要項で確認。大問の数・大問ごとの配点は目安。本番の形式は、大学の入試要項と過去問で確かめてください）",
  format: "大問4題・90分・すべて選択式。会話文、段落の並べかえ、空所補充と内容の長文、下線部と内容の長文。",
  minutes: 90,
  groups: ["語彙", "文法", "技能"],
  sections: [
    { title: "第1問　会話文（空所補充）", lead: L1, count: [5, 5], mix: [0.3, 0.5, 0.2], points: 25, prefer: "material", poolTag: `${K}:1` },
    { title: "第2問　文章の並べかえ", lead: L2, count: [5, 5], mix: [0.2, 0.6, 0.2], points: 25, prefer: "material", poolTag: `${K}:2` },
    { title: "第3問　長文読解（空所補充・内容理解）", lead: L3, count: [11, 11], mix: [0.2, 0.5, 0.3], points: 75, prefer: "material", poolTag: `${K}:3` },
    { title: "第4問　長文読解（下線部・内容理解）", lead: L4, count: [10, 10], mix: [0.2, 0.5, 0.3], points: 75, prefer: "material", poolTag: `${K}:4` },
  ],
  pool: [...T1, ...T2, ...T3, ...T4, ...pickUniv([...READ, ...READ_2, ...TALK, ...TALK_2], K), ...NARABE],
};
