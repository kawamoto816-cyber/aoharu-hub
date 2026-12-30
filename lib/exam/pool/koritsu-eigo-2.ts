// 公立高校入試型「英語」の対話文・資料 (tag "k-taiwa") と長文 (tag "k-chobun") の追加 その2 (2026-12-30)。
// 中学校で習う文法・語いの範囲で、すべて書き下ろした（人物・店・催し・調査の数字は架空）。習っていない語には注をつけた。
// 選択肢の順はシードで変わる (type "B"。正解は先頭)。
// 検算: pool 大人500＋中学生250×2＝1000／clean-up 9:00集合・2時間→11:00／survey 40人中 train18 bus12 bike8 walk2 計40、18/40＝45%／room 4人×3時間 300×3＝900
import type { Material, Question, QuestionB } from "@/lib/moshi/types";
import type { ExamPoolSection } from "./types";

const U = "j-en-3-chobun";
type Four = [string, string, string, string];
const q = (id: string, d: 1 | 2 | 3, prompt: string, options: Four, why: Four, point: string, hint: string): QuestionB => ({
  id, type: "B", difficulty: d, points: d === 1 ? 3 : 4, seconds: d === 1 ? 60 : d === 2 ? 80 : 100, skill: "思考・判断・表現", prompt,
  answer: { kind: "choice", options, correct: 0, why: why.map((w, i) => (i ? `誤り。${w}` : `正しい。${w}`)) },
  point, steps: [{ title: "手がかりをさがす", body: hint }],
}) as QuestionB;
const en = (title: string, body: string, notes: [string, string][] = []): Material => ({ kind: "passage", lang: "en", title, body, ...(notes.length ? { notes: notes.map(([word, meaning]) => ({ word, meaning })) } : {}) });
const sec = (tag: string, id: string, title: string, material: Material[], questions: Question[]): ExamPoolSection => ({
  unit: U, tag, section: { id: `ke2-${id}`, title, lead: "次の英文や資料を読んで、あとの問いに答えなさい。", style: "reading", examOnly: true, material, questions },
});

