import type { Question } from "@/lib/moshi/types";
import type { ExamPoolSection } from "../pool/types";
import { steps, type D } from "./kankan-eigo-kit";

// 東京大学型 英語に足す題 (2026-12-29)。題が3つずつしかなかった、文の補充・リスニング2つ・誤り指摘・下線部和訳・第5問の長文に、書き下ろしを1題ずつ。
// 英文はすべてオリジナル。写本のちがいから系統を調べる方法、橋のすき間（伸縮装置）のはたらきは、広く知られたことだけを書いた。人物・場面・数字は架空。

const CH = "h-eng-skill-chobun";
const WA = "h-eng-skill-wabun";
const LI = "h-eng-skill-listening";
const g = (s: string) => `h-eng-gram-${s}`;
const base = (id: string, d: D, unit: string, point: string, st: string[], seconds: number) => ({ id: `tt-${id}`, type: "B" as const, difficulty: d, points: 9, seconds, skill: d === 1 ? "知識・技能" : "思考・判断・表現", unit, point, steps: steps(st) });
/** 4択。正解は先頭 */
const c = (id: string, d: D, unit: string, prompt: string, options: string[], why: string[], point: string, ...st: string[]) =>
  ({ ...base(id, d, unit, point, st, 90 + d * 25), prompt, answer: { kind: "choice", options, correct: 0, why: why.map((w, i) => (i === 0 ? `正解。${w}` : w)) } }) as Question;
/** 段落ごとの誤り指摘。words は (a)〜(e) の順、k は誤りの番号 */
const err = (id: string, d: D, unit: string, para: string, words: string[], k: number, why: string, point: string) =>
  ({ ...base(id, d, unit, point, [`直し方|${why}`], 110), keepOrder: true, prompt: `段落【${para}】の下線部(a)〜(e)のうち、誤りを含むものを1つ選べ。`, answer: { kind: "choice", options: words.map((w, i) => `(${"abcde"[i]}) ${w}`), correct: k, why: words.map((w, i) => (i === k ? `誤り。${why}` : `正しい。${w} は文法・文脈とも問題ない。`)) } }) as Question;
const w = (id: string, d: D, prompt: string, model: string, rub: [string, number, string[]][], point: string, ...st: string[]) =>
  ({ ...base(id, d, WA, point, st, 420), points: rub.reduce((a, r) => a + r[1], 0), prompt, answer: { kind: "written", model, rubric: rub.map(([label, points, keywords]) => ({ label, points, keywords })) } }) as Question;
const sec = (n: number, id: string, unit: string, title: string, lead: string, style: "reading" | "mix" | "writing", material: { title?: string; body: string }, questions: Question[]): ExamPoolSection =>
  ({ unit, tag: `todai-eigo:${n}`, section: { id: `todai-en-t-${id}`, title, lead, style, examOnly: true, material: [material.title ? { kind: "passage", lang: "en", title: material.title, body: material.body } : { kind: "text", body: material.body }], questions } }) as ExamPoolSection;

const GAP_LEAD = "次の英文を読み、空所［ア］〜［エ］・［X］に入るもの、内容について問いに答えよ。";
const LS_LEAD = "放送を聞き、問いに対する答えとして最も適切なものを選べ。放送は2回まで聞くことができる。";
const S_A = "The mistakes, in other words, had become evidence.";
const S_B = "It was slow, tiring work, and nobody could do it perfectly.";
const S_C = "What was lost in one place may have survived in another.";
const S_D = "Yet a copy without any mistakes tells us almost nothing about its history.";
const S_X = "Printed books, on the other hand, were too expensive for schools.";

