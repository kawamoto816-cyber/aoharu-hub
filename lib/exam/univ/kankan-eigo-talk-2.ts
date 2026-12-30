import { b, KAIWA, type Text } from "./kankan-eigo-kit";

// 立命館・関西・関西学院の英語の型で使う会話文の追加 (2026-12-31)。すべて書き下ろし（人物・場所は架空）。

const LEAD = "次の対話文を読み、空所に入る最も適切なものを選べ。";
const ALL = ["b1", "b2", "b3", "b4", "b5", "b6"];
const uses = [
  { univ: "ritsumei-eigo", n: 3, unit: KAIWA, lead: LEAD, ask: ALL },
  { univ: "kansai-eigo", n: 1, unit: KAIWA, lead: LEAD, ask: ALL.slice(0, 5) },
  { univ: "kwansei-eigo", n: 5, unit: KAIWA, lead: LEAD, ask: ALL },
];

export const TALK_2: Text[] = [
  {
    id: "lostbag", title: "忘れ物の窓口", ptitle: "At the Lost and Found", uses,
    body: `Nao left her bag on a train and has come to the lost and found office.

Clerk: Good evening. What can I do for you?
Nao: I think I left my bag on the train from Riverside. I got off here about an hour ago.
Clerk: I see. [[b1:Can you tell me what it looks like?]]
Nao: It's a dark green backpack, about this big, with a small white bear hanging from it.
Clerk: And do you remember where you were sitting?
Nao: Let me think. I was in the second car from the front. I put the bag on the rack above my head, [[b2:which I never do.]] That must be why I forgot it.
Clerk: It happens more often than you think. We get about twenty bags a day. Let me check the list... I'm sorry, but nothing like that has been brought in yet.
Nao: Oh, no. My notes for tomorrow's presentation are in it. What should I do?
Clerk: [[b3:Don't give up hope just yet.]] That train is still running. It reaches the last station in ten minutes, and the staff there check every car.
Nao: Could you call them?
Clerk: Of course. [[b4:Would you mind waiting over there?]] It may take a little while.
Nao: Not at all. Thank you so much.

(Fifteen minutes later)

Clerk: Good news. They've found a green backpack with a white bear. They need to be sure that it's yours, though. [[b5:Is there anything inside with your name on it?]]
Nao: Yes, there's a blue notebook. My full name is on the cover.
Clerk: Perfect. You can pick it up at the last station tonight, or we can have it sent here by noon tomorrow.
Nao: My presentation is at ten in the morning, so [[b6:I'd better go and get it myself.]]
Clerk: I understand. The next train leaves from Platform 3 in six minutes. And this time, please keep your bag on your knees!`,
    qs: [
      b("b1", 1, KAIWA, ["Can you tell me what it looks like?", "Can you tell me how much it was?", "Did you enjoy the trip?", "Have you ever been to Riverside?"], ["「こい緑のリュックで、白いクマがついている」と、見た目を答えている。", "値段の答えではない。", "旅の感想ではない。", "行ったことがあるかの答えではない。"], "答えから質問を決める", "答え|{{色・大きさ}}・かざり。", "質問|{{どんな見た目}}か。"),
      b("b2", 2, KAIWA, ["which I never do.", "as I always do.", "because it was empty.", "so I could see it easily."], ["ふだんしないことをしたから忘れた、という次の文につながる。", "いつものことなら、忘れた理由にならない。", "大切なノートが入っている。", "よく見えたのなら、忘れた理由にならない。"], "That must be why I forgot it. につなげる", "次の文|{{だから}}忘れたにちがいない。", "理由|{{ふだんはしない}}ことをした。"),
      b("b3", 2, KAIWA, ["Don't give up hope just yet.", "You should buy a new one.", "It was your own fault.", "There is nothing we can do."], ["「電車はまだ走っていて、終点で全車両を調べる」と、望みがあることを話している。", "見つかるかもしれない、という話と合わない。", "責める流れではない。", "このあと、できることを話している。"], "あとの内容が、望みのある話", "あと|終点の係の人が{{全車両}}を調べる。", "だから|まだ{{あきらめない}}で。"),
      b("b4", 2, KAIWA, ["Would you mind waiting over there?", "Would you like to call them yourself?", "Could you come back next week?", "May I see your ticket again?"], ["「少し時間がかかるかもしれない」が続き、Not at all. で受けている。", "係の人が電話をすると言っている。", "15分後に、まだその場にいる。", "切符の話は出ていない。また、Not at all. と合わない。"], "Would you mind ～? — Not at all.", "返事|{{Not at all}}＝いいですよ。", "あと|{{時間がかかる}}かもしれない。"),
      b("b5", 1, KAIWA, ["Is there anything inside with your name on it?", "Do you know who found it?", "How long have you had it?", "Is it all right if we open the window?"], ["「青いノートの表紙に、名前が書いてある」と答えている。", "見つけた人の答えではない。", "使った年数の答えではない。", "窓の話ではない。"], "本人のものと確かめる質問", "前|{{あなたのもの}}だと確かめたい。", "答え|表紙に{{名前}}がある。"),
      b("b6", 2, KAIWA, ["I'd better go and get it myself.", "I'd like to have it sent here.", "I'll leave it there until Friday.", "I don't need it anymore."], ["発表は10時。正午に届くのでは間に合わないので、取りに行く。", "正午に届くのでは、10時に間に合わない。", "明日の発表に必要なもの。", "必要なノートが入っている。"], "10時と正午を比べる", "発表|明日の{{10時}}。", "とどく時刻|{{正午まで}} → 間に合わない。"),
    ],
  },
  {
    id: "zemi", title: "ゼミの発表の相談", ptitle: "Planning a Group Project", uses,
    body: `Two university students, Mika and Oliver, are talking in the cafeteria.

Mika: Hi, Oliver. Have you got a minute? We need to talk about the group project.
Oliver: Sure, have a seat. I was going to e-mail you tonight, [[b1:but this is much quicker.]] The presentation is in two weeks, right?
Mika: Ten days, actually. Professor Lang moved it forward. Didn't you see her message?
Oliver: Ten days? [[b2:You must be joking!]] I haven't even chosen a book to read.
Mika: I'm afraid it's true. But don't panic. If we divide the work, we can still make it. We said we would talk about why small bookstores are closing, didn't we?
Oliver: Yes, but I've been thinking about that. Everybody knows that small shops are closing. [[b3:Why don't we look at it the other way around?]] There are three small bookstores near my apartment, and all of them are doing well. We could ask them how they do it.
Mika: Oh, I like that. It would be more original, and we wouldn't have to depend on articles alone. But do you think they would talk to us?
Oliver: [[b4:It wouldn't hurt to ask.]] The worst they can say is no.
Mika: That's true. All right, how about this? You visit the shops this weekend, and I'll look for some numbers in the library.
Oliver: Fine with me. Actually, could you come along to at least one of them? I'm not very good at taking notes while I'm talking.
Mika: Saturday is out, because I work all day. [[b5:Sunday afternoon would be fine, though.]]
Oliver: Great. Two o'clock in front of the station, then. What about the slides?
Mika: Let's not worry about them until we know what we want to say. Last time we made the slides first, and [[b6:we ended up changing all of them.]]
Oliver: Don't remind me. I didn't sleep for two days.`,
    qs: [
      b("b1", 2, KAIWA, ["but this is much quicker.", "but I don't have your number.", "so please check it now.", "because you were not here."], ["メールするつもりだったが、いま話すほうが早い、という流れ。", "すわって話し始めているので、連絡先の話は合わない。", "まだ送っていない。", "いま、目の前にいる。"], "this ＝ いま直接に話すこと", "予定|今夜{{メール}}する。", "いま|会って話せるので、もっと{{早い}}。"),
      b("b2", 1, KAIWA, ["You must be joking!", "That's a relief.", "I knew that already.", "It's up to you."], ["「まだ本も選んでいない」と、おどろき、あわてている。", "「ほっとした」は逆。", "知らなかったので、おどろいている。", "「あなたしだい」では意味が合わない。"], "Ten days? と聞き返している", "気持ち|{{おどろき}}。", "返事|I'm afraid it's {{true}}。"),
      b("b3", 2, KAIWA, ["Why don't we look at it the other way around?", "Why don't we choose the same topic as everyone else?", "Why did you choose such a difficult topic?", "Why don't we give up the project?"], ["「なぜ閉まるか」ではなく、「なぜうまくいっているか」を調べようとしている。", "「みんな知っている」ことをさけたい。", "相手を責める流れではない。", "このあと、進め方を話している。"], "閉店の理由 → うまくいく理由（逆の見方）", "前|閉まることは{{みんな}}知っている。", "あと|近所の3軒は{{うまくいっている}}。"),
      b("b4", 2, KAIWA, ["It wouldn't hurt to ask.", "It would be rude to ask.", "I've already asked them.", "They are too busy to answer."], ["「最悪でも、ことわられるだけ」とつづく。聞いてみて損はない。", "失礼だと思うなら、つぎの文と合わない。", "まだ聞いていない（週末に行く）。", "聞くのをやめる理由になり、つぎの文と合わない。"], "It wouldn't hurt to ～＝～しても損はない", "あと|最悪でも{{「だめ」}}と言われるだけ。", "つまり|{{聞いてみよう}}。"),
      b("b5", 1, KAIWA, ["Sunday afternoon would be fine, though.", "Saturday morning is the best for me.", "I'm busy on Sunday, too.", "I don't work on Saturdays."], ["Great. Two o'clock と、時間を決めているので、日曜の午後が合う。", "土曜はだめだと言っている。", "だめなら、Great. と言わない。", "土曜は一日じゅう働くと言っている。"], "Saturday is out.＝土曜はだめ", "だめ|{{土曜}}。", "あと|{{2時}}に駅の前で。"),
      b("b6", 2, KAIWA, ["we ended up changing all of them.", "everything went very smoothly.", "we finished three days early.", "the professor praised our plan."], ["先にスライドを作って失敗した、という話。「思い出させないで」とつづく。", "うまくいったなら、やり方を変える理由がない。", "早く終わったのなら、2日ねむれなかった話と合わない。", "ほめられた話なら、「思い出させないで」と合わない。"], "end up ～ing＝結局～することになる", "前|前回は、{{先に}}スライドを作った。", "あと|{{Don't remind me}}（いやな思い出）。"),
    ],
  },
];
