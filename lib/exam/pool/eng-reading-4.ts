// 共通テスト型「英語リーディング」の追加の問題 (2026-12-29)。第2問 (r2 事実と意見)・第3問 (r3 体験の読み取り)・第5問 (r4 複数の資料)。
// 英文・場面・人名・店名・数字はすべてオリジナル (実在の試験・教科書・市販教材・ニュース記事の文は使っていない)。
// 選択肢の順はシードで変わる (type "B"。正解は options の先頭)。
// 検算: study-app 60人中45人＝75%／pottery 25×2−10%＝45ドル／bus-2人×8＋3人×4＝28ドル
import type { Material, QuestionB } from "@/lib/moshi/types";
import type { ExamPoolSection } from "./types";
import { en, q } from "./eng-reading-3";

const U = "h-eng-skill-chobun";
const sec = (tag: "r2" | "r3" | "r4", id: string, title: string, lead: string, material: Material[], questions: QuestionB[]): ExamPoolSection => ({ unit: U, tag, section: { id: `xr-${tag}-${id}`, title, lead: `${lead}次の英文を読み、問いに答えよ。`, style: "reading", material, questions } });

const R2: ExamPoolSection[] = [
  sec("r2", "folding-umbrella", "折りたたみがさのレビュー", "あなたは通学用の折りたたみがさを買おうと考え、レビューを読んでいる。", [
    en("Review: SkyFold Mini Umbrella", `I walk to school every day, so I need an umbrella that is always in my bag. Three months ago, I bought the SkyFold Mini for 18 dollars.

The umbrella weighs only 190 grams, and it is about as long as a pencil case when it is folded. It comes in five colors. According to the maker's website, the cloth dries in ten minutes after you shake it.

What I like most is how easy it is to carry. My old umbrella cost 12 dollars, but it was so heavy that I often left it at home. I now carry the SkyFold every day, and I haven't been caught in the rain once since I bought it.

On the other hand, it is not very wide. When I share it with a friend, one of us always gets a wet shoulder. It also turned inside out twice on windy days. It didn't break, but I would not use it in a storm.

In my view, this is a perfect second umbrella. Keep a big, strong one at home for bad weather, and put this one in your bag for sudden rain.`, [{ word: "fold", meaning: "折りたたむ" }, { word: "turn inside out", meaning: "裏返しになる" }]),
  ], [
    q("umb-old", 1, 75, "筆者が前のかさをよく家に置いていったのはなぜか。", ["It was too heavy to carry.", "It was broken by the wind.", "It was too expensive to use every day.", "It did not dry quickly."], ["so heavy that I often left it at home とある。", "風で裏返ったのは、新しいかさ。", "前のかさは12ドルで、新しいものより安い。", "かわく時間は、新しいかさの説明。"], "so 〜 that … ＝とても〜なので…", ["場所", "My old umbrella で始まる文を見ます。"], ["理由", "{{so heavy that}} I often left it at home。"]),
    q("umb-fact", 2, 90, "レビューの中で、意見（opinion）ではなく事実（fact）として述べられているものはどれか。", ["The umbrella weighs 190 grams.", "It is a perfect second umbrella.", "It is easy to carry.", "It is not good enough for a storm."], ["重さは、はかって確かめられる。", "In my view とある意見。", "What I like most と言っている、感じ方。", "嵐で使わないというのは、筆者の判断。"], "確かめられること＝事実", ["事実", "重さ・長さ・色の数・値段は、だれが調べても同じです。"], ["意見", "{{In my view}}・{{perfect}}・{{like}} は評価の言葉です。"]),
    q("umb-weak", 2, 75, "筆者があげている短所はどれか。", ["It is too small for two people.", "It broke on a windy day.", "It comes in only one color.", "It takes a long time to dry."], ["2人で使うと、どちらかの肩がぬれる、と言っている。", "裏返ったが、It didn't break とある。", "5色ある。", "メーカーによると10分でかわく。"], "On the other hand のあとが短所", ["合図", "{{On the other hand}}, it is not very wide。"], ["言いかえ", "share it with a friend … a wet shoulder → {{too small for two people}}。"]),
    q("umb-advice", 3, 105, "筆者のすすめに最も合う使い方をしている人はだれか。", ["A student who keeps this umbrella in her bag and uses a larger one on stormy days.", "A man who has only this umbrella and uses it in every storm.", "A student who leaves this umbrella at home and carries a large one every day.", "A woman who bought two of these umbrellas to use in strong wind."], ["大きいかさは家に、これはカバンに、というすすめの通り。", "嵐では使わない、と言っている。", "置き場所が逆。", "強い風には向かない。"], "最後の段落の「すすめ」を人物に当てはめる", ["すすめ", "{{a big, strong one at home}}＋{{this one in your bag}}。"], ["照らす", "嵐の日に使うかどうかで、2つが消えます。"]),
  ]),
  sec("r2", "study-app", "勉強時間を記録するアプリの感想", "あなたは、勉強時間を記録するアプリについて、学校の英字新聞の記事を読んでいる。", [
    en("We Tried It: The StudyRing App", `Last month, 60 students at our school tried StudyRing, a free app that records how long you study. You press a button when you start and press it again when you stop. The app makes a graph of your week and sends you a message every Sunday evening.

After four weeks, we asked the students about it. Forty-five of them said they would keep using it. Here are some of their comments.

"I was surprised. I thought I studied two hours a day, but the graph showed only 50 minutes." (Aki)
"Looking at the graph is fun. I think everyone should try this app." (Leo)
"I often forgot to press the button when I finished, so my numbers were not correct." (Nao)
"You can see your friends' study time. That made me nervous, so I turned that function off." (Yuto)

I used it, too. The app cannot tell you whether you really understood what you studied, and I believe that is its biggest problem. Still, it showed me that I never studied on Wednesdays, so I have moved my math homework to that day.`, [{ word: "function", meaning: "機能" }]),
  ], [
    q("app-aki", 1, 75, "Aki がおどろいたのはなぜか。", ["Her study time was shorter than she had thought.", "She studied more than two hours every day.", "The app was free.", "Her friends studied more than she did."], ["2時間と思っていたが、グラフでは50分だった。", "2時間は思いこみ。", "無料であることにおどろいたのではない。", "友だちとくらべた話ではない。"], "I thought 〜, but … ＝思いこみと事実", ["思いこみ", "{{I thought}} I studied two hours a day。"], ["事実", "{{but}} the graph showed only 50 minutes。"]),
    q("app-number", 2, 90, "アプリを使い続けると答えた生徒の割合はどれか。", ["75 percent", "45 percent", "60 percent", "25 percent"], ["60人中45人。45÷60＝0.75。", "45は人数。", "60は試した人の数。", "使い続けるとは言わなかった人の割合。"], "人数を割合に直す", ["数を拾う", "{{60 students}} tried／{{Forty-five}} would keep using it。"], ["計算", "45÷60＝{{0.75}}＝75%。"]),
    q("app-opinion", 2, 90, "次のうち、意見（opinion）を述べているものはどれか。", ["Everyone should try this app.", "The app sends a message every Sunday evening.", "Sixty students tried the app.", "Nao forgot to press the button."], ["Leo が I think をつけて言っている。should は意見の目印。", "アプリのはたらきで、確かめられる事実。", "人数は事実。", "実際に起きたこと。"], "should・I think は意見の目印", ["目印", "{{I think everyone should}} try this app。"], ["残り", "時刻・人数・出来事は事実です。"]),
    q("app-writer", 3, 105, "記事の筆者の考えとして最も適切なものはどれか。", ["The app does not measure understanding, but it helped the writer change a study habit.", "The app is not useful because it cannot be turned off.", "The app is the best way to understand mathematics.", "Students should not study on Wednesdays."], ["いちばんの問題は理解がわからないこと、それでも水曜に勉強するようになった。", "切ることができるのは、友だちの時間を見る機能。Yuto がそうした。", "理解したかどうかはわからない、と言っている。", "水曜に勉強していないと気づき、宿題を移した。"], "Still（それでも）の前後を両方入れる", ["前", "{{cannot tell you whether you really understood}}＝短所。"], ["後", "{{Still}}, … I have moved my math homework to that day＝役に立った点。"]),
  ]),
  sec("r2", "quiet-car", "電車の「静かな車両」", "あなたは、町の電車に新しくできた「静かな車両」について、案内と利用者の声を読んでいる。", [
    en("The Quiet Car: Information and Comments", `From April, the first car of every train on the Green Line is a "Quiet Car" between 7 and 9 a.m. on weekdays.

In the Quiet Car:
・ Please do not talk on the phone or have long conversations.
・ Please turn off the sound of your phone and games.
・ Babies and small children are always welcome.

Comments from passengers

Mr. Hall: I read a book on the way to work, and now I can finish a chapter every morning. It is the best idea the company has ever had.

Ms. Endo: The first car is far from the stairs at my station. I have to walk for three more minutes, so I have used it only once.

Kota (high school student): I like it, but my friends and I can't talk about the day's test there. We ride in the second car, and it has become more crowded since April.

Ms. Pratt: I was worried because my baby sometimes cries. However, the staff smiled and told me not to worry. I felt welcome.`),
  ], [
    q("quiet-rule", 1, 75, "「静かな車両」についての説明として正しいものはどれか。", ["It is offered on weekday mornings.", "It is the last car of the train.", "It is only for adults.", "It is offered all day on weekends."], ["平日の午前7時から9時。", "the first car（先頭の車両）。", "赤ちゃんや小さな子もいつでも歓迎。", "週末にはない。"], "時・場所・人の3つを確かめる", ["時", "{{between 7 and 9 a.m. on weekdays}}。"], ["言いかえ", "weekdays ＋ a.m. → {{weekday mornings}}。"]),
    q("quiet-endo", 2, 75, "Ms. Endo が「静かな車両」をほとんど使わないのはなぜか。", ["It is far from the stairs.", "It is too crowded.", "She has a baby.", "She needs to use her phone."], ["階段から遠く、3分よけいに歩く。", "混んだのは2両目で、Kota の話。", "赤ちゃんの話は Ms. Pratt。", "電話の話はしていない。"], "人ごとに理由を分ける", ["本文", "{{far from the stairs}} at my station … so I have used it only once。"], ["注意", "ほかの人の理由と混ぜないようにします。"]),
    q("quiet-opinion", 2, 90, "次のうち、意見（opinion）を述べているものはどれか。", ["It is the best idea the company has ever had.", "The first car is far from the stairs at one station.", "The staff told a passenger not to worry.", "The Quiet Car started in April."], ["the best は、人によって分かれる評価。", "距離は確かめられる。", "実際にあった出来事。", "始まった時期は事実。"], "the best は評価の言葉", ["目印", "{{the best idea}} … ever と、くらべて評価しています。"], ["残り", "場所・出来事・時期は事実です。"]),
    q("quiet-both", 3, 105, "案内と声の両方から分かることとして最も適切なものはどれか。", ["Families with babies can use the Quiet Car without worrying.", "All passengers are happy with the Quiet Car.", "The second car has the same rules as the first car.", "Reading is not allowed in the Quiet Car."], ["案内の always welcome と、Ms. Pratt の I felt welcome が同じことを示す。", "Ms. Endo はほとんど使っていない。", "2両目では話ができる。", "Mr. Hall は毎朝本を読んでいる。"], "案内（きまり）と声（体験）を重ねる", ["案内", "Babies and small children are {{always welcome}}。"], ["声", "told me {{not to worry}}. I felt welcome。"]),
  ]),
];

