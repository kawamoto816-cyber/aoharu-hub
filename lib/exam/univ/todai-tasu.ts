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

// 2027-01-01 に足した、文の補充2題（ふみ分け道・キログラムの原器）の文
const P_A = "It was made, quite literally, by walking.";
const P_B = "Telling people where to walk, it seemed, was harder than it looked.";
const P_C = "Librarians notice which shelves grow empty and which gather dust.";
const P_D = "Someone still has to decide which wishes deserve to be set in stone.";
const P_X = "Grass, after all, grows faster in the shade than in the sun.";
const K_A = "That object did not merely weigh a kilogram; it was the kilogram.";
const K_B = "Naturally, it was treated with extraordinary care.";
const K_C = "Had the copies grown heavier, or had the original grown lighter?";
const K_D = "It has become what it always looked like: a piece of metal.";
const K_X = "Most countries, however, refused to use the new unit at all.";
const ERR_LEAD_T = "次の英文の各段落の下線部(a)〜(e)のうち、文法・語法または文脈の上で誤りを含むものを、段落ごとに1つずつ選べ。";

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
  // 2027-01-01：リスニングの題を、講義・会話とも6つにした（第1〜6回がぜんぶちがう題になるように）。
  // 海の塩（NOAA・USGS）と標準時（1840年代の英国の鉄道・1883年の北米の鉄道・1884年の会議）は、2026-12-31 に記事で確かめた。会話・インタビューの人物と数字は架空。
  sec(5, "ls-salt", LI, "リスニング（講義：海はなぜ塩からいか）", LS_LEAD, "mix", {
    body: `〔放送〕Good morning. Let me start with a question that children ask and adults usually cannot answer: why is the sea salty, when the rivers that flow into it are not?

The short answer is that rivers are salty too. Rain is very slightly acid, and as it runs over rocks and through soil, it dissolves tiny amounts of minerals. The rivers carry these minerals to the sea. The amount in river water is so small that we cannot taste it, which is why we call that water fresh.

So why is the sea different? Think about what happens next. Water leaves the sea all the time: the sun warms the surface, and water rises into the air, later falling as rain. But only the water leaves. The minerals stay behind. Rivers have been delivering a little salt every day for an enormous length of time, and the sea has been keeping it. Today, a kilogram of seawater contains about thirty-five grams of salt.

You can see the same process on a smaller scale. A lake usually has a river flowing out of it as well as rivers flowing in, so its minerals are carried away, and the lake stays fresh. But a few lakes have no way out. Water can leave them only by rising into the air. The Dead Sea is the best-known example, and it is far saltier than the ocean.

Now, a careful student might ask: if rivers keep bringing salt, shouldn't the sea be getting saltier every year? As far as scientists can tell, it is not. Salt is also being removed. Many of the dissolved minerals are used by living things in the sea and are taken out of the water. The amount coming in and the amount going out are roughly equal, so the level stays about the same.

I find this a useful picture to keep in mind. When something does not change, it does not always mean that nothing is happening. Sometimes it means that two things are happening at the same speed. For Thursday, please read chapter four, and think of one more example of this kind of balance from everyday life.〔/放送〕`,
  }, [
    c("ls5s-fresh", 1, LI, "According to the speaker, why does river water taste fresh?", ["It contains too little mineral for us to taste.", "It contains no minerals at all.", "It moves too fast to dissolve anything.", "Rain washes the salt out of it."], ["The amount in river water is so small that we cannot taste it.", "rivers are salty too と言っている。", "流れの速さの話は出てこない。", "雨は、岩や土から鉱物をとかす側。"], "so small that we cannot taste it を聞き取る", "意外な答え|{{rivers are salty too}}。", "理由|so small that {{we cannot taste it}}。"),
    c("ls5s-stay", 2, LI, "What happens when water rises from the sea into the air?", ["Only the water leaves, and the minerals remain in the sea.", "The minerals rise with the water and fall as rain.", "The sea becomes cooler and less salty.", "The minerals sink at once to the sea floor."], ["But only the water leaves. The minerals stay behind.", "鉱物は残る、と言っている。", "塩分がうすくなる話ではない。", "海底にしずむ話は、あとで別の説明として出る。"], "But のあとの短い2文が要点", "水|{{only the water leaves}}。", "鉱物|{{stay behind}}。"),
    c("ls5s-gram", 1, LI, "About how much salt does a kilogram of seawater contain?", ["About thirty-five grams", "About three and a half grams", "About fifteen grams", "About three hundred and fifty grams"], ["a kilogram of seawater contains about thirty-five grams of salt.", "けたがちがう。", "fifteen と聞きまちがえやすいが、thirty-five。", "けたがちがう。"], "数字は、単位（a kilogram・grams）といっしょにメモする", "量|{{thirty-five grams}}。", "単位|{{a kilogram}} of seawater。"),
    c("ls5s-lake", 2, LI, "Why do most lakes stay fresh?", ["A river flowing out of them carries the minerals away.", "The rivers flowing into them contain no minerals.", "They are too small for the sun to warm.", "Living things in them eat the salt."], ["A lake usually has a river flowing out of it …, so its minerals are carried away.", "流れこむ川にも、鉱物は少しふくまれる。", "湖の大きさや温度の話ではない。", "生き物の話は、海の説明で出てくる。"], "出口のある湖と、ない湖の対比を聞く", "ふつうの湖|a river {{flowing out}} → fresh。", "出口なし|{{The Dead Sea}} → far saltier。"),
    c("ls5s-balance", 3, LI, "Why is the sea not getting saltier every year?", ["Salt is being removed about as fast as it arrives.", "Rivers have stopped carrying minerals to the sea.", "The sea is growing larger every year.", "Rain now adds more fresh water than before."], ["The amount coming in and the amount going out are roughly equal.", "川は今も運びつづけている。", "海が大きくなる話は出てこない。", "雨がふえた話は出てこない。"], "a careful student might ask のあとが、問いと答え", "出ていく先|海の{{living things}}が使って、水から出ていく。", "つり合い|coming in と going out が {{roughly equal}}。"),
    c("ls5s-lesson", 3, LI, "What general idea does the speaker want the students to remember?", ["Something may stay the same because two opposite processes are equally fast.", "Things that do not change are not worth studying.", "Small causes never produce large results.", "Children ask better questions than adults do."], ["Sometimes it means that two things are happening at the same speed.", "変わらないものにも、起きていることがある、という話。", "川の少しの塩が長い時間で海をつくったので、逆。", "冒頭の話題で、まとめではない。"], "I find this a useful picture のあとが、まとめ", "打ち消し|not always mean that {{nothing is happening}}。", "言いたいこと|two things … {{at the same speed}}。"),
  ]),
  sec(5, "ls-zone", LI, "リスニング（講義：同じ時刻を使うようになるまで）", LS_LEAD, "mix", {
    body: `〔放送〕Today I want to talk about something so familiar that we forget it had to be invented: the fact that everyone in the same region agrees on what time it is.

Two hundred years ago, they did not. Each town set its clocks by the sun. When the sun was highest in the sky, it was noon. But the sun reaches its highest point a little later as you go west, about four minutes later for every degree of longitude. So when it was noon in one town, it might be twelve minutes past noon in a town to the east. Nobody minded, because nobody could travel fast enough to notice.

The railway changed that. A train could now pass through many towns in a single day, and each of them had its own time. Imagine trying to write a timetable. Worse, imagine two trains using the same track, with drivers whose watches disagreed by several minutes. This was not only confusing; it was dangerous.

In Britain, railway companies began in the eighteen-forties to use London time at all their stations. For a while, some public clocks had two minute hands, one for local time and one for railway time. People complained. The sun, they said, was being told what to do by a railway company.

North America was a harder case, because it is so wide. In eighteen eighty-three, the railways of North America agreed to divide the continent into zones. Inside each zone, every clock would show the same time, and the next zone would differ by exactly one hour. It is worth noticing that this was decided by private companies, not by governments. The law followed many years later.

The following year, an international conference in Washington chose the line passing through Greenwich, near London, as the starting point for counting longitude, and the world's time zones came to be based on it.

What interests me most is how quickly the new time came to feel natural. Within a generation or two, people thought of clock time as the real time, and of the sun as being early or late. Next week we will look at a similar story: how the meter was defined.〔/放送〕`,
  }, [
    c("ls5z-sun", 1, LI, "How did each town decide the time two hundred years ago?", ["By the position of the sun", "By the clock at the nearest station", "By a signal sent from London", "By the time used in the largest city nearby"], ["Each town set its clocks by the sun.", "駅の時計に合わせるのは、鉄道ができたあと。", "ロンドンの時刻を使うのは、鉄道会社が始めたこと。", "大きな町に合わせた、とは言っていない。"], "Two hundred years ago のあとを聞く", "基準|set its clocks {{by the sun}}。", "正午|the sun was {{highest in the sky}}。"),
    c("ls5z-four", 2, LI, "According to the lecture, how much later does the sun reach its highest point for every degree of longitude to the west?", ["About four minutes", "About one minute", "About twelve minutes", "Exactly one hour"], ["about four minutes later for every degree of longitude.", "1分ではない。", "12分は、例に出た2つの町の差。", "1時間は、となりの時間帯との差。"], "数字が3つ出る。何の数字かを組にしてメモする", "1度|{{four minutes}}。", "ほかの数字|{{twelve minutes}}＝町の例、{{one hour}}＝時間帯。"),
    c("ls5z-danger", 2, LI, "Why was it dangerous for towns to keep different times?", ["Trains shared tracks, and the drivers' watches did not agree.", "Passengers often got on the wrong train.", "Trains had to travel at night.", "Station clocks broke down frequently."], ["two trains using the same track, with drivers whose watches disagreed by several minutes.", "乗りまちがいは confusing の話で、危険の説明ではない。", "夜に走る話は出てこない。", "時計の故障の話は出てこない。"], "Worse, のあとに、より重大な問題が来る", "まず|{{timetable}} が書けない。", "Worse|same track・watches {{disagreed}}。"),
    c("ls5z-complain", 2, LI, "What did people in Britain complain about?", ["That a railway company, not the sun, was deciding the time", "That the trains were always late", "That clocks with two minute hands were too expensive", "That London was too far away to visit"], ["The sun, they said, was being told what to do by a railway company.", "列車のおくれの話は出てこない。", "値段の話は出てこない。", "ロンドンまでの距離の話ではない。"], "they said の前後が、人々の言い分", "言い分|The sun … {{was being told what to do}}。", "だれに|by {{a railway company}}。"),
    c("ls5z-who", 2, LI, "Who decided to divide North America into time zones in 1883?", ["The railways", "The governments of the countries concerned", "An international conference", "Scientists at Greenwich"], ["the railways of North America agreed to divide the continent into zones … decided by private companies, not by governments.", "not by governments と言っている。法律は、ずっとあと。", "国際会議は翌年で、経度の基準を決めた。", "グリニッジは、基準の線が通る場所。"], "It is worth noticing that のあとを聞く", "決めたのは|{{private companies}}。", "あとから|{{The law followed}} many years later。"),
    c("ls5z-natural", 3, LI, "What interests the speaker most about this history?", ["How soon people came to regard clock time as the real time", "How much money the railway companies earned", "How difficult it was to build accurate clocks", "How many countries refused to use the new time"], ["how quickly the new time came to feel natural.", "もうけの話は出てこない。", "時計づくりのむずかしさの話は出てこない。", "ことわった国の話は出てこない。"], "What interests me most is のあとが、話し手の関心", "関心|how quickly … {{came to feel natural}}。", "例|the sun as being {{early or late}}。"),
  ]),
  sec(6, "ls-survey", LI, "リスニング（会話：アンケートの質問文）", LS_LEAD, "mix", {
    body: `〔放送〕Maya: Professor Lin, do you have a minute? Tom and I have a problem with our survey.
Prof. Lin: Of course. This is the one about reading habits?
Tom: Yes. We asked three hundred first-year students, "Do you read regularly?" Eighty percent said yes. But then we asked how many books they had finished in the last three months, and the most common answer was zero.
Prof. Lin: Interesting. And what do you make of that?
Tom: Honestly, I thought they were lying. People want to look good.
Maya: I don't think so. The survey had no names on it. I think the trouble is the word "read." I looked at the comments at the end. One student wrote, "I read news on my phone for an hour every day." Another reads comics. They answered honestly. We just didn't ask what we thought we were asking.
Prof. Lin: So what were you thinking of when you wrote the question?
Tom: Books, I suppose. Novels. We never said so.
Prof. Lin: And "regularly"?
Maya: That's a problem too. For me, it means every day. For my brother, it means once a month.
Tom: So the eighty percent is useless. We should throw it away and start again.
Prof. Lin: I wouldn't say useless. You've learned that most students think of themselves as readers, although few of them finish books. That gap is a finding in itself. But you can't call it "the percentage of students who read books."
Maya: Could we send a short second survey? Something like, "In the last seven days, on how many days did you read a printed or electronic book for more than fifteen minutes?"
Prof. Lin: Much better. Why is it better, Tom?
Tom: Because two people can't understand it in two different ways. It gives a period, a kind of reading, and a length of time.
Prof. Lin: Exactly. One more piece of advice. Before you send it to three hundred people, show it to five, and ask them to tell you in their own words what the question means.
Tom: We skipped that the first time. We were in a hurry.
Maya: We'll do it this week. Can we show you the results on the twentieth?
Prof. Lin: The twentieth is fine. And keep the first survey in your report. A mistake that you can explain is worth more than a result that you can't.〔/放送〕`,
  }, [
    c("ls6s-odd", 1, LI, "What was strange about the results of the survey?", ["Most students said they read regularly, but the most common number of finished books was zero.", "Most students said they never read, but they had finished many books.", "Only eighty students answered the questions.", "The students gave their names although they were asked not to."], ["Eighty percent said yes. … the most common answer was zero.", "逆。", "答えたのは300人で、80は割合。", "名前のないアンケートだった。"], "2つの質問の結果を、But でくらべている", "質問1|{{Eighty percent}} said yes。", "質問2|the most common answer was {{zero}}。"),
    c("ls6s-tom", 1, LI, "How did Tom explain the results at first?", ["The students did not tell the truth because they wanted to look good.", "The students did not understand English well.", "The survey was sent to the wrong students.", "The students had no time to read books."], ["I thought they were lying. People want to look good.", "英語の力の話は出てこない。", "送り先のまちがいの話は出てこない。", "時間がないという話は出てこない。"], "Honestly, I thought のあとが、Tom の最初の考え", "考え|they were {{lying}}。", "理由|People want to {{look good}}。"),
    c("ls6s-maya", 2, LI, "Why does Maya think the students answered honestly?", ["The survey had no names, and the comments show that they understood \"read\" in different ways.", "She asked each student directly after the survey.", "The students were her brother's friends.", "The professor told her that students never lie."], ["The survey had no names on it. … One student wrote, “I read news on my phone …”。", "直接たずねた、とは言っていない。", "兄（弟）は regularly の例で出ただけ。", "先生はそのようなことを言っていない。"], "I don't think so のあとに、理由が2つ続く", "理由1|{{no names}} on it。", "理由2|comments：{{news on my phone}}・comics。"),
    c("ls6s-lin", 3, LI, "What does Professor Lin say about the eighty percent?", ["It shows something real, but not the percentage of students who read books.", "It is useless and should be thrown away.", "It proves that most students finish many books.", "It should be reported as the main result."], ["I wouldn't say useless. … That gap is a finding in itself. But you can't call it …。", "useless と言ったのは Tom。先生は打ち消している。", "本を読み終える学生は少ない。", "そのまま「本を読む学生の割合」とは呼べない、と言っている。"], "I wouldn't say ～. … But ～ の、両方を聞く", "みとめる|That gap is {{a finding in itself}}。", "ただし|you {{can't call it}} “… who read books”。"),
    c("ls6s-better", 2, LI, "According to Tom, why is the new question better?", ["It cannot be understood in two different ways.", "It is shorter than the first question.", "It will make more students answer yes.", "It asks the students to write their names."], ["two people can't understand it in two different ways. It gives a period, a kind of reading, and a length of time.", "新しい質問のほうが長い。", "yes をふやすためではない。", "名前を書かせる話は出てこない。"], "Why is it better, Tom? の答えを待つ", "理由|can't understand it {{in two different ways}}。", "3つ|a period・a kind of reading・a length of time。"),
    c("ls6s-five", 2, LI, "What does Professor Lin advise them to do before sending the second survey?", ["Show it to five people and ask what they think the question means", "Send it to three hundred people twice", "Remove the first survey from their report", "Wait until the twentieth"], ["show it to five, and ask them to tell you in their own words what the question means.", "300人に送る前の話。", "最初のアンケートは、報告に残すように言っている。", "20日は、結果を見せる日。"], "One more piece of advice のあとを聞く", "助言|{{show it to five}}。", "たしかめること|{{what the question means}}。"),
  ]),
  sec(6, "ls-hut", LI, "リスニング（インタビュー：山小屋の管理人）", LS_LEAD, "mix", {
    body: `〔放送〕Host: Welcome back. My guest today is Peter Brandt, who has kept a mountain hut for twenty-two years. Peter, I think most listeners imagine a quiet life.
Mr. Brandt: They do. In summer I get up at half past three to cook breakfast for sixty climbers, and I go to bed after the last one has fallen asleep. The quiet comes in winter, when the hut is closed.
Host: How does everything get up there? There's no road.
Mr. Brandt: A helicopter brings the heavy things four times a season: gas, flour, drinks. The fresh food I carry on my back twice a week. It's a three-hour walk. When I started, I carried thirty kilos. Now I carry twenty, and I let the young staff think it's a choice.
Host: What's the hardest part of the job?
Mr. Brandt: People expect me to say the weather, or the loneliness. It's saying no. Someone arrives at four in the afternoon and wants to go on to the top. They've taken a holiday for this, they've trained, and the sky is still blue. And I have to say, "Not today. A storm is coming at six." They don't thank me.
Host: Do they listen?
Mr. Brandt: Most do. I've learned not to give orders. I show them the forecast and I say, "If you were my daughter, I'd ask you to stay." Then I offer them soup. It's hard to argue with someone who is giving you soup.
Host: Has the mountain changed in twenty-two years?
Mr. Brandt: The ice has. When I came, the glacier began ten minutes above the hut. Now it's a forty-minute walk. And the visitors have changed. They used to bring paper maps and ask me about the route. Now they bring phones and ask me for the password.
Host: Does that bother you?
Mr. Brandt: A little. Not because of the phones. A phone shows you where you are. It doesn't tell you whether you should be there. That still takes a person.
Host: Will you do this for another twenty-two years?
Mr. Brandt: My knees say five. After that, I'd like to stay on as the one who makes the soup.〔/放送〕`,
  }, [
    c("ls6h-quiet", 1, LI, "When is Mr. Brandt's life quiet?", ["In winter, when the hut is closed", "In summer, early in the morning", "Whenever the helicopter comes", "On the days when he walks down for food"], ["The quiet comes in winter, when the hut is closed.", "夏は3時半に起きて、60人分の朝食を作る。", "ヘリコプターの日が静かだとは言っていない。", "食料を運ぶ日の話ではない。"], "聞き手の思いこみ（quiet life）を、どう言い直すか", "夏|{{half past three}}・sixty climbers。", "冬|{{The quiet comes in winter}}。"),
    c("ls6h-food", 2, LI, "How does the fresh food reach the hut?", ["Mr. Brandt carries it on his back twice a week.", "A helicopter brings it four times a season.", "Climbers bring it with them.", "A truck brings it up the road."], ["The fresh food I carry on my back twice a week.", "ヘリコプターが運ぶのは、ガス・小麦粉・飲み物などの重い物。", "登山者が運ぶ、とは言っていない。", "There's no road と言っている。"], "heavy things と fresh food を分けて聞く", "重い物|{{A helicopter}}・four times a season。", "生の食料|{{on my back}}・twice a week。"),
    c("ls6h-hard", 2, LI, "What does Mr. Brandt say is the hardest part of his job?", ["Telling climbers that they should not go on", "Living through bad weather", "Being alone for a long time", "Carrying heavy loads"], ["It's saying no. … “Not today. A storm is coming at six.”", "天気や孤独は、人がそう答えると思っていること。", "同上。", "荷物は軽くした、という話。"], "expect me to say A. It's B. の B が答え", "予想|the weather, or the loneliness。", "実際|{{It's saying no}}。"),
    c("ls6h-soup", 2, LI, "How does Mr. Brandt persuade climbers to stay?", ["He shows them the forecast and speaks as he would to his own daughter.", "He orders them to stay and locks the door.", "He tells them that the top is not worth seeing.", "He promises to guide them the next day."], ["I've learned not to give orders. I show them the forecast and I say, “If you were my daughter, I'd ask you to stay.”", "命令はしない、と言っている。", "山頂の値打ちの話は出てこない。", "案内の約束は出てこない。"], "I've learned not to ～ のあとが、今のやり方", "しない|{{not to give orders}}。", "する|show the {{forecast}}・{{If you were my daughter}}・soup。"),
    c("ls6h-ice", 1, LI, "How has the glacier changed since Mr. Brandt came to the hut?", ["It now begins much farther from the hut.", "It now begins just above the hut.", "It has become dangerous to walk on.", "It has not changed at all."], ["the glacier began ten minutes above the hut. Now it's a forty-minute walk.", "それは、来たころのこと。", "危険になった、とは言っていない。", "The ice has (changed) と言っている。"], "When I came と Now の数字をくらべる", "来たころ|{{ten minutes}} above the hut。", "今|a {{forty-minute}} walk。"),
    c("ls6h-phone", 3, LI, "What does Mr. Brandt mean by his remark about phones?", ["A device can give your position, but judging whether to be there needs a human.", "Phones do not work in the mountains.", "Paper maps are more accurate than phones.", "Visitors should not be given the password."], ["A phone shows you where you are. It doesn't tell you whether you should be there. That still takes a person.", "つながらない、という話ではない。", "地図と正確さをくらべてはいない。", "パスワードは、客の変化の例。"], "「どこにいるか」と「いてよいか」の対比", "できる|shows you {{where you are}}。", "できない|{{whether you should be there}} → takes a person。"),
  ]),
  // 2027-01-01：文の補充・誤り指摘を6題ずつに、第5問の長文を6題にした（どれも書き下ろし）。
  // 地図の図法（1569年・グリーンランドとアフリカ）、キログラムの定義（2019年・100年で約50マイクログラムのずれ）、メートルの定義は、NIST と事典の記事で 2026-12-31 に確かめた。物語の人物は架空。
  sec(2, "gap-path", CH, "文の補充（だれも計画しなかった道）", GAP_LEAD, "reading", {
    title: "The Paths Nobody Planned",
    body: `Look at almost any park or campus, and you will find a narrow line of bare earth cutting across the grass. Nobody designed it. ［ア］ One person took a shortcut, a second followed the faint mark that the first had left, and after a few hundred crossings the grass gave up.

Designers used to treat such paths as a kind of bad manners. They put up signs, planted bushes, and built low fences. The results were usually disappointing. People stepped over the fences, and a new line of bare earth appeared a few meters away. ［イ］

Some planners have drawn the opposite conclusion. A worn path, they say, is not a problem but a piece of information. It shows, more honestly than any questionnaire, where people actually want to go. There are stories of new campuses on which the builders laid no paths at all in the first year. They simply sowed grass, waited, and ［X］ where the lines appeared. Only then did they bring the stone.

The idea has spread beyond gardens. People who design computer programs watch which buttons users press first and which they never find. ［ウ］ In each case the designer starts by admitting that the people who use a thing may know something about it that its maker does not.

This does not mean that the crowd is always right. A shortcut across a flower bed is convenient for the walker and bad for the flowers, and a path that suits the young and quick may be useless to someone in a wheelchair. ［エ］ What the worn line offers is not an order but a question: why did so many people find the official route unsatisfactory? A designer who cannot answer that question will go on building fences.`,
  }, [
    c("gapp-a", 1, CH, "空所［ア］に入る最も適切な文を選べ。", [P_A, P_B, P_C, P_X], ["「だれも設計していない」を受け、「1人が近道をし、次の人がそのあとをたどり…」という説明につながる。", "人に歩く場所を指図する話は、第2段落の内容。", "図書館の例は、庭の外に考えが広がる第4段落の内容。", "草の育ち方の話は、本文にない。"], "直前の Nobody designed it. と、直後の説明をつなぐ", "前|{{Nobody designed}} it。", "後|One person … a second … → {{歩くこと}}でできた。"),
    c("gapp-i", 2, CH, "空所［イ］に入る最も適切な文を選べ。", [P_B, P_A, P_D, P_X], ["立て札・植えこみ・さくが役に立たなかった、という段落のまとめになる。", "道のでき方の説明で、第1段落の内容。", "「石で固める」話は、まだ出ていない。", "草の育ち方の話は、本文にない。"], "段落の終わり＝結果のまとめが入る", "やったこと|signs・bushes・low {{fences}}。", "結果|{{disappointing}} → 思ったよりむずかしい。"),
    c("gapp-u", 2, CH, "空所［ウ］に入る最も適切な文を選べ。", [P_C, P_A, P_B, P_D], ["プログラムを作る人の例に、図書館の人の例を並べている。次の In each case（どの場合も）につながる。", "道のでき方の説明にもどってしまう。", "さくの話にもどってしまう。", "「だれかが決めなければならない」は、次の段落の注意。"], "In each case の前には、例が2つ以上いる", "例1|People who design {{computer programs}}。", "例2|{{Librarians}} → In each case。"),
    c("gapp-e", 3, CH, "空所［エ］に入る最も適切な文を選べ。", [P_D, P_A, P_B, P_C], ["「みんなが正しいとはかぎらない」例のあとで、どの望みを形にするかは人が決める、と述べ、「命令ではなく問い」につながる。", "道のでき方の説明で、ここには合わない。", "さくがきかなかった話で、第2段落の内容。", "使う人を見る例で、第4段落の内容。"], "set in stone は、第3段落の the stone を受ける", "前|the crowd is {{not always right}}。", "後|not {{an order}} but {{a question}}。"),
    c("gapp-x", 2, CH, "空所［X］に入る最も適切なものを選べ。", ["took note of", "got rid of", "made up for", "ran out of"], ["take note of＝〜に注意して見ておく。「どこに線があらわれるかを見ておいた」。", "get rid of＝取りのぞく。", "make up for＝うめ合わせる。", "run out of＝使い切る。"], "次の文（それから石を運んだ）につながる動作", "流れ|sowed grass → waited → {{見ておく}} → 石をしく。", "熟語|{{take note of}}。"),
    c("gapp-naiyo", 3, CH, "本文の内容に合うものを選べ。", ["A worn path can show designers where people really want to go.", "Signs and fences usually succeeded in keeping people off the grass.", "The author thinks every shortcut should become an official path.", "Computer programmers were the first to study worn paths."], ["第3段落の It shows … where people actually want to go と合う。", "The results were usually disappointing とある。", "第5段落で、みんながいつも正しいわけではない、と述べている。", "庭から外へ考えが広がった先の例で、最初に調べたとは書かれていない。"], "選択肢ごとに、本文の段落をさがす", "第3段落|a piece of {{information}}。", "第5段落|the crowd is {{not always right}}。"),
  ]),
  sec(2, "gap-kilo", CH, "文の補充（最後の「物」）", GAP_LEAD, "reading", {
    title: "The Last Object",
    body: `For more than a century, the kilogram was not an idea but a thing. It was a small cylinder of metal, kept in a locked room near Paris. ［ア］ If you wanted to know whether your own kilogram was correct, there was in the end only one way to find out: compare it, directly or through a chain of copies, with that cylinder.

The arrangement had an odd consequence. Whatever happened to the cylinder happened, by definition, to the kilogram. Had a careless visitor scratched it, every other object in the universe would have become, on paper, a little heavier. ［イ］ It was kept locked away, and it was brought out only about once in forty years.

Even so, there was trouble. Copies had been made, and some of them were kept in other countries. When the copies were weighed against the original, they no longer agreed with it. Over a hundred years they had drifted apart by about fifty millionths of a gram. ［ウ］ There was no way to tell, because there was nothing more trustworthy to compare them with.

Scientists had already ［X］ this kind of difficulty in the case of the meter, which was once the length of a metal bar and is now defined by the speed of light. In 2019 the kilogram followed. It is now defined through a constant of nature, a number that is believed to be the same everywhere and at all times. Anyone with the right equipment can, in principle, produce a correct kilogram without traveling to Paris.

The old cylinder is still in its room. ［エ］ Nothing depends on it any longer, and for the first time in its long life it is free to gain or lose a little weight without changing the world.`,
  }, [
    c("gapk-a", 2, CH, "空所［ア］に入る最も適切な文を選べ。", [K_A, K_B, K_C, K_X], ["「キログラムは考えではなく物だった」を言いかえ、「正しいかどうかは、その円柱とくらべるしかない」につながる。", "ていねいにあつかった話は、第2段落の内容。", "写しと原器のどちらが変わったかは、第3段落の問い。", "単位を使うのをことわった国の話は、本文にない。"], "第1文の not an idea but a thing の言いかえ", "前|{{not an idea but a thing}}。", "後|compare it … {{with that cylinder}}。"),
    c("gapk-i", 1, CH, "空所［イ］に入る最も適切な文を選べ。", [K_B, K_A, K_D, K_X], ["「きずがつけば、世界じゅうの物が重くなる」を受け、「かぎをかけてしまわれ、40年に1度ほどしか出されなかった」につながる。", "第1段落の内容のくり返しになる。", "今の円柱の話で、最後の段落の内容。", "単位を使うのをことわった国の話は、本文にない。"], "あとの文が、ていねいなあつかいの具体例になっている", "前|scratched → 全部が{{a little heavier}}。", "後|{{locked away}}・about once in forty years。"),
    c("gapk-u", 2, CH, "空所［ウ］に入る最も適切な文を選べ。", [K_C, K_A, K_B, K_D], ["直後の There was no way to tell（見分ける方法はなかった）は、問いへの答え。問いの文が入る。", "第1段落の内容で、ここには合わない。", "ていねいにあつかった話にもどってしまう。", "今の円柱の話で、最後の段落の内容。"], "There was no way to tell の前には、問いがいる", "事実|写しと原器が{{合わなくなった}}。", "問い|{{copies}} heavier か、{{original}} lighter か。"),
    c("gapk-e", 3, CH, "空所［エ］に入る最も適切な文を選べ。", [K_D, K_A, K_B, K_C], ["定義が変わったあとの円柱の説明。「もう何もそれにたよっていない」につながる。", "それは、昔の定義のもとでの話。", "今は、特別なあつかいの理由が説明されていない。", "どちらが変わったかという問いは、もう意味を持たない。"], "現在完了 has become と、あとの any longer が合う", "昔|円柱＝{{キログラムそのもの}}。", "今|{{a piece of metal}}・Nothing depends on it。"),
    c("gapk-x", 2, CH, "空所［X］に入る最も適切なものを選べ。", ["dealt with", "looked up to", "given in to", "run short of"], ["deal with＝（問題）に取り組んで片づける。メートルでは、すでに同じ問題を解決していた。", "look up to＝尊敬する。", "give in to＝〜に屈する。", "run short of＝〜が足りなくなる。"], "目的語 this kind of difficulty と合う熟語", "目的語|this kind of {{difficulty}}。", "メートル|金属の棒 → {{光の速さ}}で定義。"),
    c("gapk-naiyo", 3, CH, "本文の内容に合うものを選べ。", ["Under the old definition, damage to the cylinder would have changed the official weight of everything else.", "The copies and the original were found to agree perfectly.", "The meter is still defined by the length of a metal bar.", "The old cylinder was destroyed in 2019."], ["第2段落の Had a careless visitor scratched it, every other object … a little heavier と合う。", "they no longer agreed with it とある。", "now defined by the speed of light とある。", "The old cylinder is still in its room とある。"], "Had S p.p. … would have ～（仮定法）の文が手がかり", "第2段落|{{by definition}}, to the kilogram。", "第5段落|{{still in its room}}。"),
  ]),
  sec(7, "err-umbrella", CH, "誤り指摘（だれのものでもないかさ）", ERR_LEAD_T, "reading", {
    title: "The Umbrella That Belonged to No One",
    body: `【A】 On my first day at the new office, it began to rain {{(a) just as}} I was about to leave. I had {{(b) no}} umbrella, and the station was fifteen minutes {{(c) away}}. A woman {{(d) whom}} desk was next to mine noticed me {{(e) standing}} at the door.

【B】 "Take this," she said, {{(a) holding out}} a large black umbrella. "It {{(b) is belonging}} to nobody. Someone left it here years ago, and {{(c) whoever}} needs it {{(d) takes}} it and brings it back {{(e) the next day}}."

【C】 I thanked her and walked to the station {{(a) without getting}} wet. On the handle, I noticed, a number of names {{(b) had been scratched}} with a pin or a key. There {{(c) were}} at least thirty, and some were so old that they {{(d) could hardly}} be read. I wondered how many rainy evenings the umbrella {{(e) has seen}}.

【D】 The next morning I returned it, and before {{(a) putting}} it back in the stand I added my own name. In the months that followed, I saw it {{(b) leave}} with a different person almost every rainy day. Nobody ever forgot {{(c) bringing}} it back. It was the only thing in the office {{(d) that}} everyone looked after and {{(e) no one}} owned.

【E】 Last year the company moved to a new building. {{(a) During}} we were packing on the last day, I looked for the umbrella, {{(b) only to find}} that the stand was empty. I was disappointed, but not {{(c) for long}}. Outside, it had started to rain, and across the street I could see a black umbrella {{(d) moving}} toward the station, {{(e) carried}} by someone I had never met.`,
  }, [
    err("um-a", 1, g("kandai"), "A", ["just as", "no", "away", "whom", "standing"], 3, "あとに名詞 desk が続くので、所有格の {{whose}} desk。", "あとに名詞が続く関係詞は whose"),
    err("um-b", 1, g("jisei"), "B", ["holding out", "is belonging", "whoever", "takes", "the next day"], 1, "belong は状態を表す動詞なので、進行形にしない。It {{belongs}} to nobody。", "状態を表す動詞（belong・know など）は進行形にしない"),
    err("um-c", 2, g("kanryo"), "C", ["without getting", "had been scratched", "were", "could hardly", "has seen"], 4, "wondered（過去）より前からのことなので、過去完了の {{had seen}}。", "主節が過去なら、それ以前は had p.p."),
    err("um-d", 2, g("futeishi"), "D", ["putting", "leave", "bringing", "that", "no one"], 2, "「〜し忘れる」は forget {{to bring}}。forget -ing は「したことを忘れる」。", "forget to do と forget -ing のちがい"),
    err("um-e", 2, g("setsuzokushi"), "E", ["During", "only to find", "for long", "moving", "carried"], 0, "あとに S＋V（we were packing）が続くので、接続詞の {{While}}。during は前置詞。", "during＋名詞、while＋S＋V"),
  ]),
  sec(7, "err-map", CH, "誤り指摘（うそをつく地図）", ERR_LEAD_T, "reading", {
    title: "Maps That Cannot Tell the Whole Truth",
    body: `【A】 Every map of the world {{(a) that}} is printed on a flat sheet of paper is, in some way, wrong. The earth is round, and a round surface cannot be made flat {{(b) without}} stretching it somewhere. Mapmakers have known this {{(c) for}} centuries. The question is not whether to distort the world {{(d) but}} which kind of distortion {{(e) choosing}}.

【B】 The most familiar map was designed in the sixteenth century for sailors. On it, a straight line {{(a) drawn}} between two ports shows a direction that a ship can follow with a compass. This was {{(b) such}} useful that the map spread everywhere. But it has a price: the farther a place is from the equator, {{(c) the larger}} it appears. Greenland looks about as big as Africa, {{(d) although}} Africa is in fact about fourteen times {{(e) larger}}.

【C】 Does this matter? Some people argue that it {{(a) is}}. A child who grows up {{(b) looking at}} such a map may come to believe that the countries near the poles are more important simply because they take up more room. Others reply that no one {{(c) seriously}} judges a country by its size on paper. {{(d) Either}} way, it is worth {{(e) remembering}} that the picture in our heads was drawn for a purpose that is not ours.

【D】 Other maps show every country at its true size. On these, Africa and South America suddenly become enormous, {{(a) while}} Europe shrinks. But the shapes are pulled out of form, {{(b) as if}} the continents {{(c) had been hung}} up to dry. People who see such a map for the first time often {{(d) says}} that it looks wrong, {{(e) which means}} only that it looks unfamiliar.

【E】 Perhaps the most honest solution is the one {{(a) used}} in many classrooms: to hang two or three different maps side by side. {{(b) None of them}} is correct, and each corrects the others. A student who {{(c) is used to see}} the world in more than one way will be less likely to mistake any single picture {{(d) for}} the thing {{(e) itself}}.`,
  }, [
    err("mp-a", 2, g("futeishi"), "A", ["that", "without", "for", "but", "choosing"], 4, "whether to distort と並ぶので、which kind of distortion {{to choose}}（疑問詞＋to 不定詞）。", "not A but B の A と B は同じ形にそろえる"),
    err("mp-b", 1, g("setsuzokushi"), "B", ["drawn", "such", "the larger", "although", "larger"], 1, "形容詞 useful だけを強めるので {{so}} useful that …。such のあとには名詞がいる。", "so＋形容詞＋that、such＋(a)＋形容詞＋名詞＋that"),
    err("mp-c", 3, g("tokushu"), "C", ["is", "looking at", "seriously", "Either", "remembering"], 0, "Does this matter? を受けるので、it {{does}}（＝it matters）。一般動詞のくり返しは do で受ける。", "前の動詞が一般動詞なら、does で受ける"),
    err("mp-d", 2, g("bunkei"), "D", ["while", "as if", "had been hung", "says", "which means"], 3, "主語は People（複数）なので {{say}}。who see … first time は主語を修飾しているだけ。", "長い修飾をはずして、主語と動詞を合わせる"),
    err("mp-e", 2, g("domeishi"), "E", ["used", "None of them", "is used to see", "for", "itself"], 2, "be used to（〜に慣れている）の to は前置詞なので、is used to {{seeing}}。", "be used to -ing と used to do を区別する"),
  ]),
  sec(9, "long-apple", CH, "長文読解（境界のりんごの木）", "次の英文を読み、問いに答えよ。", "reading", {
    title: "The Tree on the Line",
    body: `The apple tree stood exactly on the line between our garden and Mr. Okafor's. My grandfather had planted it with Mr. Okafor's father, before either family had built a fence. By the time I was ten, there was a fence, and it stopped on one side of the trunk and started again on the other, as if the tree were a gatepost.

My grandfather and Mr. Okafor did not speak. Nobody had ever told me why. I knew only that it had something to do with a ladder, borrowed thirty years earlier and returned, or not returned, with a broken step. Each October, my grandfather picked the apples on our side, and Mr. Okafor picked the apples on his. The ones at the very top, which neither could reach without leaning over the other's garden, were left for the birds.

The autumn I turned eleven, my grandfather hurt his back. "The apples can rot," he said. ［X］, I saw him at the kitchen window every morning, counting them.

So one Saturday I climbed the tree myself. I had filled half a basket when I heard a door open on the other side of the fence. Mr. Okafor stood looking up at me. He was older than I had realized, and he was holding a stick.

"You're standing on the wrong branch," he said. "That one's dead. Put your foot to the left."

I put my foot to the left. He watched me for a while. Then he went into his shed and came out carrying a ladder. It was very old, and one step was a different color from the rest.

"Tell him I mended it in nineteen eighty-eight," he said, and passed it over the fence. {{(A) It was heavier than it looked, and I understood, holding it, that it had been waiting by the door of that shed for most of both their lives.}}

With the ladder I could reach the top. I picked every apple on the tree, his side and ours, and because I did not know what else to do, I divided them into two baskets without asking ［Y］.

When I carried ours inside, my grandfather looked at the basket for a long time. "These are from the top," he said.

"Mr. Okafor lent me a ladder."

He said nothing. But that evening I saw him walk slowly down the garden, one hand on his back, with a pie dish covered by a cloth. He did not go to the gate. He stood at the place where the fence stopped, on our side of the trunk, and waited. After a minute, a hand came around the tree and took the dish.

{{(B) They never did become friends.}} But the next spring, when I looked out of my window, the fence on both sides of the tree had been cut back by about a meter, and under the branches there were two chairs, not quite facing each other.`,
  }, [
    c("ap-x", 2, g("setsuzokushi"), "空所［X］に入る最も適切なものを選べ。", ["All the same", "In other words", "As a result", "For example"], ["「くさらせておけ」と言った。それでも、毎朝りんごを数えていた。口と気持ちが逆になっている。", "言いかえではない。", "言葉の結果として数えたのではない。", "例をあげているのではない。"], "All the same＝それでもやはり", "言葉|“The apples {{can rot}}.”", "行動|every morning, {{counting them}}。"),
    c("ap-y", 2, CH, "空所［Y］に入る最も適切なものを選べ。", ["whose was whose", "how many there were", "what they were for", "when they would be eaten"], ["「彼の側も、うちの側も」全部とって、どちらのものかを聞かずに、2つのかごに分けた。", "数は、分ければわかる。", "何のためかをたずねる場面ではない。", "いつ食べるかは、話に関係しない。"], "直前の his side and ours が手がかり", "とった|every apple, {{his side and ours}}。", "分けた|{{two baskets}} → どちらのものかは聞かない。"),
    w("ap-a", 3, "下線部(A)を和訳せよ。", "それは見た目よりも重く、私はそれを手に持ちながら、そのはしごが、2人の人生の大半のあいだ、あの物置の戸のそばで待ちつづけていたのだとわかった。", [["heavier than it looked（見た目より重い）を訳している", 2, ["見た目より", "見かけより"]], ["holding it（それを持ちながら）を、understood にかけて訳している", 2, ["持ちながら", "持って", "かかえ"]], ["had been waiting … for most of both their lives を訳している", 4, ["待ちつづけ", "待っていた", "大半", "ほとんど"]]], "holding it は挿入。understood の目的語は that 以下", "骨組み|I understood, (holding it,) {{that}} it had been waiting ～。", "期間|for {{most of both their lives}}＝2人の人生の大半。"),
    c("ap-top", 2, CH, "木のてっぺんのりんごが、毎年、鳥のために残されていたのはなぜか。", ["相手の庭に身を乗り出さなければ取れず、2人ともそうしなかったから。", "てっぺんのりんごは、すっぱくて食べられなかったから。", "2人が、鳥のために残そうと話し合って決めたから。", "はしごを使うことが、町で禁じられていたから。"], ["neither could reach without leaning over the other's garden とある。", "味の話は出てこない。", "2人は口をきかなかった。", "禁止の話は出てこない。"], "which の挿入（neither could reach ～）を読む", "条件|without {{leaning over the other's garden}}。", "結果|{{left for the birds}}。"),
    c("ap-ladder", 3, CH, "Okafor 氏が持ってきたはしごについて、本文から読み取れることはどれか。", ["こわれた段を直したまま、返す機会がないまま長い年月がたっていた。", "少年のために、その日に新しく買ってきたものだった。", "祖父がこわして、そのまま返したものだった。", "Okafor 氏は、はしごを返すつもりがまったくなかった。"], ["one step was a different color／I mended it in nineteen eighty-eight／waiting by the door of that shed。直して、戸のそばに置いたままだった。", "very old とある。", "直したのは Okafor 氏で、物置にあったのも Okafor 氏の側。", "戸のそばに置き、直した年を伝えさせている。"], "色のちがう段・直した年・置き場所の3つを合わせる", "直した|one step … {{a different color}}・mended in 1988。", "待っていた|{{by the door}} of that shed。"),
    c("ap-basket", 2, CH, "祖父が “These are from the top” と言ったとき、何に気づいたと考えられるか。", ["孫が、となりの庭の側の助けを借りて、りんごを取ったこと。", "孫が、くさったりんごをまぜて持ってきたこと。", "今年のりんごが、いつもの年より少ないこと。", "孫が、かごをまちがえて持ってきたこと。"], ["てっぺんのりんごは、相手の庭に身を乗り出さないと取れない。それがかごにある。", "くさったりんごの話ではない。", "数の多い少ないを言ってはいない。", "かごのまちがいを言ってはいない。"], "第2段落の「てっぺんのりんご」の説明にもどる", "てっぺん|neither could reach {{without leaning over}} ～。", "かごの中|{{from the top}} → だれかの助け。"),
    c("ap-b", 3, CH, "下線部(B)と、それに続く文から、語り手が伝えようとしていることとして最も適切なものを選べ。", ["親しい友人にはならなかったが、2人のあいだの境は、少しだけ開かれた。", "2人は、それからも一度も顔を合わせなかった。", "2人は、さくを高くして、たがいを見ないようにした。", "りんごの木は、次の春に切りたおされた。"], ["さくが木の両側で1メートルほど切られ、いすが2つ置かれた。向かい合ってはいないが、同じ木の下にすわる。", "いすが2つ置かれたので、会っている。", "さくは cut back（切りつめ）られた。", "under the branches とあり、木は残っている。"], "never did ～. But … の But のあとが大事", "変わらない|{{never did}} become friends。", "変わった|fence {{cut back}}・{{two chairs}}。"),
  ]),
];
