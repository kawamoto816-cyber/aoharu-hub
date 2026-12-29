// 共通テスト型「英語リーディング」の追加の問題 (2026-12-29)。第4問 (下書きの推敲) と第8問 (意見文の構想) を2題ずつ。
// 英文・場面・人名・数字はすべてオリジナル (実在の試験・教科書・市販教材・ニュース記事の文は使っていない)。
// 選択肢の順はシードで変わる (type "B"。正解は options の先頭)。場所をえらぶ問い ([A]〜[D]) は keepOrder で順を保つ。
// 検算: half-rice 残飯 30→18kg（12kg減＝40%減）／ bench 40人中26人＝65%／ own-clothes 表の差 52−38＝14／ short-class 25−15＝10分・(84＋56)÷200＝70%
import type { Material, QuestionB } from "@/lib/moshi/types";
import type { ExamPoolSection } from "./types";

const U = "h-eng-skill-chobun";
const P = { 1: 15, 2: 17, 3: 18 } as const;
type Four = [string, string, string, string];
const base = (id: string, d: 1 | 2 | 3, seconds: number, prompt: string, point: string, steps: [string, string][]) => ({ id, type: "B" as const, difficulty: d, points: P[d], seconds, skill: "思考・判断・表現" as const, prompt, point, steps: steps.map(([title, body]) => ({ title, body })) });
/** opts・why は先頭が正解 */
export const q = (id: string, d: 1 | 2 | 3, seconds: number, prompt: string, opts: Four, why: Four, point: string, ...steps: [string, string][]): QuestionB => ({ ...base(id, d, seconds, prompt, point, steps), answer: { kind: "choice", options: opts, correct: 0, why } });
/** 文を入れる場所 [A]〜[D] */
export const place = (id: string, sentence: string, correct: 0 | 1 | 2 | 3, why: Four, ...steps: [string, string][]): QuestionB => ({
  ...base(id, 2, 90, `先生が加えるように言った文 “${sentence}” を入れる場所として最も適切なものはどれか。`, "前の文と後の文の、両方につながる場所をさがす", steps),
  keepOrder: true,
  answer: { kind: "choice", options: ["[A]", "[B]", "[C]", "[D]"], correct, why },
});
export const en = (title: string, body: string, notes?: { word: string; meaning: string }[]): Material => ({ kind: "passage", lang: "en", title, body, notes });

export const OUTLINE = (position: string, r2: string, r3: string): Material => ({
  kind: "text",
  body: `Step 1: Read opinions from different people.
Step 2: Take a position.
Step 3: Make an outline using Sources A and B.

[Step 2] Your position: ${position}

[Step 3] Outline
Introduction
Body
  Reason 1: (from Step 1)
  Reason 2: ${r2} (from Source A)
  Reason 3: ${r3} (from Source B)
Conclusion`,
});