const R3: ExamPoolSection[] = [
  sec("r3", "wrong-bus", "留学生のブログ（ちがうバス）", "あなたは、日本に来た留学生のブログを読んでいる。", [
    en("The Wrong Bus, the Right Day", `Last Saturday, I planned to visit the famous castle in the next city. I got up early, bought a rice ball at the station, and got on the number 7 bus.

After thirty minutes, I noticed that I could see the sea. The castle is in the mountains! I showed the driver my map. He laughed kindly and explained that the castle bus was number 1. On the handwritten sign at the station, the "1" and the "7" looked almost the same to me.

The next bus back was two hours later, so I walked down to the beach. There, an old woman was drying small fish on a net. When I said hello, she handed me one. It was salty and delicious. We couldn't understand each other very well, but she showed me how to turn the fish over, and I helped her until my bus came.

I never saw the castle that day. But when I got home and my host mother asked, "How was the castle?" I answered, "It smelled like fish!" and we laughed until dinner was ready.`, [{ word: "handwritten", meaning: "手書きの" }, { word: "net", meaning: "あみ" }]),
  ], [
    q("bus-order", 2, 90, "次の出来事を、起きた順に並べたものとして最も適切なものはどれか。\nA. The writer helped an old woman.\nB. The writer saw the sea from the bus.\nC. The writer bought a rice ball.\nD. The driver told the writer about the number 1 bus.", ["C → B → D → A", "C → D → B → A", "B → C → D → A", "C → B → A → D"], ["駅でおにぎり→海が見える→運転手に聞く→浜で手伝う。", "海を見て気づいてから、運転手に地図を見せた。", "おにぎりは、バスに乗る前に買った。", "運転手の説明は、バスをおりる前。"], "時を表す言葉で順番を決める", ["前半", "bought a rice ball → {{After thirty minutes}}, I … could see the sea。"], ["後半", "I showed the driver my map → {{The next bus … later, so}} I walked down to the beach。"]),
    q("bus-why", 1, 75, "筆者がちがうバスに乗ったのはなぜか。", ["The writer mistook a \"1\" for a \"7.\"", "The driver gave the writer the wrong map.", "The castle bus did not run on Saturdays.", "The writer wanted to see the sea."], ["手書きの1と7が、ほとんど同じに見えた。", "地図は筆者のもの。", "土曜に走らないとは書かれていない。", "海が見えておどろいている。"], "mistake A for B＝A を B とまちがえる", ["本文", "the {{\"1\" and the \"7\"}} looked almost the same to me。"], ["言いかえ", "looked the same → {{mistook}}（まちがえた）。"]),
    q("bus-feeling", 3, 100, "筆者はこの日をどのように感じているか。最も適切なものを選べ。", ["The plan failed, but it became a day to enjoy and remember.", "It was a sad day because the castle was closed.", "It was a boring day because no one spoke English.", "It was a tiring day because the walk was too long."], ["題の the Right Day と、家で笑い合った結びから、よい一日だったとわかる。", "城は閉まっていたのではなく、行けなかった。", "言葉が通じなくても、手伝って楽しんだ。", "つかれたとは書かれていない。"], "題と結びに、筆者の気持ちが出る", ["題", "The {{Wrong}} Bus, the {{Right}} Day：まちがいが、よい日になった。"], ["結び", "{{we laughed until dinner was ready}}。"]),
  ]),
  sec("r3", "school-garden-snow", "英語の授業の作文（文化祭の雪）", "あなたは、同じ学校の生徒が書いた英語の作文を読んでいる。", [
    en("Snow in September", `Our class decided to perform a play at the school festival. In the last scene, snow had to fall on the stage. I was in charge of the snow.

At first, I cut white paper into tiny pieces. It looked beautiful when it fell, but it took an hour to clean the floor, and our teacher said the next group could not wait that long. Next, I tried soap bubbles. They were easy to clean, but they made the floor wet, and one of the actors almost fell.

Two days before the festival, I was ready to give up. That evening, I saw my little sister playing with a flashlight. She was moving her fingers in front of the light, and shadows were dancing on the wall. I ran to my room and made small holes in a sheet of black paper.

On the day of the festival, I stood behind the audience with a strong light and slowly turned the paper in front of it. White dots of light fell quietly over the stage. No one had to clean anything. After the play, a boy in the first row looked at his sleeve and asked, "Where did the snow go?"`, [{ word: "in charge of", meaning: "〜の担当で" }, { word: "flashlight", meaning: "懐中電灯" }, { word: "sleeve", meaning: "そで" }]),
  ], [
    q("snow-bubbles", 1, 75, "せっけんのあわを使うのをやめたのはなぜか。", ["They were dangerous for the actors.", "They were too expensive.", "They took an hour to clean.", "They could not be seen from the back."], ["床がぬれ、役者がころびそうになった。", "値段の話は出てこない。", "1時間かかったのは、紙のそうじ。", "見えないとは書かれていない。"], "but のあとが、やめた理由", ["本文", "they made the floor wet, and one of the actors {{almost fell}}。"], ["言いかえ", "almost fell → {{dangerous}}。"]),
    q("snow-sister", 2, 90, "妹の遊びから、筆者が思いついたことは何か。", ["Using light to make something that looks like snow", "Asking young children to join the play", "Making shadows of the actors on the wall", "Throwing paper from behind the audience"], ["光と影を見て、穴をあけた黒い紙に光を通すことを思いついた。", "妹を劇に出してはいない。", "役者の影を作ったのではない。", "紙を投げるのは、はじめの方法に近い。"], "きっかけ→行動→結果とつなぐ", ["きっかけ", "{{shadows were dancing}} on the wall。"], ["結果", "{{White dots of light}} fell quietly over the stage。"]),
    q("snow-boy", 3, 100, "終わりの男の子の言葉から分かることはどれか。", ["The light looked so real that he thought it was snow.", "He was disappointed because the play was too short.", "He wanted to help clean the stage.", "He knew how the snow was made."], ["そでに落ちた雪をさがしている。本物のように見えた。", "短いという不満は書かれていない。", "そうじの話は、筆者の説明。", "知っていれば、どこへ行ったかと聞かない。"], "せりふの前の動作も手がかり", ["動作", "{{looked at his sleeve}}：雪がついていると思った。"], ["言葉", "{{Where did the snow go?}}：消えたのを不思議に思っている。"]),
  ]),
  sec("r3", "borrowed-violin", "雑誌の投書（借りたバイオリン）", "あなたは、英語の雑誌にのった読者の投書を読んでいる。", [
    en("The Name Inside", `When I was twelve, I joined the city's youth orchestra. My family couldn't buy a violin, so I borrowed an old one from the orchestra. Inside it, I found a small piece of paper with three names on it.

"Those are the children who used it before you," my teacher told me. "Write your name when you give it back."

For the first year, I didn't like my violin very much. The other children had shiny new ones, and mine had a long scratch on the side. Then one night, after a concert, a tall man came up to me. "Is there a scratch on the side?" he asked. "I made that when I was ten. I cried all night." He was now a music teacher in another town. The first name on the paper was his.

After that, I began to take better care of the violin. I wondered about the other two names, and about the person who would come after me.

I gave it back when I turned eighteen. I wrote my name under the third one. Then I added something that was not on the paper before: "The scratch is a good friend."`, [{ word: "youth orchestra", meaning: "青少年のオーケストラ" }, { word: "scratch", meaning: "ひっかききず" }]),
  ], [
    q("violin-names", 1, 75, "紙に書かれていた3つの名前は、だれのものか。", ["Children who had used the violin before", "People who made the violin", "Teachers of the orchestra", "Friends of the writer"], ["先生が the children who used it before you と言っている。", "作った人ではない。", "1人は今は先生だが、書いたときは子ども。", "筆者は知らない人たちだった。"], "先生のせりふが答え", ["本文", "Those are the children who {{used it before you}}。"]),
    q("violin-change", 2, 90, "筆者のバイオリンへの気持ちが変わったきっかけは何か。", ["Meeting a man who had used the same violin", "Getting a shiny new violin", "Repairing the scratch by herself", "Winning a prize at a concert"], ["きずをつけた本人に会い、そのあと大切にするようになった。", "新しいものはもらっていない。", "きずは直していない。", "賞の話は出てこない。"], "After that の直前がきっかけ", ["変化", "{{After that}}, I began to take better care of the violin。"], ["直前", "きずの話をした {{a tall man}} との出会い。"]),
    q("violin-message", 3, 100, "筆者が紙に書き足した言葉には、どんな気持ちがこめられているか。", ["The next child should see the old mark as something special.", "The next child should ask for a violin without a scratch.", "The first owner should say sorry to everyone.", "The orchestra should buy new violins."], ["きずは前の人とのつながり。次の人にも、きらわずに友だちと思ってほしい。", "きずを悪いものとは見ていない。", "あやまってほしいのではない。", "買いかえを求めてはいない。"], "だれに向けた言葉かを考える", ["読む人", "紙を次に見るのは {{the person who would come after me}}。"], ["意味", "はじめきらいだったきずが、今は {{a good friend}} です。"]),
  ]),
];

