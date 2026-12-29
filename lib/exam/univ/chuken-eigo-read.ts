import { b, c, u, G, JUKU, KAIWA, V2000, type Text } from "./kankan-eigo-kit";

// 産近甲龍・日東駒専などの英語の型で使う、標準的な難しさの英文 (2026-12-29)。すべて書き下ろし（人物の入った話は架空）。
// uses は chuken-eigo.ts で大学ごとに決める（ここでは空）。空所は b1〜b6、下線部は u1〜u3、内容は c1〜c5。

export const CHUKEN_READ: Text[] = [
  {
    id: "lunch", title: "昼休みの長さ", ptitle: "Twenty Minutes to Eat", uses: [],
    body: `At a junior high school in a small town, the lunch break was only twenty minutes long. By the time the students had washed their hands and carried their food to their tables, they had about twelve minutes [[b1:left]] to eat. A lot of food was thrown away every day, and the cooks were sad to see it.

One day a science teacher had an idea. She asked the students to write down what they left on their plates and [[b2:why]]. Most people expected them to write, "I don't like vegetables." Some students did. But the most common answer was a <<u1:surprise>>: "I didn't have enough time."

The school decided to try something new. For one month, the lunch break was made ten minutes longer, and the afternoon classes began ten minutes later. The food was exactly the same. At the end of the month, the amount of food that was thrown away had fallen by [[b3:almost]] a third. The students also said that they enjoyed talking with their friends more, and teachers [[b4:noticed]] that fewer students were sleepy in the afternoon.

Not everyone was happy. Some parents were worried because their children came home later, and the bus company had to change its timetable. After a long discussion, the school decided to keep the longer lunch break on three days a week. "It isn't perfect," the teacher says, "but we learned something important. We thought that the problem was the food. [[b5:In fact]], it was the clock."

The story shows how easy it is to look for an answer in the wrong place. When something goes wrong, we often <<u2:blame>> the first thing that we see. It may be wiser to ask the people who are actually there. They usually know the answer, [[b6:even if]] nobody has asked them before.`,
    qs: [
      b("b1", 1, V2000, ["left", "leaving", "to leave", "leave"], ["have＋時間＋left「時間が残っている」。", "「去っている」では意味が通らない。", "「去るための」では意味が通らない。", "原形は、ここには入らない。"], "have 時間 left＝時間が残っている", "形|twelve minutes が{{残されている}} → 過去分詞。", "意味|食べる時間は{{約12分}}。"),
      b("b2", 1, G("kandai"), ["why", "that", "whose", "which"], ["何を残したか「と、その理由」を書いた。", "that だけでは意味が通らない。", "持ち主をたずねる語。", "どちらかをえらぶ語。"], "あとの答えが理由になっている", "答え|「野菜がきらい」「{{時間がない}}」。", "つまり|{{なぜ}}残したか。"),
      b("b3", 1, V2000, ["almost", "most", "mostly", "at most of"], ["almost a third「ほぼ3分の1」。", "most は「たいていの」で、数の前には置かない。", "「たいていは」では意味が合わない。", "この形はない。"], "almost＋数＝ほぼ〜", "語|{{almost}}＝ほとんど（あと少しで）。", "差|by {{almost a third}}＝ほぼ3分の1だけへった。"),
      b("b4", 1, V2000, ["noticed", "refused", "borrowed", "invited"], ["ねむそうな生徒がへったことに「気づいた」。", "「ことわった」では that 節が続かない。", "「借りた」では意味が通らない。", "「招待した」では意味が通らない。"], "notice that ～＝～に気づく", "主語|teachers。", "内容|ねむそうな生徒が{{へった}}。"),
      b("b5", 2, JUKU, ["In fact", "For example", "In addition", "As usual"], ["思いこみのあとに「じつは」と、本当の原因を出している。", "例ではない。", "つけ加えではなく、訂正している。", "「いつものように」では意味が通らない。"], "思っていた → じつは", "前|問題は{{食べ物}}だと思っていた。", "あと|じつは{{時計（時間）}}だった。"),
      b("b6", 2, JUKU, ["even if", "as if", "in case", "so that"], ["「これまで、だれもたずねたことがなくても」。", "「まるで～のように」では意味が合わない。", "「～するといけないから」では意味が合わない。", "「～するように」では意味が合わない。"], "even if ～＝たとえ～でも", "前|現場の人は、答えを{{知っている}}。", "あと|{{たとえ}}聞かれたことがなくても。"),
      c("u1", 2, "下線部§が表す内容として最も適切なものを選べ。", ["Time, not taste, was the main reason for leaving food.", "All of the students loved vegetables.", "The students did not want to answer the question.", "The cooks had made too much food."], ["「野菜がきらい」が多いと思っていたら、「時間がない」が最も多かった。", "きらいと書いた生徒もいた。", "答えている。", "作りすぎの話ではない。"], "コロン（:）のあとが中身", "予想|「{{野菜がきらい}}」。", "実際|「{{時間が足りない}}」。"),
      u("u2", 1, "blame", ["say that something is the cause", "thank someone for something", "forget completely", "take good care of"], ["最初に目に入ったもののせいにする。", "「感謝する」は逆の方向。", "「忘れる」ではない。", "「世話をする」ではない。"], "blame A＝A のせいにする", "場面|When something goes {{wrong}}。", "この話|{{食べ物}}のせいにしていた。"),
      c("c1", 1, "第1段落の内容に合うものを選べ。", ["The students had little time to eat during the lunch break.", "The students cooked their own lunch at school.", "The lunch break was one hour long.", "The cooks threw the food away because it was old."], ["20分のうち、食べる時間は約12分だった。", "料理をする人が別にいた。", "20分だった。", "古いからではなく、生徒が残した。"], "数字を拾う：20分・12分", "昼休み|{{20分}}。", "食べる時間|約{{12分}}。"),
      c("c2", 1, "1か月の試みで、学校が変えたことは何か。", ["The length of the lunch break", "The kind of food", "The number of cooks", "The size of the plates"], ["昼休みを10分長くした。", "The food was exactly the same. とある。", "人数の話はない。", "皿の話はない。"], "変えたもの／変えなかったもの", "変えた|昼休み{{＋10分}}。", "同じ|{{食べ物}}。"),
      c("c3", 2, "試みの結果として述べられていないものを選べ。", ["The students began to like vegetables.", "Less food was thrown away.", "The students enjoyed talking with their friends.", "Fewer students were sleepy in the afternoon."], ["これが、述べられていない。野菜が好きになったとは書かれていない。", "これは第3段落にある。", "これは第3段落にある。", "これは第3段落にある。"], "書かれているものを消していく", "書かれている|食べ残し・{{会話}}・ねむけ。", "書かれていない|{{野菜が好き}}になったこと。"),
      c("c4", 2, "話し合いのあと、学校はどのように決めたか。", ["The longer lunch break would be used on some days of the week.", "The longer lunch break would be used every day.", "The lunch break would be made shorter than before.", "The students would go home by a different bus."], ["週に3日、長い昼休みをつづけることにした。", "毎日ではない。", "短くはしていない。", "バスは時刻を変えた。"], "three days a week", "反対|帰りが{{おそくなる}}・バスの時刻。", "決定|{{週に3日}}。"),
      c("c5", 2, "筆者がこの話から最も伝えたいことを選べ。", ["We should ask the people involved before deciding what the cause is.", "Schools should serve more vegetables at lunch.", "Children should learn to eat more quickly.", "Bus companies should listen to schools."], ["最後の段落の、現場の人に聞くほうが賢い、という内容に合う。", "野菜をふやす話ではない。", "早く食べることをすすめてはいない。", "バス会社は、例の一部。"], "最後の段落がまとめ", "まちがい|{{最初に見えたもの}}のせいにする。", "すすめ|{{現場の人}}に聞く。"),
    ],
  },
  {
    id: "bench", title: "赤いベンチ", ptitle: "The Red Bench", uses: [],
    body: `When Martin Cole closed his shoe shop after forty years, he did not know what to do with his days. He took a walk every morning, but walking alone was not much [[b1:fun]]. One day he painted an old bench red, put it in front of his house, and hung a small sign on it. The sign said, "Sit here if you don't mind talking."

For the first week, nobody sat down. People smiled at the sign and walked [[b2:past]]. Martin began to think that it had been a silly idea. Then, on the eighth day, a young mother with a baby sat down. She had moved to the town a month before and did not know [[b3:anyone]]. They talked for ten minutes about the weather and the best place to buy bread. The next day she came again, and she brought a neighbor.

[[b4:Little by little]], the bench became famous. A bus driver ate his lunch there. Two boys asked Martin to teach them how to repair their shoes. An old man who had not spoken to his brother for years told Martin the whole story, and a week later the two brothers were sitting on the bench together.

A newspaper reporter once asked Martin what the secret of the bench was. "There isn't <<u1:one>>," he said. "Everybody wants to talk. But nobody wants to be the first, because they are afraid of <<u2:bothering>> other people. The sign says that it's all right. That's the [[b5:only]] thing it does."

Today there are eleven red benches in the town. The town office offered to make them all the same size and color, but Martin asked them not to. Some are long, some are short, and one is more pink than red. "If they look too official," he says, "people will wait for somebody to give them [[b6:permission]]. A bench shouldn't look like an office. It should look like a friend."`,
    qs: [
      b("b1", 1, V2000, ["fun", "funny", "enjoy", "pleased"], ["not much fun「あまり楽しくない」。fun は名詞。", "funny は「おかしな」で、much のあとに置けない。", "動詞は、ここには入らない。", "「喜んで」は、歩くことの説明に合わない。"], "be fun＝楽しい（fun は数えられない名詞）", "形|much＋{{名詞}}。", "意味|一人で歩くのは、あまり{{楽しくない}}。"),
      b("b2", 1, JUKU, ["past", "along with", "into", "up to"], ["walk past「通りすぎる」。", "あとに名詞が必要。", "あとに名詞が必要。", "あとに名詞が必要。"], "walk past＝(立ち止まらずに)通りすぎる", "前|{{nobody}} sat down。", "つまり|ほほえんで{{通りすぎた}}。"),
      b("b3", 1, G("daimeishi"), ["anyone", "someone", "no one", "everyone"], ["not … anyone「だれも～ない」。", "否定文では、ふつう anyone を使う。", "not と no one で、打ち消しが重なる。", "「全員を知っているわけではない」になってしまう。"], "not … anyone＝no one", "前|1か月前に{{引っこしてきた}}。", "形|did {{not}} know {{anyone}}。"),
      b("b4", 1, JUKU, ["Little by little", "On the contrary", "Once upon a time", "At once"], ["「少しずつ」有名になった。例が続いている。", "「それどころか反対に」では合わない。", "昔話の始まりの表現。", "「すぐに」では、最初の1週間と合わない。"], "little by little＝少しずつ", "前|最初の週は{{だれも}}すわらない。", "あと|運転手、少年、老人 → {{だんだん}}ふえた。"),
      b("b5", 1, V2000, ["only", "same", "next", "wrong"], ["「それが、看板のする、ただ1つのこと」。", "「同じ」では、くらべるものがない。", "「次の」では意味が通らない。", "「まちがった」では、逆の意味になる。"], "the only thing it does＝それがする唯一のこと", "看板|「話してもいい」と{{伝える}}だけ。", "答え|{{秘密はない}}、と合う。"),
      b("b6", 2, V2000, ["permission", "information", "attention", "education"], ["役所のように見えると、人は「許可」を待ってしまう。", "「情報」では、役所らしさと合わない。", "「注意」では意味が通らない。", "「教育」では意味が通らない。"], "give 人 permission＝許可をあたえる", "前|{{official}}（公式な・役所のような）に見える。", "あと|だれかがよいと言うのを{{待つ}}。"),
      c("u1", 1, "下線部§が指すものを選べ。", ["a secret", "a bench", "a reporter", "a sign"], ["「ベンチの秘密は何か」に「（秘密は）ありません」と答えた。", "ベンチはある。", "記者のことではない。", "看板はある。"], "one＝a＋前に出た名詞", "質問|what the {{secret}} … was。", "答え|There isn't {{one (= a secret)}}。"),
      u("u2", 1, "bothering", ["causing trouble to", "looking after", "laughing at", "waiting for"], ["相手のじゃまをするのがこわい、の意味。", "「世話をする」ではない。", "「笑う」ではない。", "「待つ」ではない。"], "bother＝じゃまをする・めいわくをかける", "気持ち|{{afraid of}} bothering other people。", "結果|だれも{{最初の1人}}になりたがらない。"),
      c("c1", 1, "Martin がベンチを置いた理由として考えられるものを選べ。", ["He wanted someone to talk with after he stopped working.", "He wanted to sell his old shoes there.", "He was asked to do so by the town office.", "He could not walk any longer."], ["店をやめ、一人で歩くのは楽しくなかった、とある。", "くつを売る話ではない。", "役所が関わるのは、あとになってから。", "毎朝、散歩をしていた。"], "第1段落から気持ちを読む", "状況|店を{{やめた}}・一人の散歩。", "看板|「{{話してもよければ}}すわって」。"),
      c("c2", 1, "ベンチを置いた最初の1週間に、何が起こったか。", ["People read the sign but did not sit down.", "Many people came to talk with Martin.", "A young mother moved to the town.", "The sign was stolen by someone."], ["ほほえんで通りすぎた、とある。", "だれもすわらなかった。", "母親がすわったのは8日目。", "ぬすまれた話はない。"], "For the first week, nobody sat down.", "1週間|{{だれも}}すわらない。", "8日目|{{若い母親}}がすわった。"),
      c("c3", 2, "第3段落の兄弟の話から、わかることを選べ。", ["Talking on the bench led the two brothers to meet again.", "The brothers had always been good friends.", "Martin was one of the two brothers.", "The brothers learned how to repair shoes."], ["何年も話していなかった兄弟が、1週間後にいっしょにすわっていた。", "何年も話していなかった。", "Martin は、話を聞いた人。", "くつの直し方を習ったのは少年たち。"], "話す → 1週間後 → いっしょに", "前|何年も{{話していない}}。", "後|ベンチに{{2人で}}すわっている。"),
      c("c4", 2, "Martin が、ベンチの大きさや色をそろえないようにたのんだのはなぜか。", ["He thought that people would feel less free to sit down.", "He thought that it would cost too much money.", "He did not have enough red paint.", "He wanted to make more benches than the other towns."], ["公式に見えると、許可を待ってしまう、と言っている。", "お金の話はしていない。", "ペンキの話ではない。", "ほかの町とくらべてはいない。"], "If they look too official, …", "公式に見える|{{許可}}を待つ。", "のぞみ|{{友だち}}のように見えるベンチ。"),
      c("c5", 2, "本文の内容に合うものを選べ。", ["A small sign can help people do what they already want to do.", "People do not like to talk with others in public.", "It is better to have one large bench than many small ones.", "A good idea always works from the first day."], ["Everybody wants to talk. で、看板は「よい」と伝えるだけ。", "みな話したがっている、と言っている。", "11のベンチがある。", "最初の1週間は、だれもすわらなかった。"], "看板のはたらき＝背中をおす", "人の気持ち|話したい。でも{{最初}}はいや。", "看板|「{{だいじょうぶ}}」と伝える。"),
    ],
  },
  {
    id: "sleepbird", title: "飛びながらねむる鳥", ptitle: "Asleep in the Air", uses: [],
    body: `Some sea birds stay in the air for days, or even weeks, [[b1:without]] landing. They cross wide oceans where there is no place to rest. For a long time scientists had a simple question: when do these birds sleep? Some people thought that they did not sleep at all until they reached land. Others believed that they slept while they were flying, but nobody could [[b2:prove]] it.

To find the answer, a team of researchers put very small machines on the heads of frigate birds, large black birds that live near warm seas. The machines <<u1:recorded>> what was happening in the birds' brains. The birds then flew over the ocean for up to ten days. When they came back, the researchers looked at the records. The birds had slept in the air, but only for about forty minutes a day, and only for a few seconds [[b3:at a time]]. On land, the same birds slept for more than twelve hours a day.

The records showed something even more interesting. Very often, only half of the brain was asleep, [[b4:while]] the other half stayed awake. When the birds were turning in the warm, rising air, they kept one eye open, the eye on the side toward which they were turning. The researchers think that they were watching out for other birds, [[b5:so as not to]] hit them.

How can the birds live on <<u2:so little sleep>>? Nobody knows yet. If people slept for only forty minutes a day, they would soon become ill. The birds seem to have a way of putting off sleep until they are safe on land. Learning how they do it might one day help people who have to work at night. For now, it is enough to [[b6:look up]] at a bird over the sea and wonder whether it is awake, or asleep, or both.`,
    qs: [
      b("b1", 1, G("zenchishi"), ["without", "before", "by", "for"], ["without ～ing「～しないで」。", "「着陸する前に」では、休む所がないことと合わない。", "「着陸することによって」では意味が逆。", "「着陸するために」では意味が合わない。"], "without ～ing＝～しないで", "前|何日も{{空中に}}いる。", "あと|休む{{場所がない}} → 着陸しないで。"),
      b("b2", 2, V2000, ["prove", "avoid", "invent", "admire"], ["信じている人はいたが、「証明」できなかった。", "「さける」では意味が通らない。", "「発明する」では意味が通らない。", "「感心する」では意味が通らない。"], "believe（信じる）⇔ prove（証明する）", "前|そう{{信じる}}人もいた。", "but のあと|だれも{{証明}}できなかった。"),
      b("b3", 2, JUKU, ["at a time", "at the time", "in time", "for the first time"], ["「1回につき」数秒だけ。", "「そのとき」では、1回の長さにならない。", "「間に合って」では意味が通らない。", "「初めて」では意味が通らない。"], "at a time＝1回に", "合計|1日に約{{40分}}。", "1回|{{数秒}}だけ。"),
      b("b4", 1, G("setsuzokushi"), ["while", "if", "until", "because"], ["脳の半分はねむり、「一方で」もう半分は起きている。", "条件ではない。", "「～まで」では意味が合わない。", "理由ではない。"], "while＝一方で（対比）", "半分|{{asleep}}。", "もう半分|{{awake}}。"),
      b("b5", 2, G("futeishi"), ["so as not to", "in order to", "enough to", "too much to"], ["「ぶつからないように」。", "「ぶつかるために」では意味が逆。", "「ぶつかるほど十分に」では意味が通らない。", "「ぶつかるには多すぎる」では意味が通らない。"], "so as not to do＝～しないように", "前|ほかの鳥に{{気をつけて}}いた。", "目的|{{ぶつからない}}ため。"),
      b("b6", 1, JUKU, ["look up", "look after", "look into", "look like"], ["空の鳥を「見上げる」。", "「世話をする」。at は続かない。", "「調べる」。at は続かない。", "「～に似ている」。at は続かない。"], "look up at ～＝～を見上げる", "目的語|海の上の{{鳥}}。", "形|{{look up at}} ～。"),
      u("u1", 1, "recorded", ["kept information about", "changed the shape of", "stopped suddenly", "made a loud sound in"], ["脳で起こっていることを「記録した」。", "形を変えたのではない。", "止めたのではない。", "音を出したのではない。"], "record＝記録する", "道具|頭につけた小さな{{機械}}。", "あと|{{the records}}（記録）を見た。"),
      c("u2", 1, "下線部§が表す内容を選べ。", ["about forty minutes of sleep a day", "more than twelve hours of sleep a day", "ten days without any sleep", "a few seconds of sleep a day"], ["空中では、1日に約40分しかねむらない。", "陸の上での時間。", "10日は、飛んだ日数。", "数秒は、1回の長さ。"], "数字の区別：40分・数秒・12時間・10日", "空中の合計|1日{{40分}}。", "1回|{{数秒}}。陸では{{12時間}}以上。"),
      c("c1", 1, "第1段落によると、科学者が長い間わからなかったことは何か。", ["Whether the birds slept while they were flying", "How far the birds could fly in one day", "What the birds ate over the ocean", "Where the birds built their nests"], ["飛んでいる間にねむるのか、陸に着くまでねむらないのか。", "きょりの話ではない。", "食べ物の話ではない。", "巣の話ではない。"], "when do these birds sleep?", "考え1|陸に着くまで{{ねむらない}}。", "考え2|{{飛びながら}}ねむる。"),
      c("c2", 1, "研究者は、どのようにして調べたか。", ["By putting small machines on the birds' heads", "By following the birds in a small plane", "By keeping the birds in a dark room", "By asking people who lived near the sea"], ["とても小さな機械を頭につけ、脳の動きを記録した。", "飛行機で追った話はない。", "部屋に入れた話はない。", "人に聞いた話はない。"], "第2段落の最初の文", "道具|{{小さな機械}}。", "調べた|{{脳}}の動き。"),
      c("c3", 2, "空中でのねむりについて、本文の内容に合うものを選べ。", ["Often only one half of the brain was asleep.", "The birds closed both eyes whenever they turned.", "The birds slept longer in the air than on land.", "The birds slept for several hours without a break."], ["もう半分は起きていた。", "曲がるほうの目を開けていた。", "陸のほうが、ずっと長い。", "1回は数秒だけ。"], "half of the brain", "脳|{{半分}}ずつ。", "目|曲がる側の{{目を開ける}}。"),
      c("c4", 2, "鳥が片方の目を開けていたのは、なぜだと考えられているか。", ["To see other birds near them", "To look for fish in the sea", "To find land as soon as possible", "To enjoy the warm air"], ["ほかの鳥にぶつからないように、見ていたと考えられている。", "魚をさがすためとは書かれていない。", "陸をさがすためとは書かれていない。", "暖かい空気は、曲がっていた場所。"], "watching out for other birds", "場所|{{上へ昇る暖かい空気}}の中で回る。", "目的|{{ほかの鳥}}に気をつける。"),
      c("c5", 2, "本文の内容に合うものを選べ。", ["It is not yet known how the birds can live with so little sleep.", "People can also live well on forty minutes of sleep a day.", "The research has already helped people who work at night.", "The birds never sleep after they return to land."], ["Nobody knows yet. とある。", "人なら、すぐに病気になる、とある。", "いつか役に立つ「かもしれない」とある。", "陸では12時間以上ねむる。"], "might one day＝いつか～かもしれない", "わかっていない|{{Nobody knows yet}}。", "役立つ|まだ{{可能性}}の話。"),
    ],
  },
  {
    id: "letterbox", title: "まちがい電話", ptitle: "The Wrong Number", uses: [],
    body: `One evening in December, Rina's phone rang while she was cooking dinner. An old woman's voice said, "Ken? It's Grandma. The box of apples has [[b1:arrived]]. Thank you so much." Rina did not know anyone named Ken. She was about to say, "You have the wrong number," but the woman sounded so happy that Rina [[b2:hesitated]]. Before she could speak, the woman said, "I won't keep you. I know you're busy," and hung up.

Rina felt bad. Somewhere there was a young man who had sent the apples and who would never hear the thank-you call. The next day she called the number that was still on her phone. "I'm sorry," she said. "You called me by [[b3:mistake]] yesterday. I'm not Ken." There was a long silence. Then the woman laughed. "My eyes are getting old," she said. "I must have pressed the wrong button. So Ken still thinks that I haven't thanked him! What a terrible grandmother I am!"

They talked for a few minutes. The woman's name was Mrs. Mori, and she lived alone in the mountains, three hours away by train. Rina helped her find Ken's number and read it to her slowly, [[b4:one number at a time]]. Before they said goodbye, Mrs. Mori asked for Rina's address. "I have more apples than I can <<u1:possibly>> eat," she said.

A small box came the following week. Under the apples there was a letter. "Most people would have forgotten about <<u2:it>>," it said. "Thank you for calling an old woman back." Rina wrote an answer, [[b5:and]] Mrs. Mori wrote again. That was six years ago. They have met only twice, but a letter goes up or down the mountain every month.

Last spring Rina received a phone call from a man whose voice she did not know. "This is Ken," he said. "I think we should have been introduced a long time ago." He was calling to invite her to his grandmother's ninetieth birthday party. Rina looked at the calendar and [[b6:circled]] the date in red.`,
    qs: [
      b("b1", 1, V2000, ["arrived", "started", "forgotten", "broken"], ["りんごの箱が「着いた」ので、お礼を言っている。", "「始まった」では意味が通らない。", "「忘れた」では意味が通らない。", "「こわれた」なら、お礼を言わない。"], "お礼の理由を考える", "あと|{{Thank you so much}}。", "つまり|箱が{{とどいた}}。"),
      b("b2", 2, V2000, ["hesitated", "shouted", "agreed", "slept"], ["うれしそうだったので、まちがいだと言うのを「ためらった」。", "「さけんだ」では、so … that の結果に合わない。", "「賛成した」では意味が通らない。", "「ねむった」では意味が通らない。"], "so ～ that …＝とても～なので…", "原因|声が、とても{{うれしそう}}。", "結果|言い出せずに{{ためらった}}。"),
      b("b3", 1, JUKU, ["mistake", "accident of", "chance to", "wrong"], ["by mistake「まちがって」。", "of のあとに名詞が必要。", "to のあとに動詞が必要。", "by wrong とは言わない。"], "by mistake＝まちがって", "続き|I'm {{not Ken}}。", "語|{{by mistake}}。"),
      b("b4", 2, JUKU, ["one number at a time", "all at once", "once in a while", "the other day"], ["ゆっくり「1つずつ」読んだ。", "「いっぺんに」では、ゆっくりと合わない。", "「ときどき」では意味が通らない。", "「先日」では意味が通らない。"], "one … at a time＝1つずつ", "前|{{slowly}}（ゆっくり）。", "語|{{at a time}}＝1回に。"),
      b("b5", 1, G("setsuzokushi"), ["and", "but", "or", "unless"], ["返事を書き、「そして」また手紙が来た。", "逆の内容ではない。", "「または」では意味が通らない。", "「～でないかぎり」では意味が通らない。"], "手紙のやりとりが続く → and", "前|Rina が{{返事}}を書いた。", "あと|Mrs. Mori も{{また}}書いた。"),
      b("b6", 2, V2000, ["circled", "wasted", "refused", "crossed out"], ["赤い丸をつけた＝行くことにした。", "「むだにした」では、よろこびと合わない。", "「ことわった」では、赤で書くことと合わない。", "「線で消した」では、行かないことになる。"], "最後の動作が、気持ちを表す", "語|{{circle}}＝丸で囲む。", "気持ち|パーティーに{{行く}}つもり。"),
      u("u1", 2, "possibly（cannot とともに）", ["in any way", "perhaps", "easily", "suddenly"], ["can possibly の比較で、「どうやっても食べきれないほど」。", "「たぶん」の意味は、ここでは合わない。", "「簡単に」ではない。", "「急に」ではない。"], "can't possibly ～＝どうしても～できない", "形|more apples than I can {{possibly}} eat。", "意味|{{とても食べきれない}}ほどのりんご。"),
      c("u2", 2, "下線部§が指す内容を選べ。", ["a phone call that came by mistake", "a box of apples", "a birthday party", "a letter from a friend"], ["ふつうの人なら、まちがい電話のことは忘れてしまう。", "りんごの箱は、このあとに送られてきたもの。", "パーティーは、6年後の話。", "手紙は、これが最初。"], "手紙の次の文がヒント", "次の文|Thank you for {{calling … back}}。", "つまり|{{まちがい電話}}のこと。"),
      c("c1", 1, "Rina が最初の電話で、まちがいだと言えなかったのはなぜか。", ["The woman sounded very happy and soon ended the call.", "Rina knew a man named Ken.", "Rina could not hear the woman's voice.", "The woman was angry with Ken."], ["うれしそうでためらううちに、切れてしまった。", "Ken という知り合いはいない。", "声は聞こえていた。", "おこってはいない。"], "ためらい＋すぐに切れた", "声|とても{{うれしそう}}。", "結果|話す{{前に}}切れた。"),
      c("c2", 1, "次の日に Rina が電話をかけなおしたのはなぜか。", ["She thought that Ken should know about his grandmother's thanks.", "She wanted Mrs. Mori to send her some apples.", "She wanted to complain about the call.", "She had promised to call back."], ["お礼がとどいていない若者がいることを、気にした。", "りんごをもらうのは、そのあと。", "苦情ではない。", "約束はしていない。"], "Rina felt bad. の理由", "気持ち|{{felt bad}}（申しわけない）。", "理由|Ken に{{お礼}}がとどかない。"),
      c("c3", 1, "Mrs. Mori がかけまちがえた理由として、本人が話していることを選べ。", ["She could not see well and pressed the wrong button.", "Ken had given her the wrong number.", "Rina's number was the same as Ken's old number.", "She was trying to call an apple farm."], ["My eyes are getting old. … pressed the wrong button. に合う。", "Ken のせいとは言っていない。", "番号が同じだったとは書かれていない。", "りんご園にかけたのではない。"], "I must have pressed … ＝おしたにちがいない", "目|{{年をとって}}よく見えない。", "ボタン|{{ちがう}}ボタンをおした。"),
      c("c4", 2, "Rina と Mrs. Mori の、その後の関係について正しいものを選べ。", ["They write to each other regularly although they seldom meet.", "They meet every month in the mountains.", "They stopped writing after six years.", "They have never seen each other."], ["会ったのは2回だけ。手紙は毎月。", "毎月なのは手紙。", "今もつづいている。", "2回会っている。"], "only twice ／ every month", "会う|{{2回}}だけ。", "手紙|{{毎月}}。"),
      c("c5", 2, "本文から読みとれることとして最も適切なものを選べ。", ["A small act of kindness can be the beginning of a long friendship.", "It is dangerous to answer calls from strangers.", "Old people should not use mobile phones.", "Fruit is the best present for a family."], ["かけなおした小さな親切が、6年つづく手紙になった。", "危険だという話ではない。", "使うなという話ではない。", "贈り物の話が中心ではない。"], "はじまりとおわりをくらべる", "はじまり|{{まちがい電話}}。", "おわり|{{90歳}}の誕生日にまねかれる。"),
    ],
  },
  {
    id: "repair2", title: "ことばを習う大人", ptitle: "Learning a Language at Sixty", uses: [],
    body: `Many people believe that learning a foreign language is for the young. Children, they say, learn new words like sponges, while adults forget them as [[b1:soon]] as they close the book. There is some truth in this. Children who grow up with two languages usually speak both of them without an accent, and few adults can do that. But when we look at other parts of language learning, the picture is [[b2:different]].

Adults have several strong points. They already know how language works. They can <<u1:make use of>> grammar rules, and they can guess the meaning of a new word [[b3:from]] the words around it. They also know how to study. A child may spend a thousand hours playing in a new language before speaking well. An adult who has a clear plan can often learn to hold a simple conversation in [[b4:far]] fewer hours.

The real enemy of adult learners is not age but fear. Children do not mind making mistakes. They say something wrong, somebody corrects them, and they go on talking. Adults, [[b5:on the other hand]], hate to look foolish. They wait until they have a perfect sentence in their heads, and by then the conversation has moved on to another <<u2:subject>>. If you want to learn, a teacher once told his class of sixty-year-olds, you must be ready to be bad at it for a while.

One student in that class, a former taxi driver, began to study Spanish because his granddaughter lived in Chile. He made a rule for himself: make ten mistakes a day. If he had made only six by the evening, he called a friend from the class and tried to say something difficult. After two years he visited his granddaughter's family. "My Spanish is full of holes," he said when he came home, "but [[b6:nobody]] fell into them."`,
    qs: [
      b("b1", 1, G("setsuzokushi"), ["soon", "long", "far", "well"], ["as soon as ～「～するとすぐに」。", "as long as は「～するかぎり」。", "as far as は「～するかぎりでは」。", "as well as は「～だけでなく」。"], "as soon as S V＝～するとすぐに", "意味|本を閉じる{{とすぐに}}忘れる。", "区別|{{as long as}}＝～するかぎり。"),
      b("b2", 1, V2000, ["different", "similar", "beautiful", "difficult to paint"], ["But のあとなので、これまでとは「ちがう」。", "「似ている」では But と合わない。", "絵の美しさの話ではない。", "本物の絵の話ではない。"], "the picture is different＝事情がちがう（たとえ）", "前|子どものほうが{{有利}}。", "But|ほかの面では{{ちがう}}。"),
      b("b3", 1, G("zenchishi"), ["from", "to", "among", "since"], ["guess A from B「B から A を推測する」。", "この意味では使わない。", "「～の間で」では合わない。", "「～以来」では合わない。"], "guess … from ～＝～から推測する", "推測する|新しい{{語の意味}}。", "もと|まわりの{{語}}。"),
      b("b4", 2, G("hikaku"), ["far", "very", "more", "so"], ["比較級を強める far（はるかに）。", "very は比較級を強めない。", "more fewer とは言わない。", "so は比較級を強めない。"], "比較級の強調＝much・far・even・still", "あと|{{fewer}}（few の比較級）。", "強調|{{far}} fewer＝ずっと少ない。"),
      b("b5", 1, JUKU, ["on the other hand", "for instance", "in short", "as a result"], ["子どもと大人の対比。「一方で」。", "例ではない。", "「要するに」では、対比にならない。", "結果ではない。"], "子ども ⇔ 大人", "子ども|まちがいを{{気にしない}}。", "大人|はずかしいのが{{きらい}}。"),
      b("b6", 2, G("daimeishi"), ["nobody", "everybody", "somebody else", "one of us"], ["穴だらけでも「だれも」落ちなかった＝通じて、困らなかった。", "「みんな落ちた」では、but と合わない。", "だれかが落ちたのでは、but と合わない。", "だれかが落ちたのでは、but と合わない。"], "穴＝足りない所・まちがい（たとえ）", "前|スペイン語は{{穴だらけ}}。", "but|{{だれも}}落ちない → ちゃんと通じた。"),
      u("u1", 1, "make use of", ["use effectively", "make by hand", "get rid of", "be tired of"], ["文法の規則を「利用する」。", "「手で作る」ではない。", "「取りのぞく」は逆。", "「あきている」ではない。"], "make use of ～＝～を利用する", "目的語|{{grammar rules}}。", "話題|大人の{{強み}}。"),
      u("u2", 1, "subject", ["topic", "school class", "object", "sentence"], ["会話が別の「話題」に移っている。", "学校の「科目」の意味もあるが、ここでは合わない。", "「物体・目的」ではない。", "「文」ではない。"], "subject＝①話題 ②科目 ③主語", "主語|the {{conversation}} has moved on。", "意味|別の{{話題}}。"),
      c("c1", 2, "第1段落で、筆者が「ある程度は正しい」とみとめていることは何か。", ["Children are better at learning to speak without an accent.", "Adults cannot learn a foreign language.", "Children always study harder than adults.", "Adults never forget the words they have learned."], ["2つの言語で育った子は、なまりなく話せる。", "そうは述べていない。", "子どもが努力家だとは述べていない。", "忘れると言われている。"], "There is some truth in this. のあと", "みとめる|{{発音}}は子どもが有利。", "But|ほかの面では{{ちがう}}。"),
      c("c2", 2, "大人の強みとして、本文で述べられていないものを選べ。", ["They have more free time than children.", "They can use grammar rules.", "They can guess the meaning of new words.", "They know how to study."], ["これが、述べられていない。自由な時間の話はない。", "これは第2段落にある。", "これは第2段落にある。", "これは第2段落にある。"], "第2段落の3つを消していく", "ある|{{文法}}・推測・{{学び方}}。", "ない|{{自由な時間}}。"),
      c("c3", 2, "筆者は、大人が外国語を話せるようにならない主な原因は何だと考えているか。", ["They are afraid of making mistakes.", "They are too old to remember words.", "They do not have good teachers.", "They talk too much in class."], ["not age but fear（年れいではなく、こわさ）とある。", "年れいではない、とある。", "先生のせいとは述べていない。", "話しすぎる話ではない。"], "not A but B の B が主張", "A|{{age}}（年れい）。", "B|{{fear}}（まちがえるこわさ）。"),
      c("c4", 1, "もとタクシー運転手の男性が決めた規則は何か。", ["To make at least ten mistakes every day", "To learn ten new words every day", "To call his granddaughter every evening", "To speak only perfect sentences"], ["6つしかまちがえていない日は、友人に電話して、むずかしいことを言ってみた。", "単語の数ではない。", "電話したのは、クラスの友人。", "完ぺきな文を待つのは、よくない例。"], "make ten mistakes a day", "ねらい|まちがいを{{こわがらない}}。", "足りない日|{{友人}}に電話。"),
      c("c5", 3, "最後の男性のことばは、どのような意味だと考えられるか。", ["His Spanish was not perfect, but people understood him.", "He fell down while he was traveling in Chile.", "Nobody in Chile wanted to speak with him.", "He had forgotten all the Spanish he had learned."], ["まちがいは多くても、会話には困らなかった、というじょうだん。", "本当に落ちた話ではない。", "話してもらえなかったのではない。", "忘れてはいない。"], "hole のたとえを読む", "穴|{{まちがい}}・知らないことば。", "落ちない|{{通じた}}。"),
    ],
  },
  {
    id: "bridgecat", title: "町の地図をつくる子どもたち", ptitle: "A Map Made by Children", uses: [],
    body: `Every town has a map, but most maps are made by adults for people who drive cars. They show wide roads, parking lots, and gas stations. A group of elementary school children in a harbor town decided to make a map [[b1:of their own]]. They walked around the town every Saturday for three months with notebooks, cameras, and a measuring tape.

Their map was very different from the one at the town office. It showed a wall where a cat always slept, a drinking fountain with the coldest water, and a corner where the wind was strong enough to take your hat. It also showed places that were <<u1:hard>> to see. At one crossing, a tall hedge stood at the side of the road. Adults could look over it, but children [[b2:could not]]. The children marked the place with a red star and wrote, "Cars can't see us here."

When the map was shown at the town library, a man from the town office came to look at it. He had passed that crossing every day for twenty years and had never [[b3:thought of]] it as dangerous. The next morning he went there, got down on his knees, and looked at the road from the height of a child. He saw [[b4:nothing but]] leaves. Two weeks later the hedge was cut down to half its height.

The children were proud, of course. They found six more places like <<u2:that>>, and most of them have been changed since then. But their teacher says that the best result was something else. "Before this project, they thought that the town belonged to adults," she says. "Now they say 'our town.' They pick up litter. They [[b5:complain]] when a streetlight is broken. When you draw a place, you begin to take care of it."

The town office now asks children to make a new map every five years. The cat has [[b6:died]], but its wall is still on the map.`,
    qs: [
      b("b1", 1, JUKU, ["of their own", "by themselves", "for others", "with one another"], ["「自分たち自身の」地図。", "「自分たちだけで」は、a map のあとの説明としては不自然で、a map of one's own が決まった形。", "「ほかの人のため」では、あとの内容と合わない。", "「たがいに」では意味が通らない。"], "a ～ of one's own＝自分自身の～", "形|a map {{of their own}}。", "対比|ふつうの地図は{{大人}}がつくる。"),
      b("b2", 1, G("jodoshi"), ["could not", "should", "must", "might"], ["大人は上から見えるが、子どもは「見えない」。", "but のあとなので、反対の内容が入る。", "but のあとなので、反対の内容が入る。", "but のあとなので、反対の内容が入る。"], "but の前後は反対", "大人|生けがきの{{上から}}見える。", "子ども|背が低くて{{見えない}}。"),
      b("b3", 2, JUKU, ["thought of", "looked for", "laughed at", "waited for"], ["think of A as B「A を B だと思う」。", "「さがす」では as とつながらない。", "「笑う」では意味が合わない。", "「待つ」では意味が合わない。"], "think of A as B＝A を B だと考える", "目印|it {{as}} dangerous。", "意味|20年、{{危ないと思わなかった}}。"),
      b("b4", 2, JUKU, ["nothing but", "anything but", "all but", "no more"], ["nothing but ～「～だけ」。葉しか見えなかった。", "「けっして～でない」では、逆の意味になる。", "「ほとんど」では意味が合わない。", "「もう～ない」では、形が合わない。"], "nothing but＝only／anything but＝never", "姿勢|ひざをついて、{{子どもの高さ}}で。", "見えた|{{葉だけ}}。"),
      b("b5", 2, V2000, ["complain", "celebrate", "sleep", "hide"], ["街灯がこわれていれば「苦情を言う」＝町を気にかけている。", "こわれて祝うのは合わない。", "ねむるのは合わない。", "かくれるのは合わない。"], "町を自分のものと考える行動", "前|ごみを{{拾う}}。", "この文|こわれた街灯に{{苦情を言う}}。"),
      b("b6", 1, V2000, ["died", "moved the wall", "woken up", "grown young"], ["ねこはもういない。「でも」、かべは地図に残っている。", "ねこがかべを動かすのは合わない。", "「目をさました」では but と合わない。", "「若くなる」では意味が通らない。"], "but のあとの still（まだ）とくらべる", "前|ねこは{{もういない}}。", "あと|かべは、{{まだ}}地図にある。"),
      u("u1", 1, "hard", ["difficult", "not soft", "with great effort", "serious"], ["見る「のがむずかしい」場所。", "「かたい」の意味もあるが、ここでは合わない。", "「一生けんめい」は副詞の意味。", "「深刻な」ではない。"], "hard to see＝見えにくい", "形|{{hard to}} do＝～しにくい。", "例|{{生けがき}}のある交差点。"),
      c("u2", 2, "下線部§が指すものとして最も適切なものを選べ。", ["the crossing where children could not see the road well", "the library where the map was shown", "the wall where the cat always slept", "the fountain with cold water"], ["同じような危ない場所を、あと6つ見つけた。", "図書館は、見せた場所。", "ねこのかべは、危ない場所ではない。", "水飲み場は、危ない場所ではない。"], "most of them have been changed＝直された", "直された|{{危ない場所}}。", "例|{{交差点}}。"),
      c("c1", 1, "第1段落によると、ふつうの町の地図はどのようなものか。", ["Useful mainly for people who drive", "Made by children on Saturdays", "Full of pictures of animals", "Too large to carry"], ["広い道路・駐車場・ガソリンスタンドがのっている。", "それは、この話の子どもたちの地図。", "動物の絵の話はない。", "大きさの話はない。"], "most maps are made by adults for …", "つくる人|{{大人}}。", "使う人|{{車を運転する}}人。"),
      c("c2", 1, "子どもたちの地図にのっていなかったと考えられるものを選べ。", ["the number of cars in each parking lot", "a wall where a cat slept", "a place with cold drinking water", "a windy corner"], ["これが、のっていないもの。駐車場は、大人の地図の特ちょう。", "これは、のっていた。", "これは、のっていた。", "これは、のっていた。"], "第2段落の例を消していく", "ある|ねこ・{{水}}・風。", "ない|{{駐車場}}の車の数。"),
      c("c3", 2, "役所の男性が、ひざをついて道路を見たのはなぜか。", ["He wanted to see the crossing as a child would see it.", "He had lost something near the hedge.", "He was going to cut the hedge himself.", "He wanted to take a picture of the cat."], ["子どもの高さから見て、葉しか見えないことを知った。", "落とし物の話ではない。", "切られたのは2週間後。", "ねこの写真の話ではない。"], "from the height of a child", "姿勢|{{ひざをつく}}。", "気づき|{{葉しか見えない}}＝危ない。"),
      c("c4", 2, "先生は、この活動の最もよい結果は何だと言っているか。", ["The children began to feel that the town was theirs.", "The hedge was cut down to half its height.", "The library received many visitors.", "The children learned to use a camera."], ["「大人の町」から「私たちの町」へ、と言っている。", "それは結果の1つだが、いちばんではない。", "図書館の話ではない。", "カメラの話ではない。"], "the best result was something else", "前|町は{{大人のもの}}。", "後|「{{our town}}」。"),
      c("c5", 2, "本文の主旨として最も適切なものを選べ。", ["Looking at a town through children's eyes can make it safer and closer to them.", "Children should not walk in towns without adults.", "Maps made by the town office are always wrong.", "Animals make a town more famous."], ["見えにくい場所が直され、子どもが町を大切にするようになった。", "歩くなという話ではない。", "いつもまちがいだとは述べていない。", "ねこは、地図の例の1つ。"], "2つの結果をまとめる", "町|{{安全}}になった。", "子ども|町を{{大切に}}するようになった。"),
    ],
  },
];

