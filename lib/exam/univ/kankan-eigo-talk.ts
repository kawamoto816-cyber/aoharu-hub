import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { b, c4, steps, CHO, G, JUKU, KAIWA, V2000, WABUN, type D, type Four, type Text } from "./kankan-eigo-kit";

// 関関同立の英語 会話文・段落の並べかえ・文法・語彙・整序の追加 (2026-12-29)。すべて書き下ろし（人物は架空）。
// 事実をふくむもの: 並べかえ「駅の時計」＝鉄道が広まる前は町ごとに太陽で時刻を決めていた、という一般的な話だけを使った。

const LK = "次の対話文を読み、空所に入る最も適切なものを選べ。";
const LD = "次の対話文を読み、空所に入る最も適切なものを選べ。また、下線部の日本語を英語に訳せ。";

const wr = (id: string, model: string, rubric: [string, number, string[]][], point: string, ...st: string[]): Question => ({
  id, type: "C", difficulty: 3, points: 18, seconds: 360, skill: "思考・判断・表現", unit: WABUN, prompt: "下線部§の日本語を英語に訳せ。",
  answer: { kind: "written", limit: { max: 30, unit: "語" }, model, rubric: rubric.map(([label, points, keywords]) => ({ label, points, keywords })) },
  point, steps: steps(st),
}) as Question;
const t = (id: string, d: D, options: Four, why: Four, point: string, ...st: string[]) => b(id, d, KAIWA, options, why, point, ...st);

