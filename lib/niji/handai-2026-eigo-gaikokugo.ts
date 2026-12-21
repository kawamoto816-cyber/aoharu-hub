// 試験時間の出典：令和8年度 大阪大学 一般選抜（前期日程）学生募集要項（令和7年11月発行）の「試験時間割」
//   https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/UOsaka_youkou2026.pdf/@@download/file
//   2026/12/21 に PDF の原文を読んで確かめました。
import type { NijiExam, NijiItem } from "./types";

// 大阪大学 令和8年度 (2026) 一般選抜（前期日程）「英語」＝外国語学部。
// リスニング（Ⅴ）を含む5題構成。
// **この科目は、大学が公表しているのは「出題の意図」だけで、解答例（答えそのもの）は出ていない**（jn8dxd）。
//   さらに、Ⅰ(A)とⅡの英文は「著作権の関係により、公開しません。」としてマスクされている。
//   Ⅴのリスニングは音声が公開されていない。
//   だから、ここで答えを出しているのは Ⅰ(B)・Ⅲ・Ⅳ だけ。ほかは設問の内容だけを載せている。
// 出典：Ⅰ(B) Gray, Drew D. 2010. London's Shadows: The Dark Side of the Victorian City（Bloomsbury、一部改変）
//       Ⅳ 八木隆裕 2023『共感と商い』祥伝社（一部改変）
// 配点は問題冊子に書かれていないので、点はアオハルの目安（Ⅰ20・Ⅱ25・Ⅲ15・Ⅳ25・Ⅴ15の100点満点）。

const E = "h-eng-";

const a = (id: string, name: string, pt: number, unit: string, ans: string, why?: string): NijiItem => ({
  id,
  name,
  pt,
  unit,
  ans,
  ...(why ? { why } : {}),
});

