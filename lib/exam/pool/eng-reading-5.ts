// 共通テスト型「英語リーディング」の追加の問題 (2026-12-29)。第1問 (r1)・第4問 (r4w)・第6問 (r5 物語)・第7問 (r6 説明文)・第8問 (r8)。
// 英文・場面・人名・数字はすべてオリジナル (実在の試験・教科書・市販教材・ニュース記事の文は使っていない)。
// 科学の説明文は、広く知られたことだけを書き、実験の数字は架空の例 (one class など) として書いた。
// 選択肢の順はシードで変わる (type "B"。正解は options の先頭)。
// 検算: phone-basket 72＋48＋80＝200・124＋36＋40＝200／newspaper 42−28＝14
import type { Material, QuestionB } from "@/lib/moshi/types";
import type { ExamPoolSection } from "./types";
import { en, OUTLINE, place, q } from "./eng-reading-3";

const U = "h-eng-skill-chobun";
const sec = (tag: "r1" | "r4w" | "r5" | "r6" | "r8", id: string, title: string, lead: string, material: Material[], questions: QuestionB[]): ExamPoolSection => ({ unit: U, tag, section: { id: `xr-${tag}-${id}`, title, lead: `${lead}次の英文を読み、問いに答えよ。`, style: "reading", material, questions } });

const R1: ExamPoolSection[] = [
  sec("r1", "music-room", "音楽室の使い方の変更", "あなたは学校の掲示板で、音楽室についてのお知らせを読んでいる。", [
    en("Notice: Music Room", `From Monday, November 9, the music room will close at 5:30 p.m. instead of 6:30 p.m. because the lights are being repaired.

・ The brass band will practice in the gym until the repair is finished.
・ Other students can use the piano in Room 204. Write your name on the list on the door by noon.
・ Please take your instruments home this Friday. Nothing can be left in the music room over the weekend.

The repair will take two weeks. — Ms. Baker`, [{ word: "repair", meaning: "修理する・修理" }, { word: "instrument", meaning: "楽器" }]),
  ], [
    q("mr-why", 1, 60, "音楽室の閉まる時刻が早くなるのはなぜか。", ["The lights are being fixed.", "The brass band needs more time.", "The piano is broken.", "Ms. Baker is leaving school."], ["the lights are being repaired の言いかえ。", "吹奏楽部は体育館で練習する。", "ピアノがこわれたとは書かれていない。", "先生がやめる話は出てこない。"], "because のあとが理由", ["本文", "{{because the lights are being repaired}}。"], ["言いかえ", "repaired → {{fixed}}。"]),
    q("mr-friday", 1, 60, "金曜日に、生徒がしなければならないことは何か。", ["Take home things they keep in the music room", "Write their names on the list in the gym", "Move the piano to Room 204", "Help Ms. Baker repair the lights"], ["楽器を持ち帰る。週末は何も置いておけない。", "名前を書くのは204教室のドアの紙。", "ピアノは204教室にもうある。", "修理を手伝う話は出てこない。"], "Please 〜 this Friday を見る", ["本文", "Please {{take your instruments home this Friday}}。"], ["理由", "{{Nothing can be left}} in the music room over the weekend。"]),
  ]),
  sec("r1", "game-change", "友だちからのメッセージ（待ち合わせ）", "あなたは、バスケットボールの試合を見に行く友だちの Lily とメッセージをやりとりしている。", [
    en("Messages from Lily", `Lily: Hi! The game tomorrow will start at 1:00, not at 3:00. My brother's team is playing first.
You: Oh, then we can't have lunch at the café, can we?
Lily: No, but we can buy sandwiches near the gym and eat them there. Eating is OK on the second floor.
You: Great. Shall I meet you at the station at 12:00?
Lily: Make it 11:40. The sandwich shop is always crowded at noon. And bring something warm to wear. The gym is cold!`),
  ], [
    q("gc-time", 1, 60, "2人は何時に駅で会うか。", ["11:40", "12:00", "1:00", "3:00"], ["Make it 11:40（11時40分にしよう）と言っている。", "はじめの案。店が混むので早めた。", "試合の始まる時刻。", "試合のもとの時刻。"], "Make it 〜＝〜にしよう", ["案", "Shall I meet you … at {{12:00}}?"], ["変更", "{{Make it 11:40}}。"]),
    q("gc-lunch", 1, 60, "2人は昼食をどこで食べるつもりか。", ["On the second floor of the gym", "At the café", "At the station", "In the sandwich shop"], ["買ったサンドイッチを、体育館の2階で食べる。", "時間がないので、カフェには行かない。", "駅は待ち合わせの場所。", "店では買うだけ。"], "there が指す場所", ["本文", "buy sandwiches near the gym and {{eat them there}}。"], ["確かめる", "{{Eating is OK on the second floor}}。"]),
  ]),
];