export const TODAI_EIGO_TASU: ExamPoolSection[] = [
  sec(2, "gap-copy", CH, "文の補充（写しまちがいが教えること）", GAP_LEAD, "reading", {
    title: "The Useful Mistake",
    body: `Before printing machines spread through Europe in the fifteenth century, a book could be reproduced in only one way: someone had to copy it by hand. ［ア］ A tired copyist might skip a line, write the same word twice, or "correct" a phrase that he did not understand. The next person who copied that copy would usually repeat the mistake, and add a few of his own.

For a long time, readers saw these errors simply as damage. If only one had the original, they thought, all the copies could be thrown away. The trouble is that for most ancient works, the original disappeared long ago. We have only copies of copies, and no two of them are exactly the same.

It was the errors themselves that suggested a way out. Suppose that five copies of a poem exist, and that three of them are missing the same line. It is unlikely that three people, working in different places, all happened to skip that line. It is far more natural to think that the three come from a single earlier copy in which the line was already missing. By comparing such shared mistakes, scholars can draw something like a family tree of books, and ［X］ which copies are close relatives and which are only distant cousins. ［イ］

This method also helps them guess what the lost original looked like. If one branch of the tree has a strange word where all the other branches agree, the strange word is probably a later mistake. ［ウ］ Little by little, a text that no longer exists anywhere can be put together again from its imperfect descendants.

There is something encouraging in this story. We tend to think of a mistake as a thing to be hidden or removed, and certainly every copyist hoped to make none. ［エ］ It is because human beings are careless in their own particular ways that we can follow the path a book has taken through the centuries. Biologists, who trace the history of living things through small changes in their genes, are doing something surprisingly similar.`,
  }, [
    c("gap-a", 1, CH, "空所［ア］に入る最も適切な文を選べ。", [S_B, S_A, S_C, S_X], ["前の「手で写すしかなかった」を It で受け、後ろの「疲れた写し手が行をとばす」につながる。", "まちがいが証拠になる話は、第3段落。", "失われたものが別の所に残る話は、第4段落。", "学校や値段の話は、本文にない。"], "It が何を受けるか、後ろの A tired copyist とつながるか", "前|{{copy it by hand}}。", "後|A {{tired}} copyist → 疲れる仕事。"),
    c("gap-i", 2, CH, "空所［イ］に入る最も適切な文を選べ。", [S_A, S_B, S_C, S_X], ["共通のまちがいから、本の「家系図」がかけるという内容を、in other words でまとめている。", "写す作業の大変さは、第1段落の内容。", "ここではまだ、失われた原本を推測する話に入っていない。", "印刷された本の値段の話はない。"], "段落の終わり＝まとめの文が入る", "段落の内容|共通の{{まちがい}} → 系統がわかる。", "言いかえ|{{evidence}}（証拠）。"),
    c("gap-u", 2, CH, "空所［ウ］に入る最も適切な文を選べ。", [S_C, S_B, S_D, S_X], ["1つの枝でまちがっていても、ほかの枝に正しい形が残っている、という内容で、「原本を組み立て直せる」という後ろの文につながる。", "写す作業の話にもどってしまう。", "まちがいのない写本の話は、第5段落の内容。", "印刷された本の話はない。"], "前後の「枝どうしの比較」と「組み立て直す」をつなぐ", "前|1つの枝の{{変わった語}}は、あとからのまちがい。", "後|a text … can be {{put together again}}。"),
    c("gap-e", 3, CH, "空所［エ］に入る最も適切な文を選べ。", [S_D, S_A, S_B, S_C], ["「だれもまちがえたくなかった」を Yet で受け、「まちがいがあるから道すじがわかる」という次の文につながる。", "すでに第3段落で述べたまとめで、直前の「まちがえたくなかった」と逆接でつながらない。", "写す作業の説明は、第1段落の内容。", "枝どうしをくらべる、第4段落の内容。"], "直前の文と逆の内容を、Yet で導く", "前|every copyist {{hoped to make none}}。", "後|It is {{because human beings are careless}} … that ～。"),
    c("gap-x", 2, CH, "空所［X］に入る最も適切なものを選べ。", ["work out", "give up", "put off", "run into"], ["work out＝（考えて）つきとめる。「どの写本が近い親せきかをつきとめる」。", "give up＝あきらめる。", "put off＝延期する。", "run into＝偶然出会う。"], "後ろに which 節をとり、「判断する」の意味になる熟語", "後ろ|{{which copies are close relatives}}。", "意味|{{つきとめる}}。"),
    c("gap-naiyo", 3, CH, "本文の内容に合うものを選べ。", ["Copies that share the same mistake probably come from one earlier copy.", "Most original manuscripts of ancient works have been found in libraries.", "Scholars throw away copies that contain many mistakes.", "Biologists learned their method by studying old books."], ["第3段落の「3冊が同じ行を欠くなら、1冊の古い写本から来たと考えるのが自然」と合う。", "for most ancient works, the original disappeared long ago とある。", "まちがいは系統を調べる手がかりになるので、捨てない。", "似たことをしている、と言っているだけで、学んだとは書かれていない。"], "選択肢の主語ごとに、本文の場所をさがす", "第3段落|{{come from a single earlier copy}}。", "第5段落|biologists は{{似ている}}だけ。"),
  ]),
  sec(5, "ls-gap", LI, "リスニング（講義：橋のすき間）", LS_LEAD, "mix", {
    body: `〔放送〕Good afternoon. Before we begin, I'd like you to remember the last time you crossed a long bridge in a car. You probably heard a sound, "ta-dum," at regular intervals. Today's lecture is about that sound.

It comes from small gaps in the road. Many people, when they notice these gaps, think that something is wrong with the bridge. In fact, the opposite is true. Without the gaps, the bridge would be in serious trouble.

The reason is temperature. Steel and concrete become slightly longer when they are heated, and shorter when they cool. The change is tiny. For a piece of steel ten meters long, the difference between a cold winter night and a hot summer afternoon is only about half a centimeter. But a bridge may be a thousand meters long, and then the difference becomes about half a meter. If both ends were fixed firmly to the ground, the bridge would push against itself in summer until something bent or broke.

So engineers leave space for the bridge to move. The gaps are covered with metal teeth, a little like the fingers of two hands placed together, so that cars can pass safely while the road beneath them grows and shrinks. In summer the fingers are close together. In winter they are farther apart.

What I like about this solution is its attitude. An engineer could try to build something so strong that it never moves at all. That would be extremely expensive, and it would probably fail in the end. Instead, the engineer accepts that movement is going to happen and gives it a place to happen. Some of the tallest buildings in the world follow the same idea: they are designed to move slightly in the wind.

Of course, the gaps need care. Sand and small stones fall into them, and if they become full, the bridge can no longer move. That is why workers clean them regularly, usually at night, when few of us notice. So the next time you hear that "ta-dum," please don't worry. It is the sound of a bridge that has room to breathe. For next week, find one more example of something that is safe because it can move, and bring a photograph of it to class.〔/放送〕`,
  }, [
    c("ls5-think", 1, LI, "According to the speaker, what do many people think when they notice the gaps?", ["That there is a problem with the bridge", "That the bridge is very old", "That the road is being cleaned", "That their car is broken"], ["Many people … think that something is wrong with the bridge.", "古いと思う、とは言っていない。", "清掃の話は最後に出てくるが、人々の考えではない。", "車の故障の話は出てこない。"], "In fact の前に、よくある思いこみが来る", "思いこみ|{{something is wrong with the bridge}}。", "合図|{{In fact, the opposite is true}}。"),
    c("ls5-meter", 2, LI, "About how much does the length of a thousand-meter bridge change between a cold winter night and a hot summer afternoon?", ["Half a meter", "Half a centimeter", "Ten meters", "Ten centimeters"], ["10メートルで約0.5センチなので、1000メートルでは約0.5メートル（half a meter）。", "これは、長さ10メートルの鉄の場合。", "10メートルは、例に出た鉄の長さ。", "10センチという数字は出てこない。"], "2つの長さと、2つの変化を組にしてメモする", "10 m|{{half a centimeter}}。", "1000 m|{{half a meter}}。"),
    c("ls5-teeth", 2, LI, "What is the purpose of the metal teeth?", ["To let cars pass safely while the road changes its length", "To stop the road from moving in summer", "To keep sand and stones inside the gaps", "To make a sound that warns drivers"], ["so that cars can pass safely while the road beneath them grows and shrinks.", "動きを止めるのではなく、動けるようにしている。", "砂や石は、取りのぞくべきもの。", "音は、すき間を通るときに出るだけ。"], "so that 〜（〜するように）が目的", "形|{{the fingers of two hands}} のよう。", "目的|{{so that cars can pass safely}}。"),
    c("ls5-attitude", 3, LI, "What does the speaker like about the engineers' solution?", ["It accepts movement instead of trying to prevent it.", "It is cheaper than every other kind of bridge.", "It makes the bridge so strong that it never moves.", "It can be used only for tall buildings."], ["accepts that movement is going to happen and gives it a place to happen.", "動かない橋を作るのは高くつくと言っているが、「どんな橋より安い」とは言っていない。", "それは、engineer がとらなかった方法。", "高い建物は、同じ考えを使う別の例。"], "Instead のあとが、話し手のほめている考え", "とらない方法|so strong that it {{never moves}}。", "とる方法|{{Instead, the engineer accepts}} ～。"),
    c("ls5-clean", 2, LI, "Why do workers clean the gaps?", ["Because the bridge cannot move if the gaps are full", "Because drivers complain about the noise", "Because the metal teeth become too hot", "Because sand makes the road longer"], ["if they become full, the bridge can no longer move.", "音への苦情の話は出てこない。", "熱くなるから、とは言っていない。", "砂で道が長くなるとは言っていない。"], "That is why の前が理由", "理由|{{the bridge can no longer move}}。", "結果|{{That is why}} workers clean them。"),
    c("ls5-homework", 1, LI, "What does the speaker ask the students to do for next week?", ["Bring a photograph of something that is safe because it can move", "Cross a long bridge and record the sound", "Write a report about tall buildings", "Measure the gaps in a nearby bridge"], ["find one more example of something that is safe because it can move, and bring a photograph of it.", "音を録音する宿題ではない。", "高い建物は、講義の中の例。", "すき間をはかる宿題ではない。"], "最後の For next week を待つ", "合図|{{For next week}}。", "2つの動作|{{find}} … and {{bring a photograph}}。"),
  ]),
  sec(6, "ls-bell", LI, "リスニング（討論：朝の鐘を鳴らし続けるか）", LS_LEAD, "mix", {
    body: `〔放送〕Ms. Ford: Thank you all for coming to this town meeting. As you know, the bell in our old clock tower has rung at six every morning for more than a hundred years. Last month, the town office received a letter with forty names on it, asking us to stop. Mr. Hale, you wrote the letter. Would you like to begin?
Mr. Hale: Yes. I moved here three years ago. I'm a nurse, and I often work at night. I get home at five, and one hour later the bell wakes me up. I like the tower. It's beautiful. But I don't think a beautiful tower has to be a loud one.
Mrs. Quinn: I've lived next to that tower for sixty years, and I feel that something is missing on days when I don't hear it. My husband used to wind the clock. For me, it isn't noise. It's the town saying good morning.
Ms. Ford: Thank you, Mrs. Quinn. Leo, you're here for the high school students, I believe.
Leo: Yes. We asked two hundred students. To be honest, more than half said they didn't know the bell rang at six. They're asleep, or they're used to it. But when we asked if the bell should disappear completely, only twelve said yes.
Mr. Hale: I'm not asking for that. If it rang at eight, I could sleep for three hours first.
Mrs. Quinn: Eight? The farmers used to start work at six. That's why it rings then.
Leo: But Mrs. Quinn, how many farmers are left in the town?
Mrs. Quinn: Four, I think. And they have telephones to wake them up, I suppose.
Ms. Ford: What if it rang at eight on ordinary days, and at six on one special day, for example on the first day of the harvest festival?
Mrs. Quinn: Hmm. My husband would have liked that. People might even get up early to listen to it.
Mr. Hale: I'd be happy to get up for that. I could take the day off.
Leo: Our music club could play in front of the tower after the bell.
Ms. Ford: It seems that we have a plan. I'll write it down and send it to everyone who signed the letter. If there are no strong objections in two weeks, we'll change the clock on the first of October.〔/放送〕`,
  }, [
    c("ls6-hale", 1, LI, "Why does Mr. Hale want a change?", ["The bell wakes him soon after he gets home from work.", "He thinks that the tower is ugly.", "He has to wind the clock every morning.", "He wants to start work at six."], ["夜に働き、5時に帰宅して、1時間後に鐘で起こされる。", "It's beautiful と言っている。", "時計を巻いていたのは、Mrs. Quinn の夫。", "6時は、農家が働き始めた時刻。"], "I の現在の生活を述べる部分に理由がある", "帰宅|I get home {{at five}}。", "鐘|{{one hour later}} the bell wakes me up。"),
    c("ls6-quinn", 2, LI, "How does Mrs. Quinn feel about the bell?", ["It is a friendly greeting from the town.", "It is a noise that she has learned to accept.", "It reminds her of a sad event in the town.", "It is useful only for farmers."], ["It isn't noise. It's the town saying good morning.", "「騒音ではない」と言っている。", "夫の思い出はあるが、悲しい出来事とは言っていない。", "農家の話は、6時に鳴る理由として出ただけ。"], "It isn't A. It's B. の B が気持ち", "打ち消し|{{it isn't noise}}。", "気持ち|the town {{saying good morning}}。"),
    c("ls6-leo", 2, LI, "What did Leo's survey show?", ["Most students did not want the bell to disappear, although many had not noticed when it rang.", "Most students wanted the bell to stop completely.", "Only twelve students knew that the bell rang at six.", "Two hundred students signed Mr. Hale's letter."], ["半分以上が6時に鳴ることを知らなかったが、なくしたいと答えたのは12人だけ。", "なくしたいと答えたのは、200人中12人。", "12人は、なくしたいと答えた人数。", "手紙の名前は40人。200人は調査の人数。"], "2つの質問の結果を、But でつないでいる", "結果1|{{more than half}} didn't know。", "結果2|{{only twelve}} said yes。"),
    c("ls6-six", 2, LI, "Why did the bell originally ring at six?", ["Because farmers began work at that time", "Because the first train left at that time", "Because nurses came home at that time", "Because the school opened at that time"], ["The farmers used to start work at six. That's why it rings then.", "電車の話は出てこない。", "看護師の Mr. Hale の話は現在のことで、5時に帰宅する。", "学校の始まる時刻の話は出てこない。"], "That's why の前が理由", "理由|The farmers {{used to start work at six}}。", "結果|{{That's why}} it rings then。"),
    c("ls6-plan", 3, LI, "Which of the following is the plan that the speakers seem to accept?", ["The bell will ring at eight, except on one special day when it will ring at six.", "The bell will ring at six, except on days when Mr. Hale works at night.", "The bell will ring only on the first day of the harvest festival.", "The bell will be moved to the high school."], ["ふだんは8時、収穫祭の初日だけ6時、という Ms. Ford の案に、全員が前向きに答えた。", "Mr. Hale の勤務に合わせる案は出ていない。", "ふだんも8時に鳴る。", "鐘を動かす話は出てこない。"], "What if 〜? の提案と、3人の反応を聞く", "提案|{{at eight on ordinary days, and at six on one special day}}。", "反応|3人とも{{前向き}}。"),
    c("ls6-next", 1, LI, "What will Ms. Ford do next?", ["Send the plan to the people who signed the letter", "Change the clock tomorrow morning", "Ask the farmers to buy telephones", "Play music in front of the tower"], ["I'll write it down and send it to everyone who signed the letter.", "変えるのは10月1日で、2週間の間に強い反対がなければ。", "電話の話は、Mrs. Quinn の冗談まじりの言葉。", "演奏するのは、Leo の音楽部。"], "最後の I'll 〜 が次の行動", "行動|{{send it to everyone who signed the letter}}。", "そのあと|2週間待って{{10月1日}}に変更。"),
  ]),
  sec(7, "err-dog", CH, "誤り指摘（迷い犬）", "次の英文の各段落の下線部(a)〜(e)のうち、文法・語法または文脈の上で誤りを含むものを、段落ごとに1つずつ選べ。", "reading", {
    title: "The Dog Who Waited",
    body: `【A】 One rainy evening last autumn, my brother and I {{(a) were walking}} home from the station when we saw a brown dog {{(b) sitting}} under a bus stop sign. It {{(c) was wearing}} a red collar, but there was no one around. We called to it, but it {{(d) neither barked or}} moved. It just looked at the road {{(e) as if}} it were expecting someone.

【B】 We asked at the shops nearby {{(a) whether}} anyone knew the dog. The woman at the flower shop said that it {{(b) had been}} there {{(c) since}} two days. She {{(d) had given}} it some water, but it {{(e) refused to}} follow her inside.

【C】 My brother took a photograph of the dog and put it online, {{(a) hoping}} that the owner would see it. {{(b) To our surprise}}, more than a hundred people {{(c) shared}} the picture {{(d) by}} midnight. One of {{(e) them were}} a bus driver, who remembered the dog well.

【D】 According to the driver, an old man used to {{(a) get on}} his bus every morning, and the dog always came {{(b) to see him off}}. In the evening, it came back to the stop {{(c) to meet him}}. The man {{(d) had taken to}} the hospital three days before, and no one {{(e) had told}} the dog.

【E】 The next day we {{(a) succeeded in finding}} the man's daughter, who {{(b) was looking for}} the dog everywhere. When her father {{(c) will come}} home two weeks later, he sent us a letter. {{(d) Inside the envelope}} was a photograph of the two of them at the bus stop, {{(e) both looking}} at the road.`,
  }, [
    err("para-a", 1, g("setsuzokushi"), "A", ["were walking", "sitting", "was wearing", "neither barked or", "as if"], 3, "「AもBもない」は neither A {{nor}} B。", "neither と組になるのは nor"),
    err("para-b", 1, g("zenchishi"), "B", ["whether", "had been", "since", "had given", "refused to"], 2, "two days は期間なので {{for}} two days。since のあとは始まりの時点（since Monday など）。", "for＋期間、since＋始まりの時点"),
    err("para-c", 2, g("meishi"), "C", ["hoping", "To our surprise", "shared", "by", "them were"], 4, "主語は One なので単数。One of them {{was}} a bus driver。", "one of ＋複数 の主語は one（単数）"),
    err("para-d", 2, g("judo"), "D", ["get on", "to see him off", "to meet him", "had taken to", "had told"], 3, "男性は病院に「連れて行かれた」ので受け身。had {{been taken}} to the hospital。", "する側か、される側かを考える"),
    err("para-e", 2, g("jisei"), "E", ["succeeded in finding", "was looking for", "will come", "Inside the envelope", "both looking"], 2, "過去の話で、時を表す when の節なので、過去形の {{came}}。", "時を表す節では will を使わない。主節 sent に合わせて過去形"),
  ]),
  sec(8, "wa-repair", CH, "下線部和訳（目立たない仕事）", "次の英文を読み、下線部を和訳せよ。", "writing", {
    title: "Work That No One Sees",
    body: `When a new library opens, there are speeches and photographs. When the same library is still standing in good condition forty years later, nobody makes a speech. {{ア　We celebrate the moment at which something is made, but we seldom stop to think about the countless small acts that have kept it from falling apart.}} The person who checks the roof every autumn is known, if at all, only to the people who work in the building.

There is a reason for this. {{イ　The better such work is done, the less likely we are to notice that it has been done at all.}} A leak that has been stopped in time makes no news. A machine that never breaks down teaches us nothing about the hands that oil it.

It would be easy to say that we should simply be more grateful. But gratitude alone changes little. {{ウ　What is needed is not so much an occasional word of thanks as a way of counting, when we decide how to spend our money and time, the cost of looking after what we already have.}} A town that builds a second bridge while the first one slowly rusts has not become richer.

Perhaps we could begin with something small. {{エ　Had someone not quietly replaced the light bulb on the stairs last week, you might be reading this with a broken leg.}}`,
  }, [
    w("wa-a", 2, "下線部アを和訳せよ。", "私たちは何かが作られる瞬間を祝うが、それがこわれてしまわないように保ってきた、数えきれないほどの小さな行いについて、立ち止まって考えることはめったにない。", [["構文：at which の関係詞節、that have kept it from -ing の修飾が正しい", 5, ["瞬間", "保ってきた"]], ["語句：seldom, countless, fall apart の意味が正しい", 3, ["めったに", "数えきれない"]], ["自然な日本語になっている", 2, ["立ち止まって"]]], "keep A from -ing＝Aが〜しないようにする", "主節|celebrate … but {{seldom}} stop to think。", "修飾|acts that {{have kept it from falling apart}}。"),
    w("wa-i", 2, "下線部イを和訳せよ。", "そうした仕事がうまく行われていればいるほど、それが行われたということ自体に、私たちが気づく可能性は低くなる。", [["構文：The＋比較級, the＋比較級 が正しい", 5, ["ほど"]], ["語句：be likely to, at all の意味が正しい", 3, ["可能性", "気づ"]], ["自然な日本語になっている", 2, ["低く", "気づきにくく"]]], "The 比較級 〜, the less likely …＝〜するほど、…しにくくなる", "前半|{{The better}} such work is done。", "後半|{{the less likely}} we are to notice。"),
    w("wa-u", 3, "下線部ウを和訳せよ。", "必要なのは、ときおりの感謝の言葉というよりもむしろ、お金と時間をどう使うかを決めるときに、すでに持っているものの手入れにかかる費用を計算に入れるための方法である。", [["構文：What is needed is not so much A as B が正しい", 4, ["というより", "むしろ"]], ["構文：挿入の when 節を処理し、counting の目的語を the cost ととらえている", 4, ["決めるとき", "費用"]], ["語句：occasional, look after の意味が正しい", 3, ["ときおり", "手入れ"]]], "not so much A as B＝AというよりむしろB。count の目的語が、挿入のあとにはなれている", "骨組み|not so much {{A（a word of thanks）}} as {{B（a way of counting …）}}。", "挿入|when … money and time をはずすと {{counting the cost of 〜}}。"),
    w("wa-e", 2, "下線部エを和訳せよ。", "もし先週だれかが階段の電球を黙って取りかえておいてくれなかったら、あなたは今ごろ、足を骨折してこれを読んでいるかもしれない。", [["構文：Had S not p.p. の倒置（If の省略）と、主節が現在の仮定であることをとらえている", 5, ["なかったら", "今"]], ["語句：quietly, replace, broken leg の意味が正しい", 3, ["電球", "骨折"]], ["自然な日本語になっている", 2, ["かもしれない"]]], "If someone had not … の If を省いた倒置。主節は might be（今のこと）", "倒置|{{Had someone not replaced}}＝If someone had not replaced。", "時のずれ|過去の仮定 → {{今}}の結果。"),
  ]),
  sec(9, "long-notebook", CH, "長文読解（夜のバスのノート）", "次の英文を読み、問いに答えよ。", "reading", {
    title: "The Notebook on the Night Bus",
    body: `For two years, while I was studying at a college in a city I did not like, I took the last bus home three nights a week. It left the station at eleven forty. There were rarely more than five passengers, and we never spoke. We sat as far from one another as possible, each of us looking at a dark window in which there was nothing to see but ourselves.

One night in November, I found a notebook on the seat beside mine. It was an ordinary one, with a blue cover. I opened it to look for a name. On the first page, someone had written, "I failed my driving test again today. Fourth time. I am forty-six years old." Below it, in different handwriting, were the words, "My father passed on his seventh. He drove a taxi for thirty years after that."

I turned the page. There were perhaps twenty entries, in black, blue, and green ink, and no two hands were the same. Somebody's cat had died. Somebody had eaten a perfect orange. Somebody wanted to know whether anyone else thought the new traffic lights were too bright. Under almost every entry there was an answer, and under some of the answers there were answers to the answers. {{(A) It dawned on me that the silent people around me had been talking to one another all along.}}

I closed the notebook and looked up. A man in a painter's jacket was asleep. A woman was changing her shoes. Neither of them looked like a person who had eaten a perfect orange. ［X］, I suppose I did not look like a person who was about to write what I wrote.

"I have lived here for a year," I wrote, "and I do not know anyone's name."

I put the notebook back on the seat. For the next two days I told myself that I had been foolish. On the third night, I got on the bus, walked to the same seat, and found the notebook waiting there. Under my sentence, someone had written in green, "Ruth." Under that, in pencil: "Dev. I'm the one who sleeps." There were nine names in all. The last was written in large, careful letters: "Walter. I drive."

I would like to say that we all became friends after that, but {{(B) it would not be true, and I think it would miss the point}}. We went on sitting apart. We went on looking at the windows. But when the man in the painter's jacket got off, he now raised one finger from the strap of his bag, and I raised one finger back, and that was a whole conversation.

In the spring of my last year, the bus company put screens on the backs of the seats, with news and advertisements. Two weeks later, the notebook was gone. Perhaps a cleaner had thrown it away; perhaps it was simply full. Nobody mentioned it, of course. We watched the screens.

On my last night, I sat down behind the driver. When we reached my stop, I stood up and could not think of anything to say. Walter opened the door. Then he took something from beside his seat and held it out to me. It was a notebook, with a red cover this time, and it was ［Y］.

"New city?" he asked.

"Yes," I said.

"They'll have a last bus," said Walter.`,
  }, [
    c("nb-x", 2, g("setsuzokushi"), "空所［X］に入る最も適切なものを選べ。", ["Then again", "As a result", "For instance", "In short"], ["「2人とも、そんな人には見えなかった。だが考えてみれば、私だって…」と、見方を返している。", "前の文の結果ではない。", "前の文の例ではなく、自分に当てはめて考え直している。", "まとめの文ではない。"], "Then again＝とはいえ、考えてみれば", "前|{{Neither of them}} looked like ～。", "後|{{I}} did not look like ～（自分も同じ）。"),
    c("nb-y", 2, CH, "空所［Y］に入る最も適切な語を選べ。", ["empty", "familiar", "heavy", "torn"], ["新しい町で、また新しく始めるためのノート。何も書かれていない。", "赤い表紙で、前のノートではない。", "重さは、話と関係がない。", "やぶれたノートをおくる理由がない。"], "with a red cover this time と、最後のせりふから考える", "手がかり|前のノートは{{青}}、今度は{{赤}}＝新しいもの。", "つながり|“New city?” → 新しい町で{{使い始める}}。"),
    w("nb-a", 3, "下線部(A)を和訳せよ。", "まわりにいる無口な人たちが、実はこれまでずっとたがいに話をしていたのだということが、私にはだんだんわかってきた。", [["It dawned on me that 〜（〜だとわかってきた）を訳している", 3, ["わかって", "気づ"]], ["had been talking … all along（ずっと話していた）を訳している", 3, ["ずっと"]], ["the silent people around me の対比が伝わる", 2, ["無口", "だまって", "静かな"]]], "It dawns on 人 that 〜＝〜だと人にわかってくる", "主語|{{that 以下}}が真の主語。", "時制|{{had been talking … all along}}＝それまでずっと。"),
    c("nb-names", 2, CH, "語り手が書いた文に対して、ほかの乗客はどのようにこたえたか。", ["自分の名前を、1人ずつノートに書いた。", "語り手の名前を、ノートでたずねた。", "バスの中で、声に出して名前を教え合った。", "町のよい所を、ノートに書き並べた。"], ["“Ruth.” “Dev.” … “Walter. I drive.” と、9人の名前が書かれていた。", "語り手の名前をたずねる文は出てこない。", "そのあとも、声に出して話すことはなかった。", "町の紹介は書かれていない。"], "「だれの名前も知らない」→ 答えは何だったか", "書いた文|I {{do not know anyone's name}}。", "答え|{{nine names in all}}。"),
    c("nb-b", 3, CH, "下線部(B)で語り手が言おうとしていることとして最も適切なものを選べ。", ["親しい友人にならなくても、小さなやりとりそのものに十分な意味があった。", "友人になれなかったのは、語り手が努力をしなかったからである。", "ノートに書かれていたことは、すべて作り話だった。", "ほかの乗客は、語り手と友人になりたいと思っていなかった。"], ["離れてすわったまま、指を1本上げるあいさつを a whole conversation と呼んでいる。友情物語にすると、大事な点をのがしてしまう。", "努力が足りなかったとは述べていない。", "true でないのは「みな友人になった」という筋書きのこと。", "乗客の気持ちを、そのように述べた所はない。"], "miss the point＝要点をはずす。何が要点かは、直後の段落に書かれている", "打ち消し|we all became friends は{{本当ではない}}。", "要点|{{that was a whole conversation}}。"),
    c("nb-screen", 2, CH, "座席に画面がついたことと、ノートがなくなったことについて、語り手の書き方から読み取れることはどれか。", ["人々をつないでいたものが、だれにも惜しまれないまま静かに失われた。", "画面のおかげで、乗客は前よりもよく話すようになった。", "語り手が、ノートを家に持ち帰ってしまった。", "バス会社が、ノートに書くことを禁止した。"], ["Nobody mentioned it, of course. We watched the screens. という短い文が、静かな喪失を伝えている。", "会話がふえたとは書かれていない。", "なくなった理由は、語り手にもわからない（Perhaps …; perhaps …）。", "禁止したとは書かれていない。"], "説明せずに、短い文を並べて伝えている", "順|画面がつく → {{2週間後}}にノートが消える。", "文|{{We watched the screens}}。"),
    c("nb-last", 3, CH, "最後の Walter の言葉 “They'll have a last bus” は、どのような気持ちを伝えていると考えられるか。", ["新しい町でも、このノートで人とのつながりを始められるだろう、とはげましている。", "新しい町では、バスに乗りおくれないように、と注意している。", "新しい町のバスのほうが、この町のバスよりよい、とうらやんでいる。", "いつかまた、この町のバスに乗りに来てほしい、とたのんでいる。"], ["空のノートを渡したすぐあとの言葉。どの町にも夜おそいバスと、だまってすわる人たちがいる。", "時間の注意なら、ノートを渡す理由がない。", "くらべてうらやむ言葉ではない。", "もどって来るようにとは言っていない。"], "渡した物（空のノート）と、言葉をつなげて読む", "物|{{新しいノート}}。", "言葉|どの町にも{{最終バス}}がある → そこで始めればよい。"),
  ]),
];