const R4: ExamPoolSection[] = [
  sec("r4", "pottery-class", "陶芸教室（案内とメール）", "あなたは、友だちの Tina と陶芸教室に行く計画を立てている。案内とメールを読んでいる。", [
    en("Hillside Pottery Studio", `One-day classes for beginners. All classes include clay, tools, and firing.

Class A: Make a cup by hand (90 minutes) – 25 dollars
Class B: Make a bowl on the wheel (2 hours) – 40 dollars
Class C: Paint a plate (60 minutes) – 18 dollars

Classes A and B start at 10:00 and 14:00 every day except Monday. Class C starts at 11:00 and 15:00 on weekends only.
Students pay 10 percent less. Please show your student ID.
Your work will be ready in four weeks. You can pick it up at the studio, or we can send it to you for 6 dollars.
We can take up to eight people in each class. Please book at least three days before.`, [{ word: "clay", meaning: "ねんど" }, { word: "firing", meaning: "（かまで）焼くこと" }, { word: "wheel", meaning: "ろくろ" }]),
    en("Email from Tina", `Hi!
The pottery studio sounds great. I'd like to give what I make to my grandfather on his birthday, November 30. He drinks coffee every morning, so I already know what I want to make!

I have a piano lesson every Saturday morning until noon, and I must be home by five. Sunday is my family day. How about Saturday, October 25, in the afternoon?

The studio is close to my house, so I can pick up both of our works. By the way, don't forget your student ID!
Tina`),
  ], [
    q("pot-class", 2, 90, "Tina が受けたいと思っているのは、どのクラスか。", ["Class A, starting at 14:00", "Class A, starting at 10:00", "Class B, starting at 14:00", "Class C, starting at 15:00"], ["コーヒーのカップを作りたい。土曜の午前はピアノなので午後。", "午前はピアノのレッスンがある。", "B はお椀。コーヒー用ではない。", "C は皿に絵をかくクラス。"], "メールのヒントを案内の表に当てはめる", ["何を", "He {{drinks coffee}} → cup → Class A。"], ["いつ", "土曜の午前は {{piano lesson}} → {{14:00}}。"]),
    q("pot-price", 2, 100, "2人が学生証を見せて Tina の希望のクラスを受けると、合計でいくらになるか。", ["45 dollars", "50 dollars", "51 dollars", "72 dollars"], ["25×2＝50ドルの10%引きで45ドル。", "学生の割引を忘れている。", "Tina が受け取りに行くので、送料6ドルはいらない。", "B クラスの40ドルで計算している。"], "割引と、いらない費用を確かめる", ["計算", "25×2＝50 → {{10 percent less}} → 45。"], ["送料", "{{I can pick up both}} なので、6ドルはかかりません。"]),
    q("pot-ready", 3, 100, "Tina の案の日に作ると、作品はどうなるか。", ["It will be ready before her grandfather's birthday.", "It will be ready one week after the birthday.", "It will be ready on the same day.", "It must be sent because the studio is far."], ["10月25日の4週間後は11月22日。30日に間に合う。", "22日は誕生日の8日前。", "できあがるまで4週間かかる。", "スタジオは家の近く。"], "日付は、週をたして確かめる", ["計算", "10月25日＋{{four weeks}}（28日）＝11月22日。"], ["くらべる", "誕生日は {{November 30}}。8日前にできます。"]),
    q("pot-book", 3, 100, "2人が October 25 のクラスを受けるために、しなければならないことはどれか。", ["Book the class by October 22", "Book the class on October 24", "Bring their own clay and tools", "Ask six more people to join"], ["3日前までに予約する。25−3＝22日。", "前日ではおそい。", "ねんどと道具は料金にふくまれている。", "8人は最大の人数。集めなくてよい。"], "at least three days before＝おそくとも3日前", ["きまり", "Please book {{at least three days before}}。"], ["計算", "25日の3日前＝{{22日}}。"]),
  ]),
  sec("r4", "night-bus", "動物園の夜の開園（案内と友だちとのやりとり）", "あなたは、交換留学生の Omar を動物園の夜の開園にさそおうとしている。案内とメッセージを読んでいる。", [
    en("Night Zoo: July 18 – August 30", `See the animals after dark! The zoo is open from 18:00 to 21:00 every Friday and Saturday.

Tickets: Adults 8 dollars / Students 4 dollars (Children under 6 are free.)
・ Lion Talk: 18:30 (30 minutes) at the Lion House
・ Bat Walk: 19:15 (45 minutes), starting from the East Gate. Only 20 people. Sign up at the ticket office from 18:00.
・ Feeding Time: 20:15 (15 minutes) at the Penguin Pool
Please do not use a camera flash. The café is open until 20:00.
Free buses leave the zoo for the station at 20:00, 20:40, and 21:10.`, [{ word: "bat", meaning: "コウモリ" }, { word: "sign up", meaning: "申しこむ" }]),
    en("Messages with Omar", `Omar: Thanks for the invitation! I've never seen a bat, so I really want to join the walk. My host parents and their daughter want to come, too. She's a junior high school student.
You: Great! So there will be five of us, and three of us are students.
Omar: My host father finishes work at six on Fridays, so Saturday is better.
You: OK. Let's meet at the gate at six on Saturday, August 8, and sign up right away.
Omar: Can we see the penguins, too? But we have to catch the 21:05 train.
You: Yes. It takes ten minutes by bus from the zoo to the station, so we'll be fine.`),
  ], [
    q("zoo-price", 2, 100, "5人の入場料は、合計でいくらか。", ["28 dollars", "40 dollars", "20 dollars", "24 dollars"], ["大人2人×8＝16、学生3人×4＝12で、合わせて28ドル。", "全員を大人として計算している。", "全員を学生として計算している。", "大人を1人として計算している。"], "大人と学生を分けて数える", ["人数", "host parents＝大人{{2人}}、あなた・Omar・娘＝学生{{3人}}。"], ["計算", "8×2＋4×3＝{{28}}。"]),
    q("zoo-signup", 1, 80, "6時に門に集まることにしたのはなぜか。", ["To join the Bat Walk, which only 20 people can take part in", "To have dinner at the café before it closes", "To see the Lion Talk from the beginning", "To avoid using a camera flash"], ["定員20人。18時から切符売り場で申しこむ。", "夕食の話は出てこない。", "ライオンの話はしていない。", "フラッシュは撮影のきまり。"], "メッセージの sign up を案内でさがす", ["メッセージ", "meet at six … and {{sign up right away}}。"], ["案内", "Bat Walk：{{Only 20 people}}. Sign up … from 18:00。"]),
    q("zoo-penguin", 2, 100, "5人は、Bat Walk と Penguin Pool の Feeding Time の両方に参加できるか。", ["Yes, because the walk ends at 20:00 and the feeding starts at 20:15.", "Yes, because both of them start at 19:15.", "No, because the walk ends at 20:30.", "No, because the feeding is only on Fridays."], ["19時15分＋45分＝20時。15分の間がある。", "はじまる時刻はちがう。", "45分なので、20時に終わる。", "金曜と土曜の両方にある。"], "はじまり＋かかる時間＝終わり", ["計算", "19:15＋{{45 minutes}}＝20:00。"], ["くらべる", "Feeding Time は {{20:15}} から。間に合います。"]),
    q("zoo-bus", 3, 110, "21:05 の電車に間に合うように、5人が乗るべきバスはどれか。", ["The bus that leaves at 20:40", "The bus that leaves at 20:00", "The bus that leaves at 21:10", "No bus is early enough"], ["えさやりは20時30分に終わる。20時40分のバスで20時50分に駅に着く。", "えさやりを見る前に出てしまう。", "電車が出たあとに発車する。", "20時40分で間に合う。"], "終わる時刻・バス・電車の順にならべる", ["えさやり", "20:15＋15分＝{{20:30}} に終わる。"], ["バス", "{{20:40}} 発＋10分＝20:50 着。電車は 21:05。"]),
  ]),
  sec("r4", "tree-names", "町の木の記事とグラフ", "あなたは、授業の発表のために、町の街路樹についての2つの記事を読んでいる。", [
    en("Should We Plant More Cherry Trees? (by Laura Kent, city newspaper)", `Our city is famous for the cherry trees along the river. Every spring, about 80,000 visitors come to see them, and shops near the river sell twice as much as usual. The city now plans to plant 200 more trees along Main Street, and I support this plan.

Some people say that cherry trees are beautiful for only one week. That is true, but they give us shade all summer, too. The city should think about how to bring people to the center of the town, and flowers are a cheap way to do it. Planting one cherry tree costs about 300 dollars.`, [{ word: "shade", meaning: "日かげ" }]),
    en("Think About the Next Fifty Years (by Dr. Ivan Moss, tree doctor)", `I love cherry trees, but I worry about planting so many of one kind. In 2015, an insect came to a city in the south and damaged 70 percent of its street trees, because most of them were the same kind. If the city had planted several kinds, the damage would have been much smaller.

Caring for trees also costs money. A cherry tree needs about 40 dollars of care every year, while a maple tree needs about 15 dollars. Many cherry trees become weak after 60 years, but maples often live for more than 100 years.

My suggestion is simple: plant cherry trees and maples together. Then visitors can enjoy flowers in spring and red leaves in autumn.`, [{ word: "insect", meaning: "昆虫" }, { word: "maple", meaning: "カエデ" }]),
  ], [
    q("tree-kent", 2, 90, "Laura Kent が、桜を植える計画に賛成する理由として述べていることはどれか。", ["It would bring more people to the center of the town.", "Cherry trees need less care than other trees.", "Cherry trees bloom for a long time.", "It would protect other trees from insects."], ["bring people to the center of the town（町の中心に人を呼ぶ）ために、花は安い方法だと言っている。", "手入れの費用は Dr. Moss の話で、桜のほうが高い。", "1週間だけと認めている。", "昆虫の話は Dr. Moss。"], "should 〜 のあとに主張が来る", ["主張", "The city should think about how to {{bring people to the center}}。"], ["認めた点", "{{That is true, but}} 夏は日かげになる、と続けています。"]),
    q("tree-example", 2, 100, "Dr. Moss が2015年の例をあげたのは、何を伝えるためか。", ["Planting only one kind of tree is risky.", "Insects like cherry trees better than maples.", "Trees in the south are weaker than trees in the north.", "Cities should stop planting trees along the street."], ["ほとんど同じ種類だったので、70%が被害を受けた。", "どちらを好むかは書かれていない。", "地域の強さの話ではない。", "植えるのをやめるとは言っていない。"], "例は、直前の主張を支える", ["主張", "I worry about planting {{so many of one kind}}。"], ["例の理由", "because most of them were {{the same kind}}。"]),
    q("tree-cost", 3, 110, "2つの記事をもとにすると、桜を1本植えて10年間手入れをすると、およそいくらかかるか。", ["About 700 dollars", "About 300 dollars", "About 400 dollars", "About 450 dollars"], ["植えるのに300ドル、手入れが40×10＝400ドルで、合わせて700ドル。", "植える費用だけ。", "手入れの費用だけ。", "カエデの手入れ（15×10）で計算している。"], "2つの記事から数を1つずつ取る", ["Kent", "Planting one cherry tree costs {{about 300 dollars}}。"], ["Moss", "{{40 dollars}} of care every year → 10年で400。合計700。"]),
    q("tree-agree", 3, 110, "2人の考えの関係として最も適切なものはどれか。", ["Both accept cherry trees, but Dr. Moss wants to plant another kind with them.", "Both think that the city should plant only maples.", "Laura Kent wants fewer trees, and Dr. Moss wants more trees.", "They disagree because Dr. Moss dislikes cherry trees."], ["Moss も I love cherry trees と言い、カエデと一緒に植えるよう提案している。", "カエデだけとは、2人とも言っていない。", "Kent は200本ふやす計画に賛成。", "きらいではなく、一種類だけなのを心配している。"], "反対の中の「同じ点」もさがす", ["同じ点", "Moss：{{I love cherry trees}}。"], ["ちがう点", "{{plant cherry trees and maples together}}。"]),
  ]),
];

export const ENG_READING_POOL_4: ExamPoolSection[] = [...R2, ...R3, ...R4];
