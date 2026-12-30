// 公立高校入試型の「書く」問題。国語の条件作文 (tag "k-sakubun") と、英語の条件英作文 (tag "k-eisaku")。2026-12-30。
// 題・資料・数字・解答例はすべて書き下ろし（資料は架空の調査）。採点は、採点基準を見て自分でチェックする形。
// 字数・語数は scripts/check-koko.ts で数えて確かめる。
import type { Material, Question } from "@/lib/moshi/types";
import type { ExamPoolSection } from "./types";

const table = (caption: string, head: string[], rows: string[][]): Material => ({ kind: "table", caption, head, rows }) as Material;

/** 国語：120字以上160字以内。1段落目に資料から読み取ったこと（または選んだ立場）、2段落目に自分の考え */
const ja = (id: string, odai: string, model: string, first: string, key: string[], mat?: Material): ExamPoolSection => ({
  unit: "j-ja-2-ikenbun",
  tag: "k-sakubun",
  section: {
    id: `ks-${id}`, title: "作文", lead: "次の条件に合わせて、文章を書きなさい。", style: "reading", examOnly: true,
    ...(mat ? { material: [mat] } : {}),
    questions: [
      {
        id: `sakubun-${id}`, type: "C", difficulty: 2, points: 12, seconds: 600, skill: "思考・判断・表現",
        prompt: `${odai}\n条件①　二段落で書き、一段落目には${first}、二段落目にはそれについてのあなたの考えと理由を書くこと。\n条件②　120字以上160字以内で書くこと。`,
        answer: {
          kind: "written",
          limit: { min: 120, max: 160, unit: "字" },
          model,
          rubric: [
            { label: `一段落目に、${first}が書けている`, points: 4, keywords: key },
            { label: "二段落目に、自分の考えと、その理由（体験や具体例）が書けている", points: 5, keywords: ["私は", "から", "ため"] },
            { label: "字数・段落の条件を守り、文末や漢字のまちがいがない", points: 3 },
          ],
        },
        point: "一段落目は「事実か立場」、二段落目は「考えと理由」",
        steps: [
          { title: "条件を数える", body: `まず条件に線を引きます。一段落目は{{${first}}}、二段落目は{{考えと理由}}です。` },
          { title: "理由は1つにしぼる", body: "理由をたくさん並べるより、{{自分の体験や具体例を1つ}}くわしく書くほうが、字数の中でまとまります。" },
          { title: "書いたあとに見直す", body: "字数、段落の数、「です・ます」と「だ・である」がまざっていないかを確かめます。" },
        ],
      } as Question,
    ],
  },
});

/** 英語：20語以上35語以内 */
const en = (id: string, scene: string, ask: string, model: string, must: [string, string[]][]): Question =>
  ({
    id: `eisaku-${id}`, type: "C", difficulty: 2, points: 12, seconds: 300, skill: "思考・判断・表現",
    prompt: `${scene}\n"${ask}"\nこの質問に対するあなたの答えを、20語以上35語以内の英語で書きなさい（文の数は自由。符号は語数にふくめない）。`,
    answer: {
      kind: "written",
      limit: { min: 20, max: 35, unit: "語" },
      model,
      rubric: [
        { label: must[0][0], points: 3, keywords: must[0][1] },
        { label: must[1][0], points: 4, keywords: must[1][1] },
        { label: "20語以上35語以内で、質問への答えとして内容が通っている", points: 2 },
        { label: "主語と動詞・時制・複数形などの文法にまちがいがない", points: 3 },
      ],
    },
    point: "答え→理由→具体例の順に、知っている語で書く",
    steps: [
      { title: "はじめに答える", body: "1文目で{{質問への答え}}をはっきり書きます。I think 〜 / I would like to 〜 などが使えます。" },
      { title: "理由と例をたす", body: "{{because}} や {{For example,}} を使って、理由と具体例を1〜2文たします。" },
      { title: "見直す", body: "語数を数え、{{三人称単数の s・複数形・時制}} を確かめます。" },
    ],
  }) as Question;

const DATA = "資料から読み取ったこと";
const TACHIBA = "あなたの選んだ立場";