const R4W: ExamPoolSection[] = [
  {
    unit: U,
    tag: "r4w",
    section: {
      id: "xr-r4w-half-rice",
      title: "生徒会の報告の下書き（食べ残しをへらす）",
      lead: "あなたは学食の食べ残しについて、英語で報告を書いている。下書きと、先生のコメントを読み、問いに答えよ。",
      style: "reading",
      material: [
        en(
          "Draft: Half Rice, Full Smile",
          `Every day, a lot of rice was thrown away in our school cafeteria. In May, the student council weighed the leftovers for one week. (1) There was a lot. We wanted to know the reason, so we asked 100 students. [A] The most common answer was simple: "There is too much rice for me."

In June, we asked the cafeteria to offer a "half-rice" size. [B] It is ten yen cheaper than the regular size, and students can ask for it at the counter. [C] We made posters and put them up near the entrance.

The result was better than we expected. In the last week of June, only 18 kilograms of food was left. (2) Students are kind. We hope other schools will try the same idea. [D]`,
          [
            { word: "leftovers", meaning: "食べ残し" },
            { word: "cafeteria", meaning: "学食" },
          ],
        ),
        en(
          "Comments from your teacher",
          `(1) How much is "a lot"? Use a number so that readers can compare it with the result in June.
(2) This sentence does not connect with your report. Replace it with a sentence that explains what the result means.
(3) Your last paragraph needs a good first sentence for people who read only the ending. Think about how to summarize the report.
One more thing: tell readers why you made the posters. Add this sentence at the best place, [A]–[D]: "At first, however, few students knew about the new size."`,
        ),
      ],
      questions: [
        q("half-number", 1, 75, "コメント (1) をもとに、下線部 (1) を書きかえた文として最も適切なものはどれか。", ["The total was 30 kilograms.", "The total was more than anyone could imagine.", "The rice was very delicious.", "It took one week to weigh the leftovers."], ["数が入っていて、6月の 18 kilograms とくらべられる。", "数がないので、くらべられない。", "味の話で、量を答えていない。", "かかった日数で、量ではない。"], "コメントの Use a number にそのまま答える", ["コメント", "{{Use a number}}、しかも6月の結果とくらべられるもの。"], ["選ぶ", "6月は 18 kilograms。同じ単位の {{30 kilograms}} ならくらべられます。"]),
        place("half-insert", "At first, however, few students knew about the new size.", 2, ["[A] はまだ新しいサイズの話が出る前。", "[B] の直後の It は half-rice size を指す。間に入れるとつながりが切れる。", "新しいサイズの説明のあとで、「知られていない」→「ポスターを作った」とつながる。", "[D] は結びの文のあと。原因を書く場所ではない。"], ["つながり", "few students {{knew about the new size}} → だから {{We made posters}}。"], ["場所", "ポスターの文の直前 {{[C]}} に入ります。"]),
        q("half-meaning", 2, 90, "コメント (2) をもとに、下線部 (2) の代わりに入れる文として最も適切なものはどれか。", ["This means that food waste was cut by 40 percent in one month.", "This means that rice became 40 percent cheaper.", "Many students like bread better than rice.", "Our cafeteria is open from eleven to two."], ["30→18キロで12キロへった。12÷30＝40%。結果の意味を説明している。", "へったのは食べ残し。値段ではない。", "パンの話は出てこない。", "開いている時間は、結果の意味ではない。"], "結果の意味＝前の数とくらべること", ["計算", "30−18＝{{12}}キロ。12÷30＝{{0.4}}＝40%。"], ["選ぶ", "食べ残し（{{food waste}}）がへった、と言っている文を選びます。"]),
        q("half-summary", 3, 90, "コメント (3) をもとに、最後の段落のはじめに置く、報告全体をまとめる文として最も適切なものはどれか。", ["Offering a smaller size helped us throw away much less food.", "Weighing leftovers is hard work for the student council.", "Students should always choose the regular size.", "Posters are the cheapest way to give information."], ["取り組み（小さいサイズ）と結果（すてる量がへった）の両方が入っている。", "作業のたいへんさは、報告の中心ではない。", "小さいサイズをすすめる報告と反対。", "ポスターは手段の1つで、全体のまとめではない。"], "まとめの文＝したこと＋結果", ["中心をさがす", "問題（食べ残し）→ {{half-rice size}} → へった、という流れです。"], ["選ぶ", "{{Offering a smaller size}}（したこと）＋ {{throw away much less food}}（結果）。"]),
      ],
    },
  },
  {
    unit: U,
    tag: "r4w",
    section: {
      id: "xr-r4w-bench",
      title: "英語の授業の作文の下書き（バス停のベンチ）",
      lead: "あなたは「町の小さな変化」という題で英語の作文を書いている。下書きと、先生のコメントを読み、問いに答えよ。",
      style: "reading",
      material: [
        en(
          "Draft: A Bench at the Bus Stop",
          `Last winter, my grandmother stopped going to the city library. The library is not far, but she has to wait for the bus for up to 20 minutes. [A] There was no place to sit at the bus stop. (1) My grandmother likes history books.

I told this story in class, and three of my friends wanted to do something about it. [B] First, we talked to 40 people who were using the bus stop. We found that 26 of them wanted a bench. Then we took the results to the city office. [C] The city agreed to give us wood, and a carpenter in our neighborhood taught us how to build a bench.

The bench was finished in April. (2) It is brown. My grandmother goes to the library every week again, and I sometimes see people talking there while they wait. [D] A small bench has changed more than I expected.`,
          [
            { word: "carpenter", meaning: "大工" },
            { word: "up to", meaning: "最大で" },
          ],
        ),
        en(
          "Comments from your teacher",
          `(1) This does not explain why she stopped going. Write how the problem affected her.
(2) The color is not important here. Tell readers how the bench is being used.
(3) You say "26 of them wanted a bench." Is that many? Help readers understand the number.
One more thing: explain why you started by asking people. Add this sentence at the best place, [A]–[D]: "We needed to know whether other people had the same problem."`,
        ),
      ],
      questions: [
        q("bench-affect", 1, 75, "コメント (1) をもとに、下線部 (1) を書きかえた文として最も適切なものはどれか。", ["Standing in the cold for so long made her legs hurt.", "She has read more than 100 history books.", "The library has a new building near the station.", "The bus is always on time in winter."], ["寒い中で立って待つ → 足が痛む → 行かなくなった、と理由になる。", "本の数は、行かなくなった理由にならない。", "建物の話は、バス停の問題とつながらない。", "時間どおりなら、行かなくなる理由にならない。"], "why に答える文＝原因と結果がつながる文", ["前の文", "{{There was no place to sit}}（すわる所がない）。"], ["選ぶ", "その結果どうなったか：{{Standing … made her legs hurt}}。"]),
        place("bench-insert", "We needed to know whether other people had the same problem.", 1, ["[A] はまだ祖母の話の途中。We がだれかも出ていない。", "「何かしたい」→「ほかの人も困っているか知る必要がある」→「まず40人に聞いた」とつながる。", "市役所に行ったあとでは、聞く理由の説明としておそい。", "ベンチができたあとの話。"], ["つながり", "加える文は、{{First, we talked to 40 people}} の理由です。"], ["場所", "その直前の {{[B]}} に入ります。"]),
        q("bench-use", 2, 90, "コメント (2) をもとに、下線部 (2) の代わりに入れる文として最も適切なものはどれか。", ["Now both older people and parents with small children sit there every day.", "It took us five weekends to paint it.", "The wood came from a forest in the north.", "Benches are cheaper than bus tickets."], ["だれが、どのように使っているかを書いている。", "作るのにかかった日数で、使われ方ではない。", "木の産地で、使われ方ではない。", "値段の話は、使われ方ではない。"], "how it is being used に答える", ["コメント", "{{how the bench is being used}}＝今の使われ方。"], ["選ぶ", "{{sit there every day}} と、今の様子を書いた文を選びます。"]),
        q("bench-percent", 3, 90, "コメント (3) をもとに、“We found that 26 of them wanted a bench.” を書きかえた文として最も適切なものはどれか。", ["We found that 26 of them, or 65 percent, wanted a bench.", "We found that 26 of them, or about a quarter, wanted a bench.", "We found that only 26 people used the bus stop.", "We found that 26 is an even number."], ["26÷40＝0.65。半分より多いことが伝わる。", "4分の1は10人。合わない。", "使っていた人は40人に聞いている。ほしいと答えたのが26人。", "偶数かどうかは、多さの説明にならない。"], "数の大きさは、割合で伝える", ["計算", "26÷40＝{{0.65}}＝65%。"], ["読み手", "{{Is that many?}} に答えるには、全体に対する割合を書きます。"]),
      ],
    },
  },
];