export const CHUKEN_TALK: Text[] = [
  {
    id: "clinic", title: "予約の電話", ptitle: "Changing an Appointment", uses: [],
    body: `Haruto is calling a dentist's office.

Woman: Green Street Dental Clinic. How may I help you?
Haruto: Hello. This is Haruto Abe. I have an appointment tomorrow at three, but [[b1:I'm afraid I can't make it.]]
Woman: I see. Would you like to change the date?
Haruto: Yes, please. Something has come up at my school. [[b2:Is there any chance on Friday?]]
Woman: Let me check. We have openings at ten and at four thirty.
Haruto: I have classes in the morning, so [[b3:four thirty would be better.]]
Woman: All right. Friday at four thirty. Is it for a regular checkup?
Haruto: Actually, one of my back teeth has been hurting since last night.
Woman: Oh, that's not good. [[b4:How bad is the pain?]]
Haruto: It's all right most of the time, but it hurts when I drink something cold.
Woman: In that case, you shouldn't wait until Friday. The doctor could see you this evening at six.
Haruto: Really? [[b5:That would be a great help.]] I can be there by a quarter to six.
Woman: Good. Please bring your insurance card. [[b6:And don't eat anything cold until then.]]
Haruto: I won't. Thank you very much.`,
    qs: [
      b("b1", 1, KAIWA, ["I'm afraid I can't make it.", "I'm looking forward to it.", "I'm sorry I'm late.", "I'll be there on time."], ["日を変えたい、という話につながる。make it＝都合がつく。", "行けるなら、日を変えない。", "まだ予約の日になっていない。", "行けるなら、日を変えない。"], "make it＝間に合う・都合がつく", "but|予約がある{{けれども}}。", "あと|{{change the date}}?"),
      b("b2", 1, KAIWA, ["Is there any chance on Friday?", "What day is it today?", "Is it far from the station?", "How long have you worked there?"], ["係の人が、空いている時間を調べている。", "今日の曜日の話ではない。", "場所の話ではない。", "働いた年数の話ではない。"], "あとの openings（空き）がかぎ", "答え|10時と4時半に{{空き}}がある。", "質問|{{金曜日}}はどうか。"),
      b("b3", 1, KAIWA, ["four thirty would be better.", "ten would be perfect.", "I'd rather come on Monday.", "I don't need an appointment."], ["午前は授業があるので、午後の4時半。", "10時は午前。", "金曜日の時間を選んでいる。", "予約を取りなおしている。"], "in the morning は授業", "午前|{{授業}} → 10時はだめ。", "確認|Friday at {{four thirty}}。"),
      b("b4", 2, KAIWA, ["How bad is the pain?", "How old are you?", "Why are you calling?", "When will it start?"], ["「ふだんは平気だが、冷たいものを飲むと痛い」と、痛みの程度を答えている。", "年れいの答えではない。", "用件は、もう話している。", "痛みは、もう始まっている。"], "答え＝痛みのようす", "答え|冷たいもので{{痛む}}。", "質問|痛みは{{どのくらい}}か。"),
      b("b5", 1, KAIWA, ["That would be a great help.", "That's none of your business.", "I'd rather not.", "It's too late for me."], ["今日の6時に来られる、と喜んで受けている。", "「あなたに関係ない」は失礼。", "ことわるなら、「6時15分前に行く」と言わない。", "行けると言っている。"], "Really? のあとの返事", "申し出|{{今晩6時}}にみてもらえる。", "あと|{{I can be there}} by …"),
      b("b6", 2, KAIWA, ["And don't eat anything cold until then.", "And please drink cold water.", "And come again on Friday.", "And bring your dentist with you."], ["返事が I won't.（しません）なので、「～しないで」が前に来る。", "I won't. と合わない。痛みもひどくなる。", "I won't. と合わない。", "意味が通らない。"], "I won't. ＝ I won't eat anything cold.", "返事|{{I won't}}。", "前|{{don't}} …（～しないで）。"),
    ],
  },
  {
    id: "market", title: "はじめての市場", ptitle: "At the Farmers' Market", uses: [],
    body: `Saki is studying in New Zealand. She is at a farmers' market with her classmate Ryan.

Saki: There are so many people here! Is it always this busy?
Ryan: Only on Saturdays. [[b1:It's better to come early.]] The good bread is gone by nine.
Saki: I'm glad you woke me up, then. What are you looking for?
Ryan: Some vegetables for soup. Look at these pumpkins. They're half the price of the ones in the supermarket.
Saki: Why are they so cheap? [[b2:Is something wrong with them?]]
Ryan: Not at all. They just have funny shapes, so shops don't want them. They taste the same.
Saki: That's good to know. Can I buy only a half? A whole one is too big for me.
Ryan: [[b3:Why don't we share one?]] I don't need a whole one, either.
Saki: Great idea. Excuse me, how much is this one?
Farmer: Three dollars. Would you like a bag?
Saki: [[b4:No, thank you. I've brought my own.]] By the way, how do you cook this kind?
Farmer: Just cut it and bake it with a little salt. My grandmother never did anything else.
Saki: That sounds easy. [[b5:Even I can do that.]]
Farmer: Come back next week and tell me how it was.
Ryan: Now, shall we get something to drink? The apple juice over there is made right in front of you.
Saki: [[b6:You don't have to ask me twice.]] I've been thirsty since we arrived.`,
    qs: [
      b("b1", 1, KAIWA, ["It's better to come early.", "It's closed on Saturdays.", "Nobody buys bread here.", "You should have stayed home."], ["よいパンは9時までになくなる、とつながる。", "土曜日に来ている。", "パンはすぐ売り切れる。", "来てよかった、という流れ。"], "あとの文が理由", "理由|パンは{{9時までに}}売り切れ。", "すすめ|{{早く来る}}ほうがいい。"),
      b("b2", 1, KAIWA, ["Is something wrong with them?", "Where did you buy them?", "Can you carry them for me?", "Do you like them?"], ["「どこか悪いの？」に「ぜんぜん。形がおかしいだけ」と答えている。", "買った場所の話ではない。", "運ぶ話ではない。", "好みの話ではない。"], "Not at all. They just …", "答え|形が{{おかしい}}だけ。", "質問|どこか{{悪い}}のか。"),
      b("b3", 1, KAIWA, ["Why don't we share one?", "Why don't you eat more?", "Let's go home now.", "You can have mine."], ["「1個はいらない、私も」→ 分け合う提案。Saki も Great idea. と言う。", "もっと食べる話ではない。", "帰る話ではない。", "Ryan はまだ持っていない。"], "either＝私も（～ない）", "2人とも|まるごと{{1個はいらない}}。", "提案|{{分けよう}}。"),
      b("b4", 1, KAIWA, ["No, thank you. I've brought my own.", "Yes, I'd like two pumpkins.", "It's in the bag.", "No, it's too expensive."], ["袋は自分のものを持ってきた、とことわっている。", "袋の質問の答えではない。", "まだ袋に入れていない。", "値段の質問ではない。"], "Would you like a bag? への返事", "質問|{{袋}}はいりますか。", "返事|自分のが{{ある}}。"),
      b("b5", 2, KAIWA, ["Even I can do that.", "I'd never eat that.", "I don't have any salt.", "That takes too long."], ["切って焼くだけ → 「私でもできる」。", "食べないとは言っていない。", "塩がないとは言っていない。", "簡単だと言ったばかり。"], "even I＝私でさえ", "前|{{easy}}（簡単そう）。", "つまり|料理が苦手でも{{できる}}。"),
      b("b6", 3, KAIWA, ["You don't have to ask me twice.", "I'm not thirsty at all.", "I'd rather buy bread.", "You asked me that yesterday."], ["「2度聞くまでもない」＝喜んで、の意味。のどがかわいていた、とつづく。", "のどがかわいていた、と合わない。", "飲み物の誘いを受けている。", "昨日の話ではない。"], "You don't have to ask me twice.＝もちろん、喜んで", "誘い|飲み物を{{買おう}}。", "あと|ずっと{{のどがかわいていた}}。"),
    ],
  },
  {
    id: "parttime", title: "アルバイトの面接", ptitle: "A Part-time Job", uses: [],
    body: `Nao is having a job interview at a bookstore near her university.

Ms. Bell: Thank you for coming, Nao. Please have a seat.
Nao: Thank you.
Ms. Bell: So, [[b1:why would you like to work here?]]
Nao: I've been coming to this store since I was a child. I'd like to help other people find books that they love.
Ms. Bell: That's nice to hear. Have you ever worked in a shop before?
Nao: [[b2:No, this would be my first job.]] But I was a library helper at my high school for two years.
Ms. Bell: That's useful experience. How many days a week could you work?
Nao: Three days. [[b3:Any day except Wednesday is fine.]] I have a late class then.
Ms. Bell: That suits us very well. Some of our boxes are quite heavy. Would that be a problem?
Nao: [[b4:I don't think so.]] I'm on the volleyball team, so I'm stronger than I look.
Ms. Bell: Good! Now, imagine that a customer is looking for a book but can't remember the title. What would you do?
Nao: [[b5:I'd ask what the book is about.]] Even the color of the cover might help.
Ms. Bell: You'd be surprised how often that happens. Do you have any questions?
Nao: Yes. When would I start?
Ms. Bell: Next Monday, if that's not too soon.
Nao: Does that mean I got the job?
Ms. Bell: It does. [[b6:Welcome to the team.]]`,
    qs: [
      b("b1", 1, KAIWA, ["why would you like to work here?", "how did you get here today?", "what time do you open?", "who told you to sit there?"], ["子どものころから来ている、本を見つける手伝いがしたい、と理由を答えている。", "来た方法の答えではない。", "開店の時刻の答えではない。", "席の話ではない。"], "答え＝働きたい理由", "答え|本を見つける{{手伝い}}がしたい。", "質問|{{なぜ}}ここで働きたいか。"),
      b("b2", 1, KAIWA, ["No, this would be my first job.", "Yes, for five years.", "Yes, I'm working now.", "No, I don't like shops."], ["But のあとに、似た経験（図書館の手伝い）を言っている。", "But とつながらない。", "But とつながらない。", "働きたい気持ちと合わない。"], "But の前後は反対", "前|店で働いた経験は{{ない}}。", "But|図書館の{{手伝い}}は2年した。"),
      b("b3", 2, KAIWA, ["Any day except Wednesday is fine.", "Only Wednesday is fine.", "I can't work this year.", "Every day is a holiday."], ["then（その日）におそい授業がある → 水曜日以外。", "その日に授業があるので、水曜日はだめ。", "週に3日働ける、と言っている。", "意味が通らない。"], "then が指す日をさがす", "あと|{{then}} におそい授業。", "つまり|{{水曜日}}はだめ、ほかはよい。"),
      b("b4", 1, KAIWA, ["I don't think so.", "I'm afraid so.", "Yes, it would.", "I hope so."], ["重い箱は問題か → 「問題ないと思う」。バレー部で力がある。", "「残念ながら、そうです」では、問題があることになる。", "問題があることになる。", "問題であってほしいことになる。"], "Would that be a problem? への No", "質問|{{問題}}になりますか。", "あと|見た目より{{力がある}}。"),
      b("b5", 1, KAIWA, ["I'd ask what the book is about.", "I'd tell the customer to go home.", "I'd close the store.", "I'd read the book first."], ["表紙の色でも助けになる、とつづく。手がかりをたずねる。", "客を帰すのは合わない。", "店を閉めるのは合わない。", "どの本かわからないので、読めない。"], "Even the color …＝色「でさえ」手がかり", "困りごと|{{題名}}を思い出せない。", "方法|{{内容}}や表紙の色をたずねる。"),
      b("b6", 1, KAIWA, ["Welcome to the team.", "Better luck next time.", "Take care of yourself.", "Long time no see."], ["採用が決まった場面。", "落ちた人に言うことば。", "別れのあいさつで、合わない。", "「お久しぶり」で、合わない。"], "It does. ＝ 採用です", "質問|{{採用}}ということですか。", "返事|そうです。{{ようこそ}}。"),
    ],
  },
];