export const HANDAI_2026_EIGO_GAIKOKUGO: NijiExam = {
  id: "handai-2026-eigo-gaikokugo",
  univ: "大阪大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "英語（外国語学部）",
  minutes: 120,
  timeNote:
    "外国語学部の外国語は120分で、試験の一部にリスニングがあります（令和8年度前期日程は12時45分〜14時45分）。出典：令和8年度 大阪大学 一般選抜（前期日程）学生募集要項の「試験時間割」。",
  style: "kijutsu",
  total: 100,
  page: "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/pastexam-answer/r8",
  qPage: "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/6lpd0l/@@download/file",
  pageLabel:
    "大阪大学 令和8(2026)年度 前期日程 英語（外国語学部）（入学試験問題・出題の意図）",
  pointsNote:
    "問題冊子に配点は書かれていません。Ⅰ20点・Ⅱ25点・Ⅲ15点・Ⅳ25点・Ⅴ15点の100点満点としたのは、アオハルの目安です。",
  checked:
    "大阪大学は解答例を公表していません。ここにある答えと考え方は大阪大学が公表したものではなく、アオハルが作ったものです。大阪大学が公表しているのは「出題の意図」だけです。さらにⅠ(A)とⅡの英文は著作権の関係で非公開、Ⅴのリスニングは音声が非公開です。そのため、答えを出しているのはⅠ(B)・Ⅲ・Ⅳだけで、ほかは設問の内容と、解くときの考え方だけを載せています。",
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
              "人工知能の利用にともなう電力消費についての雑誌記事の下線部を和訳する",
              10,
              `${E}skill-chobun`,
              "この英文は「著作権の関係により、公開しません。」として、大学の公開ページでも非公開になっています。そのため、ここでは訳を出していません。",
              "大学の「出題の意図」によると、ポイントは三つ。①数量を表す as … as の構文、②因果関係を表す so … that の構文、③現在形の動詞 soar（急上昇する）のニュアンスを訳し分けること。似た形の英文で練習しておくとよい。",
            ),
            a(
              "Ⅰ(B)",
              "19世紀ヴィクトリア朝の英国における社会の急激な変化についての記述の下線部を和訳する",
              10,
              `${E}skill-chobun`,
              "ヴィクトリア朝の時代に生きた人々は、おそらくそれ以前のどの世代にもまして、自分たちをとりまく変わりゆく環境を受け入れていかざるをえなかった。1830年代と1840年代には、前の世紀に始まっていた工業化の過程が加速していた。19世紀半ばのイギリスを主に工業的な社会として描くことには慎重であるべきだが（実際、そう呼ぶにはほど遠かったのだから）、変化の速さはめざましかった。",
              "come to terms with は「（いやなこと・変化を）受け入れる、折り合いをつける」。acceleration は「加速」で、The 1830s and 1840s had seen acceleration … は「時代が〜を目にした」という無生物主語なので、「1830年代と1840年代には〜が加速していた」と日本語らしく訳し替える。While … は逆接で、かっこ内の for it was far from that の for は「というのも〜だから」。語順をそのままにせず、自然な日本語の順にまとめ直すのがこの問題の肝。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅱ",
      theme: "長文読解：希望を持つことが問題を悪化させうるという主張（英文は非公開）",
      minutes: 30,
      blocks: [
        {
          title: "設問(1)〜(6)",
          items: [
            a(
              "Ⅱ",
              "設問(1)〜(6)（本文は著作権の関係で非公開）",
              25,
              `${E}skill-chobun`,
              "設問(1) 筆者が下線部①のように主張する理由を、本文に即してわかりやすく日本語で説明する。／設問(2) 下線部②が意味する内容を、curse と blessing が具体的に指すものを明らかにしながら、本文に即して日本語で説明する。／設問(3) 下線部③の an emotional safety net とは何かを、本文に即して日本語で説明する。／設問(4) 下線部④の This interpretation とは何かを、本文中に示されたパンドラの逸話の解釈に即して説明する。／設問(5) 下線部⑤の意味を日本語で表す。／設問(6) 筆者が下線部⑥のように主張する理由を、本文に即して日本語で説明する。　※英文が非公開のため、答えは出していません。",
              "英文は読めないが、設問の型からこの大問の性格はわかる。「理由を説明」が2問、「指示語・比喩の中身を特定して説明」が3問、「下線部の意味を日本語で表す（和訳）」が1問。いずれも本文の言葉をそのまま並べるのではなく、指示語が何を指すかを自分で特定して、自然な日本語にまとめ直す力が問われる。curse と blessing、an emotional safety net のような比喩は、本文中の言い換え箇所を探してそこから中身を埋めるのが定石。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅲ",
      theme: "自由英作文：人として最も恥ずべき行為とは何か（80語程度）",
      minutes: 15,
      blocks: [
        {
          title: "80語程度の英語で述べる",
          items: [
            a(
              "Ⅲ",
              "人として最も恥ずべき行為とは何だと思うか、そう考える理由とともに80語程度の英語で述べる",
              15,
              `${E}skill-jiyu`,
              "To me, the most shameful act a person can commit is to stay silent when someone weaker is being treated unfairly. Lying or stealing harms others directly, but silence lets harm continue while we keep our own comfort. I think this is shameful because it is a choice we make with full awareness. We see the situation, we understand it, and we decide that our own safety matters more than another person's dignity. That deliberate choice is what I find hardest to forgive.（83語）",
              "答えは一つに決まらない。型を決めておくと速い。①第1文で「最も恥ずべき行為」を一つに絞って言い切る、②第2文でほかの候補と比べて、なぜそれが「最も」なのかを示す、③第3〜4文で理由を一段掘り下げる、④最後に一文でまとめる。抽象語を並べず、具体的な場面が思い浮かぶ書き方にすること。語数は必ず数えて示す。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅳ",
      theme: "和文英訳：伝統的なモノづくりを多様で持続可能なものにする",
      minutes: 25,
      blocks: [
        {
          title: "下線部(1)〜(3)",
          items: [
            a(
              "Ⅳ(1)",
              "「しかし、今の日本では、縦への成長が簡単には望めなくなり…」の下線部を英訳する",
              8,
              `${E}skill-wabun`,
              "In Japan today, however, vertical growth can no longer easily be expected, and people have come to seek peace and healing instead. In a society where diversity and sustainability are now loudly called for, the old model alone may be becoming a little difficult to sustain.",
              "「縦への成長」は文脈上「規模を上へ伸ばす成長」なので vertical growth でよいが、growth in scale と説明的に訳してもよい。「安らぎや癒しを求める」は seek peace and healing。「叫ばれるようになった」は be loudly called for / be widely advocated。逐語訳にこだわらず、英語として自然な主語を選ぶこと。",
            ),
            a(
              "Ⅳ(2)",
              "「だからこそ、儲けることや大きくなることを一番にするのではなく…」の下線部を英訳する",
              9,
              `${E}skill-wabun`,
              "That is precisely why we value not making money or growing large above all else, but rather honoring what does not change: making things with someone who is like family first in our minds, and finding worth in perfecting the same kind of work over and over.",
              "「〜ではなく、むしろ〜」は not A but rather B の対で組み立てる。「変わらないことを尊び」は honoring what does not change。「家族のような誰かのことを一番に思って」は with someone who is like family first in our minds。「極めていく」は perfect / master に over and over を添えると、同じ作業を繰り返すというニュアンスが出る。",
            ),
            a(
              "Ⅳ(3)",
              "「急激に成長し、急激に収益を刈り取り…」の下線部を英訳する",
              8,
              `${E}skill-wabun`,
              "In an age when there is no shortage of products and companies that grow quickly, reap profits quickly, and vanish in no time, we hope that through what we do we can pass on a model of prospering over the long term—small, unhurried and human.",
              "「少なくない」は there is no shortage of … と裏返すと自然。「あっという間になくなってしまう」は vanish in no time。「小さく、急がず、人間らしく」は形容詞を三つ並べてダッシュでそえると、原文のリズムも残る。「お伝えしていく」は pass on / hand down。長い一文なので、関係詞と同格を使って骨組みを先に作ってから肉づけするとよい。",
            ),
          ],
        },
      ],
    },
    {
      no: "Ⅴ",
      theme: "リスニング：蜜蜂と蜂蜜などの製品が人間の暮らしにもたらしてきた影響（音声は非公開）",
      minutes: 30,
      blocks: [
        {
          title: "設問(1)〜(5)",
          items: [
            a(
              "Ⅴ",
              "500語程度の英語を2回聞いて、以下の設問に日本語で答える（音声は非公開）",
              15,
              `${E}skill-listening`,
              "設問(1) 蜜蝋（beeswax）はかつて西洋でどのような用途に使われていたか。言及されているうちの1つを挙げる。／設問(2) 蜜蜂は人間からどのような利益を得てきたとされているか。／設問(3) 毎年、米国では蜜蜂が農業に対してどれほどの経済的貢献をしていると推定されているか。具体的な金額を挙げて答える。／設問(4) 蜜蜂が人間の文化に対してもたらした意外な影響とはどのようなものか。言及されているうちの2つを挙げる。／設問(5) 蜜蜂に関して近年どのようなニュースが報じられ、その結果何が起こったとされているか。　注：colonies＝群生地、pollination＝授粉。　※音声が公開されていないため、答えは出していません。",
              "設問を見ると、聞き取るべき情報の型がはっきりしている。用途を1つ、利益、具体的な金額、意外な影響を2つ、ニュースとその結果。放送前に設問に目を通し、「数字」「複数挙げる箇所」に印をつけておくこと。2回読まれるので、1回目は全体の流れと設問の該当箇所を押さえ、2回目で数字や固有名詞を確定させるのが基本の戦い方。日ごろから500語くらいの平易な英語の音声を、訳さずそのまま英語で理解する練習をしておく。",
            ),
          ],
        },
      ],
    },
  ],
};
