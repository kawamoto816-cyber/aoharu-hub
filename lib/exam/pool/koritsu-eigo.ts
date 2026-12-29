// 公立高校入試型「英語」の対話文・資料の読み取り (tag "k-taiwa") と、長文読解 (tag "k-chobun") の追加 (2026-12-29)。
// 中学校で習う文法・語いの範囲で、すべて書き下ろした（人物・店・催しは架空）。習っていない語には注をつけた。
// 選択肢の順はシードで変わる (type "B"。正解は先頭)。
// 検算: bus 10:05＋25分＝10:30・帰り 14:40／festival 200×3＋150×2＝900、10%引き 810／survey 30人中12人＝40%／library 5冊・2週間 6/10→6/24
import type { Material, Question, QuestionB } from "@/lib/moshi/types";
import type { ExamPoolSection } from "./types";

const U = "j-en-3-chobun";
type Four = [string, string, string, string];
const q = (id: string, d: 1 | 2 | 3, prompt: string, options: Four, why: Four, point: string, ...st: [string, string][]): QuestionB => ({
  id, type: "B", difficulty: d, points: d === 1 ? 3 : 4, seconds: d === 1 ? 60 : d === 2 ? 80 : 100,
  skill: "思考・判断・表現", prompt,
  answer: { kind: "choice", options, correct: 0, why: why.map((w, i) => (i ? `誤り。${w}` : `正しい。${w}`)) },
  point, steps: st.map(([title, body]) => ({ title, body })),
}) as QuestionB;
const t = (id: string, prompt: string, accept: string[], point: string, ...st: [string, string][]): Question => ({
  id, type: "B", difficulty: 2, points: 4, seconds: 80, skill: "思考・判断・表現", prompt,
  answer: { kind: "term", accept, script: "any" }, point, steps: st.map(([title, body]) => ({ title, body })),
}) as Question;
const en = (title: string, body: string, notes?: [string, string][]): Material => ({ kind: "passage", lang: "en", title, body, ...(notes ? { notes: notes.map(([word, meaning]) => ({ word, meaning })) } : {}) });
const sec = (tag: string, id: string, title: string, material: Material[], questions: Question[]): ExamPoolSection => ({
  unit: U, tag, section: { id: `ke-${id}`, title, lead: "次の英文や資料を読んで、あとの問いに答えなさい。", style: "reading", examOnly: true, material, questions },
});

