// 試験時間の出典：令和8年度 大阪大学 一般選抜（前期日程）学生募集要項（令和7年11月発行）の「試験時間割」
//   https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/UOsaka_youkou2026.pdf/@@download/file
//   2026/12/21 に PDF の原文を読んで確かめました。
import type { NijiExam, NijiItem } from "./types";

// 大阪大学 令和8年度 (2026) 一般選抜（前期日程）「英語（A）」＝外国語学部以外の全学部。
// 本文・設問は載せていない（大学の公開ページへリンクする）。
// **この科目は、大学が公表しているのは「出題の意図」だけで、解答例（答えそのもの）は出ていない**（w0w3g5）。
//   だから、ここに書いた答えと考え方はアオハルが作ったもの。大学の公表した「出題の意図」には合わせてある。
// 出典：Ⅰ(A) Buckner, Cameron. 2024. "Animal social cognition." Stanford Encyclopedia of Philosophy
//       Ⅰ(B) Stonebridge, Lyndsey. 2024. "We Are Free to Change the World"（Random House）
//       Ⅱ   Simpson, Shawn. 2025. "Can animals make art?" The Conversation, March 19（一部改変）
//       Ⅳ(A) 伊藤浩介監修・西村尚子執筆 2024「音楽の脳科学」『ニュートン』12月号（一部改変）
//       Ⅳ(B)(イ) 鷲田清一 2014『哲学の使い方』岩波書店／(ロ) 福岡伸一 2025『動的平衡は利他に通じる』朝日新聞出版（一部改変）
// 配点は問題冊子に書かれていないので、点はアオハルの目安（Ⅰ24・Ⅱ40・Ⅲ16・Ⅳ20の100点満点）。

const E = "h-eng-";

const a = (id: string, name: string, pt: number, unit: string, ans: string, why?: string): NijiItem => ({
  id,
  name,
  pt,
  unit,
  ans,
  ...(why ? { why } : {}),
});