export const KORITSU_KAKU_POOL: ExamPoolSection[] = [
  ja("aisatsu", "次の表は、ある中学校で「地域の人にあいさつをしているか」を調べた結果です。この表を見て、地域でのあいさつについてあなたの考えを書きなさい。",
    "表を見ると、「いつもしている」と答えた一年生は五十二％だが、三年生は三十一％で、学年が上がるほど少なくなっている。\n私は、上級生こそ進んであいさつをするべきだと思う。小学生のころ、中学生に声をかけてもらい、安心して登校できたからだ。上級生があいさつをすれば、地域の人とのつながりも深まると思う。",
    DATA, ["％", "学年"], table("地域の人へのあいさつ（架空の中学校の調査）", ["", "いつもしている", "ときどきしている", "していない"], [["1年生", "52％", "36％", "12％"], ["2年生", "43％", "40％", "17％"], ["3年生", "31％", "45％", "24％"]])),
  ja("dokusho", "次の表は、ある中学校の生徒が「本を読まない理由」として選んだものの割合です。この表を見て、読書をふやすための工夫についてあなたの考えを書きなさい。",
    "表によると、本を読まない理由でいちばん多いのは「時間がない」の四十八％で、「読みたい本が見つからない」の二十七％が続いている。\n私は、朝の十分間を読書の時間にするとよいと思う。私の学級でも朝の読書を始めたところ、短い時間でも一か月に一冊は読めたからだ。まず時間を決めることが大切だと考える。",
    DATA, ["％", "時間"], table("本を読まない理由（架空の中学校の調査）", ["理由", "割合"], [["時間がない", "48％"], ["読みたい本が見つからない", "27％"], ["ほかにしたいことがある", "19％"], ["その他", "6％"]])),
  ja("kotoba", "「新しい言葉（若者の間で広まった言葉）を、目上の人との会話で使ってもよいか」について、賛成か反対かの立場を決めて、あなたの考えを書きなさい。",
    "私は、目上の人との会話で新しい言葉を使うことに反対だ。\n言葉は、相手に伝わって初めて役に立つものだと思うからだ。以前、祖父に友達と話すときの言葉で説明したところ、意味が伝わらず、何度も言い直したことがある。親しい友達とは楽しく使い、目上の人にはだれにでも分かる言葉を選ぶ。そのような使い分けが大切だと考える。",
    TACHIBA, ["賛成", "反対"]),
  ja("bosai", "次の表は、ある市で「家庭で行っている災害への備え」を調べた結果です。この表を見て、災害への備えについてあなたの考えを書きなさい。",
    "表を見ると、飲み水の用意をしている家庭は六十三％だが、避難する場所を話し合っている家庭は二十八％しかない。\n私は、家族で避難する場所を決めておくべきだと思う。災害は、家族が別々の場所にいるときに起こるかもしれないからだ。私の家でも、会う場所を紙に書いて全員が持つことにした。話し合いは今日からでもできる備えだ。",
    DATA, ["％", "避難"], table("家庭で行っている災害への備え（架空の市の調査・複数回答）", ["備え", "割合"], [["飲み水の用意", "63％"], ["食料の用意", "55％"], ["家具の固定", "34％"], ["避難する場所の話し合い", "28％"]])),
  ja("tegami", "「お世話になった人にお礼を伝えるとき、手紙とメールのどちらがよいか」について、どちらかの立場を決めて、あなたの考えを書きなさい。",
    "私は、お世話になった人へのお礼は手紙で伝えるほうがよいと考える。\n手紙は、相手のことを思いながら時間をかけて書くので、気持ちがよく伝わると思うからだ。職場体験のあとで店の方に手紙を送ったところ、「何度も読み返しています」と言っていただいた。メールは早く届くが、大切なお礼には手書きの文字を選びたい。",
    TACHIBA, ["手紙", "メール"]),
  ja("gomi", "次の表は、ある市で一人が一日に出すごみの量の変化です。この表を見て、ごみを減らすことについてあなたの考えを書きなさい。",
    "表によると、一人が一日に出すごみの量は、二〇一五年の九百二十グラムから二〇二五年の七百六十グラムへと、十年間で百六十グラム減っている。\n私は、一人一人の小さな行動が量を変えると思う。私の家では、買い物の前に冷蔵庫を確かめるようにしてから、食べ残しが減った。できることを続ける人が増えれば、さらに減らせるはずだ。",
    DATA, ["グラム", "減"], table("1人が1日に出すごみの量（架空の市の調査）", ["年", "ごみの量"], [["2015年", "920g"], ["2020年", "850g"], ["2025年", "760g"]])),
  ja("kyodo", "合唱コンクールの練習で、意見が分かれてまとまらないとき、あなたなら「話し合いを続ける」と「多数決で決める」のどちらを選びますか。立場を決めて、あなたの考えを書きなさい。",
    "私なら、すぐに多数決をとらず、話し合いを続けるほうを選ぶ。\n少ないほうの意見にも、大切な理由があるかもしれないからだ。昨年の合唱の練習で、一人だけ反対した友達の話を聞くと、低音が聞こえにくいという問題に気づくことができた。時間を区切って理由を出し合えば、全員が納得して練習に取り組めると思う。",
    TACHIBA, ["話し合い", "多数決"]),
  ja("toshokan", "次の表は、ある町の図書館で「図書館にしてほしいこと」をたずねた結果です。この表を見て、図書館の役割についてあなたの考えを書きなさい。",
    "表を見ると、十代でいちばん多いのは「自習できる席」の四十六％だが、六十代以上では「読み聞かせや講座」が三十八％で最も多い。\n私は、図書館は年代のちがう人が集まる場所になるとよいと思う。私は小学生のとき、図書館の講座で地域の方に昔の遊びを教わり、とても楽しかった。席と講座の両方があれば、多くの人が足を運ぶと考える。",
    DATA, ["％", "十代"], table("図書館にしてほしいこと（架空の町の調査）", ["", "自習できる席", "新しい本", "読み聞かせや講座"], [["10代", "46％", "35％", "19％"], ["60代以上", "25％", "37％", "38％"]])),
  ja("shippai", "「失敗から学ぶ」という題で、あなたの体験をもとに文章を書きなさい。",
    "私は、部活動の大会で、道具を忘れて試合に出られなかったことがある。準備はできていると思いこみ、前の日に確かめなかったのだ。\nこの失敗から、確かめることも準備の一つだと学んだ。それからは、持ち物を紙に書き、一つずつ印を付けている。失敗はくやしいが、原因を考えて次の行動を変えれば、自分を成長させてくれるものだと思う。",
    "自分の失敗の体験", ["私は"]),
  ja("mottainai", "次の表は、ある中学校の給食で出た食べ残しの割合です。この表を見て、食べ残しを減らすことについてあなたの考えを書きなさい。",
    "表によると、食べ残しの割合は四月には十二％だったが、給食委員会が呼びかけを始めたあとの七月には七％に下がっている。\n私は、作る人の思いを知ることが食べ残しを減らすと考える。給食の調理の様子を動画で見てから、私は苦手な野菜も残さなくなったからだ。数字を知らせるだけでなく、作る人の声も伝えるとよいと思う。",
    DATA, ["％", "月"], table("給食の食べ残しの割合（架空の中学校の調査）", ["月", "割合"], [["4月", "12％"], ["5月（呼びかけを始めた月）", "10％"], ["7月", "7％"]])),
  ...[
    en("morning", "英語の授業で、先生が次のように質問しました。", "What do you want to do every morning to have a good day?", "I want to walk around the park every morning. I can feel fresh and see beautiful flowers. After walking, I can enjoy breakfast more, and I will be ready to study at school.", [["毎朝したいことを1つ、はっきり書いている", ["want", "every morning"]], ["その理由や、よいことを書いている", ["because", "can", "will"]]]),
    en("town", "オーストラリアの中学生エイミーから、メッセージが届きました。", "I will visit your town next month. Where should I go?", "You should go to the river near my house. You can see many birds there. In the evening, the sky is very beautiful, so I often take pictures. Let's go there together.", [["すすめる場所を1つ書いている", ["should", "go to"]], ["そこでできること・見られるものを書いている", ["can", "see"]]]),
    en("person", "英語の授業で、次のテーマで発表することになりました。", "Who is important to you, and why?", "My grandmother is important to me. When I was sad, she always listened to me and made hot tea. I learned from her that listening to others is a kind way to help them.", [["大切な人がだれかを書いている", ["important"]], ["その理由や出来事を書いている", ["because", "when", "always"]]]),
    en("paper-tablet", "ALT のグリーン先生が、次のように質問しました。", "Which do you like better for studying, paper books or tablets?", "I like paper books better. I can write my ideas on the pages, and it is easy to find them later. Also, my eyes don't get tired when I study for a long time.", [["どちらが好きか、立場をはっきり書いている", ["like", "better"]], ["理由を書いている", ["because", "can", "Also"]]]),
    en("robot", "英語の授業で、次の質問について考えを書くことになりました。", "If you had a robot, what would you ask it to do?", "If I had a robot, I would ask it to help my parents. They work until late every day. The robot could cook dinner and wash the dishes, so we could talk more together.", [["ロボットにたのみたいことを書いている", ["ask", "would"]], ["その理由や、どうよくなるかを書いている", ["because", "so", "could"]]]),
    en("school-event", "海外の姉妹校の生徒から、次の質問がメールで届きました。", "What is the best memory of your school life?", "My best memory is the chorus contest last fall. At first, our voices were not good, but we practiced every day. We didn't win, but I was happy because everyone sang with a smile.", [["いちばんの思い出が何かを書いている", ["memory", "best"]], ["出来事と気持ちを、過去の文で書いている", ["was", "were", "happy"]]]),
    en("help-elderly", "地域の活動について、先生が次のように質問しました。", "What can junior high school students do for old people in our town?", "We can visit them and teach them how to use smartphones. Many of them want to send pictures to their family. We can also hear their stories, so everyone will be happy.", [["中学生ができることを書いている", ["can"]], ["その理由や、よいことを書いている", ["because", "want", "so"]]]),
    en("season-food", "留学生のルーカスが、次のように質問しました。", "What Japanese food should I try, and when should I eat it?", "You should try nabe in winter. It is a hot dish with a lot of vegetables, meat and fish. Eating it with your friends or family is fun, and it makes you warm.", [["すすめる食べ物と、食べる時期を書いている", ["should", "in"]], ["どんな食べ物か、またはすすめる理由を書いている", ["It is", "because"]]]),
  ].map((q): ExamPoolSection => ({ unit: "j-en-3-eisakubun", tag: "k-eisaku", section: { id: `kw-${q.id}`, title: "英作文", lead: "次の問いに答えなさい。", style: "mix", examOnly: true, questions: [q] } })),
];
