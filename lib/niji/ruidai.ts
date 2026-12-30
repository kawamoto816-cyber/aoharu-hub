// 過去問チャレンジの大問に、大学別模試（アオハルの書き下ろし）の問題を「類題」としてつなぐ。
// 大問ごとに、同じ分野・同じ形式の模試の大問（プールの1節）を1つ選んで RUIDAI_MAP に書く。
// 大問のデータに ruidai（手書きの類題）があれば、そちらを優先する。
// 類題は出題を予想するものではない。過去問の文・数値・設定は使っていない（模試の問題はすべて書き下ろし）。
import { UNIV_EXAMS } from "@/lib/exam/univ";
import type { NijiExam, NijiRuidai } from "./types";

/** 過去問チャレンジの id → { 大問の no → 模試のプールの節の id } */
export const RUIDAI_MAP: Record<string, Record<string, string>> = {
  // ---- 東京大学 ----
  "todai-2026-phy": { "1": "todai-butsuri-1-tatekake-bo", "2": "todai-butsuri-2-rail-condenser", "3": "todai-butsuri-3-kusabi" },
  "todai-2025-phy": { "1": "todai-butsuri-1-bane-2tai", "2": "todai-butsuri-2-yudentai", "3": "todai-butsuri-3-dannetsu" },
  "todai-2026-chem": { "1": "tohoku-kagaku-1-nenryo", "2": "todai-kagaku-2-yokaido", "3": "todai-kagaku-3-ester-c4h8o2" },
  "todai-2025-chem": { "1": "todai-kagaku-1-joki-atsu", "2": "todai-kagaku-2-nidan-tekitei", "3": "todai-kagaku-3-bunri" },
  "todai-2026-bio": { "1": "todai-seibutsu-1-mrna-handaiki", "2": "todai-seibutsu-2-hardy", "3": "todai-seibutsu-3-yudo" },
  "todai-2025-bio": { "1": "todai-seibutsu-1-operon", "2": "todai-seibutsu-2-kumikae", "3": "todai-seibutsu-3-hyoshiki" },
  "todai-2026-earth": { "1": "todai-chigaku-1-kyori-tokyu", "2": "todai-chigaku-2-chikofu", "3": "todai-chigaku-3-chiso" },
  "todai-2025-earth": { "1": "todai-chigaku-1-shosekisei", "2": "todai-chigaku-2-mizu-junkan", "3": "todai-chigaku-3-jishin" },
  "todai-2026-chiri": { "1": "todai-chiri-1-kiko", "2": "todai-chiri-2-4kakoku", "3": "todai-chiri-1-kasen" },
  "todai-2025-chiri": { "1": "todai-chiri-1-kasen", "2": "todai-chiri-2-ricchi", "3": "todai-chiri-3-jinko" },
  "todai-2026-nihonshi": { "1": "todai-nihon-1-sekkan", "2": "todai-nihon-2-shikimoku", "3": "todai-nihon-3-kaikaku", "4": "todai-nihon-4-sengo" },
  "todai-2025-nihonshi": { "1": "todai-nihon-1-kentoshi", "2": "todai-nihon-2-somura", "3": "todai-nihon-3-daimyo", "4": "todai-nihon-4-kenpo" },
  "todai-2026-sekaishi": { "1": "todai-sekai-1-mongol", "2": "todai-sekai-2-chugoku", "3": "todai-sekai-3-kingendai" },
  "todai-2025-sekaishi": { "1": "todai-sekai-1-higashiasia", "2": "todai-sekai-2-islam-teikoku", "3": "todai-sekai-3-chichukai" },
  "todai-2026-math-ri": { "1": "todai-sugaku-ri-1-log-seki", "2": "todai-sugaku-ri-3-chuo", "3": "todai-sugaku-ri-5-kyu-kage", "4": "todai-sugaku-bun-1-sessen", "5": "todai-sugaku-ri-2-1-z", "6": "todai-sugaku-ri-4-nikoukeisu" },
  "todai-2026-math-bun": { "1": "todai-sugaku-bun-1-hobutsusen", "2": "todai-sugaku-bun-2-sankaku-walk", "3": "todai-sugaku-bun-1-zettaichi", "4": "todai-sugaku-bun-1-sessen" },
  "todai-2025-math-ri": { "1": "todai-sugaku-ri-6-cycloid", "2": "todai-sugaku-ri-1-teisekibun-suretsu", "3": "todai-sugaku-bun-4-suisen", "4": "todai-sugaku-ri-4-1-root2", "5": "todai-sugaku-ri-3-omote-renzoku", "6": "todai-sugaku-ri-2-1-z" },
  "todai-2025-math-bun": { "1": "todai-sugaku-bun-1-hobutsusen", "2": "todai-sugaku-bun-4-suisen", "3": "todai-sugaku-bun-2-kotai-hiku", "4": "todai-sugaku-bun-4-koshiten" },
  // ---- 大阪大学 ----
  "handai-2026-phy": { "1": "handai-butsuri-1-shamen-bane", "2": "handai-butsuri-2-rail", "3": "handai-butsuri-3-cycle" },
  "handai-2026-chem": { "1": "handai-kagaku-3-bunri", "2": "handai-kagaku-1-heiko", "3": "handai-kagaku-4-kouzou", "4": "handai-kagaku-4-houkouzoku" },
  "handai-2026-bio": { "1": "kyodai-seibutsu-4-meneki", "2": "kyodai-seibutsu-3-hormone-jikken", "3": "handai-seibutsu-2-jinzo", "4": "handai-seibutsu-1-pcr" },
  "handai-2026-math-ri": { "1": "todai-sugaku-bun-1-sessen", "2": "handai-sr-2-kukan-vector", "3": "handai-sr-4-tan-en", "4": "handai-sr-1-kubun", "5": "handai-sb-2-saidai-me" },
  "handai-2026-math-bun": { "1": "handai-sb-3-kaisa-touhi", "2": "handai-sr-2-kukan-vector", "3": "handai-sb-1-haba1-sekibun" },
  "handai-2026-nihonshi": { "Ⅰ": "handai-nihon-1-ritsuryo-chiho", "Ⅱ": "handai-nihon-2-gokenin", "Ⅲ": "handai-nihon-3-kyoho", "Ⅳ": "handai-nihon-4-joyaku-kaisei" },
  "handai-2026-sekaishi": { "Ⅰ": "handai-sekai-1-yuboku", "Ⅱ": "handai-sekai-1-mongol", "Ⅲ": "handai-sekai-2-kaiiki" },
  "handai-2026-sekaishi-gaikokugo": { "Ⅰ": "handai-sekai-1-yuboku", "Ⅱ": "handai-sekai-1-mongol", "Ⅲ": "handai-sekai-3-sengo-ajia" },
  "handai-2026-chiri": { "Ⅰ": "handai-chiri-1-jinko", "Ⅱ": "handai-chiri-2-chikei" },
  // ---- 京都大学 ----
  "kyoto-2026-phy": { "Ⅱ": "kyodai-butsuri-2-kaiten-enban", "Ⅲ": "kyodai-butsuri-3-piston-shindo" },
  "kyoto-2026-chem": { "Ⅰ": "kyodai-kagaku-3-denkibunkai", "Ⅱ": "kyodai-kagaku-2-kaihei", "Ⅲ": "kyodai-kagaku-4-donyubun", "Ⅳ": "kyodai-kagaku-4-kobunshi" },
  "kyoto-2026-bio": { "Ⅰ": "kyodai-seibutsu-1-saibo-kozo", "Ⅱ": "kyodai-seibutsu-2-fukusei", "Ⅲ": "kyodai-seibutsu-3-hormone-jikken", "Ⅳ": "tohoku-seibutsu-3-keito" },
  "kyoto-2026-earth": { "Ⅰ": "kyodai-chigaku-1-renseihoshi", "Ⅱ": "kyodai-chigaku-2-chijiki", "Ⅲ": "kyodai-chigaku-3-chikaku", "Ⅳ": "kyodai-chigaku-4-kobutsu" },
  "kyoto-2026-math-ri": { "1": "kyodai-sri-3-kaisu", "2": "kyodai-sbun-3-tetra", "3": "kyodai-sri-5-nikou", "4": "kyodai-sbun-3-suishin", "5": "kyodai-sri-4-sinkaiten", "6": "kyodai-sbun-2-saidai" },
  "kyoto-2026-math-bun": { "1": "kyodai-sbun-4-hosen", "2": "kyodai-sbun-3-tetra", "3": "kyodai-sbun-1-gcd", "4": "kyodai-sbun-5-zenka", "5": "kyodai-sbun-2-saidai" },
  "kyoto-2026-nihonshi": { "Ⅰ": "kyodai-nihon-1-chusei", "Ⅱ": "kyodai-nihon-2-kahei", "Ⅲ": "kyodai-nihon-3-kaikaku", "Ⅳ": "kyodai-nihon-4-chusei" },
  "kyoto-2026-sekaishi": { "Ⅰ": "kyodai-sekai-1-shinmatsu", "Ⅱ": "kyodai-sekai-2-hoppo", "Ⅲ": "kyodai-sekai-3-toitsu", "Ⅳ": "kyodai-sekai-4-kodai" },
  "kyoto-2026-chiri": { "Ⅰ": "kyodai-chiri-4-minami-ajia", "Ⅱ": "todai-chiri-1-kiko", "Ⅲ": "kyodai-chiri-2-kaigan-hyoga", "Ⅳ": "kyodai-chiri-3-toshi-rekishi", "Ⅴ": "kyodai-chiri-1-chikeizu" },
  // ---- 一橋大学 ----
  "hitotsubashi-2026-math": { "1": "hitotsu-math-1-futei", "2": "hitotsu-math-1-keta", "3": "hitotsu-math-3-sanji", "4": "hitotsu-math-4-heimen", "5": "hitotsu-math-5-heya" },
  "hitotsubashi-2026-nihonshi": { "Ⅰ": "hit-nihon-1-sou", "Ⅱ": "hit-nihon-2-kyoko", "Ⅲ": "hit-nihon-3-kodo" },
  "hitotsubashi-2026-sekaishi": { "Ⅰ": "hit-sekai-1-kaikaku", "Ⅱ": "todai-sekai-1-reisen", "Ⅲ": "hit-nihon-3-kodo" },
  "hitotsubashi-2026-chiri": { "Ⅰ": "hitotsubashi-chiri-1-kanko", "Ⅱ": "kyodai-chiri-4-minami-ajia", "Ⅲ": "hitotsubashi-chiri-3-kokka" },
  "hitotsubashi-2026-sogo": { "1": "hitotsubashi-sogo-1-kyodai", "2": "hitotsubashi-sogo-2-app", "3": "hitotsubashi-sogo-3-nim" },
  // ---- 名古屋大学 ----
  "nagoya-2025-math-ri": { "1": "tohoku-sr-6-catenary", "2": "kagakudai-sri-3-sosu-wa", "3": "kyodai-sri-6-entyu", "4": "tohoku-sr-4-furinaoshi" },
  "nagoya-2025-math-bun": { "1": "nagoya-sb-1-kaito-keisu", "2": "nagoya-sb-3-yakusu-sowa", "3": "nagoya-sb-2-saikoro-daisho" },
  "nagoya-2025-phy": { "Ⅰ": "hokudai-butsuri-1-shamen-masatsu", "Ⅱ": "kyushu-butsuri-2-jiba-enundo", "Ⅲ": "hokudai-butsuri-3-dannetsu" },
  "nagoya-2025-chem": { "Ⅰ": "kobe-kagaku-1-denri", "Ⅱ": "kyushu-kagaku-1-kessho", "Ⅲ": "hokudai-kagaku-3-alcohol" },
  "nagoya-2025-bio": { "Ⅰ": "handai-seibutsu-1-pcr", "Ⅱ": "kyushu-seibutsu-2-hassei", "Ⅲ": "kyodai-seibutsu-3-hormone-jikken" },
  "nagoya-2025-earth": { "Ⅰ": "hokudai-chigaku-3-chikyu-rekishi", "Ⅱ": "tohoku-chigaku-1-hyosho", "Ⅲ": "nagoya-chigaku-2-mizu-junkan", "Ⅳ": "kyushu-chigaku-3-taiyokei" },
  "nagoya-2025-eigo": { "Ⅲ": "nagoya-en-t-abroad", "Ⅳ": "nagoya-en-d-news" },
  "nagoya-2025-kokugo": { "二": "kdk-yumi", "三": "tdk-3-kashi" },
  "nagoya-2025-nihonshi": { "Ⅰ": "nagoya-nihonshi-1-t-nisshin", "Ⅱ": "kyushu-nihonshi-1-kentoshi", "Ⅲ": "kyodai-nihon-3-muromachi", "Ⅳ": "hokudai-nihonshi-2-matsumae", "Ⅴ": "nagoya-nihonshi-4-taisho-democracy" },
  "nagoya-2025-sekaishi": { "Ⅰ": "handai-sekai-3-shinmatsu", "Ⅱ": "kyodai-sekai-3-rome", "Ⅲ": "handai-sekai-1-yuboku", "Ⅳ": "hit-sekai-1-toshi" },
  "nagoya-2025-chiri": { "Ⅰ": "nagoya-chiri-1-kiko-hikaku", "Ⅱ": "kyushu-chiri-2-shigen-boeki", "Ⅲ": "nagoya-chiri-3-energy" },
  "nagoya-2026-math-ri": { "1": "nagoya-sri-1-sessen-menseki", "2": "hitotsu-math-4-heimen", "3": "nagoya-sb-3-yakusu-sowa", "4": "kyodai-sbun-5-zenka" },
  "nagoya-2026-math-bun": { "1": "nagoya-sb-1-kaito-keisu", "2": "nagoya-sb-3-yakusu-sowa", "3": "kyodai-sbun-5-zenka" },
  "nagoya-2026-phy": { "Ⅰ": "nagoya-butsuri-1-daisha-shaho", "Ⅱ": "nagoya-butsuri-2-rc-juden", "Ⅲ": "nagoya-butsuri-3-kichu-kyomei" },
  "nagoya-2026-chem": { "Ⅰ": "nagoya-kagaku-1-heiko-ammonia", "Ⅱ": "nagoya-kagaku-2-yokaido-seki", "Ⅲ": "nagoya-kagaku-3-ester-kozo" },
  "nagoya-2026-bio": { "Ⅰ": "nagoya-seibutsu-2-idenshi-hatsugen", "Ⅱ": "nagoya-seibutsu-1-kouso-sokudo", "Ⅲ": "nagoya-seibutsu-1-kogosei-sokutei" },
  "nagoya-2026-earth": { "Ⅰ": "nagoya-chigaku-1-nihon-rekishi", "Ⅱ": "nagoya-chigaku-1-katsudanso", "Ⅲ": "nagoya-chigaku-2-mizu-junkan", "Ⅳ": "nagoya-chigaku-2-netsushushi" },
  "nagoya-2026-nihonshi": { "Ⅰ": "hit-nihon-2-joyaku", "Ⅲ": "nagoya-nihonshi-2-ritsuryo-kokushi", "Ⅳ": "hit-nihon-1-sou", "Ⅴ": "nagoya-nihonshi-1-kaikoku-joyaku" },
  "nagoya-2026-sekaishi": { "Ⅰ": "nagoya-sekaishi-1-daiichiji-taisen", "Ⅱ": "nagoya-sekaishi-2-roma-teikoku", "Ⅲ": "nagoya-sekaishi-3-tou-tochi", "Ⅳ": "nagoya-sekaishi-3-minshin" },
  "nagoya-2026-chiri": { "Ⅰ": "nagoya-chiri-1-senjochi", "Ⅱ": "nagoya-chiri-3-nogyo", "Ⅲ": "nagoya-chiri-2-toshi-mondai" },
  "nagoya-2026-kokugo": { "二": "tdk-2-wakamurasaki", "三": "ngk-3-hotei" },
  "nagoya-2026-eigo": { "Ⅲ": "nagoya-en-t-concert", "Ⅳ": "nagoya-en-d-bicycle" },
  // ---- 九州大学 ----
  // ---- 東北大学 ----
  "tohoku-2026-math-ri": { "1": "tohoku-sb-2-chokko-sessen", "2": "kyodai-sbun-1-sosu", "3": "tohoku-sr-1-bunsu-sankaku", "4": "tohoku-sr-4-me-no-sa", "5": "tohoku-sr-6-catenary", "6": "tohoku-sr-3-kyu-heimen" },
  "tohoku-2026-math-bun": { "1": "tohoku-sb-2-chokko-sessen", "2": "kyodai-sbun-1-sosu", "3": "nagoya-sb-3-naiseki-en", "4": "tohoku-sb-2-fukusessen" },
  "tohoku-2026-phy": { "1": "handai-butsuri-1-shototsu", "2": "kyushu-butsuri-2-jiba-enundo", "3": "tohoku-butsuri-3-kusabi" },
  "tohoku-2026-chem": { "1": "handai-kagaku-1-heiko", "2": "tohoku-kagaku-1-nenryo", "3": "tohoku-kagaku-3-ester" },
  "tohoku-2026-kokugo": { "四": "tdk-3-kanpo" },
  "tohoku-2026-eigo": { "Ⅲ": "tohoku-en-cv-ai" },
  "kyushu-2025-math-ri": { "1": "tohoku-sr-3-chokusen-kyori", "3": "kyodai-sbun-1-sosu", "4": "hokudai-sb-2-naisetsu-shikaku", "5": "tohoku-sb-3-saikoro-hoteishiki" },
  "kyushu-2025-math-bun": { "1": "tohoku-sb-2-fukusessen", "2": "nagoya-sb-3-naiseki-en", "3": "kyodai-sbun-1-sosu", "4": "tohoku-sb-3-saikoro-hoteishiki" },
  "kyushu-2025-phy": { "1": "handai-butsuri-1-shototsu", "2": "kyushu-butsuri-2-jiba-enundo", "3": "handai-butsuri-3-cycle" },
  "kyushu-2025-chem": { "1": "kyushu-kagaku-1-kessho", "2": "tohoku-kagaku-1-nenryo", "3": "nagoya-kagaku-2-ammonia-seiho", "4": "hokudai-kagaku-3-alcohol", "5": "kyushu-kagaku-3-tourui" },
  "kyushu-2025-earth": { "1": "kyodai-chigaku-2-taiyo", "2": "kyodai-chigaku-4-kobutsu", "3": "todai-chigaku-2-mizu-junkan", "4": "todai-chigaku-2-chikofu", "5": "nagoya-chigaku-2-netsushushi" },
  "kyushu-2025-eigo": { "4": "kyushu-en-es-school", "5": "nagoya-en-d-news" },
  "kyushu-2025-kokugo": { "三": "kyk-kiritsubo", "四": "kyk-kiyu" },
  "kyushu-2025-chiri": { "1": "kyodai-chiri-1-chikeizu", "2": "kyushu-chiri-2-shigen-boeki" },
  "kyushu-2025-nihonshi": { "1": "kyushu-nihonshi-1-kentoshi", "2": "kyushu-nihonshi-3-yotsu-no-kuchi", "4": "hit-nihon-2-kyoko" },
  "kyushu-2025-sekaishi": { "1": "handai-sekai-2-kaiiki", "2": "hit-sekai-1-kaikaku" },
  "kyushu-2026-math-ri": { "1": "kyushu-sr-3-junen", "2": "kyodai-sri-5-joukowski", "3": "hitotsu-math-5-zenka", "5": "kyushu-sr-2-totsu-sekibun" },
  "kyushu-2026-math-bun": { "1": "kyushu-sb-1-max-min-a", "2": "kyushu-sr-4-naiseki-min", "4": "hitotsu-math-5-zenka" },
  "kyushu-2026-phy": { "2": "kyushu-butsuri-2-jikoyudo", "3": "kyushu-butsuri-3-hakumaku" },
  "kyushu-2026-chem": { "1": "kyushu-kagaku-1-kihaku-yoeki", "2": "kyushu-kagaku-2-kansho", "3": "kyushu-kagaku-1-kessho", "4": "nagoya-kagaku-3-ester-kozo", "5": "kyushu-kagaku-3-amino" },
  "kyushu-2026-bio": { "1": "kyushu-seibutsu-1-saibomaku", "2": "kyushu-seibutsu-3-kettochi", "3": "kyushu-seibutsu-2-hassei", "4": "kyushu-seibutsu-2-fukusei" },
  "kyushu-2026-earth": { "1": "kyushu-chigaku-1-hendo", "3": "kyushu-chigaku-2-taifu", "4": "kyushu-chigaku-3-kosei" },
  "kyushu-2026-chiri": { "1": "kyushu-chiri-3-kotsu", "2": "kyushu-chiri-2-shigen-boeki" },
  "kyushu-2026-nihonshi": { "1": "kyushu-nihonshi-1-sekkan", "2": "kyushu-nihonshi-2-moko", "3": "kyushu-nihonshi-3-yotsu-no-kuchi" },
  "kyushu-2026-sekaishi": { "1": "kyushu-sekaishi-2-daikokai", "3": "kyushu-sekaishi-3-sou" },
  "kyushu-2026-kokugo": { "三": "kyk-kiritsubo", "四": "kyk-kiyu" },
  "kyushu-2026-eigo": { "4": "kyushu-en-es-school" },
  // ---- 国語・英語 ----
  "todai-2026-kokugo-bun": { "一": "tdk-1-shinrai", "二": "tdk-2-wakamurasaki", "三": "tdk-3-kasei", "四": "tdk-4-tokei" },
  "todai-2026-kokugo-ri": { "一": "tdkr-1-hakaru", "二": "tdkr-2-kikui", "三": "tdkr-3-dasoku" },
  "todai-2025-kokugo-bun": { "二": "tdk-2-kagero", "三": "tdk-3-kanpo", "四": "tdk-4-furuhon" },
  "todai-2025-kokugo-ri": { "二": "tdkr-2-azuma", "三": "tdkr-3-saiou" },
  "handai-2026-kokugo-bun": { "Ⅰ": "hdk-kata", "Ⅱ": "hdk-tokei", "Ⅲ": "hdk-tsutsui", "Ⅳ": "hdk-shimen" },
  "handai-2026-kokugo-ri": { "Ⅰ": "hkh-toukei", "Ⅱ": "hkh-tokumei", "Ⅲ": "hkh-tsurezure" },
  "handai-2026-eigo": { "Ⅰ": "handai-en-jt-photo", "Ⅱ": "handai-en-lr-quiet", "Ⅲ": "handai-en-es-study", "Ⅳ": "handai-en-tr-reading" },
  "handai-2026-eigo-gaikokugo": { "Ⅰ": "handai-eng-f-jt-map", "Ⅱ": "handai-eng-f-lr-names", "Ⅲ": "handai-eng-f-es-news", "Ⅳ": "handai-eng-f-tr-ichiba" },
  "kyoto-2026-kokugo-bun": { "一": "kyk-tsukurou", "二": "kyk-mohou", "三": "kyk-obasute" },
  "kyoto-2026-kokugo-ri": { "一": "kyk-kurasa", "二": "kyk-wakaru", "三": "kyk-tadanori" },
  "kyoto-2026-eigo": { "Ⅰ": "kyodai-en-lucky-accident", "Ⅱ": "kyodai-en-translation", "Ⅲ": "kyodai-en-tr-travel", "Ⅳ": "kyodai-en-es-university" },
};

