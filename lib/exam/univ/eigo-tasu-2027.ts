import { b, c, u, G, V2000, JUKU, KAIWA, type D, type Four, type Text } from "./kankan-eigo-kit";

// 私大の英語に足す題（2027-01-02〜）。6回のうちに同じ題がもう一度出る大問のための、書き下ろしの英文。
// ここに置く理由：kankan-eigo-read.ts の READ に足すと、中堅私大の型（chuken-eigo.ts）が READ の「何番めか」で大問を割りふっているので、
//   ほかの大学の題の組み合わせまで変わってしまう。ここの英文は、名ざしで使う所にだけ出る：
//   ・関西学院：下の uses（kwansei-eigo.ts の pool）
//   ・明治・青山学院・立教・法政・中央：march-tasu.ts の EIGO の表
//   ・学習院・東京理科：soukei-eigo-read.ts の TASU
// 事実をふくむもの:
//   stone … souvenir の語源（フランス語の動詞 (se) souvenir「思い出す」から）だけ。Merriam-Webster の Word History で 2027-01-01 に確かめた。祖父と石の話は架空
//   paper … 紙の大きさ（A判）。たて横の比が2の平方根（約1.414）で、半分に切っても同じ比になる／A0 は1平方メートル／A4 は 210×297 mm で、A0 の16分の1／
//     1平方メートル80グラムの紙なら、A4 は1まい5グラム／コピーの71%は、半分の大きさの紙に入れる倍率／比を書いた手紙が1786年・ドイツの規格が1922年・国際規格が1975年／
//     アメリカとカナダでは、Letter（216×279 mm）がふつう。どれも、ケンブリッジ大学計算機研究所の Markus Kuhn「International standard paper sizes」で 2027-01-01 に確かめた
//   plants（会話文）… 人物は架空。事実はふくまない

const LR = "次の英文を読み、問いに答えよ。";
const t = (id: string, d: D, options: Four, why: Four, point: string, ...st: string[]) => b(id, d, KAIWA, options, why, point, ...st);