export const TALK: Text[] = [
  {
    id: "lost", title: "わすれ物センターで", ptitle: "At the Lost and Found",
    uses: [
      { univ: "kansai-eigo", n: 1, unit: KAIWA, lead: LK, ask: ["b1", "b2", "b3", "b4", "b5"] },
      { univ: "kwansei-eigo", n: 5, unit: KAIWA, lead: LK, ask: ["b1", "b2", "b3", "b4", "b5", "b6"] },
    ],
    body: `Yuto goes to the lost-and-found office of a bus company.

Clerk: Good afternoon. How can I help you?
Yuto: I think I left my bag on a bus this morning.
Clerk: I'm sorry to hear that. [[b1:Which bus were you on?]]
Yuto: The number 12, from the hospital to the station. I got off at about eight thirty.
Clerk: All right. Can you describe the bag?
Yuto: It's a dark blue backpack, and it has a small wooden bird on the zipper.
Clerk: Let me check. Well, we have three blue backpacks, but [[b2:none of them has a bird on it.]]
Yuto: Oh, no. My laptop is in it, and I have a report to hand in tomorrow.
Clerk: Don't give up yet. The number 12 drivers bring things here only after their last run. [[b3:Something may turn up tonight.]]
Yuto: What time would that be?
Clerk: Around nine. We close at eight, but I can call you in the morning if you leave your number.
Yuto: [[b4:Is there any way I could find out sooner?]] I really need to know today.
Clerk: Let me see. I could send a message to the driver now. He will read it at his next break.
Yuto: That would be a great help. Thank you so much.
Clerk: You're welcome. Please have a seat over there. [[b5:It shouldn't take long.]]
(Ten minutes later)
Clerk: Good news! A passenger gave him a blue backpack with a wooden bird.
Yuto: What a relief! [[b6:How can I get it back?]]
Clerk: His bus will stop in front of this building at four ten. You can take it from him there.`,
    qs: [
      t("b1", 1, ["Which bus were you on?", "How much was the bag?", "Where are you going now?", "When did you buy the bag?"], ["Yuto が The number 12 と答えている。", "値段は答えていない。", "これから行く先の話ではない。", "買った時の話ではない。"], "答えから質問を決める", "答え|{{The number 12}}, from … to …。", "質問|どの{{バス}}に乗ったか。"),
      t("b2", 2, ["none of them has a bird on it.", "all of them are yours.", "one of them has your name in it.", "I can't open them for you."], ["Yuto の Oh, no. に合う。3つともちがった。", "全部 Yuto のものなら、Oh, no. にならない。", "名前があったなら、見つかったことになる。", "開けられないことは、特徴の話とつながらない。"], "but のあとは、残念な知らせ", "前|青いリュックが{{3つある}}が、", "あと|Oh, {{no}}. → どれもちがう。"),
      t("b3", 2, ["Something may turn up tonight.", "You should buy a new one tonight.", "The last bus has already left.", "Nobody ever brings things here."], ["turn up「（なくした物が）出てくる」。まだあきらめないで、に続く。", "あきらめないで、と合わない。", "最後の便のあとに届くので、まだ走っている。", "運転手が持ってくる、と言ったばかり。"], "turn up＝見つかる・現れる", "前|Don't {{give up}} yet。", "あと|What time would that be? → {{今夜}}の話。"),
      t("b4", 2, ["Is there any way I could find out sooner?", "Could you call me next week?", "Do I have to pay for the call?", "Would you mind closing earlier?"], ["「今日のうちに知りたい」と続き、係の人が別の方法を出している。", "来週ではおそすぎる。", "電話代の話ではない。", "早く閉めてほしいはずがない。"], "あとの I really need to know today. がかぎ", "困りごと|朝の電話では{{おそい}}。", "たのみ|もっと{{早く}}知る方法は？"),
      t("b5", 2, ["It shouldn't take long.", "It's not my job.", "You can't miss it.", "It serves you right."], ["すわって待って。「長くはかからないはずです」。", "手伝っているのに「私の仕事ではない」は合わない。", "道案内で「すぐわかります」と言うときの表現。", "「自業自得だ」は失礼で、場面に合わない。"], "should＝～のはずだ", "前|Please have a {{seat}}。", "あと|{{Ten minutes}} later → すぐに返事が来た。"),
      t("b6", 2, ["How can I get it back?", "Who was the passenger?", "What color is the bird?", "Why did he take it?"], ["受け取る場所と時刻を答えている。", "乗客がだれかは答えていない。", "鳥の色は答えていない。", "運転手がとったのではない。"], "答え＝受け取り方", "答え|{{at four ten}}、建物の前で運転手から。", "質問|{{どうすれば受け取れるか}}。"),
    ],
  },
  {
    id: "roommate", title: "夜のギター", ptitle: "A Small Request",
    uses: [
      { univ: "kansai-eigo", n: 1, unit: KAIWA, lead: LK, ask: ["b1", "b2", "b3", "b4", "b5"] },
      { univ: "ritsumei-eigo", n: 3, unit: KAIWA, lead: LK, ask: ["b1", "b2", "b3", "b4", "b5", "b6"] },
    ],
    body: `Mina lives in a student dormitory. She knocks on the door of the next room.

Leo: Oh, hi, Mina. Come on in.
Mina: Thanks, but I can't stay long. Actually, there's something I wanted to talk to you about.
Leo: Sure. [[b1:What's on your mind?]]
Mina: It's about your guitar. You play beautifully, but I can hear it through the wall, and I have an exam this week.
Leo: Oh, I'm so sorry. I had no idea that the walls were so thin. [[b2:Why didn't you tell me earlier?]]
Mina: I didn't want to make you feel bad. And to be honest, I enjoyed it at first.
Leo: At first! I see. What time do you usually go to bed?
Mina: Around eleven. [[b3:It's the hour before that that's the problem.]] That's when I do most of my studying.
Leo: Then I'll stop at nine from now on. Would that be all right?
Mina: That would be perfect. But don't you need to practice for the spring concert?
Leo: I do, but I can use the music room in the basement. [[b4:I've just been too lazy to go down there.]]
Mina: Well, now I feel a little guilty.
Leo: Don't. The sound is better there, and I need the exercise.
Mina: You're very kind. By the way, when is the concert?
Leo: On the twentieth. [[b5:Will your exams be over by then?]]
Mina: Yes, the last one is on the eighteenth. I'd love to come.
Leo: Great. I'll save you a seat in the front row. [[b6:You already know all the songs, after all.]]
Mina: That's true. I could probably sing along!`,
    qs: [
      t("b1", 1, ["What's on your mind?", "What do you do?", "How did you like it?", "Who told you that?"], ["「話したいことがある」への「どうしたの？」。", "仕事をたずねる表現。", "感想を聞く場面ではない。", "だれから聞いたかの話ではない。"], "What's on your mind?＝何か気になることがあるの？", "前|there's something I wanted to {{talk to you about}}。", "あと|It's about your {{guitar}}。"),
      t("b2", 2, ["Why didn't you tell me earlier?", "Why don't you change your exam?", "How dare you say that?", "When did you start playing?"], ["Mina が「いやな思いをさせたくなかったから」と理由を答えている。", "試験を変える話ではない。", "「よくもそんなことを」は、あやまった直後に合わない。", "いつ始めたかの答えではない。"], "I didn't want to … ＝言わなかった理由", "答え|{{I didn't want to}} make you feel bad。", "質問|なぜ、もっと早く{{言わなかった}}の？"),
      t("b3", 3, ["It's the hour before that that's the problem.", "I never study in my room.", "I sleep better when I hear music.", "I get up at six every day."], ["次の That's when I do most of my studying. の that（その時間）が指すものになる。", "部屋で勉強しているから困っている。", "ギターが聞こえてよくねむれるなら、たのみに来ない。", "起きる時刻は、勉強の時間の話につながらない。"], "次の That's when の That をさがす", "次の文|{{That's when}} I do most of my studying。", "つまり|寝る前の{{1時間}}がいちばん困る。"),
      t("b4", 2, ["I've just been too lazy to go down there.", "I've never heard of such a room.", "It's always locked at night.", "It costs too much to use."], ["Mina の「悪いな」に、Leo は「運動になるから」と返している。めんどうだっただけ、という流れ。", "使えると言ったばかり。", "かぎがかかっているなら使えない。", "高いなら、かわりの案にならない。"], "but のあと：使えるのに、使わなかった理由", "前|地下の音楽室を{{使える}}。", "あと|I need the {{exercise}} → 階段がめんどうだっただけ。"),
      t("b5", 1, ["Will your exams be over by then?", "Did you pass all your exams?", "Can you play the guitar, too?", "Do you remember the date?"], ["Mina が「最後の試験は18日」と答えている。", "試験はこれから。", "ギターの話の答えではない。", "日付は Leo が言ったばかり。"], "答え：the last one is on the eighteenth", "答え|{{Yes}}, the last one (= exam) is on the 18th。", "質問|20日までに試験は{{終わる}}？"),
      t("b6", 3, ["You already know all the songs, after all.", "You have to pay for it at the door.", "You will be too tired to come.", "You should bring your own guitar."], ["かべごしに毎晩聞いていたので、曲を全部知っている、というじょうだん。Mina も「いっしょに歌える」と返す。", "お金の話ではない。", "来たいと言ったばかり。", "Mina はギターをひかない。"], "sing along（いっしょに歌う）とつながる", "返事|I could probably {{sing along}}!", "理由|かべごしに{{何度も聞いていた}}から。"),
    ],
  },
  {
    id: "interview", title: "町の人に話を聞く", ptitle: "Asking Questions",
    uses: [
      { univ: "doshisha-eigo", n: 3, unit: KAIWA, lead: LD, ask: ["b1", "b2", "b3", "b4", "b5", "b6", "w"] },
      { univ: "ritsumei-eigo", n: 3, unit: KAIWA, lead: LK, ask: ["b1", "b2", "b3", "b4", "b5", "b6"] },
    ],
    body: `Kaito, a Japanese student, is studying at a university in Canada. He is talking to his classmate Olivia.

Olivia: You look worried, Kaito. Is it the project for Professor Lane's class?
Kaito: Yes. We have to interview someone who has lived in this town for more than fifty years. [[b1:I don't know where to start.]]
Olivia: That's the hard part, isn't it? I felt the same way until my aunt introduced me to her neighbor.
Kaito: You've already done yours? [[b2:How did it go?]]
Olivia: Better than I expected. She talked for two hours about the old movie theater on King Street.
Kaito: Two hours! I'm not sure I could understand everything.
Olivia: [[b3:You don't have to.]] Ask if you may record it, and listen again later.
Kaito: That's a good idea. But what if I run out of questions?
Olivia: I had ten questions on my list, and I used only two. <<w:よい質問をすることより、相手の話をよく聞くことのほうが大切だと気づいたんだ。||I realized that listening carefully is more important than asking good questions.>>
Kaito: I see. So one question leads to the next.
Olivia: Exactly. By the way, have you ever talked to the man who runs the bakery near the library?
Kaito: Mr. Novak? I buy bread there every morning. [[b4:He always asks me about Japan.]]
Olivia: Then it's your turn to ask him. I heard that his father opened the shop in the 1960s.
Kaito: Really? I had no idea. [[b5:He would be the perfect person.]] Do you think he would say yes?
Olivia: There's only one way to find out. Go before noon, though. After that the shop gets busy.
Kaito: I will. Would you mind looking at my questions first?
Olivia: [[b6:Not at all.]] Send them to me tonight.`,
    qs: [
      t("b1", 1, ["I don't know where to start.", "I have already finished it.", "I have lived here for fifty years.", "I like the class very much."], ["心配そうな理由。Olivia が「そこがむずかしいところ」と返している。", "終わっているなら心配しない。", "Kaito は日本から来た学生。", "心配の理由にならない。"], "心配の中身を答える", "前|You look {{worried}}。", "あと|That's the {{hard part}}, isn't it?"),
      t("b2", 1, ["How did it go?", "How do you do?", "How long will it take?", "How about you?"], ["「どうだった？」。Better than I expected. が答え。", "初対面のあいさつ。", "もう終わっている。", "自分がまだなので、聞き返す場面ではない。"], "How did it go?＝どうだった？", "答え|{{Better than}} I expected。", "質問|{{結果}}・様子をたずねる。"),
      t("b3", 2, ["You don't have to.", "You had better not.", "You must be joking.", "You can say that again."], ["「全部わからなくてもいい」。録音してあとで聞けばよい。", "「しないほうがいい」では、録音の助言とつながらない。", "「じょうだんでしょう」は、はげましにならない。", "「まったくそのとおり」では、不安を強めてしまう。"], "You don't have to (understand everything).", "前|{{understand everything}} できるか不安。", "あと|{{record}} して、あとで聞き直せばよい。"),
      t("b4", 2, ["He always asks me about Japan.", "He never speaks to his customers.", "He closed the shop last year.", "He is a student in our class."], ["次の「今度はあなたが聞く番」とつながる。", "話しかけないなら「今度はあなたの番」にならない。", "毎朝買っているので、閉まっていない。", "パン屋をしている人。"], "it's your turn to ask him（今度は）がかぎ", "次|{{Then it's your turn}} to ask him。", "つまり|今までは{{Novak さんが}}質問していた。"),
      t("b5", 2, ["He would be the perfect person.", "He must be very busy.", "I should find another bakery.", "It is too far from here."], ["父の代から店がある＝町に長くいる人なので、課題にぴったり。", "いそがしいという話は、このあと出てくる。", "パン屋を変える話ではない。", "毎朝行っている。"], "課題の条件とくらべる", "条件|50年より長く{{町に住んでいる}}人。", "Novak さん|父が{{1960年代}}に店を開いた。"),
      t("b6", 2, ["Not at all.", "Yes, I would.", "I'm afraid so.", "Never mind."], ["Would you mind ～ing? に「いいですよ」と答える形。", "Yes だと「いやです」になる。", "「残念ながら、そうです」は合わない。", "「気にしないで」は、たのみへの答えにならない。"], "Would you mind ～? への Not at all.＝いいですよ", "質問|Would you {{mind}} looking at …?", "返事|{{Not at all}}. ＋ Send them to me → 引き受けている。"),
      wr("w", "I realized that listening carefully is more important than asking good questions.", [["「～だと気づいた」を I realized / found / noticed that ～ で表している", 4, ["realized", "noticed", "found"]], ["「A より B のほうが大切だ」を比較級で表している", 5, ["more important than", "matters more than", "not as important as"]], ["「よい質問をすること」「相手の話をよく聞くこと」を動名詞か不定詞の、そろった形で表している", 6, ["listening", "to listen"]], ["語順・時制などが正しい", 3, []]], "比べる2つを、同じ形にそろえる", "骨組み|I realized that {{B is more important than A}}。", "そろえる|{{listening}} … than {{asking}} …（動名詞どうし）。", "別解|I found that it is more important to listen carefully to people than to ask them good questions."),
    ],
  },
  {
    id: "cook", title: "おばあさんのレシピ", ptitle: "Grandma's Recipe",
    uses: [
      { univ: "doshisha-eigo", n: 3, unit: KAIWA, lead: LD, ask: ["b1", "b2", "b3", "b4", "b5", "b6", "w"] },
      { univ: "kwansei-eigo", n: 5, unit: KAIWA, lead: LK, ask: ["b1", "b2", "b3", "b4", "b5", "b6"] },
    ],
    body: `Aoi is staying with Grace and her family in Ireland. They are in the kitchen.

Aoi: Something smells wonderful. [[b1:What are you making?]]
Grace: My grandmother's apple cake. Tomorrow is my brother's birthday, and he won't accept anything else.
Aoi: Can I give you a hand?
Grace: [[b2:I was hoping you'd say that.]] Could you peel these apples?
Aoi: Of course. How many do you need?
Grace: That's a good question. Here's the recipe, in her own writing. Look.
Aoi: "Enough apples, some butter, and flour until it feels right." [[b3:That's not very exact.]]
Grace: No, it isn't! The first time I tried it, the cake was as hard as a brick.
Aoi: So how did you learn to make it?
Grace: I called her every Sunday and asked. In the end she said, "Stop reading and use your hands." <<w:何度も失敗して初めて、祖母の言いたかったことがわかったの。||It was not until I had failed many times that I understood what she meant.>>
Aoi: That's a nice story. My mother is like that, too. When I ask her how much soy sauce to use, she says, "[[b4:Until it tastes like home.]]"
Grace: I like that! Maybe all families have a secret language for cooking.
Aoi: We should write it down before it's lost. With real numbers, I mean.
Grace: I've thought about it. But then it would be just another cake. [[b5:Part of the fun is getting it wrong.]]
Aoi: You may be right. A brick is something you never forget.
Grace: My brother certainly hasn't. He still talks about it. Now, how are those apples coming along?
Aoi: [[b6:Almost done.]] Just two more to go.`,
    qs: [
      t("b1", 1, ["What are you making?", "What's the matter?", "Who is coming today?", "Where did you buy it?"], ["Grace が「祖母のりんごケーキ」と答えている。", "「どうしたの？」は、よいにおいと合わない。", "だれが来るかの答えではない。", "買ったのではなく、作っている。"], "答え＝作っているもの", "前|{{smells}} wonderful。", "答え|My grandmother's {{apple cake}}。"),
      t("b2", 2, ["I was hoping you'd say that.", "No, thank you. I'm full.", "You should wash your hands.", "I'd rather do it alone."], ["「そう言ってくれるのを待っていた」。すぐに、りんごの皮むきをたのんでいる。", "食べ物をすすめられた返事。", "手伝いを受けるかどうかの返事にならない。", "このあと、手伝いをたのんでいる。"], "give 人 a hand＝手伝う", "前|Can I {{give you a hand}}?", "あと|Could you {{peel}} these apples? → 喜んで受けた。"),
      t("b3", 1, ["That's not very exact.", "That's easy to follow.", "That's too expensive.", "That's written in Japanese."], ["「十分なりんご、いくらかのバター」では、量がわからない。Grace も No, it isn't! と同意している。", "Grace の No, it isn't! と、失敗の話に合わない。", "値段の話ではない。", "祖母の手書きの英語。"], "No, it isn't! への同意の形", "レシピ|{{enough}}・{{some}}・until it feels right → 数字がない。", "返事|{{No, it isn't!}} → not のある文に同意。"),
      t("b4", 2, ["Until it tastes like home.", "Exactly fifteen milliliters.", "I don't like soy sauce.", "Ask your father about it."], ["母も「そんな感じ」＝数字では言わない。Grace の「家族だけのことば」にも合う。", "正確な数字では My mother is like that, too. に合わない。", "きらいという話ではない。", "父に聞く話ではない。"], "like that＝祖母のように、数字で言わない", "前|My mother is {{like that}}, too。", "あと|a {{secret language}} for cooking。"),
      t("b5", 3, ["Part of the fun is getting it wrong.", "Numbers make everything better.", "My brother can't read numbers.", "I'm going to sell it at a shop."], ["数字にしたら「ただのケーキ」。失敗も楽しみのうち、という考え。Aoi の「れんがは忘れられない」につながる。", "Grace は、数字にすることに乗り気でない。", "弟が数字を読めない話はない。", "店で売る話はない。"], "Aoi の返事 A brick is something you never forget. とつなぐ", "前|数字にすると、{{ただのケーキ}}になる。", "あと|{{れんが}}（失敗したケーキ）は忘れられない。"),
      t("b6", 1, ["Almost done.", "Not yet started.", "They are very sweet.", "I bought them yesterday."], ["「あと2つだけ」と続く。", "あと2つ、と合わない。", "進みぐあいの答えにならない。", "進みぐあいの答えにならない。"], "How is ～ coming along?＝～の進みぐあいは？", "質問|how are those apples {{coming along}}?", "答え|Just {{two more}} to go → ほぼ終わり。"),
      wr("w", "It was not until I had failed many times that I understood what she meant.", [["「～して初めて…」を not until ～／only after ～ で表している", 6, ["not until", "only after"]], ["「何度も失敗する」を fail many times などで表している", 4, ["fail", "mistakes"]], ["「祖母の言いたかったこと」を what she meant などの名詞節で表している", 5, ["what she", "what my grandmother"]], ["語順・時制などが正しい", 3, []]], "～して初めて…＝It was not until ～ that …", "構文|{{It was not until}} S V {{that}} S V。", "名詞節|{{what she meant}}（彼女の言いたかったこと）。", "別解|Only after failing many times did I understand what my grandmother wanted to say."),
    ],
  },
];