export const KORITSU_EIGO_POOL: ExamPoolSection[] = [
  sec("k-taiwa", "bus", "対話文と資料（動物園へのバス）", [
    { kind: "table", caption: "Green Zoo Bus（zoo＝動物園行き）", head: ["", "Station", "Green Zoo", "Zoo → Station"], rows: [["No. 1", "9:20", "9:45", "13:10"], ["No. 2", "10:05", "10:30", "14:40"], ["No. 3", "10:50", "11:15", "16:10"]] },
    en("Yui and Mark", `Yui and Mark, a student from Canada, are at the station. It is 9:40 on Sunday.

Yui: Oh, no! The first bus has already left.
Mark: That's OK. We can take the next one. (  A  )
Yui: About twenty-five minutes. So we'll get to the zoo at ten thirty.
Mark: Good. What do you want to see first?
Yui: The baby lions! They were born in April. We can see them only from eleven to twelve.
Mark: Then we have to go there first. How about lunch?
Yui: I made sandwiches for us. There's a large park in the zoo, so (  B  )
Mark: Great! Thank you, Yui. By the way, I have to be back at the station by three thirty. I'm going to meet my host father there.
Yui: No problem. Let's stay at the zoo as long as we can. We'll take the bus that leaves the zoo (  C  ).`, [["sandwich", "サンドイッチ"], ["host father", "ホームステイ先のお父さん"]]),
  ], [
    q("a", 1, "（ A ）に入る最も適当なものを選びなさい。", ["How long does it take?", "How much is it?", "How many buses are there?", "How old is the zoo?"], ["「約25分」と、かかる時間を答えている。", "値段をたずねる文。", "数をたずねる文。", "古さをたずねる文。"], "答えから、たずねる文を決める", ["答え", "About {{twenty-five minutes}}（時間の長さ）。"], ["たずね方", "{{How long}} does it take?"]),
    q("b", 1, "（ B ）に入る最も適当なものを選びなさい。", ["we can eat them there.", "we can't eat lunch.", "I will buy lunch at a shop.", "we should go home early."], ["サンドイッチを作ってきた。広い公園がある。だから、そこで食べられる。", "食べる場所がある。", "もう作ってある。", "帰る話ではない。"], "so（だから）のあとに来る内容", ["前", "{{sandwiches}} と large {{park}}。"], ["つながり", "だから、{{そこで食べられる}}。"]),
    q("c", 2, "（ C ）に入る時刻として最も適当なものを、表を見て選びなさい。", ["at 14:40", "at 13:10", "at 16:10", "at 10:30"], ["3時30分までに駅に着ける、いちばんおそいバス。15時5分ごろに着く。", "間に合うが、「できるだけ長く」いるなら 14:40 のほうが合う。", "3時30分に間に合わない。", "動物園に着く時刻。"], "条件：15:30 までに駅へもどる・できるだけ長くいる", ["条件", "by {{three thirty}}＋{{as long as we can}}（できるだけ長く）。"], ["表", "{{14:40}} 発 → 約25分で 15:05 ごろ。16:10 発では、おそい。"]),
    q("d", 1, "2人が乗るバスは、表のどれですか。", ["No. 2", "No. 1", "No. 3", "No. 1 and No. 3"], ["今は9時40分。次のバスは10時5分。", "もう出てしまった。", "その前に No. 2 がある。", "乗るのは1つだけ。"], "今の時刻 9:40 と表をくらべる", ["今", "{{9:40}}。9:20 発は出たあと。"], ["次", "{{10:05}} 発 ＝ No. 2。10:30 着と合う。"]),
    q("e", 2, "本文の内容に合うものを選びなさい。", ["They will see the baby lions before lunch.", "Mark made sandwiches for Yui.", "The baby lions were born in winter.", "Yui is going to meet her host father."], ["11時から12時に見て、そのあとお昼を食べる。", "作ったのは Yui。", "4月に生まれた。", "会うのは Mark。"], "だれが・いつ、を確かめる", ["ライオン", "{{eleven to twelve}}。"], ["注意", "サンドイッチは {{Yui}}、待ち合わせは {{Mark}}。"]),
  ]),
  sec("k-taiwa", "fes", "対話文と資料（文化祭のチケット）", [
    { kind: "table", caption: "School Festival Food Tickets", head: ["Food", "Price"], rows: [["Curry and rice", "300 yen"], ["Noodles", "200 yen"], ["Ice cream", "150 yen"], ["Tea", "100 yen"]] },
    { kind: "text", body: "★ Buy your tickets by Friday! You can get 10% off if you buy five or more tickets.（10% off＝10%引き）\n★ You can buy tickets at the student council room from 12:30 to 13:00.\n（student council room＝生徒会室）" },
    en("Riku and Ms. Lee", `Riku: Ms. Lee, are you coming to our school festival on Saturday?
Ms. Lee: Yes, of course. My two children are coming, too. What can we eat there?
Riku: Look at this. My class is going to sell noodles. We practiced making them many times.
Ms. Lee: They sound good! Then we will have three noodles. My children love ice cream, so I want two of them, too.
Riku: Thank you! You need five tickets, so (  A  )
Ms. Lee: Really? That's nice. When should I buy the tickets?
Riku: Before the festival. Please go to the student council room by Friday.
Ms. Lee: I have a meeting at lunch time on Friday. (  B  )
Riku: That's fine. The room is open from twelve thirty today, too.
Ms. Lee: OK. I will go there after lunch. What are you going to do on Saturday, Riku?
Riku: I'm going to cook in the morning and play the guitar in the afternoon. Please come to the gym at two!`),
  ], [
    q("a", 2, "（ A ）に入る最も適当なものを選びなさい。", ["you can buy them at a lower price.", "you must buy one more ticket.", "you can't buy them today.", "you have to make noodles."], ["5枚以上で10%引きになる。", "5枚で足りている。", "今日も買える。", "作るのは Riku のクラス。"], "資料の「五枚以上で10％引き」を使う", ["枚数", "noodles {{3}}＋ice cream {{2}}＝5枚。"], ["資料", "five or more → {{10% off}}。"]),
    q("b", 1, "（ B ）に入る最も適当なものを選びなさい。", ["Can I buy them today?", "Can I eat lunch with you?", "Do you have a meeting, too?", "Is the festival on Friday?"], ["Riku が「今日も12時半から開いている」と答えている。", "昼食の話ではない。", "Riku の会議の話ではない。", "文化祭は土曜日。"], "次の返事からさかのぼる", ["前", "金曜の昼は{{会議}}。"], ["あと", "That's fine. … {{today}}, too."]),
    t("c", "Ms. Lee が払う金額はいくらですか。数字で答えなさい（単位の「円」は書かなくてよい）。", ["810", "810円", "810 yen"], "合計を出してから10％引き", ["合計", "200×3＋150×2＝{{900円}}。"], ["割引", "900×0.9＝{{810円}}。"]),
    q("d", 1, "Riku が土曜日の午後にすることを選びなさい。", ["He will play the guitar in the gym.", "He will cook noodles.", "He will sell tickets.", "He will have a meeting."], ["午後2時に体育館で演奏する。", "料理は午前中。", "チケットは金曜日まで。", "会議は Ms. Lee。"], "in the morning と in the afternoon を分ける", ["午前", "{{cook}}。"], ["午後", "play the {{guitar}}、gym で2時。"]),
    q("e", 2, "本文と資料の内容に合うものを選びなさい。", ["Ms. Lee will go to the student council room today.", "Ms. Lee has three children.", "Riku's class will sell ice cream.", "People can buy tickets on Saturday morning."], ["「昼食のあとに行く」と言っている。", "子どもは2人。", "めん類を売る。", "金曜日までに買う。"], "資料と会話の両方で確かめる", ["今日", "I will go there {{after lunch}}。"], ["期限", "by {{Friday}}。"]),
  ]),
  sec("k-taiwa", "survey", "対話文と資料（家の手伝いの調査）", [
    { kind: "table", caption: "What do you do to help at home?（30 students, one answer each）", head: ["Answer", "Students"], rows: [["Washing the dishes", "12"], ["Cleaning the bath", "8"], ["Cooking", "4"], ["Walking the dog", "3"], ["Nothing", "3"]] },
    en("In English Class", `Mr. Brown: Today, let's talk about your survey. What did you find, Hana?
Hana: Washing the dishes was the most popular answer. (  A  ) of the students in our class do it.
Kota: I clean the bath every day. I didn't know that seven other students do the same thing!
Mr. Brown: Who cooks for the family?
Hana: I do. My parents come home late on Tuesdays, so my brother and I cook dinner. At first, it took two hours to make curry. Now we need only forty minutes.
Kota: That's great. I can't cook at all. I'm a little (  B  ) because my grandmother does everything in the kitchen.
Mr. Brown: Why don't you start with something easy, Kota?
Kota: OK. I'll make breakfast this Sunday. Hana, what should I make?
Hana: How about eggs and rice? You can't make a mistake!
Mr. Brown: Three students answered "Nothing." What do you think about that?
Hana: I don't think they are lazy. One of them told me that he practices soccer until seven every day.
Kota: But we all can do something small. (  C  ), we can carry our own dishes to the kitchen.`, [["survey", "調査"], ["lazy", "なまけた"]]),
  ], [
    q("a", 2, "（ A ）に入る最も適当なものを、表を見て選びなさい。", ["Forty percent", "Twelve percent", "Thirty percent", "Half"], ["30人中12人。12÷30＝0.4。", "12は人数。", "30は全体の人数。", "半分なら15人。"], "割合＝その人数÷全体", ["数", "{{12}}人／{{30}}人。"], ["割合", "12÷30＝{{40%}}。"]),
    q("b", 2, "（ B ）に入る最も適当なものを選びなさい。", ["embarrassed（はずかしい）", "excited（わくわくした）", "angry（おこった）", "sleepy（ねむい）"], ["料理がまったくできず、祖母にすべてしてもらっているから。", "わくわくする理由がない。", "おこる理由がない。", "ねむい話ではない。"], "because のあとの理由を読む", ["できない", "I {{can't cook}} at all。"], ["気持ち", "祖母が全部している → {{はずかしい}}。"]),
    q("c", 1, "（ C ）に入る最も適当なものを選びなさい。", ["For example", "However", "Because", "At last"], ["「小さなこと」の例を挙げている。", "逆のことを言っているのではない。", "あとに理由が来ているのではない。", "「ついに」では合わない。"], "例を出すときの For example", ["前", "{{something small}}（小さなこと）。"], ["例", "自分の皿を{{台所へ運ぶ}}。"]),
    q("d", 1, "Hana について、本文の内容に合うものを選びなさい。", ["She cooks dinner with her brother on Tuesdays.", "She cleans the bath every day.", "She can't make curry.", "She practices soccer until seven."], ["両親がおそい火曜日に、兄（弟）と作る。", "それは Kota。", "40分で作れるようになった。", "それは、別の生徒。"], "だれのことかを区別する", ["Hana", "{{Tuesdays}}・brother・dinner。"], ["Kota", "{{bath}}。"]),
    q("e", 2, "本文と表の内容に合うものを選びなさい。", ["Eight students in the class clean the bath.", "Kota made breakfast last Sunday.", "Hana thinks the three students are lazy.", "More students cook than clean the bath."], ["表に8人とある。Kota と、ほかの7人。", "作るのは、次の日曜日。", "なまけているとは思わない、と言っている。", "料理は4人、ふろそうじは8人。"], "表の数字と会話を合わせる", ["ふろ", "Kota＋{{seven}} other students＝{{8}}。"], ["Hana", "I {{don't}} think they are lazy。"]),
  ]),
  sec("k-taiwa", "lib", "対話文と資料（市の図書館）", [
    { kind: "text", body: "【City Library】\nOpen: 9:00 – 19:00（Closed on Mondays）\nBooks: 5 books for two weeks\nDVDs: 2 DVDs for one week\nStudy room: Please write your name at the desk. You can use it for three hours.\n★ English Story Time: Every second Saturday 14:00 –（for children under seven）\n   We need volunteers! Please come to the desk by June 5.\n（volunteer＝ボランティア　second＝2番目の）" },
    en("At the Library", `Emma has just come to Japan from Australia. She is at the city library with her classmate, Shun.

Emma: This library is beautiful! I want to borrow these three books. How long can I keep them?
Shun: For (  A  ). Today is June 10, so you have to bring them back by June 24.
Emma: I see. Look, they have an English story time. I want to be a volunteer!
Shun: You are good at reading to children, right? But look at the date. (  B  )
Emma: Oh, that's too bad.
Shun: Wait. Let's ask the woman at the desk.
(They talk to the woman.)
Woman: Thank you for asking. Actually, one of our volunteers has a cold. Can you come this Saturday at one thirty? The story time starts at two, but we need some time to choose a book.
Emma: Yes! I'll bring a picture book from Australia. It's about a koala who can't sleep.
Woman: Wonderful. The children will love it.
Shun: Can I help, too? My English isn't so good, but I can show the pictures to the children.
Emma: That's a big help! If someone holds the book, I can use my hands when I read.`),
  ], [
    q("a", 1, "（ A ）に入る最も適当なものを、資料を見て選びなさい。", ["two weeks", "one week", "three hours", "seven days"], ["本は5冊まで2週間。6月10日から24日まで。", "1週間は DVD。", "3時間は学習室。", "7日では、17日までになる。"], "本・DVD・学習室を区別する", ["資料", "Books: for {{two weeks}}。"], ["日付", "6/10 ＋ {{14日}} ＝ 6/24。"]),
    q("b", 2, "（ B ）に入る最も適当なものを選びなさい。", ["We are too late.", "We have a lot of time.", "The library is closed today.", "You don't like children."], ["しめ切りは6月5日。今日は6月10日。", "しめ切りはすぎている。", "今、図書館の中にいる。", "読み聞かせが得意だと言っている。"], "しめ切り June 5 と今日 June 10", ["しめ切り", "by {{June 5}}。"], ["今日", "{{June 10}} → もうおそい。Emma も that's too bad と言う。"]),
    q("c", 1, "Emma は、土曜日の何時に図書館へ行きますか。", ["At 1:30", "At 2:00", "At 9:00", "At 7:00"], ["本をえらぶ時間が必要なので、1時半。", "2時は、始まる時刻。", "9時は、開館の時刻。", "19時は、閉館の時刻。"], "始まる時刻と、行く時刻のちがい", ["始まる", "{{two}}。"], ["行く", "{{one thirty}}（本を選ぶため）。"]),
    q("d", 2, "図書館の人が Emma にたのんだのはなぜですか。", ["One of the volunteers was sick.", "The library had no books in English.", "Shun couldn't speak English.", "The children wanted to see a koala."], ["ボランティアの1人が、かぜをひいた。", "英語の本がないとは言っていない。", "Shun の英語とは関係がない。", "コアラは、本の話。"], "Actually（じつは）のあとに理由", ["理由", "one of our volunteers {{has a cold}}。"], ["だから", "今度の土曜日に来てほしい。"]),
    q("e", 2, "Shun がすることとして、本文の内容に合うものを選びなさい。", ["He will hold the book and show the pictures.", "He will read the story in Japanese.", "He will choose a book about Japan.", "He will borrow five books."], ["Emma が手を使えるように、本を持って絵を見せる。", "日本語で読むとは言っていない。", "本は Emma が持ってくる。", "本を借りるのは Emma で、3冊。"], "最後の2人の会話", ["Shun", "I can {{show the pictures}}。"], ["Emma", "someone {{holds the book}} → 手が使える。"]),
  ]),
  sec("k-chobun", "piano", "長文読解（駅のピアノ）", [
    en("The Piano at the Station", `Aya was fourteen years old. She started to play the piano when she was five, but last year she stopped. She was always nervous at concerts, and one day she made many mistakes in front of a lot of people. After that, she didn't want to touch the piano.

One afternoon in October, Aya missed her train. The next train was thirty minutes later. There was an old piano in the station, and a sign on it said, "Please play me." Nobody was near it. Aya sat down and looked at the keys for a while. Then, very quietly, she began to play ①an easy song that she learned when she was a child.

When she finished, she heard a small sound. An old man was standing behind her, and he was clapping his hands. "Thank you," he said. "My wife often played that song. She died two years ago. I come to this station every Friday to go to the hospital, but today is the first day that I feel happy here."

Aya didn't know what to say. She wanted to tell him that she made a mistake in the middle of the song. But he was smiling, and his eyes were wet. "I play here on Fridays," she said. ②It was not true, but she wanted it to be true.

The next Friday, Aya went to the station again. The old man was there with two friends. She made some mistakes, but nobody cared. By December, more than ten people were waiting for her every Friday. Some of them sang. A little girl danced.

Now Aya is in high school. She sometimes plays at big concerts, and she still gets nervous. When that happens, she closes her eyes and thinks of the station. "I don't play because I want to be perfect," she says. "I play because (    )."`, [["nervous", "緊張した"], ["key", "（ピアノの）けんばん"], ["clap", "（手を）たたく"], ["wet", "ぬれた"], ["care", "気にする"]]),
  ], [
    q("a", 1, "Aya が1年前にピアノをやめたのはなぜですか。", ["Because she made many mistakes at a concert.", "Because she wanted to play soccer.", "Because her piano was too old.", "Because she had to study for a test."], ["大勢の前で、たくさんまちがえたから。", "サッカーの話はない。", "古いのは駅のピアノ。", "テストの話はない。"], "第1段落に理由がある", ["出来事", "{{many mistakes}} in front of a lot of people。"], ["そのあと", "didn't want to {{touch}} the piano。"]),
    q("b", 2, "下線部①を聞いた老人が、うれしかったのはなぜですか。", ["Because his wife often played the song.", "Because he wrote the song.", "Because he was a piano teacher.", "Because his train came on time."], ["なくなった妻が、よくひいていた曲だった。", "作ったとは言っていない。", "先生だとは言っていない。", "電車の話ではない。"], "老人のことばの2文目", ["妻", "{{My wife}} often played that song。"], ["今", "2年前に{{なくなった}}。"]),
    q("c", 2, "下線部②「It was not true」とありますが、本当ではなかったのはどんなことですか。", ["Aya が毎週金曜日に駅でピアノをひいていること", "Aya が曲の途中でまちがえたこと", "老人が毎週金曜日に駅に来ること", "老人の妻がなくなったこと"], ["その日が初めてだった。でも、本当にしたいと思った。", "まちがえたのは本当。", "老人が来るのは本当。", "なくなったのは本当。"], "It は直前に言ったこと", ["言ったこと", "I {{play here on Fridays}}。"], ["本当は", "この日が{{初めて}}。"]),
    q("d", 1, "12月には、金曜日の駅はどうなっていましたか。", ["More than ten people came to listen to Aya.", "Only the old man came to listen.", "A new piano was put in the station.", "Aya stopped playing because she was nervous."], ["10人をこえる人が待っていた。歌う人も、おどる子もいた。", "友だちも来て、ふえていった。", "新しいピアノの話はない。", "ひきつづけている。"], "By December, …", ["人数", "{{more than ten}} people。"], ["ようす", "{{sang}}・danced。"]),
    q("e", 3, "（　　）に入る最も適当なものを選びなさい。", ["someone may need the song", "I want to win a prize", "I never make mistakes", "my teacher tells me to play"], ["完ぺきのためではなく、聞く人のため、という気持ち。駅での体験と合う。", "賞の話はない。", "まちがえることはある。", "先生に言われたからではない。"], "完ぺき ⇔ だれかのため", ["ちがう", "to be {{perfect}} のためではない。"], ["体験", "老人の{{うれしい気持ち}}。"]),
    q("f", 2, "本文の内容に合うものを選びなさい。", ["Aya still gets nervous at big concerts.", "Aya missed her train on Sunday.", "The old man went to the station to play the piano.", "Aya told the old man about her mistake."], ["今も緊張するが、駅を思い出す。", "金曜日のことだとわかる。", "病院に行くために来ていた。", "言いたかったが、言わなかった。"], "still（今でも）に注意", ["今", "she {{still}} gets nervous。"], ["老人", "to go to the {{hospital}}。"]),
  ]),
  sec("k-chobun", "bag", "長文読解（海とビニールぶくろ）", [
    en("Kenta's Speech", `Hello, everyone. Today, I'm going to talk about something that I found on the beach.

Last summer, I visited my uncle. He is a fisherman and lives near the sea. One morning, he took me to the beach and said, "Let's clean this place before breakfast." I thought that it was easy because the beach looked beautiful. But when we walked slowly and looked down, I saw a lot of small things between the stones: bottle caps, straws, and pieces of plastic bags. After one hour, our two big bags were full.

"Where do they come from?" I asked. My uncle showed me a bottle. There was the name of a shop on it. The shop was in a city that was one hundred kilometers away from the sea! "Trash in the street goes into small rivers when it rains," he said. "Then it goes into big rivers, and it comes here. People in the city think that the sea is far away. But ①it isn't."

I was surprised. I live in a city, too. After I came home, I walked along the small river near my house with my sister. We found the same things there. We picked up forty-three pieces of trash in thirty minutes.

I told my classmates about ②this, and five of them came with me the next week. We made a map. We put a red mark on it when we found trash. Soon we learned something interesting. Most of the red marks were near the park. There was no trash box there! We wrote a letter to the city, and in November, the city put two trash boxes in the park. Now there is less trash in the river.

I can't clean all the beaches in the world. But I can start from the river near my house. The sea begins (    ). Thank you for listening.`, [["fisherman", "漁師"], ["bottle cap", "ペットボトルのふた"], ["straw", "ストロー"], ["trash", "ごみ"], ["mark", "印"]]),
  ], [
    q("a", 1, "Kenta が、浜のそうじを簡単だと思ったのはなぜですか。", ["Because the beach looked beautiful.", "Because the beach was small.", "Because many people were helping.", "Because he often cleaned beaches."], ["きれいに見えたから。", "広さの話はない。", "おじと2人だった。", "いつもしているとは言っていない。"], "because のあと", ["見た目", "the beach {{looked beautiful}}。"], ["実際", "石の間に、小さな{{ごみ}}がたくさん。"]),
    q("b", 2, "下線部①「it isn't」の意味として最も適当なものを選びなさい。", ["The sea is not far away from the city.", "The city is not beautiful.", "The bottle is not new.", "The river is not long."], ["街のごみは、川を通って海に来る。だから、海は「遠く」ない。", "街の美しさの話ではない。", "びんの新しさの話ではない。", "川の長さの話ではない。"], "省略：it isn't (far away)", ["前", "the sea is {{far away}} と思っている。"], ["But", "そうでは{{ない}}。"]),
    q("c", 1, "ごみが海に来るまでの順として正しいものを選びなさい。", ["street → small river → big river → sea", "sea → big river → small river → street", "small river → street → big river → sea", "street → big river → small river → sea"], ["雨で道から小さな川へ、大きな川へ、海へ。", "逆の順。", "道が先。", "小さな川が先。"], "おじのことばを順に読む", ["雨", "street → {{small rivers}}。"], ["つぎ", "{{big rivers}} → here（海）。"]),
    q("d", 2, "下線部②「this」が指す内容を選びなさい。", ["家の近くの川にも、海と同じごみがあったこと", "おじが漁師をしていること", "公園にごみ箱がなかったこと", "市に手紙を書いたこと"], ["前の段落で、川で43個のごみを拾ったことを言っている。", "おじの仕事のことではない。", "これは、地図を作ったあとでわかったこと。", "手紙は、そのあと。"], "this は直前の内容", ["前の段落", "川で{{同じもの}}を見つけた。"], ["あと", "5人が{{いっしょに来た}}。"]),
    q("e", 2, "地図を作ってわかったことは何ですか。", ["There was a lot of trash near the park because there was no trash box.", "There was a lot of trash near the shop because it was popular.", "There was no trash near the park.", "The river was one hundred kilometers long."], ["赤い印の多くが公園の近くで、ごみ箱がなかった。", "店の近くの話ではない。", "公園の近くがいちばん多い。", "100キロは、街から海までのきょり。"], "Soon we learned something interesting.", ["印", "{{near the park}}。"], ["理由", "{{no trash box}}。"]),
    q("f", 3, "（　　）に入る最も適当なものを選びなさい。", ["at our feet in the city", "at the end of summer", "on my uncle's boat", "in the bottle"], ["街の道や川が海につながっている、というスピーチのまとめ。", "季節の話ではない。", "船の話ではない。", "びんの中の話ではない。"], "スピーチ全体のまとめを考える", ["前の文", "{{the river near my house}} から始める。"], ["まとめ", "海は、{{街の足もと}}から始まっている。"]),
  ]),
  sec("k-chobun", "obento", "長文読解（父のお弁当）", [
    en("My Father's Lunch Box", `My father is a bus driver. He never cooked when I was small. My mother made my lunch every day, and it was always colorful and pretty. But last April, my mother started to work at a hospital. She leaves home at six in the morning. "I'll make Mei's lunch," my father said. My mother and I looked at each other. ①We were both worried.

On the first day, I opened my lunch box at school. There was only rice and a big piece of fried chicken. It was all brown and white. My friend Saki said, "Wow, it's so simple!" and laughed. I closed the box quickly. That evening, I said to my father, "Please don't make my lunch again. I'll buy bread." He didn't say anything. He just washed the lunch box.

But the next morning, there was a lunch box on the table. It had rice, chicken, and one small tomato. The day after that, there were two tomatoes and some green beans. I didn't say "thank you," but I ate everything.

One night in June, I couldn't sleep, so I went to the kitchen to drink water. It was almost midnight. My father was there. He was watching a cooking video on his phone, and he was trying to cut a carrot into a flower. There were many pieces of carrot on the table. None of them looked like flowers. He didn't see me. ②I went back to my room without drinking water.

The next day, there was an orange star in my lunch box. Maybe it was a flower. Saki looked at it and said, "That's cute! Is it a star?" "No," I said. "It's a flower. My father made it."

After school, I bought a small notebook. On the first page, I wrote, "Today's lunch was delicious. I liked the flower." I put it in the empty lunch box and gave it to my father. He read it, turned around, and started to wash the box. He washed it for a very long time.`, [["colorful", "色あざやかな"], ["fried chicken", "からあげ"], ["green bean", "さやいんげん"], ["carrot", "にんじん"], ["empty", "からの"]]),
  ], [
    q("a", 1, "下線部①で、2人が心配したのはなぜですか。", ["Because Mei's father never cooked before.", "Because Mei didn't like rice.", "Because Mei's mother was sick.", "Because Mei's father was too busy to talk."], ["料理をしたことがない父が、弁当を作ると言ったから。", "ご飯がきらいとは言っていない。", "母は病院で働き始めた。", "いそがしくて話せないという話ではない。"], "He never cooked がかぎ", ["父", "{{never cooked}}。"], ["でも", "「弁当は{{父さん}}が作る」。"]),
    q("b", 1, "最初の日、Mei が弁当箱をすぐ閉めたのはなぜですか。", ["Because she felt bad when her friend laughed.", "Because she wasn't hungry.", "Because the lunch break was over.", "Because the chicken was cold."], ["友だちに「シンプルだね」と笑われて、はずかしかった。", "おなかの話はない。", "時間の話はない。", "冷たさの話はない。"], "動作から気持ちを読む", ["友だち", "simple と言って{{笑った}}。"], ["動作", "{{quickly}} 閉めた → はずかしい。"]),
    q("c", 2, "下線部②のときの Mei の気持ちとして最も適当なものを選びなさい。", ["父ががんばっている姿を見て、じゃまをしたくないと思った。", "父が夜おそくまで起きているので、腹を立てた。", "台所に水がなかったので、がっかりした。", "父の作った花が上手なので、おどろいた。"], ["水も飲まずに、そっともどった。次の日から態度が変わる。", "おこっているようすはない。", "水がなかったのではない。", "花には見えなかった。"], "without drinking water に気持ちが出ている", ["父", "真夜中に{{練習}}。"], ["Mei", "声をかけずに{{もどった}}。"]),
    q("d", 2, "Mei が Saki に「It's a flower. My father made it.」と言ったときの気持ちとして最も適当なものを選びなさい。", ["She was proud of her father.", "She was angry with Saki.", "She wanted to change the subject.", "She didn't like carrots."], ["前は弁当箱をかくしたが、今度は父が作ったと、はっきり言っている。", "Saki はほめている。", "話題を変えてはいない。", "にんじんがきらいとは言っていない。"], "最初の日とくらべる", ["最初", "弁当箱を{{閉めた}}。"], ["今", "「{{父が作った}}」と言う → ほこらしい。"]),
    q("e", 3, "最後の場面で、父が弁当箱を長い時間洗っていたのはなぜだと考えられますか。", ["うれしくて、その顔を見せたくなかったから。", "弁当箱が、とてもよごれていたから。", "Mei の手紙に、腹が立ったから。", "次の日の弁当を、考えていなかったから。"], ["手紙を読んで、うしろを向いた。", "よごれの話はない。", "おいしかった、と書いてある。", "考えていないようすではない。"], "turned around（うしろを向いた）", ["手紙", "{{delicious}}・liked the flower。"], ["動作", "{{うしろを向いて}}、長く洗う → 泣きそう・照れくさい。"]),
    q("f", 1, "本文の内容に合うものを選びなさい。", ["Mei's mother leaves home at six in the morning.", "Mei bought bread every day.", "Mei's father is a cook at a hospital.", "Saki made a flower for Mei."], ["病院で働き始めて、朝6時に出る。", "次の日も弁当があり、食べた。", "バスの運転手。", "花を作ったのは父。"], "人と仕事を整理する", ["父", "{{bus driver}}。"], ["母", "{{hospital}}、朝6時に出る。"]),
  ]),
  sec("k-chobun", "signs", "長文読解（絵の案内）", [
    en("Pictures Everyone Can Understand", `When you look for a toilet in a station, what do you do? Many of you look for a picture of a man and a woman. You don't need to read any words. These pictures are called "pictograms." They are used in airports, stations, and hospitals all over the world.

Pictograms are useful because people who speak different languages can understand them. In 1964, the Olympic Games were held in Tokyo. Many people came to Japan from other countries, and most of them couldn't read Japanese. So a group of young designers made pictograms for the toilets, restaurants, and telephones. They also made pictograms for each sport. After that, pictograms became popular in many countries.

But it is not easy to make a good pictogram. My sister works for a design company, and one day she showed me two pictures for "a quiet room." One was a person who was sleeping. The other was a person who was putting a finger in front of the mouth. "Which is better?" she asked. I chose the second one. She smiled and said, "I thought so, too. But in some places, (  A  ). So we have to ask many people before we decide."

Last month, our school had a festival, and my class made a map with pictograms. We made a cup for the tea room and a book for the library. For the art room, we drew a brush. A little boy looked at it and asked his mother, "Is that a room for cleaning?" We all laughed, but then we thought about it. He was right! We added some colors to the brush, and ①nobody made the same mistake after that.

A good pictogram is not a picture that the designer likes. It is a picture that (  B  ). Next time you see a pictogram, think about the people who made it. They thought about you before you came.`, [["toilet", "トイレ"], ["be held", "開かれる"], ["designer", "デザイナー"], ["finger", "指"], ["brush", "筆・ブラシ"], ["add", "加える"]]),
  ], [
    q("a", 1, "ピクトグラムが便利な理由として、本文にあるものを選びなさい。", ["People can understand them without reading words.", "They are very cheap to make.", "They are always the same size.", "Children can draw them easily."], ["ちがう言語を話す人にもわかる。", "値段の話はない。", "大きさの話はない。", "かきやすさの話はない。"], "useful because …", ["第1段落", "You {{don't need to read}} any words。"], ["第2段落", "{{different languages}} の人にもわかる。"]),
    q("b", 1, "1964年のことについて、本文の内容に合うものを選びなさい。", ["Young designers made pictograms for visitors to Japan.", "All visitors learned to read Japanese.", "Pictograms were used only for sports.", "The Olympic Games were held in many countries."], ["外国から来る人のために、若いデザイナーたちが作った。", "ほとんどの人は読めなかった。", "トイレやレストランのものもあった。", "東京で開かれた。"], "第2段落を順に読む", ["人", "{{young designers}}。"], ["ため", "日本語が{{読めない}}人。"]),
    q("c", 2, "（ A ）に入る最も適当なものを選びなさい。", ["this action may have a different meaning", "people don't have fingers", "nobody wants a quiet room", "everyone is always sleeping"], ["国や場所によって、しぐさの意味がちがうかもしれない。だから多くの人に聞く。", "指の有無の話ではない。", "静かな部屋がいらないという話ではない。", "ねむる話ではない。"], "So（だから）多くの人に聞く、の理由", ["前", "{{But}} in some places …。"], ["あと", "だから、{{多くの人}}に聞く必要がある。"]),
    q("d", 2, "下線部①「the same mistake」が指す内容を選びなさい。", ["美術室を、そうじの部屋だと思うこと", "図書館を、喫茶室だと思うこと", "地図をなくしてしまうこと", "筆に色をつけすぎること"], ["筆の絵が、そうじ用のブラシに見えた。", "図書館の絵は本。", "地図をなくした話はない。", "色をつけて、わかりやすくなった。"], "男の子の質問を見る", ["男の子", "Is that a room for {{cleaning}}?"], ["本当は", "{{art room}}（美術室）。"]),
    q("e", 3, "（ B ）に入る最も適当なものを選びなさい。", ["everyone can understand", "only artists can draw", "looks very expensive", "the designer's family likes"], ["作る人の好みではなく、見る人にわかることが大切、というまとめ。", "芸術家だけの話ではない。", "高そうに見える必要はない。", "家族の好みではない。"], "not A. It is B の形", ["A", "デザイナーの{{好きな}}絵ではない。"], ["B", "{{だれにでもわかる}}絵。"]),
    t("f", "筆者のクラスが、図書館を表すためにかいたものは何ですか。本文中の英語1語で答えなさい。", ["book", "a book", "Book"], "第4段落の for the library をさがす", ["さがす", "a cup for the tea room and {{a book}} for the library。"], ["答え", "{{book}}。"]),
  ]),
];