const R4W: ExamPoolSection[] = [
  sec("r4w", "class-newspaper", "学級新聞の記事の下書き（朝の新聞読み）", "あなたは、クラスで始めた活動について英語で記事を書いている。下書きと、先生のコメントを読み、問いに答えよ。", [
    en("Draft: Ten Minutes with a Newspaper", `Since September, our class has read a newspaper for ten minutes every morning. (1) Newspapers are made of paper. We started this because our teacher was surprised that only a few of us knew the name of the new mayor.

[A] Each student chooses one article and writes a short comment on a card. [B] The cards are put on the wall, and other students can write replies on them. [C]

In a survey in December, 42 percent of the class said that they talk about the news with their families. In September, it was 28 percent. (2) I had fun. I used to read only the sports pages, but now I also read about science. [D]`, [{ word: "mayor", meaning: "市長" }, { word: "article", meaning: "記事" }]),
    en("Comments from your teacher", `(1) This sentence is true, but it does not help readers. Tell them the purpose of the activity.
(2) Use the numbers you wrote just before this. What changed?
(3) Please add a last sentence that invites other classes to join.
One more thing: some readers may think writing a comment is difficult. Add this sentence at the best place, [A]–[D]: "It can be just one sentence, such as 'I want to know more about this.'"`),
  ], [
    q("np-purpose", 1, 75, "コメント (1) をもとに、下線部 (1) を書きかえた文として最も適切なものはどれか。", ["Our goal is to become more interested in what is happening in society.", "Our classroom is on the third floor.", "A newspaper costs less than a magazine.", "Reading in the morning makes me sleepy."], ["次の文の「市長の名前を知らなかった」という理由と合う、活動の目的。", "教室の場所は、目的ではない。", "値段は、目的ではない。", "活動の目的を伝えていない。"], "purpose＝目的。前後の文とつながるもの", ["次の文", "{{We started this because}} … knew the name of the new mayor。"], ["選ぶ", "{{Our goal is to}} 〜 が目的を表します。"]),
    place("np-insert", "It can be just one sentence, such as 'I want to know more about this.'", 1, ["[A] の前には、It が指す comment がまだ出ていない。", "直前の a short comment を It で受け、短くてよいと説明している。", "[C] の直前は replies（返事）の話で、It が何を指すかわからない。", "[D] は記事の終わりで、書き方の説明の場所ではない。"], ["It の中身", "It ＝ {{a short comment}}。"], ["場所", "それが出た文のすぐあと、{{[B]}}。"]),
    q("np-change", 2, 90, "コメント (2) をもとに、下線部 (2) の代わりに入れる文として最も適切なものはどれか。", ["This means that more of us now share the news at home than before.", "This means that fewer of us read newspapers than before.", "This means that 70 percent of us like our families.", "This means that the survey was done twice in December."], ["28%から42%へ、14ポイントふえた。家族とニュースの話をする人がふえた。", "読む人がへったという数字ではない。", "2つの数を足しても意味がない。", "調べたのは9月と12月。"], "数が何の割合かを読み直す", ["数", "{{28}} percent（9月）→ {{42}} percent（12月）。"], ["中身", "{{talk about the news with their families}} をする人の割合です。"]),
    q("np-last", 2, 75, "コメント (3) をもとに、記事の最後に加える文として最も適切なものはどれか。", ["Why don't you start this ten-minute habit in your class, too?", "Our class will stop this activity in January.", "The sports pages are the best part of a newspaper.", "Please return the cards to our teacher."], ["ほかのクラスをさそう文になっている。", "やめると書くと、さそう文にならない。", "自分の好みの話で、さそっていない。", "カードを返す話は、さそう文ではない。"], "invite＝さそう", ["コメント", "{{invites other classes to join}}。"], ["形", "{{Why don't you}} 〜?＝〜してはどうですか。"]),
  ]),
];