// ===== 関西大学型 第2問 文章の並べかえ =====
const L2 = "次の段落A〜Fは、Aを最初として正しい順に並べると、1つのまとまった文章になる。問いに答えよ。";
function nx(id: string, d: D, from: string, letters: string[], answer: string, why: string[], point: string, ...st: string[]): Question {
  return {
    id, type: "B", keepOrder: true, difficulty: d, points: 5, seconds: 60, skill: "思考・判断・表現", unit: CHO,
    prompt: `段落 ${from} の次に来るものを選べ。`,
    answer: { kind: "choice", options: letters.map((l) => (l === "×" ? "この段落が最後である" : l)), correct: letters.indexOf(answer), why: why.map((w, i) => (letters[i] === answer ? `正しい。${w}` : `誤り。${w}`)) },
    point, steps: steps(st),
  } as Question;
}
const N = (id: string, title: string, body: string, questions: Question[]): ExamPoolSection => ({
  unit: CHO, tag: "kansai-eigo:2",
  section: { id: `kansai-eigo-x-${id}`, title, lead: L2, style: "reading", examOnly: true, pick: questions.length, material: [{ kind: "passage", lang: "en", title: "A–F（順番はばらばら）", body }], questions },
});

export const NARABE: ExamPoolSection[] = [
  N("clock", "駅の時計", `[A] If you had asked "What time is it?" in two different towns two hundred years ago, you might have received two different answers, and both of them would have been correct. How was that possible?

[B] The railway changed everything. A train that left one town at ten o'clock by the local clock might reach the next at a time that seemed impossible, and a timetable based on dozens of local times was of no use to anyone.

[C] At first many people did not like this. Some towns kept two clocks side by side, one showing "railway time" and the other showing the time that the sun had always given them.

[D] The reason is that each town set its clocks by the sun. Noon was the moment when the sun was highest, and since the sun reaches that point a little earlier in the east than in the west, noon in one town was not noon in the next.

[E] To solve this problem, the railway companies chose a single time and used it at all their stations, no matter where the sun was.

[F] For a long time this caused no trouble at all. Few people traveled far, and a person who walked for two days hardly cared about a difference of ten minutes.`, [
    nx("na", 1, "A", ["B", "C", "D", "F"], "D", ["鉄道が何を変えたのかが、まだわからない。", "this（反対されたこと）が、まだ出てきていない。", "How was that possible? に The reason is that … と答えている。", "this が指す「町ごとに時刻がちがうこと」の説明が、まだない。"], "質問のあとには答え", "A の終わり|{{How was that possible?}}", "D の始め|{{The reason is that}} …。"),
    nx("nd", 2, "D", ["B", "C", "E", "F"], "F", ["「長い間、困らなかった」という F のあとに来る変化。", "this は「1つの時刻にすること」で、まだ出てきていない。", "this problem がまだ出てきていない。", "this は D の「町ごとに正午がちがうこと」を指す。"], "this caused no trouble の this", "D|町ごとに{{正午がちがう}}。", "F|{{this}} caused no trouble → 長い間、困らなかった。"),
    nx("nf", 2, "F", ["B", "C", "D", "×"], "B", ["「遠くへ行く人が少ないので困らなかった」→「鉄道がすべてを変えた」。", "反対する相手（1つの時刻）が、まだ出てきていない。", "D は A の質問への答え。", "このあと、鉄道の話が残っている。"], "困らなかった → でも変わった", "F|{{For a long time}} … no trouble。", "B|{{The railway changed everything}}。"),
    nx("nb", 2, "B", ["C", "D", "E", "×"], "E", ["this は E の「1つの時刻を使うこと」を指す。E のあとに来る。", "D は A の質問への答え。", "this problem は、B の「町ごとの時刻では時刻表が役に立たない」を指す。", "問題が示されただけで、まだ終わっていない。"], "problem → To solve this problem", "B|時刻表が{{役に立たない}}。", "E|{{To solve this problem}}, … 1つの時刻を使った。全体は A→D→F→B→E→C。"),
    c4("ns", 2, CHO, 70, "並べかえた文章の内容に合うものを選べ。", ["Before the railway, people decided the time in their own town by looking at the sun.", "Railway companies asked each town to keep its own time.", "People who walked long distances often complained about the difference in time.", "Everyone was pleased when a single time was introduced."], ["each town set its clocks by the sun に合う。", "逆。1つの時刻にそろえた。", "10分の差は気にしなかった、とある。", "At first many people did not like this. とある。"], "段落 D・E・C で確かめる", "昔|{{太陽}}で決めた。", "鉄道|{{1つの時刻}}。はじめは反対もあった。"),
  ]),
  N("letter", "まちがって届いた手紙", `[A] One afternoon in spring, Mrs. Ito found a letter in her mailbox that was not for her. The street and the number were hers, but the name on the envelope was one that she had never seen: Ken Hayashi.

[B] Her answer came ten days later. "He was my grandfather," it said. "He lived in your house until 1985. Thank you for finding us. The letter is from a friend he had been looking for."

[C] The next morning, therefore, she visited the oldest person on her street, a man of ninety who sat outside his door on sunny days. "Hayashi?" he said. "There was a family of that name, long before you came. The daughter married a man who makes paper umbrellas in Gifu."

[D] She could have written "No such person" on it and put it back in the nearest mailbox. But the address was written by hand, slowly and carefully, and she felt that somebody was waiting for a reply.

[E] It was not much to go on, but there were only a few umbrella makers left in that city. Mrs. Ito wrote to all of them. Most of them did not reply. One did, a young woman who had just taken over her father's workshop.

[F] Mrs. Ito read those words standing at her front door. Then she went inside and looked around her kitchen as if she were seeing it for the first time.`, [
    nx("la", 1, "A", ["B", "C", "D", "E"], "D", ["Her が指す人が、まだ出てきていない。", "The next morning, therefore の理由が、まだ書かれていない。", "it は A の「自分あてではない手紙」を指す。", "It was not much to go on の It（手がかり）がまだない。"], "it＝手紙", "A|自分あてではない{{手紙}}。", "D|She could have written … on {{it}}。返すこともできた。でも…"),
    nx("ld", 2, "D", ["B", "C", "E", "F"], "C", ["Her が指す人が、まだ出てきていない。", "「だれかが返事を待っている」と感じた、だから（therefore）次の朝たずねた。", "手がかりを聞くのは C。", "those words（返事のことば）がまだない。"], "therefore の前に理由がある", "D|だれかが{{返事を待っている}}と感じた。", "C|The next morning, {{therefore}}, たずねに行った。"),
    nx("lc", 2, "C", ["B", "D", "E", "F"], "E", ["Her answer の「返事をくれた人」は、E で初めて出てくる。", "D は手紙を見つけたすぐあとの話。", "It は「岐阜でかさを作る人と結婚した」という手がかり。that city は岐阜。", "those words がまだない。"], "that city ← Gifu", "C|{{Gifu}} で和がさを作る人。", "E|only a few umbrella makers left in {{that city}}。"),
    nx("le", 2, "E", ["B", "C", "D", "F"], "B", ["Her は、E の最後の「若い女性」。その返事の中身が続く。", "C は、手がかりを聞く場面で、E より前。", "D は手紙を見つけたすぐあとの話。", "those words は B の返事を指すので、B のあと。"], "One did (= replied) → Her answer", "E|返事をくれた{{若い女性}}。", "B|{{Her answer}} came ten days later。全体は A→D→C→E→B→F。"),
    c4("ls", 3, CHO, 80, "最後の場面で、伊藤さんが台所を「初めて見るように」見まわしたのはなぜか。", ["She realized that another family had once lived their lives in the same house.", "She had just moved into the house that day.", "She was afraid that someone had entered her kitchen.", "She wanted to clean the kitchen before a guest came."], ["手紙の相手が、1985年までこの家に住んでいたと知ったから。", "前から住んでいる。", "だれかが入った話ではない。", "客が来る話はない。"], "返事の「あなたの家に住んでいた」がかぎ", "返事|He lived in {{your house}} until 1985。", "気持ち|見なれた台所に、{{ほかの家族のくらし}}を思った。"),
  ]),
  N("stairs", "使われない階段", `[A] The workers in one large office building were asked to use the stairs instead of the elevator. Posters about health were put up on every floor. After a month, almost nothing had changed.

[B] The result surprised even her. Within two weeks, the number of people using the stairs had doubled, although nobody had said another word about health.

[C] The manager first thought that people were simply lazy. But when she stood by the stairs for a day and asked the workers why they did not use them, she heard a different answer: the stairs were dark, and nobody was sure which floor each door opened onto.

[D] The same may be true of many other habits. Before we tell others, or ourselves, to try harder, we should ask what is making the right thing difficult.

[E] Once she knew this, she did not make another poster. Instead, she had bright lights put in and a large floor number painted beside each door.

[F] What made the difference, then, was not a stronger message but an easier choice. The workers had known all along that walking was good for them.`, [
    nx("sa", 1, "A", ["B", "C", "D", "E"], "C", ["her が指す人が、まだ出てきていない。", "ポスターの効果がなかったので、管理者がその理由を考えた。", "The same が指す内容が、まだない。", "this（階段が使われない理由）が、まだわかっていない。"], "変わらなかった → なぜか", "A の終わり|almost {{nothing had changed}}。", "C|管理者が、{{使わない理由}}をたずねた。"),
    nx("sc", 2, "C", ["B", "D", "E", "F"], "E", ["The result が指す行動が、まだない。", "The same が指す結論が、まだない。", "Once she knew this の this は、C の「階段が暗く、階がわからない」という答え。", "What made the difference というほどの変化が、まだ起きていない。"], "Once she knew this の this", "C|{{the stairs were dark}}。", "E|{{Once she knew this}}, … 明かりと階の番号。"),
    nx("se", 2, "E", ["B", "C", "D", "F"], "B", ["明かりと番号をつけた結果（The result）を述べている。", "C は E の前。this の中身になっている。", "The same が指す結論が、まだない。", "then（それでは）とまとめる前に、変化があったことが必要。"], "したこと → その結果", "E|{{bright lights}} と {{floor number}}。", "B|{{The result}} surprised even her。"),
    nx("sb", 2, "B", ["C", "D", "F", "×"], "F", ["C は、対策の前の話。", "The same が指すのは F の「えらびやすさが大切」ということ。", "人数がふえた理由を、then でまとめている。", "ふえたことの意味が、まだ述べられていない。"], "結果 → 何がきいたのか", "B|使う人が{{2倍}}になった。", "F|{{What made the difference, then}}, …。全体は A→C→E→B→F→D。"),
    c4("ss", 2, CHO, 70, "並べかえた文章の内容に合うものを選べ。", ["The workers used the stairs more after the stairs became easier to use.", "The workers did not know that walking was good for their health.", "The manager put up more posters after talking with the workers.", "The elevator was stopped so that people would use the stairs."], ["明かりと階の番号をつけたあと、使う人が2倍になった。", "had known all along（ずっと知っていた）とある。", "she did not make another poster とある。", "エレベーターを止めた話はない。"], "段落 E・B・F で確かめる", "原因|強い言葉ではなく、{{えらびやすさ}}。", "選択肢|{{easier to use}} が F の easier choice と合う。"),
  ]),
  N("glove", "赤い手ぶくろ", `[A] On the last day of the winter vacation, Mei found a small red glove lying in the snow by the park gate. It was the right size for a child of four or five.

[B] When she passed the park again that evening, there was an answer under her words. "I'm at the bakery on the corner," it said.

[C] "Now they can see each other," said a small voice from under the counter.

[D] The bakery was just about to close. On the counter, next to the bread, lay another red glove, and behind it a man was smiling. "I saw your note this morning," he said, "but my daughter told me that we had to answer it before we took the glove home."

[E] The police box was a long walk away, and she was already late for her piano lesson. So she hung the glove on the fence and tied a piece of paper to it: "I'm waiting for my other half."

[F] Mei had brought the first glove with her. The man put the two side by side. A black button was sewn on each of them like an eye, and for the first time Mei saw that the pair made a face.`, [
    nx("ga", 1, "A", ["B", "C", "D", "E"], "E", ["her words（彼女の書いたことば）が、まだ出てきていない。", "they が指すものが、まだそろっていない。", "パン屋の話が、まだ出てきていない。", "見つけた手ぶくろを、どうするか考えている。she は A の Mei。"], "見つけた → どうするか", "A|Mei が{{手ぶくろ}}を見つけた。", "E|{{交番}}は遠い。そこで、フェンスにかけた。"),
    nx("ge", 2, "E", ["B", "C", "D", "F"], "B", ["her words は、E で書いた I'm waiting for my other half. のこと。", "they が指すものが、まだそろっていない。", "The bakery の場所を知るのは B。", "The man が、まだ出てきていない。"], "書いたことば → その返事", "E|{{a piece of paper}} に書いた。", "B|an answer under {{her words}}。"),
    nx("gb", 2, "B", ["C", "D", "E", "F"], "D", ["だれの声なのかが、まだわからない。", "B の the bakery on the corner へ行った場面。", "E は、メモを書く場面で、B の前。", "The man は D で初めて出てくる a man を指す。"], "the bakery on the corner → The bakery", "B|{{the bakery}} にいる、と書いてあった。", "D|{{The bakery}} was just about to close。"),
    nx("gd", 2, "D", ["B", "C", "E", "F"], "F", ["B は、パン屋へ行く前の話。", "they（2つの手ぶくろ）が向き合うのは、F で並べたあと。", "E は、メモを書く場面。", "The man は D の a man。2つの手ぶくろがそろう。"], "another red glove → the two", "D|カウンターに{{もう1つの手ぶくろ}}。", "F|{{the two}} side by side。全体は A→E→B→D→F→C。"),
    c4("gs", 2, CHO, 70, "手ぶくろについて、文章の内容に合うものを選べ。", ["The man did not take the glove home at once because his daughter wanted to answer the note first.", "The man did not see the note until Mei came to the bakery.", "Mei took the glove to the police box before her piano lesson.", "The two gloves belonged to two different children."], ["we had to answer it before we took the glove home とある。", "I saw your note this morning とある。", "交番は遠いので、フェンスにかけた。", "2つで1組の手ぶくろである。"], "D の男の人のことば", "D|{{my daughter told me}} that we had to answer it。", "順番|返事が先、{{持ち帰る}}のはあと。"),
  ]),
  N("umami", "五つ目の味", `[A] For a long time, scientists in Europe taught that the human tongue could recognize four basic tastes: sweet, sour, salty, and bitter. Every other taste, they believed, was a mixture of these.

[B] He decided to find out where this taste came from. After boiling down a large amount of the seaweed, he was left with small crystals, and in 1908 he showed that they contained a substance called glutamic acid.

[C] Outside Japan, however, many scientists were not convinced. Some said that umami was not a basic taste but only something that made other tastes stronger.

[D] A Japanese chemist named Ikeda Kikunae was not satisfied with this explanation. Soup made with a seaweed called kombu had a pleasant taste that he could not describe with any of the four words.

[E] The argument was not settled until around 2000, when researchers found that the tongue has sensors that react to glutamic acid. Today the word "umami" can be found in English dictionaries.

[F] He gave the taste a name, "umami," from the Japanese word for "delicious." The substance was soon being sold in Japan as a seasoning.`, [
    nx("ua", 1, "A", ["B", "C", "D", "E"], "D", ["He が指す人が、まだ出てきていない。", "umami という名が、まだ出てきていない。", "this explanation は、A の「4つの味の組み合わせ」という説明。", "The argument（議論）が、まだ始まっていない。"], "this explanation の this", "A|基本の味は{{4つ}}、という説明。", "D|池田は {{this explanation}} に満足しなかった。"),
    nx("ud", 2, "D", ["B", "C", "E", "F"], "B", ["He は池田。this taste は、昆布のだしの味。", "umami という名が、まだ出てきていない。", "The argument が、まだ始まっていない。", "名前をつけるのは、もとになる物質を見つけたあと。"], "a pleasant taste → this taste", "D|4つの語では{{言い表せない味}}。", "B|{{this taste}} がどこから来るかを調べた。"),
    nx("ub", 2, "B", ["C", "D", "E", "F"], "F", ["umami という名を、まだ紹介していない。", "D は、調べ始める前の話。", "The argument が、まだ始まっていない。", "見つけたあとで、the taste に名前をつけた。The substance は glutamic acid。"], "見つけた → 名づけた", "B|{{glutamic acid}} をふくむとわかった。", "F|He gave {{the taste}} a name。"),
    nx("uf", 2, "F", ["B", "C", "D", "×"], "C", ["B は、名づける前の話。", "日本では売られたが、however（しかし）外国では認められなかった。", "D は、研究の始まりの話。", "このあと、外国での議論が残っている。"], "in Japan ⇔ Outside Japan", "F|{{日本では}}調味料として売られた。", "C|{{Outside Japan, however}}, …。全体は A→D→B→F→C→E。"),
    c4("us", 2, CHO, 70, "並べかえた文章の内容に合うものを選べ。", ["Ikeda found the substance behind the taste of kombu soup.", "Scientists around the world soon agreed that umami was a basic taste.", "Ikeda thought that umami was a mixture of sweet and salty tastes.", "The word \"umami\" is still used only in Japan."], ["B で、昆布から glutamic acid を見つけている。", "C に many scientists were not convinced とある。", "4つの語では言い表せない、と考えた。", "英語の辞書にものっている。"], "段落 B・C・E で確かめる", "発見|1908年、{{glutamic acid}}。", "広まり|外国で認められたのは{{2000年ごろ}}。"),
  ]),
  N("leaves", "葉の色が変わるとき", `[A] Every autumn, people travel to the mountains to see leaves turn yellow and red. Many of them would be surprised to learn that one of these colors has been there all summer.

[B] Why a tree should spend energy on a leaf that is about to fall is still not fully understood. One idea is that the red substance protects the leaf from strong light while the tree takes back useful materials from it.

[C] When the days become shorter and colder, the tree stops making chlorophyll. The green slowly disappears, and the yellow behind it comes into view.

[D] Whatever the reason is, the process ends in the same way. A thin layer forms between the leaf and the branch, and one day a light wind is enough to carry the leaf away.

[E] Red is a different story. In most trees, it is not hidden in the summer leaf; it is made in autumn, from the sugar left in the leaf.

[F] Yellow is that color. A green leaf already contains yellow substances, but they are hidden by a much larger amount of a green one called chlorophyll, which the tree uses to make food from sunlight.`, [
    nx("va", 1, "A", ["B", "C", "E", "F"], "F", ["the red substance の説明が、まだない。", "chlorophyll の説明が、まだない。", "「ちがう話」と言うには、先に別の色の話が必要。", "that color は、A の「夏の間ずっとあった色」。"], "one of these colors → that color", "A|{{one of these colors}} has been there all summer。", "F|Yellow is {{that color}}。"),
    nx("vf", 2, "F", ["B", "C", "D", "E"], "C", ["the red substance の説明が、まだない。", "F で説明した chlorophyll を作らなくなると、かくれていた黄色が見えてくる。", "Whatever the reason is の理由が、まだ話題になっていない。", "黄色の話が、まだ終わっていない。"], "かくれていた黄色が見えるまで", "F|黄色は、緑の {{chlorophyll}} にかくれている。", "C|the tree stops making {{chlorophyll}}。"),
    nx("vc", 2, "C", ["B", "D", "E", "F"], "E", ["the red substance が、まだ出てきていない。", "Whatever the reason is の理由が、まだ話題になっていない。", "黄色の話が終わり、「赤はちがう」と話が変わる。", "F は、chlorophyll を紹介する段落で、C の前。"], "黄色 → 赤", "C|{{the yellow}} comes into view。", "E|{{Red}} is a different story。"),
    nx("ve", 2, "E", ["B", "C", "D", "F"], "B", ["赤は秋に作られる。なぜ、落ちる前の葉に力を使うのか、と続く。", "C は、黄色の話。", "the reason は、B の「なぜ」を受ける。", "F は、黄色の話。"], "秋に作る → なぜ作るのか", "E|赤は{{秋に作られる}}。", "B|{{Why}} a tree should spend energy …。全体は A→F→C→E→B→D。"),
    c4("vs", 2, CHO, 70, "並べかえた文章の内容に合うものを選べ。", ["The yellow substances are in the leaf before autumn comes.", "The red color of most leaves is hidden by chlorophyll in summer.", "Scientists fully understand why trees make red leaves.", "Leaves fall only when a strong wind blows."], ["A green leaf already contains yellow substances とある。", "赤は、秋になってから作られる。", "still not fully understood とある。", "a light wind（弱い風）で十分とある。"], "黄色と赤のちがいを整理する", "黄色|夏から{{ある}}。", "赤|秋に{{作られる}}。"),
  ]),
];

