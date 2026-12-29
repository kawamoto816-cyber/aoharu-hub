import type { Question } from "@/lib/moshi/types";
import { G, JUKU, V2000 } from "./kankan-eigo-kit";
import { f, y, od } from "./kankan-eigo-talk";

// 産近甲龍・日東駒専などの英語の型で使う、標準的な文法・語彙・熟語・整序 (2026-12-29)。すべて書き下ろし。

export const C_GRAM: Question[] = [
  f("g1", 1, G("jisei"), "Please call me when you (  ) at the station.", ["arrive", "will arrive", "arrived", "arriving"], ["時を表す副詞節では、未来のことも現在形。", "時の副詞節に will は使わない。", "これからの話なので、過去形は合わない。", "動詞の形になっていない。"], "時・条件の副詞節は現在形", "節|{{when}} you ～（～したら）。", "形|未来でも{{現在形}}。"),
  f("g2", 1, G("kanryo"), "I (  ) this movie three times so far.", ["have seen", "saw", "see", "am seeing"], ["so far（今までに）＋回数 → 現在完了。", "過去形は、今までの経験の回数には使いにくい。", "現在形では「今までに」と合わない。", "進行形では回数と合わない。"], "回数＋so far → 現在完了（経験）", "語句|{{so far}}＝今までに。", "形|{{have seen}}。"),
  f("g3", 1, G("judo"), "This bridge (  ) about a hundred years ago.", ["was built", "built", "has built", "is building"], ["橋は「建てられた」。～ago があるので過去形。", "橋が建てたことになってしまう。", "ago があるので完了形は使えない。", "橋が建てていることになってしまう。"], "受け身＝be＋過去分詞", "関係|橋は{{建てられる}}。", "時|{{～ago}} → 過去形。"),
  f("g4", 1, G("jodoshi"), "You (  ) be tired after such a long walk. Why don't you sit down?", ["must", "cannot", "need", "had to"], ["「つかれているにちがいない」。", "「つかれているはずがない」では逆。", "need は、この形では使わない。", "「つかれていなければならなかった」では合わない。"], "must be ～＝～にちがいない", "手がかり|長い{{散歩}}のあと。", "反対|{{cannot}} be＝～のはずがない。"),
  f("g5", 1, G("futeishi"), "It was careless (  ) you to leave the door open.", ["of", "for", "to", "with"], ["人の性質を表す形容詞（careless）には of。", "for は、性質でないとき（It is hard for me to ～）。", "to はとらない。", "with はとらない。"], "It is 性質 of 人 to do", "形容詞|{{careless・kind・foolish}} など。", "前置詞|{{of}}。"),
  f("g6", 1, G("domeishi"), "She finished (  ) her report just before midnight.", ["writing", "to write", "write", "written"], ["finish は動名詞をとる。", "finish は to 不定詞をとらない。", "原形は来ない。", "過去分詞は来ない。"], "finish・enjoy・mind・give up＋～ing", "語法|finish {{～ing}}。", "意味|{{書き終えた}}。"),
  f("g7", 2, G("bunshi"), "The boy (  ) under the tree is my cousin.", ["sleeping", "slept", "sleeps", "to sleep"], ["「木の下でねむっている」少年。", "「ねむられた」になってしまう。", "動詞が2つになってしまう。", "「ねむるための」では意味が合わない。"], "名詞＋現在分詞＋語句", "関係|少年が{{ねむっている}}。", "文の動詞|{{is}}。"),
  f("g8", 2, G("bunshikobun"), "(  ) what to say, I just smiled at her.", ["Not knowing", "Knowing not", "Not known", "Don't know"], ["分詞構文の否定は、分詞の前に not。", "not の位置がちがう。", "「知られないで」になってしまう。", "動詞の形のままでは、つなげない。"], "分詞構文の否定＝Not ～ing", "もと|{{As I didn't know}} what to say, …", "形|{{Not knowing}}。"),
  f("g9", 1, G("hikaku"), "This is (  ) film that I have ever seen.", ["the most exciting", "more exciting", "the more exciting", "most excited"], ["that I have ever seen（今まで見た中で）→ 最上級。", "比較級では、比べる相手が必要。", "3つ以上の中のいちばんには、最上級。", "film は「わくわくさせる」側なので exciting。"], "the 最上級＋that S have ever p.p.", "目印|{{ever}} seen。", "形|{{the most}} exciting。"),
  f("g10", 1, G("kandai"), "I have a friend (  ) father is a pilot.", ["whose", "who", "whom", "which"], ["friend's father → whose father。", "あとに主語がある。", "あとに主語と動詞があり、目的語の穴がない。", "人には使わず、所有の意味もない。"], "名詞の前＝whose", "もと|{{His}} father is a pilot。", "形|{{whose}} father。"),
  f("g11", 2, G("kanfuku"), "Do you remember the day (  ) we first met?", ["when", "which", "where", "what"], ["時＋完全な文 → when。", "which なら on which が必要。", "場所のときに使う。", "先行詞をとらない。"], "the day when S V", "先行詞|the {{day}}。", "あと|we first met は{{完全}}。"),
  f("g12", 2, G("kateiho"), "If I (  ) a car, I would drive you home.", ["had", "have", "had had", "will have"], ["今の事実と反対 → 過去形。", "現実にありうる条件なら have と will。", "過去の事実の反対。", "if 節に will は使わない。"], "仮定法過去：If S 過去形, S would 原形", "主節|{{would drive}}。", "if 節|{{had}}（実際は持っていない）。"),
  f("g13", 1, G("setsuzokushi"), "(  ) it was raining, we enjoyed the picnic.", ["Though", "Because", "If", "Until"], ["「雨がふっていたけれども」。", "雨だから楽しんだ、では合わない。", "条件ではない。", "「～まで」では合わない。"], "though＝although＝～けれども", "前|{{雨}}。", "あと|{{楽しんだ}} → 逆の内容。"),
  f("g14", 1, G("zenchishi"), "The concert begins (  ) seven o'clock in the evening.", ["at", "on", "in", "by the"], ["時刻には at。", "曜日・日付には on。", "月・季節・年には in。", "by のあとに the はいらない。"], "at 時刻／on 日・曜日／in 月・年", "時刻|{{at}} seven。", "比べる|{{on}} Monday、{{in}} May。"),
  f("g15", 1, G("daimeishi"), "My umbrella is old. I want to buy a new (  ).", ["one", "it", "that", "ones"], ["a new umbrella の代わり。", "it は、その同じかさを指す。", "that では a new のあとに置けない。", "1本なので単数。"], "one＝a＋名詞の代わり", "it|{{その}}かさ。", "one|（別の）{{1本}}。"),
  f("g16", 2, G("meishi"), "We don't have (  ) furniture in this room.", ["much", "many", "a few", "few of"], ["furniture は数えられない名詞。", "many は数えられる名詞の複数形に。", "a few は数えられる名詞に。", "of のあとには the などが必要。"], "不可算：furniture・advice・information・news", "量|{{much}} furniture。", "数え方|a {{piece of}} furniture。"),
  f("g17", 2, G("bunkei"), "The boss made us (  ) the work again.", ["do", "to do", "doing", "done"], ["make O 原形「O に～させる」。", "to はつかない。", "動名詞は来ない。", "us は「される」側ではない。"], "使役 make・have・let＋O＋原形", "形|made us {{do}}。", "受け身|We were made {{to do}} …。"),
  f("g18", 2, G("tokushu"), "I don't like coffee, and (  ) does my sister.", ["neither", "so", "either", "too"], ["否定文を受けて「～もまた…ない」。Neither＋do＋S。", "so は肯定文を受ける。", "either は文の終わりに置く。", "too は肯定文の終わりに置く。"], "Neither do I.／So do I.", "否定|{{neither}} does my sister。", "肯定|{{so}} does my sister。"),
  f("g19", 2, G("futeishi"), "He was wise enough (  ) his mistake.", ["to admit", "admitting", "admit", "for admitting"], ["形容詞＋enough to do。", "動名詞は来ない。", "to が必要。", "for ～ing の形はとらない。"], "enough to do＝～するほど", "語順|wise {{enough}} {{to}} admit。", "意味|まちがいを{{みとめる}}ほど賢かった。"),
  f("g20", 2, G("domeishi"), "I'm not used to (  ) in front of many people.", ["speaking", "speak", "spoken", "have spoken"], ["be used to ～ing「～することに慣れている」。", "used to 原形は「以前は～した」。", "過去分詞は来ない。", "原形は来ない。"], "be used to ～ing ⇔ used to 原形", "慣れている|be used to {{speaking}}。", "以前は|used to {{speak}}。"),
  f("g21", 2, G("jodoshi"), "You (  ) better see a doctor right away.", ["had", "have", "would", "should"], ["had better 原形「～したほうがよい」。", "have better とは言わない。", "would rather なら別の意味。", "should better とは言わない。"], "had better 原形", "形|{{had better}} see。", "否定|had better {{not}} see。"),
  f("g22", 2, G("setsuzokushi"), "Study hard, (  ) you will fail the exam.", ["or", "and", "but", "so"], ["命令文＋or「さもないと」。", "命令文＋and は「そうすれば」。", "「しかし」では意味が合わない。", "「だから」では意味が合わない。"], "命令文, or …／命令文, and …", "or|{{さもないと}}落ちる。", "and|{{そうすれば}}受かる。"),
  f("g23", 2, G("kandai"), "(  ) you need is a good rest.", ["What", "That", "Which", "Who"], ["「あなたに必要なもの」。What S V が主語。", "That you need では、need の目的語が足りない。", "先行詞がない。", "物をさすので合わない。"], "what＝the thing(s) that", "主語|{{What you need}}。", "動詞|{{is}}。"),
  f("g24", 2, G("keiyoshi"), "There were (  ) people in the park because of the cold weather.", ["few", "little", "much", "a little"], ["数えられる名詞で「ほとんどいない」。", "little は数えられない名詞。", "much は数えられない名詞。", "a little は数えられない名詞。"], "few（ほとんどない）／a few（少しある）", "名詞|{{people}}（数えられる）。", "意味|寒さで{{ほとんどいない}}。"),
];