const R5: ExamPoolSection[] = [
  sec("r5", "lighthouse-letters", "物語（灯台の手紙）", "あなたは、英語の授業で読む物語のあらすじを、ノートにまとめている。", [
    en("The Lighthouse Letters", `When Nora was fifteen, her family moved to a small island because her father had become the new lighthouse keeper. Nora hated it. There was no movie theater, no shopping street, and only nine students in the whole school. In the first month, she wrote to her best friend, Kim, almost every day. Kim answered every letter at first, but by winter her replies had become short, and in January they stopped.

One stormy evening, the lights in the lighthouse went out. Nora's father had gone to the mainland to buy parts, and he couldn't come back because of the waves. Nora remembered that he had once shown her the old hand lamp. She climbed the 142 steps, lit the lamp, and moved a wooden board up and down in front of it, just as her father had taught her. She did this for three hours, until the storm passed. Her arms hurt so much that she couldn't hold a pen the next day.

A week later, a letter came. It was not from Kim. "Dear lighthouse keeper," it said. "I am the captain of a fishing boat. On the night of the storm, we were lost. We were about to give up when we saw a light. It wasn't as regular as usual, and one of my men said, 'That's not a machine. Someone is up there.' All six of us came home. Thank you, whoever you are."

Nora read the letter many times. Then she took out her pen. She wrote to the captain first. After that, she wrote to Kim, but this time she did not write about what the island didn't have. She wrote about the 142 steps, the sound of the waves, and the six men she had never met.

Two weeks later, Kim's answer came. It was four pages long, and it began, "Tell me more."`, [{ word: "lighthouse keeper", meaning: "灯台守" }, { word: "mainland", meaning: "本土" }, { word: "regular", meaning: "規則正しい" }]),
  ], [
    q("lh-order", 2, 110, "あらすじのノートに、次の出来事を起きた順に並べる。最も適切なものはどれか。\nA. Kim stopped writing to Nora.\nB. Nora wrote to the captain.\nC. Nora used the hand lamp for three hours.\nD. The captain thanked the lighthouse keeper.", ["A → C → D → B", "C → A → D → B", "A → D → C → B", "A → C → B → D"], ["1月に手紙がとだえる→嵐の夜→1週間後に船長の手紙→返事を書く。", "手紙がとだえたのは、嵐より前。", "船長の礼は、嵐のあと。", "Nora が書いたのは、船長の手紙を読んだあと。"], "段落ごとに出来事を1つ書き出す", ["段落", "①とだえる ②{{嵐の夜}} ③{{船長の手紙}} ④返事。"], ["目印", "{{A week later}}・{{Two weeks later}}。"]),
    q("lh-man", 2, 100, "船員の1人が“That's not a machine.”と言ったのはなぜか。", ["The light did not flash in its usual regular way.", "The light was much brighter than usual.", "He knew that Nora's father was not on the island.", "He heard someone calling from the lighthouse."], ["It wasn't as regular as usual とあり、人の手で動かしているとわかった。", "明るさの話は書かれていない。", "父がいないことは知らなかった。", "声が聞こえたとは書かれていない。"], "せりふの直前に根拠がある", ["直前", "It {{wasn't as regular as usual}}。"], ["Nora の動作", "板を手で上下させていたので、光がそろいませんでした。"]),
    q("lh-kim", 3, 120, "終わりの手紙で、Kim の返事が長くなったのはなぜだと考えられるか。", ["Nora's letter was no longer full of complaints, and it made Kim curious.", "Nora asked Kim to write at least four pages.", "Kim had decided to move to the island.", "Kim had read the captain's letter in the newspaper."], ["島に「ないもの」ではなく、島であったことを書いた。返事は「もっと話して」。", "長さをたのんだとは書かれていない。", "引っこす話は出てこない。", "新聞の話は出てこない。"], "前の手紙と、今度の手紙のちがい", ["ちがい", "{{this time}} she did not write about what the island didn't have。"], ["結果", "{{\"Tell me more.\"}}＝もっと知りたい。"]),
    q("lh-theme", 3, 120, "この物語で、Nora はどのように変わったか。", ["She began to see the value of the place where she lived.", "She learned that she should never write letters.", "She decided to leave the island as soon as possible.", "She became afraid of storms and the sea."], ["はじめは島をきらい、終わりには階段や波の音を友だちに伝えている。", "手紙を書き続けている。", "出て行く話は出てこない。", "こわがる様子は書かれていない。"], "はじめと終わりの気持ちをくらべる", ["はじめ", "{{Nora hated it}}。"], ["終わり", "{{the 142 steps, the sound of the waves}} を自分から書いています。"]),
  ]),
  sec("r5", "last-bread", "物語（さいごのパン）", "あなたは、英語の授業で読む物語のあらすじを、ノートにまとめている。", [
    en("The Last Loaf", `Every evening at seven, just before closing, an old man came into the bakery where Theo worked after school. He always bought the last loaf of white bread and always said the same thing: "It's a good day to have bread."

Theo thought he was strange. The bread was never fresh at that hour, and the man never asked for a lower price. One day, there were two loaves left. The man bought only one. "Leave the other for someone who comes after me," he said. Theo didn't tell him that no one ever came after him.

In December, the man didn't come for three days. On the fourth evening, Theo put the last loaf in a bag and asked his boss, Mrs. Rossi, where the man lived. She looked at him for a moment and wrote an address on a piece of paper.

The man opened the door in a thick sweater. He had a bad cold. In the kitchen, there was a photo of a young couple in front of a shop. Theo knew the door in the photo. It was the door of the bakery.

"My wife and I opened it in 1974," the man said. "Mrs. Rossi bought it from us when my wife became ill. At the end of the day, my wife was always sad if a loaf was left. She said, 'Somebody worked hard to make it.' So I used to buy it from her, and that made her laugh."

Theo put the bread on the table. He didn't know what to say, so he said, "It's a good day to have bread." The old man looked at him, and then he laughed for a long time.

The next evening, at five to seven, Theo took a loaf from the shelf, put his own coins next to the cash register, and wrote on the bag, "For someone who comes after me."`, [{ word: "loaf", meaning: "パン1かたまり（複数形 loaves）" }, { word: "cash register", meaning: "レジ" }]),
  ], [
    q("lb-strange", 1, 80, "はじめ、Theo が老人を変わった人だと思った理由の1つはどれか。", ["He bought old bread without asking for a discount.", "He bought many loaves for his family.", "He came to the bakery early in the morning.", "He never said anything in the shop."], ["焼きたてではないのに、安くしてと言わなかった。", "いつも1つだけ。", "閉まる直前の夜7時に来た。", "いつも同じことを言っていた。"], "Theo thought 〜 のあとに理由", ["本文", "The bread was {{never fresh}} … the man {{never asked for a lower price}}。"], ["言いかえ", "a lower price → {{a discount}}。"]),
    q("lb-photo", 2, 100, "台所の写真から、Theo が気づいたことは何か。", ["The old man had a connection with the bakery.", "The old man had been a photographer.", "Mrs. Rossi was the old man's daughter.", "The bakery would close soon."], ["写真のドアが、自分の働くパン屋のドアだった。", "写真家だったとは書かれていない。", "店を買った人。娘ではない。", "閉店の話は出てこない。"], "Theo knew 〜 が気づきの文", ["気づき", "{{Theo knew the door in the photo}}。"], ["意味", "It was the door of {{the bakery}}：老人は店と関係がある。"]),
    q("lb-reason", 3, 110, "老人が毎日、最後のパンを買っていたのはなぜか。", ["His wife had been sad when bread was left, and he wanted to keep doing what made her happy.", "He couldn't afford fresh bread in the morning.", "He wanted to check whether Mrs. Rossi was working hard.", "He gave the bread to birds in the park."], ["妻は売れ残りを悲しみ、彼が買うと笑った。その習慣を続けている。", "お金がなかったとは書かれていない。", "働きぶりを調べる話はない。", "鳥の話は出てこない。"], "昔の話の中に、今の行動の理由がある", ["妻の言葉", "{{Somebody worked hard to make it}}。"], ["彼の行動", "So I used to buy it from her, and {{that made her laugh}}。"]),
    q("lb-ending", 3, 120, "最後の場面で、Theo がしたことの意味として最も適切なものはどれか。", ["He carried on the old man's kindness in his own way.", "He took a loaf home because he was hungry.", "He made a mistake with the money in the cash register.", "He tried to make the old man buy more bread."], ["自分のお金でパンを買い、「あとに来る人のために」と、老人の言葉を書いた。", "家に持ち帰ったとは書かれていない。", "自分のコインを、わざとレジの横に置いた。", "老人に買わせようとはしていない。"], "同じ言葉がくり返される所に注目", ["老人", "Leave the other {{for someone who comes after me}}。"], ["Theo", "袋に、同じ言葉を書きました。carry on＝受けつぐ。"]),
  ]),
];