// ===== 文法・語彙・整序 =====
export const f = (id: string, d: D, unit: string, prompt: string, options: Four, why: Four, point: string, ...st: string[]) => c4(id, d, unit, 40, `次の文の空所に入る最も適切なものを選べ。\n${prompt.replace("(  )", "(　　)")}`, options, why, point, ...st);
export const y = (id: string, d: D, prompt: string, options: Four, why: Four, point: string, ...st: string[]) => c4(id, d, V2000, 40, `下線部の意味に最も近いものを選べ。\n${prompt}`, options, why, point, ...st);
const S = (univ: string, n: number, id: string, unit: string, title: string, questions: Question[]): ExamPoolSection => ({
  unit, tag: `${univ}:${n}`,
  section: { id: `${univ}-x-${id}`, title, lead: "次の各問いに答えよ。", style: "mix", examOnly: true, questions: questions.map((q) => ({ ...q, id: `${univ}-x-${id}-${q.id}` })) },
});

export const GRAM_KWANSEI: ExamPoolSection[] = [
  S("kwansei-eigo", 3, "gc", G("domeishi"), "文法・語法（3）", [
    f("1", 2, G("jisei"), "By the time you arrive tomorrow evening, we (  ) dinner.", ["will have finished", "have finished", "finished", "are finishing"], ["未来のある時までに終わっている → 未来完了。", "現在完了は tomorrow evening と合わない。", "過去形は未来の話に合わない。", "進行形では「終えている」にならない。"], "by the time＋現在形、主節は未来完了", "目印|{{By the time}} you arrive tomorrow evening。", "形|{{will have}}＋過去分詞。"),
    f("2", 2, G("kateiho"), "If I (  ) about the meeting, I would have attended it.", ["had known", "knew", "have known", "would know"], ["過去の事実と反対 → If S had p.p., S would have p.p.。", "knew なら主節は would attend。", "現在完了は使わない。", "if 節に would は使わない。"], "過去の反対は、if 節に had p.p.", "主節|would {{have attended}} → 過去の話。", "if 節|{{had known}}。"),
    f("3", 2, G("domeishi"), "I look forward to (  ) from you soon.", ["hearing", "hear", "be heard", "have heard"], ["look forward to の to は前置詞 → 動名詞。", "to のあとだが、不定詞ではない。", "原形は来ない。", "原形は来ない。"], "look forward to ～ing", "to|{{前置詞}}の to。", "仲間|be used to ～ing、object to ～ing も同じ。"),
    f("4", 3, G("kandai"), "The house (  ) roof was damaged in the storm has been repaired.", ["whose", "which", "that", "what"], ["the roof of the house → whose roof。", "which だと roof の前に冠詞などが必要。", "that には所有格がない。", "what は先行詞をとらない。"], "名詞の前に置く関係代名詞は whose", "もとの文|{{Its roof}} was damaged。", "あとが名詞|（　）{{roof}} → 所有格。"),
    f("5", 2, G("bunshikobun"), "(  ) from the plane, the island looks like a sleeping cat.", ["Seen", "Seeing", "To see", "Having seen"], ["島は「見られる」側 → 過去分詞。", "島が見ることになってしまう。", "目的「見るために」では、主語の島と合わない。", "島が見たことになってしまう。"], "分詞構文は、主語との関係で決める", "主語|{{the island}}。", "関係|島が{{見られる}} → Seen。"),
    f("6", 2, G("hikaku"), "This box is three times (  ) that one.", ["as heavy as", "heavier as", "as heavier than", "so heavy than"], ["～倍は 倍数＋as 原級 as。", "heavier のあとは than。", "as と than はいっしょに使わない。", "so ～ as の形でも than にはならない。"], "X times as 原級 as ～", "倍数|{{three times}} を as の前に置く。", "別の言い方|three times {{the weight of}} that one。"),
    f("7", 2, G("domeishi"), "The baby is sleeping. Please avoid (  ) noise.", ["making", "to make", "make", "made"], ["avoid は動名詞をとる。", "avoid は to 不定詞をとらない。", "原形は来ない。", "過去分詞は来ない。"], "avoid ～ing", "語法|{{avoid / enjoy / finish / mind}} ～ing。", "意味|音を立てるのを{{さける}}。"),
    f("8", 3, G("jodoshi"), "She isn't answering the phone. She (  ) asleep.", ["must have fallen", "should have fallen", "need not have fallen", "ought to fall"], ["「ねむってしまったにちがいない」過去の推量。", "「ねむるべきだったのに」では意味が合わない。", "「ねむる必要はなかったのに」では意味が合わない。", "「ねむるべきだ」では意味が合わない。"], "must have p.p.＝～したにちがいない", "手がかり|電話に{{出ない}}。", "推量|{{must have}}＋過去分詞。"),
    f("9", 2, G("setsuzokushi"), "Take an umbrella with you (  ) it rains.", ["in case", "unless", "so that", "as if"], ["「雨がふるといけないから」。", "「雨がふらないかぎり」では逆。", "「～するように」では意味が合わない。", "「まるで～のように」では意味が合わない。"], "in case S V＝～するといけないから", "形|in case のあとは{{現在形}}。", "意味|{{用心のため}}に。"),
    f("10", 2, G("zenchishi"), "He was accused (  ) telling a lie.", ["of", "for", "with", "to"], ["accuse A of B「A を B のことで責める・うったえる」。", "blame A for B なら for。", "charge A with B なら with。", "to はとらない。"], "accuse A of B／blame A for B", "形|be {{accused of}} ～ing。", "区別|blame … {{for}}、charge … {{with}}。"),
  ]),
  S("kwansei-eigo", 3, "gd", G("domeishi"), "文法・語法（4）", [
    f("1", 2, G("domeishi"), "I had my bicycle (  ) at the shop yesterday.", ["repaired", "repair", "repairing", "to repair"], ["自転車は「修理される」 → have O p.p.「～してもらう」。", "原形なら O は人。", "自転車が修理することになってしまう。", "have は to 不定詞をとらない。"], "have＋物＋過去分詞", "関係|bicycle は{{修理される}}。", "人なら|have {{him repair}} my bicycle。"),
    f("2", 2, G("futeishi"), "The box was too heavy for me (  ).", ["to lift", "to lift it", "lifting", "lifted"], ["too ～ to do。主語の箱が lift の目的語なので it はいらない。", "it が重なる。", "too ～ to の形にならない。", "too ～ to の形にならない。"], "too ～ for 人 to do", "形|{{too}} heavy for me {{to}} lift。", "注意|so ～ that なら I couldn't lift {{it}}。"),
    f("3", 3, G("tokushu"), "Not until the next morning (  ) that he had lost his key.", ["did he notice", "he noticed", "he did notice", "noticed he"], ["否定の語句が文頭 → 倒置（疑問文の語順）。", "倒置になっていない。", "倒置になっていない。", "一般動詞をそのまま前に出さない。"], "否定語句＋did S 原形", "文頭|{{Not until}} the next morning。", "語順|{{did he notice}}。"),
    f("4", 2, G("kandai"), "This is the reason (  ) I decided to study abroad.", ["why", "which", "what", "how"], ["the reason why S V。あとの文は完全。", "which ならあとの文に名詞の穴が必要。", "what は先行詞をとらない。", "how は the way と結びつく。"], "あとの文が完全なら関係副詞", "先行詞|{{the reason}}。", "あと|I decided to study abroad は{{完全}}。"),
    f("5", 2, G("kateiho"), "I wish I (  ) play the piano as well as you do.", ["could", "can", "will", "may"], ["今の事実と反対の願い → 過去形。", "現在形は使わない。", "will は使わない。", "may は使わない。"], "I wish＋過去形", "願い|{{今}}できないこと。", "形|{{could}} play。"),
    f("6", 2, G("meishi"), "She gave me (  ) about choosing a university.", ["some useful advice", "a useful advice", "many useful advices", "some useful advices"], ["advice は数えられない名詞。", "a はつかない。", "many も複数形も使えない。", "複数形にならない。"], "advice・information・furniture は不可算", "数え方|a {{piece of}} advice。", "量|{{some / much}} advice。"),
    f("7", 2, G("judo"), "I was spoken (  ) by a stranger on my way home.", ["to", "at", "for", "about"], ["speak to 人 の受け身。to が残る。", "この意味では at は使わない。", "「～のために話す」になってしまう。", "「うわさされる」になってしまう。"], "群動詞の受け身は前置詞を残す", "もと|A stranger {{spoke to}} me。", "受け身|I was {{spoken to}} by …。"),
    f("8", 3, G("setsuzokushi"), "Hardly had we left home (  ) it began to rain.", ["when", "than", "that", "until"], ["hardly ～ when …「～するとすぐに…」。", "than は no sooner といっしょに使う。", "that はとらない。", "until では意味が合わない。"], "hardly … when／no sooner … than", "組み合わせ|{{Hardly}} had S p.p. {{when}} …。", "比べる|{{No sooner}} … {{than}} …。"),
    f("9", 2, G("hikaku"), "The older we grow, (  ) we become.", ["the wiser", "the wisest", "wiser", "more wise"], ["The 比較級 ～, the 比較級 …。", "最上級は使わない。", "the が必要。", "the がなく、wise は wiser になる。"], "The 比較級, the 比較級", "前|{{The older}} we grow。", "あと|{{the wiser}} we become。"),
    f("10", 2, G("bunshi"), "There were only a few seats (  ) when we got to the theater.", ["left", "leaving", "leave", "to leave"], ["席は「残されている」 → 過去分詞。", "席が去ることになってしまう。", "原形は名詞をかざれない。", "「去るための席」では意味が合わない。"], "名詞＋過去分詞＝～された名詞", "関係|席が{{残された}}。", "形|a few seats {{left}}。"),
  ]),
];