export const C_VOCAB: Question[] = [
  f("v1", 1, V2000, "The store is popular because it offers a wide (  ) of fresh bread.", ["variety", "difference", "distance", "habit"], ["a wide variety of ～「いろいろな～」。", "「ちがい」。", "「きょり」。", "「習慣」。"], "a variety of ～＝いろいろな～", "結びつき|a {{wide variety}} of。", "形容詞|{{various}}。"),
  f("v2", 1, V2000, "I would like to (  ) a table for four at seven tonight.", ["reserve", "repair", "return", "require"], ["席を「予約する」。", "「直す」。", "「返す」。", "「必要とする」。"], "reserve＝book＝予約する", "場面|{{レストラン}}の予約。", "名詞|{{reservation}}。"),
  f("v3", 2, V2000, "Eating too much sugar can be (  ) to your health.", ["harmful", "helpful", "careful", "grateful"], ["be harmful to ～「～に害がある」。", "「役に立つ」は逆。", "「注意深い」。", "「感謝して」。"], "harm（害）＋ful", "主語|砂糖の{{とりすぎ}}。", "反対|{{harmless}}＝害のない。"),
  f("v4", 1, V2000, "Could you (  ) me your dictionary until tomorrow?", ["lend", "borrow", "rent", "owe"], ["lend 人 物「人に物を貸す」。", "borrow は「借りる」。", "rent は「有料で貸し借りする」。", "owe は「借りがある」。"], "lend＝貸す／borrow＝借りる", "形|lend {{me}} {{物}}。", "反対|borrow 物 {{from}} 人。"),
  f("v5", 2, V2000, "The (  ) of the new airport took more than five years.", ["construction", "instruction", "destruction", "introduction"], ["空港の「建設」。", "「指示」。", "「破壊」。", "「紹介・導入」。"], "形の似た名詞", "動詞|{{construct}}＝建設する。", "反対|{{destruction}}＝破壊。"),
  f("v6", 2, V2000, "His English has improved (  ) since last year.", ["remarkably", "hardly", "barely", "scarcely"], ["「著しく」上達した。", "「ほとんど～ない」。", "「かろうじて」。", "「ほとんど～ない」。"], "remarkably＝目立って", "動詞|{{improve}}（よくなる）。", "程度|{{remarkably}}・greatly。"),
  y("v7", 1, "The meeting will {{commence}} at ten.", ["begin", "end", "move", "stop"], ["commence は「始まる」のかたい言い方。", "「終わる」は逆。", "「動く」。", "「止まる」。"], "commence＝begin・start", "場面|会議の{{時刻}}。", "語|{{commence}}（公式な場面で使う）。"),
  y("v8", 1, "We need to {{purchase}} two more tickets.", ["buy", "sell", "show", "lose"], ["purchase＝買う。", "「売る」は逆。", "「見せる」。", "「なくす」。"], "purchase＝buy", "目的語|{{tickets}}。", "名詞|a {{purchase}}＝買い物。"),
  y("v9", 2, "The weather on the mountain can change {{rapidly}}.", ["quickly", "slowly", "regularly", "slightly"], ["rapidly＝急速に。", "「ゆっくり」は逆。", "「規則正しく」。", "「わずかに」。"], "rapid＝fast・quick", "場面|{{山の天気}}。", "形容詞|{{rapid}}。"),
  y("v10", 2, "Her explanation was {{precise}}, so we had no trouble.", ["exact", "long", "strange", "secret"], ["precise＝正確な。", "「長い」。", "「変な」。", "「秘密の」。"], "precise＝exact・accurate", "手がかり|{{困らなかった}}。", "語|{{precisely}}＝正確に。"),
  y("v11", 2, "The company decided to {{conduct}} a survey of its customers.", ["carry out", "give up", "look for", "turn down"], ["調査を「行う」。", "「あきらめる」。", "「さがす」。", "「ことわる」。"], "conduct a survey＝carry out a survey", "目的語|a {{survey}}（調査）。", "同じ意味|do・{{carry out}}。"),
  y("v12", 2, "It is {{essential}} to drink enough water in summer.", ["necessary", "dangerous", "expensive", "possible"], ["essential＝欠かせない。", "「危険な」。", "「高価な」。", "「可能な」。"], "essential＝absolutely necessary", "形|It is {{essential}} to do。", "名詞|{{essence}}＝本質。"),
];