export const TASU_READ: Text[] = [
  {
    id: "stone", title: "おみやげの石", ptitle: "The Souvenir Shelf",
    uses: [{ univ: "kwansei-eigo", n: 1, lead: LR, pick: 6, ask: ["u1", "u2", "u3", "c1", "c2", "c3", "c4", "c5"] }],
    body: `When my grandfather came home from a trip, he never brought us sweets. He brought a stone. Each one was small and gray, and to a child's eye they all looked the same. He would write the name of the place and the date on it in white ink and set it on a shelf in the hall. By the time I was ten there were more than sixty, and I thought it the most [[b1:boring]] collection in the world.

My own shelf is brighter. It holds a plastic tower, three key rings, and a row of magnets from the airports I have passed through. I bought most of them in the last ten minutes of a trip, because it seemed wrong to go home with [[b2:empty]] hands. When I look at them now, I notice something uncomfortable. I can remember the shops. I cannot remember much else.

The word "souvenir" comes from a French verb that means "to remember," and it is worth asking how an object helps us do <<u1:that>>. A thing does not contain a memory. It works more like a handle on a drawer: if we take hold of it, something that was already inside us slides out. For this reason the object itself hardly [[b3:matters]]. What counts is what we were doing, and how closely we were paying attention, at the moment it came into our hands.

My grandfather, I now understand, picked up each stone himself. He chose it on a beach where he had walked for an hour, or beside a mountain path where he had stopped to rest. It cost him nothing, and it was <<u2:tied to>> a particular afternoon. My magnets were chosen in a hurry from a wall of a thousand others, and the only moment they are connected to is the moment of paying. It is no [[b4:wonder]] that they have so little to say.

None of this means that we should stop buying gifts for the people who are waiting at home. A box of sweets says, "I thought of you while I was away," and that is a message worth sending. But a souvenir for oneself is a different thing, and it does not have to be bought [[b5:at all]]. A train ticket, a leaf pressed in a notebook, or the paper map on which we drew our route in pen will do. Last spring I came back from the coast with one small gray stone. It is sitting on my shelf now, looking <<u3:dull>> to everyone [[b6:except]] me.`,
    qs: [
      b("b1", 1, G("bunshi"), ["boring", "bored", "exciting", "precious"], ["collection（物）が人を「退屈させる」ので、boring。", "bored は、人が「退屈している」ときに使う。", "「わくわくさせる」では、どれも同じに見えた、という前の文と合わない。", "「大切な」では、子どものころの見方と合わない。"], "boring（物が）⇔ bored（人が）", "子どもの目|どれも{{同じ}}に見えた。", "形|物について言うので {{-ing}}。"),
      b("b2", 1, JUKU, ["empty", "open", "clean", "heavy"], ["with empty hands「手ぶらで」。", "「手を開いて」では意味が合わない。", "「きれいな手で」では意味が合わない。", "「重い手で」とは言わない。"], "with empty hands＝手ぶらで", "気持ち|何も持たずに帰るのは{{悪い}}気がした。", "だから|最後の10分で{{買った}}。"),
      b("b3", 2, V2000, ["matters", "minds", "cares", "means"], ["物そのものは、ほとんど「大切ではない」。", "mind は、人が「気にする」。主語が the object では合わない。", "care は、人が「気にかける」。", "mean は、あとに「何を意味するか」がいる。"], "A hardly matters＝A はほとんど大切ではない", "たとえ|物は、引き出しの{{取っ手}}。", "大切なもの|そのとき{{何をしていたか}}。"),
      b("b4", 2, JUKU, ["wonder", "doubt", "use", "way"], ["It is no wonder that ～「～なのは、ふしぎではない」。", "「うたがいない」は、There is no doubt that ～ の形。", "It is no use ～ing「～してもむだだ」で、that はとらない。", "no way は、この形では使わない。"], "It is no wonder that ～＝～なのも当然だ", "マグネット|{{はらった}}ときとしか、つながっていない。", "だから|語ることが{{少ない}}。"),
      b("b5", 1, JUKU, ["at all", "at last", "at least", "at once"], ["not ～ at all「まったく～ない」。買う必要は、まったくない。", "「ついに」では意味が合わない。", "「少なくとも」では意味が合わない。", "「すぐに買わなくてよい」では、あとの「きっぷ・葉・地図でよい」とつながらない。"], "not ～ at all＝まったく～ない", "前|自分のためのおみやげは、{{別のもの}}。", "例|きっぷ・葉・{{地図}}でよい。"),
      b("b6", 1, G("zenchishi"), ["except", "without", "unless", "beside"], ["everyone except me「私のほかの、みんな」。", "「私なしで」では意味が合わない。", "unless は接続詞で、me の前に置けない。", "beside は「～のそばに」。"], "everyone except A＝A のほかのみんな", "ほかの人|ただの{{灰色の石}}。", "私|その日を{{思い出せる}}。"),
      c("u1", 1, "下線部§が指す内容を選べ。", ["remember something", "speak French", "buy an object", "ask a question"], ["直前の to remember を受ける。", "フランス語を話すことではない。", "買うことではない。", "問うことではない。"], "do that の that は、前の動詞を受ける", "前|a French verb that means {{\"to remember\"}}。", "do that|{{思い出す}}こと。"),
      u("u2", 2, "tied to", ["connected with", "hidden from", "paid for by", "different from"], ["ある午後と「結びついて」いた。あとの connected to と同じ意味。", "「かくされて」ではない。", "お金はかかっていない。", "「ちがって」ではない。"], "あとの文の connected to が言いかえ", "石|ある午後と{{結びつく}}。", "マグネット|{{はらった}}ときとだけ、結びつく。"),
      u("u3", 2, "dull", ["not interesting to look at", "very heavy to carry", "easy to break", "bright and colorful"], ["見た目は、小さな灰色の石で、「ぱっとしない」。", "重さの話ではない。", "こわれやすさの話ではない。", "「明るく色あざやか」は逆。"], "one small gray stone の見た目", "見た目|小さな{{灰色}}の石。", "ほかの人には|{{ぱっとしない}}。"),
      c("c1", 1, "第1段落の祖父の石について、本文の内容に合うものを選べ。", ["He wrote on each one where and when he had got it.", "He bought them at shops near the station.", "He gave them to the children as presents.", "He kept only the most colorful ones."], ["場所の名前と日付を、白いインクで書いた。", "買ったのではない（第4段落：自分で拾った）。", "たなに置いた。子どもにくれたのではない。", "どれも小さく、灰色だった。"], "write the name of the place and the date", "書いたこと|{{場所}}と{{日付}}。", "置いた所|玄関のたな。"),
      c("c2", 2, "第2段落で、筆者が自分のおみやげを見て気づいたことは何か。", ["They bring back little except the shops where they were bought.", "They are worth more money than the writer paid for them.", "They were all presents from the writer's grandfather.", "They remind the writer clearly of every place."], ["店のことは思い出せるが、ほかのことはあまり思い出せない。", "値段の話ではない。", "自分で買ったもの。", "あまり思い出せない、とある。"], "remember the shops ⇔ not much else", "思い出せる|{{店}}。", "思い出せない|そのほかのこと。"),
      c("c3", 2, "第3段落の「引き出しの取っ手」のたとえが表していることを選べ。", ["An object does not hold a memory but helps to bring out one that is already in us.", "An object should be kept in a drawer so that it is not lost.", "Memories are stored inside the things that we buy.", "Expensive objects help us to remember better than cheap ones."], ["物は記憶を入れているのではなく、自分の中にあるものを引き出す。", "しまっておく話ではない。", "物の中に記憶はない、とある。", "値段の話ではない。"], "A thing does not contain a memory", "取っ手|つかむと、{{中のもの}}が出てくる。", "中のもの|もともと{{自分の中}}にあった記憶。"),
      c("c4", 2, "第4段落で述べられている、祖父の石と筆者のマグネットのちがいを選べ。", ["The stones were linked to time he had spent in a place, while the magnets were linked only to buying.", "The stones were expensive, while the magnets were cheap.", "The stones were chosen quickly, while the magnets were chosen carefully.", "The stones were gifts for others, while the magnets were for the writer."], ["石は、歩いた浜や休んだ山道と結びつき、マグネットは、はらったときとしか結びつかない。", "石は、お金がかからなかった。", "急いで選んだのは、マグネットのほう。", "そのような記述はない。"], "particular afternoon ⇔ moment of paying", "石|ある{{午後}}。", "マグネット|{{はらった}}とき。"),
      c("c5", 2, "第5段落で、家で待つ人へのおみやげについて、筆者はどう考えているか。", ["It carries a message that is worth sending.", "It is a waste of money and should be stopped.", "It should always be something picked up for nothing.", "It is less important than a souvenir for oneself."], ["「はなれているあいだ、あなたのことを考えた」という、送る値打ちのある知らせ。", "やめるべきだ、とは述べていない（None of this means ～）。", "拾ったものにせよ、とは述べていない。", "どちらが大切か、はくらべていない。"], "None of this means that we should stop ～", "おみやげ|「あなたのことを{{考えた}}」。", "筆者|送る{{値打ち}}がある。"),
      c("c6", 3, "本文の内容に合うものを選べ。", ["A souvenir for oneself can be something simple that is linked to what one actually did.", "The best souvenirs are the ones sold at airports.", "The writer has decided never to buy anything on a trip again.", "Stones are the only objects that can help us to remember."], ["きっぷ・葉・道順をかいた地図でよい、とある。大切なのは、そのとき何をしていたか。", "空港で買ったものは、あまり語らない、とある。", "人へのおみやげは、買ってよい、としている。", "きっぷや葉や地図でもよい。"], "強すぎる言い方の選択肢に注意", "行きすぎ|{{best}}・never・{{only}}。", "本文|自分のしたことと{{結びつく}}ものなら、何でもよい。"),
    ],
  },
  {
    id: "paper", title: "紙のかたち", ptitle: "The Shape of a Page",
    uses: [{ univ: "kwansei-eigo", n: 2, lead: LR, pick: 6, ask: ["u1", "u2", "u3", "c1", "c2", "c3", "c4", "c5"] }],
    body: `Take a sheet of A4 paper, the kind used in printers in most parts of the world, and fold it in half so that the two short edges meet. The new, smaller page has the same shape as the old one. Fold it again, and the same thing happens. [[b1:No matter how]] many times you repeat the experiment, you get a smaller copy of the page you started with. Most people have handled this kind of paper all their lives without noticing <<u1:this property>>, and yet it is no [[b2:accident]]. Someone designed it.

The secret is a single number. On a sheet of A4, the long side is about 1.414 times the short side. That number is the square root of two, and it is the only one that works. A square, [[b3:on the other hand]], becomes a rectangle twice as long as it is wide when it is folded in half, and that rectangle becomes a square again. Only when the sides are in this one ratio does half a sheet look like the whole.

The rest of the system is just as neat. It begins with a very large sheet called A0, which has an area of one square meter. Cut it in half and you have two sheets of A1; cut one of those in half and you have A2, and so on. After four cuts you arrive at A4, which is 210 millimeters wide and 297 millimeters long.

This has some <<u2:handy>> results. The weight of paper is given in grams per square meter, and a common kind of office paper weighs 80. Since a sheet of A4 is one sixteenth of a square meter, each sheet weighs five grams, and you can [[b4:work out]] the weight of a letter simply by counting its pages. Many photocopiers have a setting marked "71%" for a similar reason. That is roughly what you get when you divide one by 1.414, and it is the reduction needed to make a page fit onto a sheet of half the size.

The idea is old. A German scientist described the ratio in a letter in 1786, but it did not become a national standard in Germany until 1922, or an international one until 1975. Today almost every country has [[b5:adopted]] it. The main exceptions are the United States and Canada, where the usual "Letter" paper is a little wider and a little shorter than A4.

A good standard is something we take for [[b6:granted]]. We notice it only on the rare day when it fails: when a document from abroad will not quite fit the folder, or comes out of the printer with one edge cut off. On every other day the paper simply works, because somebody once thought hard about its shape so that the rest of us <<u3:would not have to>>.`,
    qs: [
      b("b1", 2, G("kanfuku"), ["No matter how", "As long as", "Even though", "As soon as"], ["no matter how many times ～「何回～しても」。", "as long as「～するかぎり」のあとに many times は置けない。", "even though「～だけれども」のあとに many times は置けない。", "as soon as「～するとすぐ」のあとに many times は置けない。"], "no matter how many times ～＝何回～しても", "あとの形|{{many times}} you repeat ～。", "意味|何回やっても、{{同じ形}}の小さい紙になる。"),
      b("b2", 1, V2000, ["accident", "accent", "account", "access"], ["it is no accident「ぐうぜんではない」。あとに Someone designed it. とある。", "accent は「なまり・強く言う所」。", "account は「説明・口座」。", "access は「利用・近づく方法」。"], "It is no accident.＝ぐうぜんではない", "あとの文|Someone {{designed}} it.", "つまり|{{ぐうぜん}}ではなく、考えて作られた。"),
      b("b3", 2, JUKU, ["on the other hand", "in other words", "for this reason", "as a result"], ["A4 とちがって、正方形は形が変わる。対比の on the other hand。", "「言いかえると」では、前の文の言いかえにならない。", "「この理由で」では、原因と結果の関係にならない。", "「その結果」では、原因と結果の関係にならない。"], "on the other hand＝それに対して（対比）", "A4|半分にしても、{{同じ形}}。", "正方形|半分にすると、{{形が変わる}}。"),
      b("b4", 2, JUKU, ["work out", "give up", "turn down", "put off"], ["work out「計算して出す」。まい数を数えれば、重さが分かる。", "give up は「あきらめる」。", "turn down は「ことわる・音を下げる」。", "put off は「先にのばす」。"], "work out A＝A を計算して出す", "1まい|{{5グラム}}。", "だから|まい数を{{数えれば}}、重さが出せる。"),
      b("b5", 2, V2000, ["adopted", "adapted", "admitted", "admired"], ["adopt「採用する」。ほとんどの国が、この決まりを使っている。", "adapt は「合わせて変える」。すぐあとの「例外（使っていない国）」の話と合わない。", "admit は「みとめる・入れる」。", "admire は「感心する」。"], "adopt（採用する）⇔ adapt（合わせて変える）", "あとの文|The main {{exceptions}} are ～。", "つまり|ほとんどの国が、この大きさを{{使っている}}。"),
      b("b6", 1, JUKU, ["granted", "given", "good", "sure"], ["take A for granted「A を当たり前と思う」。", "take A for given とは言わない。", "for good は「永久に」。take とは組み合わせない。", "for sure は「たしかに」。take とは組み合わせない。"], "take A for granted＝A を当たり前と思う", "ふだん|紙の形のことは、{{考えない}}。", "気づくとき|うまく{{いかない}}日だけ。"),
      c("u1", 1, "下線部§が指す内容を選べ。", ["A sheet has the same shape after it is folded in half.", "Printer paper is sold in packs of five hundred.", "Paper becomes thicker each time it is folded.", "Most people handle paper every day."], ["半分に折っても、形が同じ、という性質。", "そのような記述はない。", "厚さの話ではない。", "毎日さわっていることは、紙の性質ではない。"], "this property＝直前の実験で分かった性質", "実験|半分に折る → {{同じ形}}。", "this property|折っても形が{{変わらない}}こと。"),
      u("u2", 2, "handy", ["useful", "made by hand", "surprising", "expensive"], ["handy「便利な」。あとに、重さが計算できる、などの例が続く。", "「手づくりの」は handmade。", "「おどろくような」ではない。", "「高い」ではない。"], "handy＝便利な（useful）", "あとの例|まい数で{{重さ}}が分かる。", "もう1つ|コピー機の{{71%}}。"),
      c("u3", 2, "下線部§のあとに省略されている語句を選べ。", ["think hard about its shape", "use paper at all", "buy a new printer", "send documents abroad"], ["would not have to のあとに、前の thought hard about its shape が省かれている。", "紙を使わなくてすむ、という話ではない。", "プリンターを買う話ではない。", "外国に送る話ではない。"], "have to のあとの省略は、前の動詞を見る", "前|somebody once {{thought hard}} about its shape。", "省略|would not have to（{{think hard}} about its shape）。"),
      c("c1", 1, "第1段落の実験から分かることを選べ。", ["Halving the sheet changes its size but not its shape.", "The sheet becomes a square after it is folded twice.", "Folded paper is stronger than flat paper.", "Only expensive paper can be folded many times."], ["小さくなるが、形は同じ。", "正方形になる、とは述べていない。", "強さの話ではない。", "値段の話ではない。"], "a smaller copy＝小さいだけで、同じ形", "大きさ|{{半分}}になる。", "形|{{変わらない}}。"),
      c("c2", 2, "第2段落によると、正方形の紙を半分に折ると、どうなるか。", ["It becomes a rectangle that is twice as long as it is wide.", "It becomes a smaller square.", "It becomes the same shape as a sheet of A4.", "It cannot be folded in half."], ["正方形は、長さがはばの2倍の長方形になる。", "小さい正方形にはならない。", "A4 と同じ形にはならない。", "折れない、とは述べていない。"], "twice as long as it is wide＝長さがはばの2倍", "正方形|1：1。", "半分に折る|{{1：2}} の長方形になる。"),
      c("c3", 2, "第3段落の説明にしたがうと、A0 の紙1まいから、A3 の紙は何まいとれるか。", ["8", "3", "4", "16"], ["A0 → A1 → A2 → A3 と、半分に切ることを3回くり返すので、2×2×2＝8まい。", "3は、切る回数。", "4は、2回切ったとき（A2）のまい数。", "16は、4回切ったとき（A4）のまい数。"], "半分に切るたびに、まい数は2倍", "切る回数|A0 → A3 は{{3回}}。", "まい数|2を3回かけて{{8}}。"),
      c("c4", 2, "第4段落の紙（1平方メートルあたり80グラム）で、A4 の紙6まいを入れた手紙の、紙の重さはどれか。", ["30 grams", "6 grams", "48 grams", "480 grams"], ["1まい5グラムなので、6まいで30グラム。", "1まいは1グラムではない。", "1まいは8グラムではない。", "80×6。1まいは80グラムではない（80グラムは、1平方メートルの重さ）。"], "A4 の1まい＝80÷16＝5グラム", "1まい|80÷16＝{{5グラム}}。", "6まい|5×6＝{{30グラム}}。"),
      c("c5", 2, "第4段落の、コピー機の「71%」について、本文の内容に合うものを選べ。", ["It makes a page small enough to fit onto a sheet of half the size.", "It makes a page seventy-one times as large.", "It removes seventy-one percent of the words on a page.", "It can be used only with paper made in Germany."], ["1÷1.414＝およそ0.71。半分の大きさの紙に、ちょうど入る。", "大きくするのではない。", "文字を消すのではない。", "ドイツの紙だけ、とは述べていない。"], "71%＝1÷1.414（たても横も、この倍率）", "たて・横|どちらも{{0.71倍}}。", "使いみち|大きい紙を、{{半分}}の紙に入れる。"),
      c("c6", 2, "第5段落の内容に合うものを選べ。", ["More than a hundred years passed between the letter describing the ratio and the German standard.", "The system was invented in the United States in 1975.", "Germany stopped using the system in 1922.", "Canada was the first country to use A4 paper."], ["1786年の手紙から、1922年のドイツの規格まで、136年。", "1975年は、国際規格になった年。アメリカで生まれたのではない。", "1922年は、ドイツの規格になった年。", "カナダは、例外の国。"], "1786（手紙）→ 1922（ドイツ）→ 1975（国際）", "手紙|{{1786}}年。", "ドイツの規格|{{1922}}年（136年あと）。"),
      c("c7", 3, "本文全体の内容に最も合うものを選べ。", ["A well-designed standard saves many people trouble, even though few of them notice it.", "Standards are useless because every country has its own.", "People should stop folding paper in half.", "The A4 size was chosen because it looks beautiful."], ["よい規格は、当たり前になっていて、気づかれない。だれかが考えたおかげで、ほかの人は考えなくてよい。", "ほとんどの国が、同じ規格を使っている。", "折るのをやめよ、とは述べていない。", "美しさで選んだ、とは述べていない。理由は、半分にしても形が変わらないこと。"], "最終段落：当たり前に使えることの値打ち", "よい規格|{{気づかれない}}。", "理由|だれかが{{考えて}}くれたから。"),
    ],
  },
];