const SECTIONS = new Map(UNIV_EXAMS.flatMap((x) => x.pool.map((p) => [p.section.id ?? "", { exam: x, sec: p.section }] as const)));

/** 模試の答えを、解答例の行にする */
function answerText(q: object): string {
  const a = (q as { answer?: unknown }).answer as { kind?: string; model?: string; answer?: string[]; accept?: string[]; choices?: string[]; correct?: number | number[] } | undefined;
  if (!a) return "";
  if (a.kind === "term" && a.accept?.length) return a.accept[0];
  if (a.kind === "written" && a.model) return a.model;
  if (a.kind === "num" && a.answer) return a.answer.join("、");
  if (a.kind === "choice" && a.choices && a.correct !== undefined) {
    const cs = Array.isArray(a.correct) ? a.correct : [a.correct];
    return cs.map((i) => a.choices![i]).join("、");
  }
  return "";
}

/** 模試の節を、過去問チャレンジの類題の形にする */
export function ruidaiFromSection(secId: string, daimonNo: string): NijiRuidai | undefined {
  const hit = SECTIONS.get(secId);
  if (!hit) return undefined;
  const { exam, sec } = hit;
  const body: string[] = [];
  for (const m of sec.material ?? []) {
    if (m.kind === "text" || m.kind === "passage") body.push(...m.body.split("\n"));
    else if (m.kind === "table") body.push(`【${m.caption}】`, m.head.join("｜"), ...m.rows.map((r) => r.join("｜")));
  }
  const answer: string[] = [];
  sec.questions.forEach((q, i) => {
    const label = `問${i + 1}`;
    const p = (q as { prompt?: string }).prompt ?? "";
    body.push(`${label}　${p}`);
    const t = answerText(q);
    if (t) answer.push(...t.split("\n").map((l, k) => (k === 0 ? `${label}　${l}` : l)));
  });
  const uniq = (xs: string[]) => {
    const seen = new Set<string>();
    return xs.filter((l) => l.trim() !== "" && !seen.has(l) && (seen.add(l), true));
  };
  return {
    title: sec.title.replace(/^第.問　/, ""),
    lead: `問題${daimonNo}と同じ分野の練習問題です。大学別模試「${exam.univ}型 ${exam.kamoku}」のためにアオハルが書き下ろした問題で、過去問の文や数値は使っていません。出題を予想するものではありません。`,
    body: uniq(body),
    answer: uniq(answer),
  };
}

/** 類題のない大問に、RUIDAI_MAP の類題をつけた NijiExam を返す（サーバーで使う） */
export function withRuidai(e: NijiExam): NijiExam {
  const m = RUIDAI_MAP[e.id];
  if (!m) return e;
  return {
    ...e,
    daimon: e.daimon.map((d) => {
      if (d.ruidai || !m[d.no]) return d;
      const r = ruidaiFromSection(m[d.no], d.no);
      return r ? { ...d, ruidai: r } : d;
    }),
  };
}