export const GRAM_RITSUMEI: ExamPoolSection[] = [
  S("ritsumei-eigo", 4, "gc", G("domeishi"), "文法・語法（3）", [
    f("1", 2, G("jisei"), "It has been ten years (  ) my grandfather passed away.", ["since", "when", "before", "after"], ["It has been 期間 since ～「～してから…になる」。", "when では「～してから」にならない。", "before では意味が逆。", "after はこの構文では使わない。"], "It has been 期間 since S 過去形", "形|It {{has been}} ten years {{since}} …。", "書きかえ|Ten years {{have passed}} since …。"),
    f("2", 2, G("domeishi"), "My parents let me (  ) abroad by myself.", ["travel", "to travel", "traveling", "traveled"], ["let O 原形「O に～させてやる」。", "to はつかない（allow me to travel）。", "動名詞は来ない。", "過去分詞は来ない。"], "let O 原形／allow O to do", "使役|{{let}} me travel。", "比べる|{{allow}} me to travel。"),
    f("3", 2, G("kandai"), "That is the town (  ) my mother was born.", ["where", "which", "what", "whom"], ["あとの文が完全 → 関係副詞。", "which なら in が必要。", "what は先行詞をとらない。", "whom は人が先行詞。"], "場所＋完全な文 → where", "あと|my mother was born は{{完全}}。", "書きかえ|the town {{in which}} my mother was born。"),
    f("4", 3, G("kateiho"), "(  ) I in your position, I would accept the offer.", ["Were", "Am", "If", "Had"], ["If I were ～ の if を省いた倒置。", "仮定法の形にならない。", "If I in … では動詞がない。", "Had だと過去分詞が必要。"], "Were I ～＝If I were ～", "もと|{{If I were}} in your position。", "倒置|{{Were I}} in your position。"),
    f("5", 2, G("futeishi"), "He was made (  ) for an hour.", ["to wait", "wait", "waiting", "waited"], ["make O 原形 の受け身では to がつく。", "受け身では to が必要。", "動名詞は来ない。", "過去分詞は来ない。"], "be made to do", "能動|They made him {{wait}}。", "受け身|He was made {{to wait}}。"),
    f("6", 2, G("daimeishi"), "I have two brothers. One lives in Kyoto, and (  ) lives in Osaka.", ["the other", "another", "other", "others"], ["2人のうちの残り1人 → the other。", "another は3つ以上のうちの別の1つ。", "other だけでは使えない。", "others は「ほかの何人か」。"], "2つなら one … the other", "数|{{two}} brothers。", "3人以上|one … another … {{the other}}。"),
    f("7", 2, G("setsuzokushi"), "(  ) he is young, he has a lot of experience.", ["Although", "Despite", "In spite of", "However"], ["あとが S V → 接続詞 Although。", "despite は前置詞。", "in spite of のあとは名詞。", "However he is young では文にならない（However young he is なら可）。"], "although S V／despite 名詞", "あと|he is young（{{S V}}）。", "名詞なら|{{Despite}} his youth。"),
    f("8", 2, G("zenchishi"), "Please finish this work (  ) Friday at the latest.", ["by", "until", "in", "since"], ["「～までに」完了の期限は by。", "until は「～までずっと」。", "曜日に in は使わない。", "since は「～以来」。"], "by＝期限／until＝継続", "動詞|{{finish}}（1回で終わる）。", "語句|at the latest＝{{おそくとも}}。"),
  ]),
  S("ritsumei-eigo", 4, "gd", G("domeishi"), "文法・語法（4）", [
    f("1", 2, G("domeishi"), "Don't forget (  ) the letter on your way to school tomorrow.", ["to mail", "mailing", "mail", "having mailed"], ["これからすること → forget to do。", "forget ～ing は「～したことを忘れる」。", "原形は来ない。", "「投かんしたことを忘れる」では tomorrow と合わない。"], "forget to do（これから）／forget ～ing（したこと）", "時|{{tomorrow}} → まだしていない。", "形|forget {{to mail}}。"),
    f("2", 2, G("jodoshi"), "You (  ) have come so early. The shop doesn't open until ten.", ["need not", "must not", "cannot", "would not"], ["「そんなに早く来る必要はなかったのに」。", "must not have p.p. はふつう使わない。", "「来たはずがない」では、来ているので合わない。", "「来なかっただろう」では合わない。"], "need not have p.p.＝～する必要はなかったのに", "事実|もう{{来てしまった}}。", "意味|来なくても{{よかった}}。"),
    f("3", 2, G("hikaku"), "Mt. Fuji is higher than (  ) in Japan.", ["any other mountain", "any mountains", "all mountains", "other mountain"], ["比較級 than any other 単数名詞＝いちばん。", "other がないと、富士山自身もふくんでしまう。", "all other mountains なら可。", "any が必要。"], "比較級＋than any other＋単数", "形|than {{any other mountain}}。", "書きかえ|the {{highest}} mountain in Japan。"),
    f("4", 3, G("bunshikobun"), "The weather (  ) fine, we decided to have lunch outside.", ["being", "is", "was", "to be"], ["主語つきの分詞構文。", "接続詞なしで S V は2つ並べられない。", "接続詞なしで S V は2つ並べられない。", "不定詞では「～なので」にならない。"], "独立分詞構文：主語＋～ing", "主語|the weather と we が{{ちがう}}。", "もと|{{As}} the weather {{was}} fine, …。"),
    f("5", 2, G("judo"), "English is a language (  ) in many parts of the world.", ["spoken", "speaking", "speaks", "to speak"], ["ことばは「話される」 → 過去分詞。", "ことばが話すことになってしまう。", "動詞が2つになる。", "「話すための」では意味が合わない。"], "名詞＋過去分詞の後置修飾", "関係|language は{{話される}}。", "補うと|which {{is spoken}} …。"),
    f("6", 3, G("kandai"), "(  ) is often the case with him, he was late for the meeting.", ["As", "What", "It", "Which"], ["As is often the case with ～「～にはよくあることだが」。", "What は文全体を指せない。", "It だと接続詞が必要。", "Which は文頭に置けない。"], "As is often the case with ～", "決まった形|{{As is}} often the case with him。", "指すもの|あとの{{主節全体}}。"),
    f("7", 2, G("bunkei"), "The news made her (  ).", ["happy", "happily", "happiness", "to be happy"], ["make O C。C は形容詞。", "副詞は補語にならない。", "「彼女＝幸福」にならない。", "make は to 不定詞をとらない。"], "make O 形容詞", "関係|she {{is happy}}。", "形|make {{O}} {{C}}。"),
    f("8", 2, G("kanryo"), "How long (  ) each other?", ["have you known", "do you know", "are you knowing", "did you known"], ["今まで続いている状態 → 現在完了。", "期間をたずねるときに現在形は使わない。", "know は進行形にしない。", "did のあとは原形。"], "状態動詞の継続は現在完了", "語句|{{How long}}＝どのくらいの間。", "注意|know は{{進行形にしない}}。"),
  ]),
  S("ritsumei-eigo", 5, "vc", V2000, "語彙（3）", [
    f("1", 2, V2000, "We were all impressed by her (  ) to solving difficult problems.", ["approach", "approval", "appearance", "appeal"], ["approach to ～「～への取り組み方」。", "approval は「承認」。", "appearance は「外見・出現」。", "appeal は「うったえ・魅力」。"], "approach to ～ing", "あと|{{to solving}} … → 取り組み方。", "形|この to は{{前置詞}}。"),
    f("2", 2, V2000, "The museum has a large (  ) of paintings from the nineteenth century.", ["collection", "connection", "correction", "conclusion"], ["絵の「収集品」。", "「つながり」。", "「訂正」。", "「結論」。"], "形の似た語を区別する", "結びつき|a {{collection}} of paintings。", "動詞|{{collect}}＝集める。"),
    f("3", 2, JUKU, "The meeting was (  ) off because many members were sick.", ["called", "taken", "turned", "set"], ["call off「中止する」。", "take off は「離陸する・ぬぐ」。", "turn off は「（スイッチを）切る」。", "set off は「出発する」。"], "call off＝cancel", "理由|多くの人が{{病気}}。", "語|{{call off}}＝中止する。put off＝延期する。"),
    f("4", 2, V2000, "This medicine is (  ) for headaches.", ["effective", "efficient", "sufficient", "affected"], ["薬が「よく効く」。", "「効率がよい」は、薬には使わない。", "「十分な」では、よく効く意味にならない。", "「影響を受けた」。"], "effective＝効果がある／efficient＝効率がよい", "主語|{{medicine}}。", "語|{{effect}}（効果）の形容詞。"),
    y("5", 2, "The two countries finally reached an agreement after {{prolonged}} discussions.", ["very long", "quite secret", "rather friendly", "highly expensive"], ["prolong「長引かせる」の形容詞。", "「秘密の」ではない。", "「友好的な」ではない。", "「高価な」ではない。"], "prolonged＝長引いた", "手がかり|{{finally}}（ついに）。", "語|{{long}} がふくまれている。"),
    y("6", 2, "He {{came across}} an old photograph while cleaning his room.", ["found by chance", "searched for", "threw away", "copied down"], ["ぐうぜん見つけた。", "さがしていたのではない。", "「捨てた」ではない。", "「写した」ではない。"], "come across＝ぐうぜん見つける・出会う", "場面|そうじの{{とちゅう}}。", "同じ意味|{{run across}}／find by chance。"),
    y("7", 2, "The instructions were {{ambiguous}}, so each of us did something different.", ["having more than one meaning", "written in large letters", "easy to remember", "given in a loud voice"], ["いくつもの意味にとれる → 人によって行動がちがった。", "字の大きさではない。", "覚えやすさではない。", "声の大きさではない。"], "ambiguous＝あいまいな", "手がかり|each of us did {{something different}}。", "反対|{{clear}}。"),
    y("8", 3, "She {{persisted in}} asking questions until she understood everything.", ["continued", "disliked", "stopped", "avoided"], ["わかるまで、たずね「つづけた」。", "「きらった」は逆。", "「やめた」は逆。", "「さけた」は逆。"], "persist in ～ing＝～しつづける", "手がかり|{{until}} she understood everything。", "語|{{persist in}}＝やめずに続ける。"),
  ]),
  S("ritsumei-eigo", 5, "vd", V2000, "語彙（4）", [
    f("1", 2, V2000, "The factory plans to (  ) its production by twenty percent next year.", ["expand", "expect", "explain", "expose"], ["生産を「広げる・ふやす」。", "「予想する」は by twenty percent と合わない。", "「説明する」。", "「さらす」。"], "expand＝拡大する", "目的語|{{production}}（生産）。", "程度|{{by}} twenty percent＝20%分。"),
    f("2", 1, V2000, "I couldn't (  ) the restaurant; it was too expensive.", ["afford", "effort", "offer", "refer"], ["cannot afford ～「～するよゆうがない」。", "effort は名詞「努力」。", "「申し出る」では理由と合わない。", "「言及する」では理由と合わない。"], "can't afford ～＝高くて手が出ない", "理由|too {{expensive}}。", "形|cannot {{afford}} (to buy) ～。"),
    f("3", 2, JUKU, "She takes (  ) her mother; they have the same smile.", ["after", "over", "in", "up"], ["take after「（親などに）似ている」。", "take over は「引きつぐ」。", "take in は「取り入れる・だます」。", "take up は「始める・（場所を）とる」。"], "take after＝resemble", "手がかり|the {{same}} smile。", "語|{{take after}}＝似ている（血のつながりのある人に）。"),
    f("4", 2, V2000, "There was no (  ) that he had been in the room that night.", ["evidence", "influence", "patience", "absence"], ["彼がいたという「証拠」がなかった。", "「影響」では意味が合わない。", "「がまん強さ」では意味が合わない。", "「不在」では意味が合わない。"], "evidence that ～＝～という証拠", "that|{{同格}}の that。", "結びつき|There is no {{evidence}} that ～。"),
    y("5", 2, "We must {{take into account}} the opinions of local people.", ["consider", "ignore", "publish", "change"], ["考えに入れる。", "「無視する」は逆。", "「出版する」ではない。", "「変える」ではない。"], "take ～ into account＝～を考えに入れる", "目的語|地元の人の{{意見}}。", "同じ意味|take ～ into {{consideration}}。"),
    y("6", 2, "The old bridge was {{demolished}} last month.", ["pulled down", "painted again", "opened to cars", "made longer"], ["こわされた。", "ぬり直したのではない。", "開通したのではない。", "長くしたのではない。"], "demolish＝取りこわす", "目的語|古い{{橋}}。", "同じ意味|{{pull down}}／tear down。"),
    y("7", 2, "His answer was {{brief}} but clear.", ["short", "wrong", "polite", "late"], ["短いが、はっきりしていた。", "まちがいなら clear と並びにくい。", "「ていねいな」ではない。", "「おそい」ではない。"], "brief＝短い", "結びつき|{{brief}} answer / visit / explanation。", "熟語|in {{brief}}＝手短に言えば。"),
    y("8", 3, "The scientist's theory was {{initially}} rejected by most experts.", ["at first", "in secret", "for no reason", "without delay"], ["「最初は」受け入れられなかった。", "「ひそかに」ではない。", "「理由なく」ではない。", "「すぐに」とは意味がちがう。"], "initially＝はじめは", "語|{{initial}}（最初の）の副詞。", "ふくみ|あとで{{認められた}}ことを、におわせる。"),
  ]),
];