export const C_IDIOM: Question[] = [
  f("i1", 1, JUKU, "I'm looking (  ) to seeing you again.", ["forward", "ahead", "up", "out"], ["look forward to ～ing「～を楽しみに待つ」。", "look ahead は「先を見る」。", "look up to は「尊敬する」で、～ing とはつながらない。", "look out は「気をつける」。"], "look forward to ～ing", "決まった形|{{look forward to}}。", "あと|{{～ing}}。"),
  f("i2", 1, JUKU, "She takes (  ) of three dogs and a cat.", ["care", "part", "place", "advantage in"], ["take care of ～「～の世話をする」。", "take part in「参加する」。", "take place「行われる」。", "take advantage of「利用する」。"], "take care of＝look after", "目的語|{{動物}}。", "同じ意味|{{look after}}。"),
  f("i3", 2, JUKU, "We ran out (  ) milk, so I went to the store.", ["of", "with", "from", "to"], ["run out of ～「～を使い切る」。", "with はとらない。", "from はとらない。", "to はとらない。"], "run out of ～", "意味|牛乳が{{なくなった}}。", "形|{{run out of}}。"),
  f("i4", 2, JUKU, "Please turn (  ) the lights when you leave the room.", ["off", "up", "into", "over"], ["turn off「消す」。", "turn up「（音などを）大きくする」。", "turn into「～に変わる」。", "turn over「ひっくり返す」。"], "turn on ⇔ turn off", "場面|部屋を{{出る}}とき。", "反対|{{turn on}}。"),
  f("i5", 2, JUKU, "I couldn't figure (  ) how to use the machine.", ["out", "up", "in", "for"], ["figure out「わかる・解決する」。", "figure up は「合計する」。", "この意味にならない。", "この意味にならない。"], "figure out＝understand", "目的語|{{使い方}}。", "同じ意味|{{work out}}。"),
  f("i6", 2, JUKU, "He got (  ) with everyone in the class.", ["along", "over", "rid", "up"], ["get along with ～「～と仲よくやる」。", "get over「乗りこえる」。", "get rid of「取りのぞく」。", "get up「起きる」。"], "get along (well) with", "相手|{{everyone}}。", "同じ意味|{{get on with}}。"),
  f("i7", 2, JUKU, "In (  ) of the heavy snow, the train arrived on time.", ["spite", "case", "place", "front"], ["in spite of「～にもかかわらず」。", "in case of「～の場合は」。", "in place of「～の代わりに」。", "in front of「～の前に」。"], "in spite of＝despite", "前後|大雪 ⇔ {{時間どおり}}。", "同じ意味|{{despite}}。"),
  f("i8", 2, JUKU, "The success of the event depends (  ) the weather.", ["on", "to", "at", "of"], ["depend on「～しだいである」。", "to はとらない。", "at はとらない。", "of はとらない。"], "depend on＝～しだい・～にたよる", "意味|{{天気しだい}}。", "同じ意味|be {{up to}}。"),
  f("i9", 1, JUKU, "I'm interested (  ) the history of trains.", ["in", "on", "for", "by"], ["be interested in ～。", "on はとらない。", "for はとらない。", "by はとらない。"], "be interested in", "形|{{interested in}}＋名詞・～ing。", "ほか|be good {{at}}、be afraid {{of}}。"),
  f("i10", 2, JUKU, "Could you keep an (  ) on my bag for a minute?", ["eye", "ear", "arm", "idea"], ["keep an eye on ～「～を見はる」。", "この形の決まった言い方はない。", "この形の決まった言い方はない。", "この形の決まった言い方はない。"], "keep an eye on＝watch", "場面|かばんを{{見ていて}}もらう。", "語|{{eye}}。"),
  f("i11", 2, JUKU, "She came up (  ) a wonderful plan for the festival.", ["with", "to", "for", "of"], ["come up with「思いつく」。", "come up to は「近づく」。", "この意味にならない。", "この意味にならない。"], "come up with＝think of", "目的語|{{plan}}。", "同じ意味|{{hit on}}・think of。"),
  f("i12", 2, JUKU, "It is time to put these ideas (  ) practice.", ["into", "onto", "off", "away"], ["put ～ into practice「～を実行に移す」。", "この形では使わない。", "put off「延期する」。", "put away「片づける」。"], "put ～ into practice", "目的語|{{ideas}}（考え）。", "意味|{{実行}}する。"),
];