const R6: ExamPoolSection[] = [
  sec("r6", "salt-ice", "説明文（塩と氷）", "あなたは、理科と英語の合同授業の発表のために、記事を読んでメモを作っている。", [
    en("Why Do We Put Salt on Icy Roads?", `On cold winter mornings, you may see trucks spreading salt on the roads. Why salt? The answer begins with what happens on the surface of ice. Even when the temperature is a little below zero, the surface of ice is not completely quiet. Some tiny parts of the ice are melting into water, while some of the water is freezing again. Usually, these two changes are in balance, so the ice seems to stay the same.

When salt is added, it dissolves in the thin water on the surface. The salt gets in the way of the water when it tries to freeze again. Melting continues, but freezing becomes slower. As a result, the ice slowly turns into salt water. In other words, salt does not make the ice warm. In fact, the temperature of the ice and salt goes down, because melting takes in heat from around it. People once used this fact to make ice cream before there were electric freezers.

There is a limit, however. Fresh water freezes at zero degrees, and water with more salt freezes at a lower temperature, but only down to about minus 21 degrees. In places colder than that, road salt is of no use, so people use sand instead. Sand does not melt ice. It only helps tires hold the road.

Salt also brings problems. It can make cars and bridges rust. When snow melts, the salt flows into rivers and the soil, and it can harm plants and fish. For this reason, some cities have started to use less salt. One way is to spread salt water before it snows. Because the salt is already on the road, ice does not stick to it easily, and less salt is needed than when dry salt is put on ice later.

So the next time you see white powder on a winter road, remember that it is part of a small battle between melting and freezing, and that using more is not always better.`, [{ word: "dissolve", meaning: "とける（液体にまざる）" }, { word: "rust", meaning: "さびる" }, { word: "stick to", meaning: "〜にくっつく" }]),
  ], [
    q("salt-balance", 1, 90, "メモの空所に入るものはどれか。\n【0度より少し低い温度の氷の表面】\nmelting and freezing are (　　) → the ice seems to stay the same", ["happening at the same speed", "both stopped completely", "happening only at night", "making the ice warmer"], ["these two changes are in balance（つり合っている）の言いかえ。", "表面は not completely quiet で、変化は続いている。", "夜だけとは書かれていない。", "氷をあたためるとは書かれていない。"], "in balance＝つり合って", ["本文", "these two changes are {{in balance}}。"], ["言いかえ", "つり合う＝とける速さとこおる速さが{{同じ}}。"]),
    q("salt-how", 2, 110, "塩が氷をへらすしくみの説明として最も適切なものはどれか。", ["Salt makes it harder for the water to freeze again, while melting continues.", "Salt gives heat to the ice and makes it warm.", "Salt covers the ice and keeps the sunlight in.", "Salt makes the ice so heavy that it breaks."], ["gets in the way of the water when it tries to freeze again とある。", "does not make the ice warm と、はっきり打ち消している。", "日光の話は出てこない。", "重さの話は出てこない。"], "get in the way of＝じゃまをする", ["しくみ", "Melting {{continues}}, but freezing becomes {{slower}}。"], ["打ち消し", "{{salt does not make the ice warm}}。"]),
    q("salt-sand", 2, 100, "とても寒い地方で、塩のかわりに砂を使うのはなぜか。", ["Salt cannot melt ice there, and sand helps tires hold the road.", "Sand melts ice faster than salt does.", "Sand is easier to dissolve in water.", "Salt is not sold in cold places."], ["約マイナス21度より低いと塩は役に立たない。砂はタイヤのすべりを防ぐ。", "砂は氷をとかさない。", "砂がとけるとは書かれていない。", "売っていないとは書かれていない。"], "however のあとの「限界」を読む", ["限界", "only down to {{about minus 21 degrees}}。"], ["砂", "It only {{helps tires hold the road}}。"]),
    q("salt-water", 3, 120, "雪がふる前に塩水をまく方法について、本文から分かることはどれか。", ["It can reduce the amount of salt that reaches rivers.", "It uses more salt than spreading dry salt on ice.", "It works only after the snow has melted.", "It makes bridges stronger."], ["使う塩が少なくてすむので、川や土に流れる塩もへらせる。", "less salt is needed とある。", "ふる前にまく方法。", "橋はさびることがある、という話だけ。"], "2つの文の情報をつなぐ", ["事実①", "the salt {{flows into rivers}}。"], ["事実②", "{{less salt is needed}} → 流れる量もへります。"]),
    q("salt-title", 3, 100, "発表の結論として、本文の内容に最も合うものはどれか。", ["Salt is useful on icy roads, but we should use it carefully.", "Cities should stop using salt and use only sand.", "The more salt we use, the safer the roads always become.", "Salt was first used to make roads, not ice cream."], ["しくみと効き目を説明したあと、害と、へらすくふうを述べている。", "砂だけにするとは言っていない。", "using more is not always better と言っている。", "道路とアイスクリームのどちらが先かは書かれていない。"], "最後の段落＝全体のまとめ", ["まとめ", "{{using more is not always better}}。"], ["構成", "しくみ → 限界 → {{問題とくふう}} → まとめ。"]),
  ]),
  sec("r6", "handwriting-notes", "説明文（手書きとキーボード）", "あなたは、「ノートの取り方」について発表するために、記事を読んでメモを作っている。", [
    en("Pen or Keyboard?", `Many students now take notes on a computer. Typing is fast, and the notes are easy to read and share. But is fast always good for learning?

Imagine two students in the same class. Ella types almost every word the teacher says. Sam writes by hand, and because he cannot write fast enough, he has to choose. He listens, decides what is important, and puts it into his own words. After class, Ella has three full pages, and Sam has only one. Who will remember more?

Some researchers have studied this question. In several studies, students who wrote by hand did better on questions that asked them to explain ideas, while there was little difference on questions about simple facts. The researchers think that the reason is not the pen itself. When we type quickly, we can copy words without thinking about them. When we write slowly, we are forced to think while we listen. However, other studies did not find such a clear difference, so we should be careful before we say that handwriting is always better.

What seems to matter most is what you do with the information. In one class, students who typed were asked to stop every ten minutes and write a two-sentence summary. These students did as well as those who wrote by hand. Reviewing is important, too. Notes that are never read again are not very helpful, no matter how they were made.

There are also cases in which a computer is clearly the better choice. For students who have difficulty holding a pen, typing makes it possible to take part in class. When a group writes a report together, a shared file saves a lot of time.

In short, the best tool depends on the purpose. If you want to understand something difficult, try writing it by hand in your own words. If you need a complete record, type it. Either way, stop from time to time and ask yourself, "What did I just learn?"`, [{ word: "summary", meaning: "要約" }, { word: "be forced to", meaning: "〜せざるをえない" }]),
  ], [
    q("note-sam", 1, 90, "Sam について、本文に書かれていることはどれか。", ["He chooses important points because he cannot write everything.", "He writes down every word the teacher says.", "He has more pages of notes than Ella.", "He copies Ella's notes after class."], ["速く書けないので、大事なところを選んで自分の言葉にする。", "すべて打ちこむのは Ella。", "Sam は1ページだけ、Ella は3ページ。", "写させてもらう話は出てこない。"], "because のあとの理由までセットで", ["本文", "because he cannot write fast enough, {{he has to choose}}。"], ["言いかえ", "decides what is important → {{chooses important points}}。"]),
    q("note-result", 2, 110, "メモの空所に入るものはどれか。\n【いくつかの研究の結果】\nHandwriting group: better on questions about (　　)\nFacts: little difference", ["explaining ideas", "remembering simple facts", "typing speed", "drawing pictures"], ["questions that asked them to explain ideas で、手書きのほうがよかった。", "単純な事実の問題では、差がほとんどなかった。", "打つ速さを調べたのではない。", "絵の話は出てこない。"], "while で、2つの結果をくらべている", ["差があった", "questions that asked them to {{explain ideas}}。"], ["差がない", "{{while}} there was little difference on … simple facts。"]),
    q("note-reason", 2, 110, "研究者が考える、手書きがよい結果になった理由はどれか。", ["Writing slowly makes students think while they listen.", "A pen is easier to hold than a computer.", "Handwritten notes are easier to share.", "Students who write by hand study longer at home."], ["we are forced to think while we listen の言いかえ。", "ペンそのものが理由ではない、と言っている。", "共有しやすいのは、打ったノート。", "家での勉強時間の話は出てこない。"], "the reason is not A. のあとに本当の理由", ["打ち消し", "the reason is {{not the pen itself}}。"], ["理由", "{{forced to think while we listen}}。"]),
    q("note-class", 3, 120, "打ってノートを取った生徒に、10分ごとに要約を書かせた例は、何を示しているか。", ["Typing can also work well if students think about the content.", "Typing always gives better results than handwriting.", "Students should not write summaries during class.", "Ten-minute classes are the best for learning."], ["手書きの生徒と同じくらいよい結果になった。大事なのは情報をどう扱うか。", "同じくらいで、いつも上とは言っていない。", "要約を書いて、よい結果になっている。", "授業の長さの話ではない。"], "例の直前の文が、言いたいこと", ["主張", "What seems to matter most is {{what you do with the information}}。"], ["例", "These students did {{as well as}} those who wrote by hand。"]),
    q("note-conclusion", 3, 110, "発表の最後のスライドに書く、本文のまとめとして最も適切なものはどれか。", ["Choose the tool for your purpose, and stop to think about what you learned.", "Throw away your computer and always use a pen.", "Handwriting is always better for every student.", "Take as many notes as possible, and do not read them again."], ["the best tool depends on the purpose と、What did I just learn? の2点が入っている。", "コンピューターがよい場合も述べている。", "always better と言う前に注意が必要、と述べている。", "読み返さないノートは役に立たない、と述べている。"], "In short のあとが、まとめ", ["1点目", "{{the best tool depends on the purpose}}。"], ["2点目", "{{stop from time to time and ask yourself}}。"]),
  ]),
];

