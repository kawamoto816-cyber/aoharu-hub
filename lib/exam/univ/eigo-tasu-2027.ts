import { b, c, u, G, V2000, JUKU, type Text } from "./kankan-eigo-kit";

// 私大の英語に足す題（2027-01-02〜）。6回のうちに同じ題がもう一度出る大問のための、書き下ろしの英文。
// ここに置く理由：kankan-eigo-read.ts の READ に足すと、中堅私大の型（chuken-eigo.ts）が READ の「何番めか」で大問を割りふっているので、
//   ほかの大学の題の組み合わせまで変わってしまう。ここの英文は、名ざしで使う所にだけ出る：
//   ・関西学院：下の uses（kwansei-eigo.ts の pool）
//   ・明治・青山学院・立教・法政・中央：march-tasu.ts の EIGO の表
//   ・学習院・東京理科：soukei-eigo-read.ts の TASU
// 事実をふくむもの:
//   stone … souvenir の語源（フランス語の動詞 (se) souvenir「思い出す」から）だけ。Merriam-Webster の Word History で 2027-01-01 に確かめた。祖父と石の話は架空

const LR = "次の英文を読み、問いに答えよ。";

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
];