export const od = (id: string, d: D, unit: string, prompt: string, tokens: string[], point: string, ...st: string[]): Question => ({ id, type: "B", difficulty: d, points: 5, seconds: 90, skill: "思考・判断・表現", unit, prompt, answer: { kind: "order", tokens }, point, steps: steps(st) }) as Question;
const X = (id: string, title: string, questions: Question[]): ExamPoolSection => ({
  unit: G("bunkei"), tag: "kwansei-eigo:4",
  section: { id: `kwansei-eigo-x-${id}`, title, lead: "次の各日本文に合うように、与えられた語句を並べかえて英文を完成させよ。", style: "reading", examOnly: true, pick: 5, material: [{ kind: "text", body: "文頭に来る語も小文字にはしていない。語句はそのままの形で用いる。" }], questions },
});
export const SEIJO_KWANSEI: ExamPoolSection[] = [
  X("oc", "語句整序（3）", [
    od("1", 1, G("bunkei"), "「この本を読めば、日本の歴史がよくわかります。」", ["This book", "will give", "you", "a good understanding", "of", "Japanese history"], "無生物主語＋give 人 物", "主語|{{This book}} が主語（この本があなたに理解をあたえる）。", "語順|give {{you}} {{a good understanding}}。"),
    od("2", 2, G("hikaku"), "「彼女ほど一生けんめい働く人に、私は会ったことがない。」", ["I", "have never", "met", "anyone", "who works", "as hard", "as she does"], "never … anyone who ～ as … as", "骨組み|I {{have never met}} anyone。", "かざり|{{who works}} as hard as she does。"),
    od("3", 2, G("setsuzokushi"), "「問題は、だれがその費用をはらうかだ。」", ["The question", "is", "who", "will", "pay", "the cost"], "補語になる間接疑問", "骨組み|{{The question is}} ～。", "語順|who が主語なので {{who will pay}}。"),
    od("4", 2, G("futeishi"), "「彼が時間どおりに来ることは、めったにない。」", ["It", "is rare", "for him", "to come", "on time"], "It is 形容詞 for 人 to do", "形式主語|{{It}} is rare …。", "意味上の主語|{{for him}} to come。"),
    od("5", 3, G("tokushu"), "「私が探していたのは、まさにこの写真だ。」", ["It", "is", "this very picture", "that", "I", "have been", "looking for"], "強調構文 It is ～ that …", "強めたい語|{{this very picture}}（まさにこの写真）。", "残り|{{that}} I have been looking for。"),
    od("6", 2, G("bunshi"), "「彼は目を閉じて、音楽を聞いていた。」", ["He", "was listening", "to the music", "with", "his eyes", "closed"], "with O p.p.＝O を～したまま", "形|{{with}} his eyes {{closed}}。", "関係|目は{{閉じられる}} → 過去分詞。"),
  ]),
  X("od", "語句整序（4）", [
    od("1", 2, G("kateiho"), "「水がなければ、私たちは生きられないだろう。」", ["If", "it", "were not", "for water", "we", "could not", "live"], "If it were not for ～＝～がなければ", "決まった形|{{If it were not for}} water。", "主節|we {{could not}} live。"),
    od("2", 2, G("kandai"), "「彼が言ったことは、本当だとわかった。」", ["What", "he said", "turned out", "to be", "true"], "What S V が主語／turn out to be ～", "主語|{{What he said}}（彼が言ったこと）。", "動詞|{{turned out to be}}＝～だとわかった。"),
    od("3", 2, G("hikaku"), "「若いうちに、できるだけ多くの本を読みなさい。」", ["Read", "as many books", "as you can", "while", "you", "are young"], "as many 名詞 as S can", "まとまり|{{as many books}} as you can。", "時|{{while}} you are young。"),
    od("4", 2, G("domeishi"), "「先生は、その生徒が試験に合格するのを手伝った。」", ["The teacher", "helped", "the student", "pass", "the exam"], "help O (to) 原形", "形|helped {{the student}} {{pass}}。", "to|to はつけても{{つけなくてもよい}}。"),
    od("5", 3, G("setsuzokushi"), "「彼女はとても親切な人なので、みんなに好かれている。」", ["She", "is", "such", "a kind person", "that", "everyone", "likes", "her"], "such a 形容詞 名詞 that ～", "語順|{{such}} a kind person（such のあとに a）。", "比べる|{{so}} kind a person／so kind that。"),
    od("6", 2, G("kanryo"), "「私が駅に着いたとき、電車はすでに出ていた。」", ["The train", "had already", "left", "when", "I", "got", "to the station"], "過去のある時より前 → 過去完了", "先に起きた|電車が出た → {{had left}}。", "基準|{{when}} I got to the station。"),
  ]),
];