const R8: ExamPoolSection[] = [
  sec("r8", "phone-basket", "意見文の構想（授業の前にスマートフォンを預けるか）", "あなたは「授業の前にスマートフォンをかごに預ける」というきまりについて英語で意見文を書く。手順にそって資料を読み、問いに答えよ。", [
    en("Step 1: Opinions", `Nico (first-year student)
Even when my phone is in my bag, I keep thinking about messages. If I put it in a basket before class, I could forget about it and listen to the teacher.

Ms. Ortiz (English teacher)
I sometimes ask students to look up words or take photos of the board with their phones. If the phones are in a basket every day, we lose a useful tool. I'd prefer a rule that lets each teacher decide.

Mr. Lin (parent)
My son is allergic to some foods, and I want to be able to reach him in an emergency. But if the school office can take my call and find him quickly, I don't mind the rule.

Bea (third-year student)
In my old school, we put our phones in a box every morning. At first I was angry, but soon we started talking more during breaks. I also think students should learn to control themselves without a rule.`, [{ word: "allergic", meaning: "アレルギーがある" }, { word: "emergency", meaning: "緊急のとき" }]),
    OUTLINE("Students should put their phones in a basket before each class.", "Students can pay more attention in class.", "Students like the rule better after they try it."),
    en("Source A", `Researchers asked 90 university students to take a short test in three groups. The first group left their phones in another room. The second group kept their phones in their bags. The third group put their phones on their desks with the sound off. All the phones were silent, and no one touched them. However, the first group had the best average score, and the third group had the lowest. The researchers think that part of our mind is used just to stop ourselves from thinking about the phone. When the students were asked about it, most of them said that their phones had not affected them at all.`),
    { kind: "table", caption: 'Source B: "Do you agree with the phone basket rule?" (200 students at a high school that started the rule in April)', head: ["", "In April", "In July"], rows: [["I agree.", "72", "124"], ["I'm not sure.", "48", "36"], ["I don't agree.", "80", "40"]] },
  ], [
    q("ph-both", 1, 90, "Ms. Ortiz と Mr. Lin の両方がふれていることはどれか。", ["situations in which a phone is useful", "students who talk more during breaks", "the cost of buying baskets", "messages that students receive in class"], ["Ms. Ortiz は調べものや写真、Mr. Lin は緊急の連絡に、電話が役立つと言っている。", "休み時間の話は Bea。", "費用の話は、だれもしていない。", "メッセージの話は Nico。"], "2人の話を、一つ上の言葉でまとめる", ["Ortiz", "we lose {{a useful tool}}。"], ["Lin", "{{reach him in an emergency}}。"]),
    q("ph-lin", 2, 90, "Mr. Lin の意見として最も適切なものはどれか。", ["He can accept the rule if the school can contact his son quickly.", "He is strongly against the rule in any case.", "He wants his son to keep his phone on the desk.", "He thinks the school office should be closed."], ["But if 〜, I don't mind the rule と、条件つきで認めている。", "条件がそろえばかまわない、と言っている。", "机に置くことは求めていない。", "事務室には電話を受けてほしいと思っている。"], "if ＋ I don't mind ＝条件つきの賛成", ["条件", "if the school office can {{take my call and find him quickly}}。"], ["結論", "{{I don't mind}} the rule。"]),
    q("ph-reason1", 2, 105, "あなたの立場を支える Reason 1 として、Step 1 の意見をもとに書けるものはどれか。", ["Students can stop worrying about messages and may talk more with each other.", "Teachers can use phones as a tool whenever they want.", "Students can learn to control themselves without a rule.", "Parents can call their children directly at any time."], ["Nico（メッセージを忘れられる）と Bea（会話がふえた）の意見をまとめている。", "かごに入れると使えなくなる、という反対の意見。", "きまりはいらない、という考えにつながる。", "かごに入れると、直接は連絡できない。"], "賛成の理由は、賛成側の意見から作る", ["Nico", "I could {{forget about it}} and listen。"], ["Bea", "we started {{talking more during breaks}}。"]),
    q("ph-a", 3, 120, "Source A をもとに、Reason 2 を支える内容として最も適切なものはどれか。", ["Even silent phones can lower students' scores when they are near.", "Phones affect students only when they make a sound.", "Students in the third group used their phones during the test.", "Most students knew that their phones had affected them."], ["音を切ってだれもさわらなくても、机の上に置いた組がいちばん低かった。", "全部、音を切ってあった。", "no one touched them（だれもさわっていない）。", "ほとんどの学生は、影響はなかったと答えた。"], "3つの組は、置き場所だけがちがう", ["条件", "{{All the phones were silent}}, and no one touched them。"], ["結果", "別の部屋＝最高、{{机の上＝最低}}。"]),
    q("ph-b", 3, 120, "Source B をもとに、Reason 3 を支える内容として最も適切なものはどれか。", ["The number of students who agreed rose from 72 to 124, and those who disagreed fell by half.", "Fewer than half of the students agreed with the rule in July.", "The number of students who were not sure increased by 12.", "Most students agreed with the rule in April."], ["賛成は52人ふえ、反対は80人から40人へ半分になった。", "7月は200人中124人で、半分より多い。", "48人から36人へ、12人へった。", "4月の賛成は72人で、反対の80人より少ない。"], "へった数は「何分の一」かも見る", ["賛成", "124−72＝{{52}}人ふえた。"], ["反対", "80 → 40：{{半分}}。"]),
  ]),
];

export const ENG_READING_POOL_5: ExamPoolSection[] = [...R1, ...R4W, ...R5, ...R6, ...R8];