export const KORITSU_EIGO_POOL_2: ExamPoolSection[] = [
  sec("k-taiwa", "pool", "対話文と資料（市民プール）", [
    { kind: "table", caption: "City Pool（夏休みの案内）", head: ["", "Adults", "Junior high school students", "Children under 12"], rows: [["Weekdays", "400 yen", "200 yen", "100 yen"], ["Saturdays and Sundays", "500 yen", "250 yen", "150 yen"]] },
    en("Hana and Leo", `Hana and Leo are junior high school students. They are talking after school on Friday.

Hana: It's so hot these days. Why don't we go to the city pool?
Leo: Good idea! (  A  )
Hana: How about tomorrow? My father said he would come with us.
Leo: Great. I'll be free in the afternoon because I have soccer practice until noon.
Hana: Then let's meet at the pool at two. The pool closes at five, so we can swim for three hours.
Leo: Do we need anything?
Hana: A swimming cap. Everyone must wear one there. If you don't have one, you can borrow one for free.
Leo: I have one, but it's too small now. (  B  )
Hana: OK. Don't forget your money and a towel.`, [["weekday", "平日"], ["swimming cap", "水泳帽"], ["for free", "無料で"]]),
  ], [
    q("a", 1, "（ A ）に入る最も適当なものを選びなさい。", ["When shall we go?", "How did you go there?", "Where is the pool?", "Who made it?"], ["「明日はどう？」と、日を答えている。", "行き方をたずねる文。", "場所をたずねる文。", "作った人をたずねる文。"], "答え「How about tomorrow?」から考える", "直後の {{How about tomorrow?}} が答えになる問いをえらびます。"),
    q("b", 2, "（ B ）に入る最も適当なものを選びなさい。", ["So I'll borrow one there.", "So I won't go swimming.", "So I'll give it to you.", "So I don't have to wear one."], ["小さくて使えないので、無料で借りる。", "行くと決めている。", "あげる話ではない。", "みんなかぶらなければならない。"], "too small＝小さすぎて使えない", "直前の {{you can borrow one for free}} とつながります。"),
    q("price", 2, "3人が払う金額は、全部でいくらですか。", ["1,000円", "800円", "1,250円", "750円"], ["土曜日なので、大人500円＋中学生250円×2＝1,000円。", "平日の料金で計算している。", "大人を2人にしている。", "1人分足りない。"], "曜日・人数を表と合わせる", "金曜日の {{tomorrow}} は土曜日。人数は、2人と {{Hana のお父さん}} です。"),
    q("true", 2, "本文の内容に合うものを選びなさい。", ["Leo has soccer practice in the morning on Saturday.", "Hana's father can't come to the pool.", "They will swim until six.", "Leo has never had a swimming cap."], ["正午まで練習がある。", "いっしょに来ると言っている。", "プールは5時に閉まる。", "持っているが、小さくなった。"], "選択肢を1つずつ本文と照らす", "{{soccer practice until noon}}＝正午まで。"),
  ]),
  sec("k-taiwa", "clean", "対話文と資料（川のそうじ）", [
    { kind: "text", body: "Green River Clean-up Day\n★ Date: Sunday, June 7　★ Time: 9:00 a.m. ─ 11:00 a.m.\n★ Meet at: Midori Bridge　★ Bring: gloves and something to drink\n★ If it rains, we will do it on June 14.\n（clean-up＝そうじ　gloves＝手ぶくろ）" },
    en("Sota and Ms. Brown", `Sota: Ms. Brown, look at this poster. I'm going to join this event with my friends.
Ms. Brown: That sounds great. Have you ever joined it before?
Sota: Yes. This will be my third time. Last year, about fifty people came, and we picked up twenty bags of trash.
Ms. Brown: Twenty bags! (  A  )
Sota: I was, too. There were many plastic bottles. After that, I started to carry my own bottle.
Ms. Brown: You changed your life a little. I'd like to join, too. What should I bring?
Sota: You need gloves and a drink. (  B  )
Ms. Brown: Thank you. But I'm worried about the weather.
Sota: Don't worry. If it rains, we'll have it one week later.`, [["trash", "ごみ"], ["plastic bottle", "ペットボトル"]]),
  ], [
    q("a", 1, "（ A ）に入る最も適当なものを選びなさい。", ["I'm surprised to hear that.", "I'm glad you didn't go.", "I have twenty bags, too.", "I don't like the river."], ["「ぼくもおどろいた」という返事につながる。", "ソウタは参加した。", "話がつながらない。", "川がきらいという話ではない。"], "「I was, too.」の was のあとに省かれた語", "返事の {{I was, too.}} は、I was {{surprised}}, too. ということです。"),
    q("b", 2, "（ B ）に入る最も適当なものを選びなさい。", ["If you don't have gloves, I'll give you mine. I have two pairs.", "You have to bring twenty bags.", "You can buy lunch at the bridge.", "You must not drink anything."], ["ブラウン先生が Thank you. と答えている。", "ごみぶくろを持って来るとは書かれていない。", "昼食の話は出てこない。", "飲み物は持って来るもの。"], "次の「Thank you.」に合うもの", "お礼を言われるのは、{{親切な申し出}} のあとです。"),
    q("rain", 1, "6月7日に雨がふったら、川のそうじはいつ行われますか。", ["6月14日", "6月8日", "6月21日", "行われない"], ["ポスターに June 14 とある。会話でも「1週間後」と言っている。", "次の日ではない。", "2週間後ではない。", "別の日に行う。"], "If it rains のあとを読む", "ポスターの {{If it rains}} の行と、会話の {{one week later}} が合います。"),
    q("true", 2, "本文の内容に合うものを選びなさい。", ["Sota has joined the event twice before.", "Sota will go to the event alone.", "Ms. Brown made the poster.", "The event starts at eleven."], ["今回が3回目なので、これまでに2回参加した。", "友だちと参加する。", "だれが作ったかは書かれていない。", "11時は終わる時刻。"], "third time（3回目）→ これまでは2回", "{{This will be my third time}}. を言いかえます。"),
  ]),
  sec("k-taiwa", "survey", "対話文と資料（通学のしかた）", [
    { kind: "table", caption: "How do you come to school?（Class A・40 students）", head: ["", "Number of students"], rows: [["By train", "18"], ["By bus", "12"], ["By bike", "8"], ["On foot", "2"]] },
    en("Aoi and Ken", `Aoi and Ken are making a speech for their English class.

Aoi: Look at this table. Almost half of the students come by train.
Ken: That's right. And only two students walk to school.
Aoi: I thought more students came by bike. Our school is near a big park, and it's nice to ride there.
Ken: I asked some of them about it. They said, "The road in front of the station is dangerous because there are many cars in the morning."
Aoi: I see. Then let's talk about (  A  ) in our speech.
Ken: Good. What can we do?
Aoi: We can make a map of safe roads and show it to everyone.
Ken: That's a wonderful idea! I'll take pictures of the roads this weekend. Can you draw the map?
Aoi: Sure. I'm good at drawing.`, [["on foot", "歩いて"], ["almost", "ほとんど"], ["dangerous", "危険な"]]),
  ], [
    q("half", 2, "「Almost half of the students」が表している人数は何人ですか。", ["18人", "12人", "20人", "40人"], ["電車で来る生徒は40人中18人で、およそ半分。", "バスの人数。", "ちょうど半分の人数で、表にはない。", "クラス全体の人数。"], "表の By train を見る", "{{come by train}} と言っているので、表の1行目です。"),
    q("a", 2, "（ A ）に入る最も適当なものを選びなさい。", ["how to make the roads safer for bikes", "how to build a new station", "why students like parks", "how to buy a new bike"], ["道が危険だという話を受けて、安全な道の地図を作る。", "駅を建てる話ではない。", "公園が好きな理由の話ではない。", "自転車を買う話ではない。"], "前（危険な道）と後（安全な道の地図）をつなぐ", "前は {{dangerous}}、後は {{a map of safe roads}}。"),
    q("ken", 1, "ケンが今週末にすることは何ですか。", ["道の写真をとる", "地図をかく", "自転車で駅へ行く", "先生に話を聞く"], ["I'll take pictures of the roads this weekend. と言っている。", "地図をかくのはアオイ。", "そうは言っていない。", "先生は出てこない。"], "だれが何をするか", "{{I'll}} と言っているのはケン、{{Sure}} と答えたのはアオイです。"),
    q("true", 2, "表と本文の内容に合うものを選びなさい。", ["More students come by bus than by bike.", "Eight students walk to school.", "Aoi isn't good at drawing.", "All the students think the road is safe."], ["バス12人、自転車8人。", "歩くのは2人。8人は自転車。", "得意だと言っている。", "危険だと言う生徒がいる。"], "表の数をくらべる", "{{By bus 12}} と {{By bike 8}} をくらべます。"),
  ]),
  sec("k-taiwa", "room", "対話文と資料（音楽室を借りる）", [
    { kind: "table", caption: "Community Center Music Rooms（1時間の料金）", head: ["Room", "People", "Price（1 hour）", "Piano"], rows: [["Room 1", "1─3", "200 yen", "Yes"], ["Room 2", "1─6", "300 yen", "Yes"], ["Room 3", "1─6", "250 yen", "No"], ["Room 4", "1─20", "800 yen", "Yes"]] },
    en("Mio and Mr. Smith", `Mio: Mr. Smith, we want to practice for the music festival, but we can't use the music room at school next week.
Mr. Smith: You can use the community center. I often practice the guitar there. How many people are there in your group?
Mio: Four. Three of us sing, and I play the piano.
Mr. Smith: Then you should use this room. It's not very expensive.
Mio: How long can we use it?
Mr. Smith: For three hours a day. You have to call the center three days before you use it.
Mio: I see. We want to practice next Saturday, so (  A  )
Mr. Smith: That's right. Good luck!`, [["community center", "公民館"], ["expensive", "値段が高い"]]),
  ], [
    q("room", 2, "Mr. Smith がすすめた部屋はどれですか。", ["Room 2", "Room 1", "Room 3", "Room 4"], ["4人で使え、ピアノがあり、Room 4 より安い。", "3人までしか使えない。", "ピアノがない。", "20人用で、料金が高い。"], "条件は、人数・ピアノ・値段の3つ", "{{Four}}・{{I play the piano}}・{{not very expensive}} の3つで表をしぼります。"),
    q("fee", 2, "その部屋を、1日に使える最も長い時間まで借りると、いくらかかりますか。", ["900円", "300円", "600円", "2,400円"], ["300円×3時間＝900円。", "1時間の料金。", "2時間の料金。", "Room 4 を3時間借りた料金。"], "1時間の料金×時間", "{{For three hours a day}} から、3時間分を計算します。"),
    q("a", 3, "（ A ）に入る最も適当なものを選びなさい。", ["we have to call by Wednesday.", "we have to call on Friday.", "we can call after we use it.", "we don't have to call."], ["土曜日の3日前は水曜日。", "1日前では間に合わない。", "使う前に電話する。", "電話しなければならない。"], "three days before（3日前）を曜日に直す", "土曜日 → 金・木・{{水}} と、3日もどります。"),
    q("true", 1, "本文の内容に合うものを選びなさい。", ["Mr. Smith plays the guitar at the community center.", "Mio is going to sing at the festival.", "There are three people in Mio's group.", "The music room at school is free next week."], ["I often practice the guitar there. と言っている。", "ミオはピアノをひく。", "4人のグループ。", "来週は使えない。"], "だれが何をするか", "歌うのは3人、{{I play the piano}} と言っているのはミオです。"),
  ]),
  sec("k-chobun", "bread", "長文（祖母のパン）", [
    en("My Grandmother's Bread", `① My grandmother has a small bread shop in our town. She gets up at three every morning and makes about one hundred pieces of bread. When I was little, I didn't like the shop because she was always busy and couldn't play with me.

② Last winter, my grandmother hurt her arm. The doctor said, "You can't work for a month." She looked very sad. So I decided to help her. My mother and I made bread, and my grandmother told us what to do.

③ On the first day, my bread was hard and small. I thought nobody would buy it. But an old man came and bought three pieces. He said, "I have come here every morning for twenty years. I'm happy because this shop is open today." I was surprised. For him, our shop was not only a place to buy bread. It was a part of his day.

④ After that, I began to talk with people who came to the shop. One woman said that she met her best friend there. A boy told me that he always ate our bread before his tests.

⑤ Now my grandmother is working again. I still help her on Sundays. My bread is better than before, but it's not as good as hers. When I asked her why, she smiled and said, "You make bread. I make mornings." I'm still thinking about her words.`, [["piece", "（パンなどの）1個"], ["hurt", "けがをした"], ["hard", "かたい"]]),
  ], [
    q("why", 1, "小さいころ、「私」が店を好きではなかったのはなぜですか。", ["祖母がいつもいそがしく、遊んでくれなかったから", "朝早く起きなければならなかったから", "パンが好きではなかったから", "店が家から遠かったから"], ["because she was always busy and couldn't play with me とある。", "早く起きるのは祖母。", "パンがきらいとは書かれていない。", "遠いとは書かれていない。"], "because のあとを読む", "①の最後の文の {{because}} のあとが理由です。"),
    q("sad", 2, "②段落で、祖母が悲しそうだったのはなぜですか。", ["1か月間、働けなくなったから", "パンが売れなかったから", "「私」が手伝わなかったから", "店を閉めることに決めたから"], ["医者に You can't work for a month. と言われた。", "売れなかったとは書かれていない。", "手伝うと決めたのはこのあと。", "閉めるとは決めていない。"], "直前の文が理由になる", "医者の言葉の直後に {{She looked very sad}}. とあります。"),
    q("man", 2, "③段落の、年をとった男の人の言葉から「私」が気づいたことは何ですか。", ["店が、人の毎日の一部になっていること", "自分のパンが、とてもおいしいこと", "パンの値段が、安すぎること", "祖母が、二十年間休まなかったこと"], ["It was a part of his day. とある。", "自分のパンは「かたくて小さい」と思っている。", "値段の話は出てこない。", "20年来ているのは男の人。"], "not only ... のあとの文", "{{not only a place to buy bread}} に続く {{a part of his day}} をとらえます。"),
    q("order", 2, "次のうち、最も早く起こったことはどれですか。", ["祖母が腕にけがをした。", "「私」が、かたくて小さいパンを作った。", "年をとった男の人が、パンを3個買った。", "祖母が、また働き始めた。"], ["けがをしたので「私」が手伝い始めた。", "けがのあと、手伝いの1日目のこと。", "「私」がパンを作ったあとのこと。", "いちばん最後のこと。"], "段落の順に出来事を並べる", "②けが → ③1日目・男の人 → ⑤また働く、の順です。"),
    q("true", 2, "本文の内容に合うものを選びなさい。", ["The writer still helps at the shop on Sundays.", "The writer's bread is better than her grandmother's.", "The old man came to the shop for the first time.", "The grandmother makes bread at night."], ["I still help her on Sundays. とある。", "祖母のほどおいしくない。", "20年間、毎朝来ている。", "朝3時に起きて作る。"], "not as good as 〜＝〜ほどよくない", "{{it's not as good as hers}} は「祖母のものほどよくない」です。"),
    q("mornings", 3, "祖母の言葉「I make mornings.」が表している内容として最も適切なものを選びなさい。", ["パンを通して、町の人たちの一日の始まりを支えている", "朝早く起きて、だれよりも長く働いている", "朝に食べるパンだけを売っている", "「私」が起きるのを、毎朝手伝っている"], ["店に来る人の毎日の一部になっている、という話とつながる。", "長さをじまんしているのではない。", "売り物の種類の話ではない。", "そのような話は出てこない。"], "話全体とつなげて考える", "③④の、店に来る人たちの話が、{{mornings}} の意味を教えてくれます。"),
  ]),
  sec("k-chobun", "sign", "長文（町の案内板）", [
    en("Signs for Everyone", `① Hello, everyone. Today, I'd like to talk about signs in our town. I became interested in them when my cousin Emily visited me from New Zealand last summer.

② One day, Emily wanted to go to the library alone. I told her how to get there. But she came back after one hour and said, "I couldn't find it." I was surprised because the library is only ten minutes from my house. Then she showed me a picture of a sign on her phone. The sign was written only in Japanese.

③ I went to the city hall with Emily and talked about this problem. A man who worked there listened to us carefully. He said, "Thank you for telling us. Many people from other countries live here now. But if we write signs in many languages, they will be difficult to read. What should we do?"

④ Emily and I thought about it for a few days. We looked at signs at stations and hospitals. We found that many of them used pictures. A picture of a book means "library." A picture of a cup means "cafe." Little children and old people can also understand them quickly.

⑤ We drew some pictures and took them to the city hall. Three months later, new signs were made. When I sent a photo of one to Emily, she wrote back, "Now I can find the library!" Good signs don't need many words. I want to make our town kind to everyone.`, [["sign", "案内板"], ["cousin", "いとこ"], ["city hall", "市役所"], ["language", "言語"]]),
  ], [
    q("why", 1, "②段落で、エミリーが図書館を見つけられなかったのはなぜですか。", ["案内板が日本語だけで書かれていたから", "図書館が家から遠かったから", "図書館が休みだったから", "行き方をだれにも聞かなかったから"], ["The sign was written only in Japanese. とある。", "10分しかかからない。", "休みとは書かれていない。", "「私」が行き方を教えている。"], "②段落の最後の文", "写真の案内板について、{{only in Japanese}} と説明しています。"),
    q("problem", 2, "③段落で、市役所の人が心配していたことは何ですか。", ["多くの言語で書くと、案内板が読みにくくなること", "外国の人が、町からいなくなること", "案内板を作るお金が足りないこと", "図書館を新しくしなければならないこと"], ["if we write signs in many languages, they will be difficult to read とある。", "外国の人は多く住んでいる。", "お金の話は出てこない。", "図書館を建てる話ではない。"], "But のあとに心配が書かれる", "{{But if we write signs in many languages}}, のあとを読みます。"),
    q("idea", 2, "「私」とエミリーが考えた解決のしかたはどれですか。", ["絵を使った案内板にする", "案内板をすべて英語で書く", "案内板の数をへらす", "町に案内する人を立たせる"], ["駅や病院の絵の案内板を見て、絵をかいて持って行った。", "英語だけにするとは言っていない。", "数の話は出てこない。", "人を立たせる話は出てこない。"], "④で見つけたこと → ⑤でしたこと", "④の {{many of them used pictures}} が、解決の手がかりです。"),
    q("good", 2, "④段落で、絵のよさとして挙げられていることは何ですか。", ["小さな子どもやお年寄りも、すぐに分かる", "作るのに、お金がかからない", "夜でも、明るく見える", "外国の人だけが、分かる"], ["Little children and old people can also understand them quickly. とある。", "お金の話は出てこない。", "明るさの話は出てこない。", "だれにでも分かると述べている。"], "also（〜も）に注意", "④の最後の文の {{also}} が、よさを付け足しています。"),
    q("true", 2, "本文の内容に合うものを選びなさい。", ["New signs were made three months after they took their pictures to the city hall.", "Emily lives in Japan now.", "It takes one hour from the writer's house to the library.", "The man at the city hall didn't listen to them."], ["Three months later, new signs were made. とある。", "写真を送っているので、いまは離れている。", "10分しかかからない。", "carefully に聞いてくれた。"], "数字と時間を確かめる", "{{ten minutes}}・{{one hour}}・{{three months}} が、それぞれ何の時間かを分けます。"),
    q("theme", 3, "この発表の題として最も適切なものを選びなさい。", ["A small idea to make our town kind to everyone", "How to enjoy a trip to New Zealand", "The history of our city library", "Why we should study many languages"], ["最後の文に、伝えたいことがまとめられている。", "旅行の話ではない。", "図書館の歴史の話ではない。", "言語の勉強をすすめる話ではない。"], "題は、最後のまとめとつながる", "{{I want to make our town kind to everyone}}. が、伝えたいことです。"),
  ]),
  sec("k-chobun", "bee", "長文（ミツバチの話）", [
    en("What Bees Do for Us", `① Do you like bees? Many people are afraid of them. I was, too. But I changed my mind after I met Mr. Sato, a farmer who grows apples in our village.

② In spring, we visited his farm for our science class. There were a lot of white flowers on the trees and many bees around them. Mr. Sato said, "Please be quiet. My workers are busy now." I looked around, but I couldn't see any workers. Then he smiled and showed me the bees.

③ He told us an interesting thing. When bees visit flowers, they carry pollen from one flower to another. Because of this, flowers can become fruit. "If there were no bees here, I would have to do this work by hand," he said. He gave me a small brush and I tried it. It took ten minutes to finish only one branch. He has more than two hundred trees!

④ Mr. Sato worries about bees. The number of bees around his farm is smaller than it was twenty years ago. He thinks one reason is that there are fewer wild flowers now. So he started to plant flowers around his farm. Some students from our school help him every month.

⑤ In fall, Mr. Sato sent our class a box of apples. When I ate one, I remembered the small workers in spring. We often see only the fruit. But someone, or something, is always working before that.`, [["bee", "ミツバチ"], ["pollen", "花粉"], ["brush", "はけ"], ["branch", "枝"], ["wild", "野生の"]]),
  ], [
    q("workers", 2, "②段落の「My workers」が指しているものは何ですか。", ["ミツバチ", "農場で働く人", "理科の授業を受ける生徒", "りんごの花"], ["Then he smiled and showed me the bees. とある。", "働く人は見当たらなかった。", "生徒は見学に来ている。", "花は働くものではない。"], "あとの文で種明かしをしている", "「だれも見えなかった」→「{{the bees}} を見せた」という流れです。"),
    q("brush", 2, "③段落で、「私」がはけを使ってしたことは何ですか。", ["ミツバチの代わりに、花粉を運ぶこと", "ミツバチを追いはらうこと", "りんごの実をみがくこと", "木の枝を切ること"], ["If there were no bees ... do this work by hand とあり、その仕事をためした。", "追いはらってはいない。", "まだ花の季節。", "枝は切っていない。"], "this work が指すもの", "{{this work}} は、前に出てきた「花から花へ {{pollen}} を運ぶこと」です。"),
    q("hard", 2, "「He has more than two hundred trees!」という文で、「私」が伝えたいことは何ですか。", ["人の手で全部するのは、とても大変だということ", "佐藤さんは、りんごをたくさん売っているということ", "木をもっとふやすべきだということ", "農場が、学校から遠いということ"], ["1本の枝だけで10分かかった、と述べたあとの文。", "売る量の話ではない。", "ふやすべきだとは述べていない。", "場所の話ではない。"], "前の文と合わせて読む", "{{ten minutes}} で {{only one branch}}。木は200本以上あります。"),
    q("reason", 1, "佐藤さんは、ミツバチがへった理由の1つは何だと考えていますか。", ["野生の花が少なくなったこと", "りんごの木がふえたこと", "生徒が農場に来るようになったこと", "冬が寒くなったこと"], ["there are fewer wild flowers now とある。", "木がふえたことが理由とは述べていない。", "生徒は手伝いをしている。", "寒さの話は出てこない。"], "one reason is that のあと", "{{one reason is that}} のあとが理由です。"),
    q("true", 2, "本文の内容に合うものを選びなさい。", ["Some students help Mr. Sato plant flowers every month.", "The writer has liked bees since childhood.", "The students visited the farm in fall.", "There are more bees now than twenty years ago."], ["Some students from our school help him every month. とある。", "はじめはこわかった。", "見学したのは春。", "20年前より少ない。"], "季節・人・数を照らす", "春＝見学、秋＝{{りんごが届いた}}。"),
    q("last", 3, "⑤段落で「私」が伝えたいことに最も近いものを選びなさい。", ["目に見える結果の前には、いつも、かげで働くものがいる", "りんごは、秋に食べるのがいちばんおいしい", "ミツバチは、人にとって危険な生き物だ", "くだものは、機械で作るべきだ"], ["We often see only the fruit. But someone, or something, is always working before that. とある。", "味の話が中心ではない。", "考えが変わったと述べている。", "機械の話は出てこない。"], "But のあとが伝えたいこと", "{{only the fruit}}（結果だけ）と、{{working before that}}（その前の働き）をくらべています。"),
  ]),
  sec("k-chobun", "letter", "長文（未来への手紙）", [
    en("A Letter from Myself", `① When I was in the sixth grade, our teacher, Ms. Ito, gave us a piece of paper. She said, "Write a letter to yourself. I will send it to you three years later." At that time, I wanted to be a soccer player, so I wrote about soccer. After that, I forgot about the letter.

② In junior high school, I joined the soccer team. I practiced very hard. But in the second year, I hurt my knee, and I couldn't play for half a year. I watched my friends from outside the field. I thought, "I'm not a member of the team anymore."

③ One day, our captain said to me, "You always watch the game carefully. Can you tell us what you see?" So I started to write notes about each game. When we lost, I looked for the reason in my notes. My team began to use my ideas in practice, and we won more games than before.

④ This March, a letter came to my house. It was from me. The last line said, "Are you still playing soccer? If you aren't, what are you enjoying now?" I read it many times. I didn't remember that I had written that question.

⑤ My knee is fine now, and I play again. But I have found something I like better. I want to learn more about how to help players become stronger. Tonight, I'm going to answer my letter. I will write, "Yes, I'm still playing. And I'm enjoying something new, too."`, [["grade", "学年"], ["knee", "ひざ"], ["captain", "主将"], ["notes", "記録・メモ"]]),
  ], [
    q("letter", 1, "伊藤先生が生徒に書かせたのは、どのような手紙ですか。", ["3年後の自分にあてた手紙", "先生にあてたお礼の手紙", "サッカー選手にあてた手紙", "友だちにあてた手紙"], ["Write a letter to yourself. I will send it to you three years later. とある。", "先生は、あとで送る人。", "サッカーは手紙に書いた内容。", "友だちにではない。"], "to yourself＝自分自身へ", "先生の言葉の {{to yourself}} と {{three years later}} をつなぎます。"),
    q("member", 2, "②段落で、「私」が「I'm not a member of the team anymore.」と思ったのはなぜですか。", ["けがで試合に出られず、外から見ているだけだったから", "主将に、チームをやめるように言われたから", "サッカーがきらいになったから", "別の部に入ったから"], ["ひざをけがして半年間プレーできなかった。", "主将は、力を貸してほしいとたのんだ。", "きらいになったとは書かれていない。", "別の部の話は出てこない。"], "前の文が理由になる", "{{I couldn't play}} と {{from outside the field}} が、気持ちの理由です。"),
    q("captain", 2, "③段落で、主将が「私」にたのんだことは何ですか。", ["試合を見て気づいたことを教えること", "けがを早く治すこと", "新しい選手をさがすこと", "試合の写真をとること"], ["Can you tell us what you see? とたのんでいる。", "そのようには言っていない。", "選手をさがす話は出てこない。", "写真の話は出てこない。"], "Can you 〜? はたのみごと", "{{Can you tell us what you see?}} を日本語にします。"),
    q("change", 2, "「私」が試合の記録を書いたことで、チームはどうなりましたか。", ["前よりも多くの試合に勝つようになった", "練習の時間が短くなった", "新しい主将が決まった", "試合の数がへった"], ["we won more games than before とある。", "時間の話は出てこない。", "主将がかわる話は出てこない。", "試合の数の話ではない。"], "比較級の文を正しく読む", "{{won more games than before}}＝前より多くの試合に勝った。"),
    q("true", 2, "本文の内容に合うものを選びなさい。", ["The writer didn't remember the question in the letter.", "The writer can't play soccer now.", "The letter came to the school.", "The writer wrote the letter in junior high school."], ["I didn't remember that I had written that question. とある。", "今はまたプレーしている。", "家に届いた。", "小学6年生のときに書いた。"], "時と場所を確かめる", "{{the sixth grade}}（小6）に書き、今年の3月に {{my house}} に届きました。"),
    q("new", 3, "⑤段落の「something new」とは、どのようなことですか。", ["選手が強くなるのを助けること", "別のスポーツを始めること", "手紙をたくさん書くこと", "伊藤先生のような先生になること"], ["I want to learn more about how to help players become stronger. とある。", "サッカーを続けている。", "手紙は、返事を書くだけ。", "先生になるとは書かれていない。"], "「もっと好きなもの」の中身を前からさがす", "{{something I like better}} のすぐあとの文に、中身が書かれています。"),
  ]),
];