/** 会話文。名ざしで使う所にだけ出る（march-tasu.ts の EIGO の表・soukei-eigo-read.ts の TASU） */
export const TASU_TALK: Text[] = [
  {
    id: "plants", title: "ベランダの植木", ptitle: "A Favor for Two Weeks",
    uses: [],
    body: `Emma is going away for two weeks. She visits Daniel, a friend who lives in the same apartment building.

Emma: Daniel, do you have a minute? I have a favor to ask.
Daniel: Sure. [[b1:What do you need?]]
Emma: I'm going to stay with my parents for two weeks, and I have five plants on my balcony. Could you water them while I'm away?
Daniel: I'd be happy to, but I should warn you. [[b2:I'm not very good with plants.]] Last year I managed to kill a cactus.
Emma: A cactus? How? They hardly need any water.
Daniel: That was the problem. I watered it every day.
Emma: Well, mine are easier than that. [[b3:I'll write everything down for you.]] You only have to follow the list.
Daniel: That would help. How often do they need water?
Emma: The herbs need it every morning. The big one by the door, only twice a week.
Daniel: And what if it rains?
Emma: [[b4:Then you can skip that day.]] The balcony has no roof, so the rain will do the job.
Daniel: Got it. How do I get in?
Emma: I'll bring you my spare key tomorrow. [[b5:Just don't forget to lock the door when you leave.]]
Daniel: I won't. Is there anything else I should know?
Emma: One more thing. The plant in the red pot is a tomato, and the tomatoes will be ripe next week.
Daniel: Do you want me to keep them for you?
Emma: No, they won't last. [[b6:Help yourself to as many as you like.]]
Daniel: Really? Now I'm starting to like this job.
Emma: I thought you might. Just remember: follow the list, not your instincts.`,
    qs: [
      t("b1", 1, ["What do you need?", "How did it go?", "Who told you that?", "When did you get back?"], ["「たのみがある」への「何をすればいい？」。", "結果をたずねる場面ではない。", "だれから聞いたかの話ではない。", "出かけるのは、これから。帰ってきた話ではない。"], "a favor to ask＝たのみごと", "前|I have a {{favor}} to ask.", "あと|Emma が、たのみの{{中身}}を話す。"),
      t("b2", 2, ["I'm not very good with plants.", "I'm leaving town tomorrow, too.", "I've never seen your balcony.", "I grew up on a farm."], ["「先に言っておくけれど」のあと。サボテンをからした話が続く。", "自分も出かけるなら、引き受けられない。", "ベランダを見たことがあるかは、サボテンの話につながらない。", "農場で育ったなら、「先に注意しておく」ことにならない。"], "warn＝前もって注意する → よくない話が続く", "前|I should {{warn}} you.", "あと|サボテンを{{からした}}。"),
      t("b3", 2, ["I'll write everything down for you.", "I'll take them all with me.", "You can choose the ones you like.", "You don't have to do anything."], ["次に「その表のとおりにするだけ」とある。書いておく、という申し出。", "持っていくなら、水やりはいらない。", "えらぶ話ではない。", "何もしなくてよいなら、表はいらない。"], "次の the list が指すものをさがす", "次の文|You only have to follow {{the list}}.", "the list|Emma が{{書いておく}}もの。"),
      t("b4", 2, ["Then you can skip that day.", "Then please water them twice.", "Then bring them all inside.", "It never rains here in summer."], ["屋根がないので、雨が水やりのかわりになる。その日は、しなくてよい。", "雨の日に2回やる理由がない。次の文と合わない。", "中に入れたら、雨は当たらない。次の文と合わない。", "「雨がふったら？」への答えになっていない。次の文とも合わない。"], "the rain will do the job＝雨がかわりにやる", "次の文|the rain will {{do the job}}.", "だから|その日の水やりは{{いらない}}。"),
      t("b5", 2, ["Just don't forget to lock the door when you leave.", "Please keep it until I come back.", "You can leave it under the mat.", "Have you ever lost a key?"], ["Daniel の返事 I won't. は、「～しないでね」への答え（＝I won't forget）。", "Please keep it. への返事は、I will. になる。", "You can ～. への返事に、I won't. は合わない。", "Have you ever ～? への返事に、I won't. は合わない。"], "I won't.＝「～しないでね」への返事", "返事|{{I won't}} (forget).", "たのみ|かぎをかけるのを{{忘れないで}}。"),
      t("b6", 3, ["Help yourself to as many as you like.", "Please put them in my refrigerator.", "Throw them away as soon as you see them.", "Don't touch them until I'm back."], ["「とっておかなくていい。もたないから」のあと。好きなだけ食べて、と言う。Daniel は「この仕事が好きになってきた」と喜ぶ。", "とっておく話は、No でことわっている。", "すてるなら、Daniel は喜ばない。", "さわらないなら、Daniel は喜ばない。もたない、という話とも合わない。"], "Help yourself to A＝A を自由に食べて", "前|No, they won't {{last}}.", "あと|Now I'm starting to {{like}} this job."),
    ],
  },
];