export const C_SEIJO: Question[] = [
  od("s1", 1, G("bunkei"), "「この歌を聞くと、私は子どものころを思い出す。」", ["This song", "reminds", "me", "of", "my childhood"], "remind 人 of 物", "主語|{{This song}}（物が主語）。", "形|remind {{me of}} …。"),
  od("s2", 1, G("futeishi"), "「私は、何をすればよいかわからなかった。」", ["I", "did not", "know", "what", "to do"], "what to do＝何をすべきか", "疑問詞|{{what to}} do。", "仲間|how to・{{where to}}。"),
  od("s3", 1, G("hikaku"), "「この川は、あの川より2倍長い。」", ["This river", "is", "twice", "as long", "as", "that one"], "twice as 原級 as", "倍数|{{twice}} を as の前に。", "one|{{river}} の代わり。"),
  od("s4", 2, G("kandai"), "「私が昨日買った本は、とてもおもしろい。」", ["The book", "I", "bought", "yesterday", "is", "very interesting"], "関係代名詞の省略", "主語|{{The book (that) I bought yesterday}}。", "動詞|{{is}}。"),
  od("s5", 2, G("futeishi"), "「彼女は私に、窓を閉めるようにたのんだ。」", ["She", "asked", "me", "to close", "the window"], "ask 人 to do", "形|asked {{me to close}}。", "仲間|tell・{{want}}・advise 人 to do。"),
  od("s6", 2, G("jodoshi"), "「あなたは、もっと早く起きるべきだったのに。」", ["You", "should", "have", "gotten up", "earlier"], "should have p.p.＝～すべきだったのに", "意味|実際は{{起きなかった}}。", "形|{{should have}}＋過去分詞。"),
  od("s7", 2, G("setsuzokushi"), "「駅に着くとすぐに、彼は母に電話した。」", ["As soon as", "he", "arrived", "at the station", "he", "called", "his mother"], "as soon as S V", "はじめ|{{As soon as}} he arrived …。", "主節|he {{called}} his mother。"),
  od("s8", 2, G("bunkei"), "「その知らせを聞いて、みんな喜んだ。」", ["The news", "made", "everyone", "happy"], "make O C", "主語|{{The news}}。", "形|made {{everyone happy}}。"),
  od("s9", 2, G("futeishi"), "「この問題は、私には難しすぎて解けない。」", ["This problem", "is", "too difficult", "for me", "to solve"], "too ～ for 人 to do", "形|{{too}} difficult {{for me to}} solve。", "注意|最後に it は{{つけない}}。"),
  od("s10", 2, G("tokushu"), "「彼がなぜおこったのか、だれも知らない。」", ["Nobody", "knows", "why", "he", "got", "angry"], "間接疑問：疑問詞＋S＋V", "主語|{{Nobody}}。", "語順|why {{he got}} angry。"),
  od("s11", 2, G("zenchishi"), "「雨のために、試合は中止された。」", ["The game", "was", "called off", "because of", "the rain"], "call off＝中止する／because of＋名詞", "受け身|was {{called off}}。", "理由|{{because of}} the rain。"),
  od("s12", 3, G("tokushu"), "「先週になってようやく、彼はその事実を知った。」", ["It", "was not", "until", "last week", "that", "he", "learned", "the fact"], "It was not until ～ that …", "形|{{It was not until}} ～ {{that}} …。", "意味|～して{{初めて}}…した。"),
];