export const HANDAI_2026_EIGO: NijiExam = {
  id: "handai-2026-eigo",
  univ: "大阪大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "英語（外国語学部以外）",
  minutes: 90,
  timeNote:
    "外国語は、文学部だけ105分（令和8年度前期日程は13時00分〜14時45分）で、人間科学部・法学部・経済学部・理学部・医学部・歯学部・薬学部・工学部・基礎工学部は90分（13時00分〜14時30分）です。ここでは90分にしています。Ⅳ(B)は、文学部の志願者は(イ)、それ以外の学部の志願者は(ロ)を選んで答えます。出典：令和8年度 大阪大学 一般選抜（前期日程）学生募集要項の「試験時間割」。",
  style: "kijutsu",
  total: 100,
  page: "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/pastexam-answer/r8",
  qPage: "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/w1k51b/@@download/file",
  pageLabel:
    "大阪大学 令和8(2026)年度 前期日程 英語（外国語学部以外）（入学試験問題・出題の意図）",
  pointsNote:
    "問題冊子に配点は書かれていません。Ⅰ24点・Ⅱ40点・Ⅲ16点・Ⅳ20点の100点満点としたのは、アオハルの目安です。",
  checked:
    "大阪大学は解答例を公表していません。ここにある答えと考え方は大阪大学が公表したものではなく、アオハルが作ったものです。大阪大学が公表しているのは「出題の意図」だけで、ここの訳や英文はそれに合うように書いています。英作文は答えが一つに決まらないので、ここにあるのは一例です。",
  daimon: [
    {
      no: "Ⅰ",
      theme: "英文和訳（下線部の意味を日本語で表す）",
      minutes: 20,
      blocks: [
        {
          title: "(A)・(B)",
          items: [
            a(
              "Ⅰ(A)",
              "人間の社会的能力の動物的起源についての論説文の下線部を和訳する",
              12,
              `${E}skill-chobun`,
              "人間以外の動物は、コミュニケーション、欺き、文化、技術、政治、道徳といった人間の社会的能力の性質や起源に関する、きわめて重要な証拠の源とながらくみなされてきた。人間はこうした社会性の形態において際立って優れており、そのことから、多くの分野の理論家は、人間には高度な社会的認知を可能にする独自の適応が備わっているという仮説を立てるに至った。",
              "三つの文法事項で差がつく。①前置詞化した regarding は「〜に関する」。evidence を後ろから修飾する。②非制限用法の which は直前の節全体（人間がこうした社会性に際立って優れていること）を受け、「そのことが…させた」「そのことから…に至った」と訳し下す。③facilitating advanced social cognition は adaptations を修飾する現在分詞で、「高度な社会的認知を可能にする（適応）」。deception を「欺き」、sociality を「社会性」と訳せる語彙力も要る。",
            ),
            a(
              "Ⅰ(B)",
              "小説における「気づきの瞬間」と歴史とを重ねる論説文の下線部を和訳する",
              12,
              `${E}skill-chobun`,
              "小説には、登場人物が自分はずっと夢（あるいは悪夢）の中で生きてきたのだと悟る瞬間、すなわち目から鱗が落ちて新たな方向へ進みはじめる瞬間が、しばしば描かれる。これは現実の歴史の筋書きにも起こるが、たいていはもっと長い時間がかかり、しかも気づきの瞬間は、ほとんどの場合、遅すぎるのである。",
              "scales fall from their eyes は「目から鱗が落ちる」という慣用表現。scales を「うろこ」とだけ覚えていても文脈から気づきたい。a dream (or nightmare) は、いったん dream と言ってからかっこで or nightmare と言い添える機微なので、「夢（あるいは悪夢）」とそのまま訳すのがよい。plots は「（小説や歴史の）筋書き」、characters は「登場人物」。多義語を文脈で決める問題。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅱ",
      theme: "長文読解：人間以外の動物は芸術を作ることができるのか",
      minutes: 35,
      blocks: [
        {
          title: "設問(1)　語句の意味",
          items: [
            a(
              "設問(1)",
              "下線部(ⅰ)〜(ⅵ)の本文中での意味に最も近いものを選ぶ",
              12,
              `${E}vocab-2000`,
              "(ⅰ) intricacy → ロ complexity　(ⅱ) tricky → イ difficult　(ⅲ) a coincidentally beautiful object → イ an object that happens to be beautiful　(ⅳ) is a conduit for → ロ conveys　(ⅴ) utilitarian → ハ practical　(ⅵ) gauge → ニ judge",
              "いずれも文脈から決める。(ⅰ)は their beauty and intricacy と並ぶので「複雑さ」。(ⅲ)の coincidentally は「たまたま」なので happens to be が対応。(ⅳ)の conduit は「導管」で、トルストイの「感情を他者に手渡す」という文脈から conveys。(ⅴ)はクモの巣が評価や伝達の機能をもたず「実用の」ためにあるという文脈。(ⅵ)は雌がオスの歌で遺伝的な適応度を「判断する」。",
            ),
          ],
        },
        {
          title: "設問(2)　内容一致",
          items: [
            a(
              "設問(2)",
              "下線部(A)〜(C)に関して本文の内容に最もよく合っているものを選ぶ",
              9,
              `${E}skill-chobun`,
              "(A) ニ　The author thinks that art may not necessarily be accompanied by much intention.　(B) ロ　The nests made by the puffer fish show an overall similarity in shape and materials.　(C) イ　The birds' group performance is determined by training as well as genes.",
              "(A) 筆者は「芸術は意図をあまり必要としない形でも生まれうる」と述べているのでニ。ホタルの発光は「主に進化した行動」であって highly intentional ではないからロは誤り。(B) 本文に these sorts of works all look roughly the same ― have the same shape, use the same materials とあるのでロ。研究者の見解は一致していないのでハは誤り。(C) This involves learning and memorization, not just genetics. に対応するのがイ。雌の代わりをするのは juvenile male なのでロは誤り。",
            ),
          ],
        },
        {
          title: "設問(3)〜(5)　説明と発信",
          items: [
            a(
              "設問(3)",
              "下線部(1) the representational role of art を本文に即して日本語で説明する",
              6,
              `${E}skill-chobun`,
              "プラトンやアリストテレスが強調した、芸術についての考え方。芸術作品は、何らかのかたちで自分以外の何かをまねたり、描き出したり、その代わりとなる記号として立ったりするものでなければならない、という役割のこと。",
              "直後のコロン以下に the idea that a work of art must in some way mimic, depict or 'stand in' as a sort of sign for something else と言い換えがある。representational を「何かを表し、その代わりに示す」という意味だと押さえたうえで、mimic / depict / stand in の三つを訳し分ける。",
            ),
            a(
              "設問(4)",
              "下線部(2) I think we would について、筆者の考えの具体的な内容を日本語で説明する",
              6,
              `${E}skill-chobun`,
              "人間の彫刻をつくろうとする動機の多くが進化によって説明できるとわかったとしても、それでもなお私たちはその彫刻を芸術とみなすだろう、という考え。つまり、動機が進化で説明できるというだけでは、それが芸術でないことの理由にはならない、ということ。",
              "would のあとに省略されているものを補うのがこの問題の中心。直前の疑問文 would we still consider human sculptures art if … ? を受けているので、we would (still consider human sculptures art) となる。省略を復元したうえで、仮定の条件（進化で説明できるとわかったら）まで入れて書く。",
            ),
            a(
              "設問(5)",
              "下線部(3)を受けて、人間以外の生物と芸術の関係について、本文の具体例に触れながら40〜50語の英語で述べる",
              7,
              `${E}skill-jiyu`,
              "I believe nonhuman animals can create something close to art. The blue manakin birds of South America practice an elaborate song-and-dance routine, correcting flaws and learning from each other. Because this depends on learning rather than instinct alone, it resembles human music groups and deserves to be called art.（49語）",
              "答えは一つに決まらない。大切なのは、①立場をはじめに一文で示す、②本文の具体例（アオアズマヤドリの bower、シロボシフグの巣、ザトウクジラの歌、アオマイコドリの踊りなど）を最低一つ挙げる、③その例がなぜ自分の立場を支えるのかを一文で述べる、という形を守ること。否定の立場（進化で説明できる定型的な行動にすぎない）でも、同じ形で書けばよい。語数は必ず数えて示す。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅲ",
      theme: "自由英作文：ポスト真実の時代に学問の探究を通して磨くべき知性や技能（80語程度）",
      minutes: 15,
      blocks: [
        {
          title: "80語程度の英語で述べる",
          items: [
            a(
              "Ⅲ",
              "ポスト真実の時代に物事のありようを見極める力を養うため、学問の探究を通してどのような知性や技能を磨くことが求められるか、具体例を挙げて80語程度の英語で述べる",
              16,
              `${E}skill-jiyu`,
              "To see things as they really are in a post-truth age, academic inquiry should train two abilities. The first is the habit of asking for evidence. In a history class, for example, students learn to compare several primary sources before accepting any account. The second is the willingness to doubt one's own conclusions. Research requires us to state a hypothesis clearly and then look for data that might disprove it. Together, these habits protect us from being moved only by feelings.（82語）",
              "post-truth の語義の説明に字数を使わないこと。問われているのは「学問の探究を通して何を磨くか」なので、挙げる力は二つ程度にしぼり、それぞれに具体例（授業や研究の場面）を一つずつ添えると、論点が整理されて読みやすい。最後に一文でまとめると全体が締まる。語数は数えて示す。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅳ",
      theme: "和文英訳（下線部の意味を英語で表す）",
      minutes: 20,
      blocks: [
        {
          title: "(A) すべての学部の志願者",
          items: [
            a(
              "Ⅳ(A)",
              "人間の音の知覚についての文章の下線部を英訳する",
              10,
              `${E}skill-wabun`,
              "What should be noted here is that there are large individual differences in this \"sensation of sound produced in the brain.\" The same sound may be perceived as high by one person and as low by another. Even in the same person, the way a sound is perceived can differ depending on the situation.",
              "「ここで注意したいのは…ということだ」は What should be noted here is that … や It should be noted here that … と型で処理する。「個人差が大きい」は there are large individual differences in …。「人によって…こともあれば、別の人にとっては…こともある」は by one person … by another と対にすると自然。「状況によってことなる」は differ depending on the situation。",
            ),
          ],
        },
        {
          title: "(B) (イ)文学部の志願者／(ロ)文学部以外の学部の志願者",
          items: [
            a(
              "Ⅳ(B)",
              "(イ)「わたし」と身体についての哲学的文章／(ロ)科学研究に必要な資質についての文章の下線部を英訳する",
              10,
              `${E}skill-wabun`,
              "(イ) Yet, on reflection, the information I have about my own body is far poorer than we usually imagine. Of the entire surface of the body, the part I can see for myself is very limited. No one has ever directly seen the inside of their own body, or even their own back or the back of their head. Still less can we ever see, in our whole lives, the face by which others recognize us as ourselves.　／　(ロ) Researchers, however, are stubborn, and so they cling to their own theories. In this way an enormous amount of time is wasted in trial and error. The talent truly needed in scientific research, therefore, is not so much genius or flashes of insight as self-doubt, tolerance for disappointment, and the readiness to give up gracefully.",
              "文学部の志願者は(イ)、それ以外の学部の志願者は(ロ)を選ぶ。志願学部以外の問題を選んだ答案は採点されないので、まず選択をまちがえないこと。(イ)では「ましてや…できない」を Still less … と否定の倒置で書けると締まる。「このわたしをわたしとして認知してくれるその顔」は the face by which others recognize us as ourselves のように関係詞でまとめる。(ロ)では「〜というよりはむしろ〜」を not so much A as B の型で。「潔い諦め」は the readiness to give up gracefully のように、名詞一語にこだわらず説明的に訳してよい。",
            ),
          ],
        },
      ],
    },
  ],
};