const R8: ExamPoolSection[] = [
  {
    unit: U,
    tag: "r8",
    section: {
      id: "xr-r8-own-clothes",
      title: "意見文の構想（制服の日と私服の日をえらべるようにするか）",
      lead: "あなたは「制服と私服をえらべるようにするか」について英語で意見文を書く。手順にそって資料を読み、問いに答えよ。",
      style: "reading",
      material: [
        en(
          "Step 1: Opinions",
          `Haruto (first-year student)
Our uniform is hot in summer and cold in winter. If we could choose our clothes, we could dress for the weather. I also think choosing clothes is good practice for adult life.

Ms. Green (teacher)
On days when students wear their own clothes, it is harder to recognize our students on school trips. A uniform also makes students feel that they belong to one school. But I understand that some students don't feel comfortable in it.

Mr. Okada (parent of two students)
A uniform is expensive at first, but after that I don't have to buy many clothes. If my children wore their own clothes every day, they would ask for new ones all the time.

Mei (third-year student)
I spend no time thinking about clothes in the morning, and I like that. However, the skirt is not comfortable for me when I ride my bicycle. I would be happy if I could wear my own pants on some days.`,
          [{ word: "recognize", meaning: "見分ける" }],
        ),
        OUTLINE("Students should be able to choose between the uniform and their own clothes.", "Students can study in better conditions.", "Most families do not have to pay more."),
        en(
          "Source A",
          `A high school in a warm area gave students a choice for one year. Students could wear the uniform or their own clothes on any day. Researchers visited the school in summer and winter. In summer, the number of students who went to the nurse's office because of the heat was 12, compared with 31 the year before. Many students said that they could concentrate better in class because they could put on or take off clothes when they needed to. Interestingly, about 60 percent of the students still wore the uniform three or more days a week. The researchers pointed out that having a choice was more important to students than the clothes themselves.`,
        ),
        {
          kind: "table",
          caption: 'Source B: "How much did you spend on school clothes this year?" (100 families at the school in Source A)',
          head: ["", "Before the change", "After the change"],
          rows: [
            ["Less than 20,000 yen", "38", "52"],
            ["20,000 to 40,000 yen", "45", "36"],
            ["More than 40,000 yen", "17", "12"],
          ],
        },
      ],
      questions: [
        q("clothes-both", 1, 90, "Haruto と Mei の両方がふれていることはどれか。", ["times when the uniform is not comfortable", "the cost of buying new clothes", "school trips with many students", "practice for adult life"], ["Haruto は暑さ・寒さ、Mei は自転車に乗るとき。どちらも着ごこちの話。", "お金の話は Mr. Okada。", "遠足の話は Ms. Green。", "大人になる練習は Haruto だけ。"], "2人の発言を、同じ話題でくくる", ["Haruto", "{{hot in summer and cold in winter}}。"], ["Mei", "{{not comfortable … when I ride my bicycle}}。"]),
        q("clothes-okada", 2, 90, "Mr. Okada の意見から分かることとして最も適切なものはどれか。", ["He thinks a uniform saves money in the long run.", "He thinks a uniform is cheaper than one set of clothes.", "He wants his children to choose their own clothes.", "He has trouble recognizing his children on trips."], ["はじめは高いが、そのあと服をあまり買わずにすむ、と言っている。", "expensive at first（はじめは高い）と言っている。", "毎日私服だと新しい服をほしがる、と心配している。", "見分けにくいのは Ms. Green の話。"], "at first と after that の対比", ["読む", "{{expensive at first, but after that}} I don't have to buy many clothes。"], ["言いかえ", "{{in the long run}}＝長い目で見ると。"]),
        q("clothes-reason1", 2, 105, "あなたの立場を支える Reason 1 として、Step 1 の意見をもとに書けるものはどれか。", ["Students could wear what suits the weather and their activities.", "Teachers could find their students easily on school trips.", "Students would feel that they belong to one school.", "Students would not have to think about clothes in the morning."], ["Haruto（天気）と Mei（自転車）の意見をまとめている。", "Ms. Green は、私服だと見分けにくいと言っている。反対の内容。", "一体感は、制服の良い点。", "考えなくてよいのは、制服の良い点。"], "賛成の理由は、賛成側の意見から作る", ["賛成の部分", "Haruto：{{dress for the weather}}／Mei：{{my own pants on some days}}。"], ["消す", "残りの3つは、制服の良い点か、私服の困る点です。"]),
        q("clothes-a", 3, 120, "Source A をもとに、Reason 2 を支える内容として最も適切なものはどれか。", ["Fewer students got sick from the heat, and many said they could concentrate better.", "Most students stopped wearing the uniform after the change.", "The number of students who visited the nurse's office rose from 12 to 31.", "Researchers said that own clothes are always better than uniforms."], ["暑さで保健室に行った生徒は31人から12人にへり、集中しやすいという声も多かった。", "約60%が週3日以上、制服を着ていた。", "逆。31人から12人にへった。", "大事なのは服そのものより、えらべること、と言っている。"], "compared with 〜 の、どちらが前の年かを確かめる", ["数", "{{12, compared with 31 the year before}}：31 → 12。"], ["選ぶ", "学ぶ環境（better conditions）に合う {{concentrate better}} が入った文です。"]),
        q("clothes-b", 3, 120, "Source B をもとに、Reason 3 を支える内容として最も適切なものはどれか。", ["The number of families who spent less than 20,000 yen increased by 14.", "More than half of the families spent more than 40,000 yen after the change.", "The number of families who spent 20,000 to 40,000 yen increased by 9.", "No family spent more than 40,000 yen after the change."], ["38から52へ、14家庭ふえた。支出が少ない家庭がふえている。", "4万円をこえたのは12家庭。", "45から36へ、9家庭へった。", "12家庭が4万円をこえている。"], "表の Before と After の差を計算する", ["計算", "52−38＝{{14}}（ふえた）／45−36＝9（へった）／17−12＝5（へった）。"], ["Reason 3", "「多くの家庭は、よけいにお金を払わない」を支えるのは、少ない支出がふえた事実です。"]),
      ],
    },
  },
  {
    unit: U,
    tag: "r8",
    section: {
      id: "xr-r8-short-class",
      title: "意見文の構想（授業を1回45分にするか）",
      lead: "あなたは「1回の授業を50分から45分にするか」について英語で意見文を書く。手順にそって資料を読み、問いに答えよ。",
      style: "reading",
      material: [
        en(
          "Step 1: Opinions",
          `Ren (second-year student)
The last ten minutes of a class always feel long to me. If each class were five minutes shorter, I could stay focused until the end. We would also have half an hour more after school every day.

Ms. Lopez (science teacher)
Experiments take time. With only 45 minutes, students might have to stop before they get a result. I would support shorter classes only if we could have double classes for experiments.

Mr. Ueda (basketball coach)
In winter, it gets dark early, and our practice is very short. Thirty more minutes would make a big difference to our team.

Sakura (third-year student)
I like asking questions at the end of class. If classes become shorter, teachers may hurry and there may be no time for questions. I'm not sure that five minutes would really help us concentrate.`,
          [{ word: "focused", meaning: "集中した" }],
        ),
        OUTLINE("Each class should be 45 minutes long.", "Shorter classes do not mean less learning.", "Students use the extra time well."),
        en(
          "Source A",
          `Two years ago, a high school changed the length of its classes from 50 to 45 minutes. Teachers were asked to plan each class again. Many of them cut the time they spent talking and gave students short tasks instead. On average, teachers talked for 25 minutes in one class before the change, but only 15 minutes after it. At the end of the year, the average score on the school's final exams was almost the same as before. In a survey, 7 out of 10 teachers said that students were more active in class. However, some science teachers said that they needed longer classes for experiments, so the school now has a 90-minute science class once a week.`,
        ),
        {
          kind: "table",
          caption: 'Source B: "What do you mainly do with the extra 30 minutes after school?" (200 students at the school in Source A)',
          head: ["Answer", "Number of students"],
          rows: [
            ["Club activities", "84"],
            ["Studying or reading", "56"],
            ["Going home earlier to rest or help the family", "38"],
            ["Playing games or using a phone", "22"],
          ],
        },
      ],
      questions: [
        q("class-both", 1, 90, "Ren と Mr. Ueda の両方がふれていることはどれか。", ["having more time after school", "getting better results in experiments", "asking questions at the end of class", "teachers who talk too much"], ["Ren は half an hour more after school、Mr. Ueda は Thirty more minutes と、どちらも放課後の30分にふれている。", "実験の話は Ms. Lopez。", "質問の時間の話は Sakura。", "先生の話す長さは、2人とも言っていない。"], "half an hour＝thirty minutes", ["Ren", "{{half an hour more after school}}。"], ["Mr. Ueda", "{{Thirty more minutes}} would make a big difference。"]),
        q("class-lopez", 2, 90, "Ms. Lopez の意見として最も適切なものはどれか。", ["Shorter classes are acceptable if longer classes are kept for experiments.", "Shorter classes should never be introduced.", "Experiments should be done after school.", "Students stop experiments because they are not interested."], ["only if we could have double classes for experiments（条件つきの賛成）の言いかえ。", "条件つきで賛成している。", "放課後にする話は出てこない。", "止めるのは、時間が足りないから。"], "only if ＝ その条件のときだけ", ["条件を読む", "I would support … {{only if}} we could have double classes。"], ["言いかえ", "support → {{acceptable}}、double classes → longer classes。"]),
        q("class-reason1", 2, 105, "あなたの立場を支える Reason 1 として、Step 1 の意見をもとに書けるものはどれか。", ["Students could concentrate for the whole class.", "Students would have more time to ask questions in class.", "Students could finish long experiments more easily.", "Teachers would not have to change their plans."], ["Ren の I could stay focused until the end の言いかえ。", "Sakura は、質問の時間がなくなることを心配している。反対の内容。", "Ms. Lopez は、実験が途中で終わることを心配している。反対の内容。", "Step 1 ではだれも言っていない。"], "賛成の理由は、賛成側の意見から作る", ["賛成側", "Ren（集中・放課後）と Mr. Ueda（練習の時間）。"], ["言いかえ", "{{stay focused until the end}} → concentrate for the whole class。"]),
        q("class-a", 3, 120, "Source A をもとに、Reason 2 を支える内容として最も適切なものはどれか。", ["Exam scores stayed almost the same, and teachers cut their talking time by ten minutes.", "Exam scores rose greatly because teachers talked for 25 minutes in one class.", "Students were less active in class after the change.", "The school went back to 50-minute classes for all subjects."], ["平均点はほぼ同じで、先生の話す時間は25分から15分に、10分へった。", "点はほぼ同じ。25分は変える前の長さ。", "10人中7人の先生が、より活発になったと答えた。", "もどしたのではなく、理科だけ週1回90分の授業を作った。"], "「学びはへらない」＝点がほぼ同じ", ["点", "{{almost the same as before}}。"], ["時間", "25 → 15分：{{10分}}へらしたのは話す時間でした。"]),
        q("class-b", 3, 120, "Source B をもとに、Reason 3 を支える内容として最も適切なものはどれか。", ["Seventy percent of the students use the time for club activities, studying, or reading.", "Most students use the time to play games or use their phones.", "More students study or read than do club activities.", "Half of the students go home earlier to rest."], ["84＋56＝140人。200人のうち70%。", "22人（11%）だけ。", "部活84人のほうが、勉強・読書56人より多い。", "38人（19%）で、半分ではない。"], "2つの行を足して、全体で割る", ["計算", "84＋56＝{{140}}。140÷200＝{{0.7}}＝70%。"], ["Reason 3", "「時間をよく使っている」と言えるのは、この合計です。"]),
      ],
    },
  },
];

export const ENG_READING_POOL_3: ExamPoolSection[] = [...R4W, ...R8];
