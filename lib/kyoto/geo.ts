// 京都観光の技法「ここへ行く」（方角と距離の案内）で使う、寺社のおおよその位置（緯度・経度）。
// 出どころ：Wikimedia Commons のカテゴリについている座標（Wikidata 由来）。2026-12-04 に取得。
//   src: "cat" = その寺社（または境内の建物）のカテゴリの座標 ／ "photo" = その寺社で撮られた写真の撮影位置（境内のどこか。数十メートルずれることがある）
// 座標が確かめられなかった寺社（化野念仏寺・永観堂・法輪寺・今宮神社・常寂光寺・吉田神社・長建寺・八大神社・霊雲院・両足院・厭離庵・檀王法林寺・京都ゑびす神社・因幡堂・北白川天神宮・滝口寺・玄武神社・上品蓮台寺・久我神社・月読神社・金蔵寺・三鈷寺・法界寺・折上稲荷神社・護浄院・天寧寺・本圀寺・雲林院・長講堂・妙顕寺・乙訓寺・瑞光寺・向日神社・楊谷寺・欣浄寺・願徳寺・浄瑠璃寺・岩船寺・宇治神社・海住山寺・禅定寺・蟹満寺・観音寺（京田辺）・寿宝寺・神童寺・宝積寺・離宮八幡宮・涌出宮・安楽寿院・正法寺（八幡）・飛行神社・善法律寺・神應寺・正法寺（大原野）・勝龍寺・単伝庵・相槌神社・愛宕念仏寺・笠置寺・現光寺・長峰八幡宮・勝竜寺城・恭仁宮跡・閑院宮邸跡・近衛邸跡・猿ヶ辻・縣井・出水の小川・中山邸跡・清水谷家の椋・西園寺邸跡・土御門第跡・枇杷殿跡・桜町・凝華洞跡・九條邸跡・学習院発祥の地・博覧会場跡・京都御所・仙洞御所）は入れていない。入れていない寺社では「ここへ行く」を出さない。
// 案内は「方角と距離」だけで、道順は出さない。到着の判定は ARRIVE_M メートル以内。

export type KyotoGeo = { lat: number; lng: number; src: "cat" | "photo" };

export const ARRIVE_M = 120;

export const KYOTO_GEO: Record<string, KyotoGeo> = {
  bishamondo: { lat: 35.00161, lng: 135.81886, src: "cat" },
  byodoin: { lat: 34.88928, lng: 135.80765, src: "cat" },
  chionin: { lat: 35.00521, lng: 135.7834, src: "cat" },
  chishakuin: { lat: 34.9881, lng: 135.7764, src: "cat" },
  daigoji: { lat: 34.95111, lng: 135.81944, src: "cat" },
  daikakuji: { lat: 35.02824, lng: 135.67774, src: "cat" },
  daitokuji: { lat: 35.04389, lng: 135.74611, src: "cat" },
  enkoji: { lat: 35.04509, lng: 135.79704, src: "cat" },
  enryakuji: { lat: 35.07056, lng: 135.84111, src: "cat" },
  fushimiinari: { lat: 34.96737, lng: 135.77333, src: "photo" },
  genkoan: { lat: 35.05481, lng: 135.73172, src: "cat" },
  ginkakuji: { lat: 35.02667, lng: 135.79833, src: "cat" },
  gioji: { lat: 35.02339, lng: 135.66675, src: "cat" },
  gokonomiya: { lat: 34.93448, lng: 135.7675, src: "cat" },
  goojinja: { lat: 35.02194, lng: 135.765, src: "cat" },
  heianjingu: { lat: 35.01667, lng: 135.78222, src: "cat" },
  higashihonganji: { lat: 34.99081, lng: 135.75844, src: "cat" },
  hirano: { lat: 35.0326, lng: 135.73223, src: "photo" },
  hokongoin: { lat: 35.01916, lng: 135.71594, src: "cat" },
  honenin: { lat: 35.02397, lng: 135.79742, src: "cat" },
  honnoji: { lat: 35.01029, lng: 135.76828, src: "cat" },
  iwashimizu: { lat: 34.87949, lng: 135.7, src: "cat" },
  jakkoin: { lat: 35.1241, lng: 135.82104, src: "cat" },
  jingoji: { lat: 35.05502, lng: 135.67087, src: "cat" },
  joshoji: { lat: 35.05544, lng: 135.73286, src: "cat" },
  daihoonji: { lat: 35.0319, lng: 135.7399, src: "cat" },
  jissoin: { lat: 35.07889, lng: 135.78139, src: "cat" },
  injoji: { lat: 35.03503, lng: 135.74036, src: "cat" },
  rengeji: { lat: 35.06406, lng: 135.79997, src: "cat" },
  honpoji: { lat: 35.035, lng: 135.75217, src: "cat" },
  uhoin: { lat: 35.03225, lng: 135.74642, src: "cat" },
  entsuji: { lat: 35.0645, lng: 135.76894, src: "cat" },
  nashinoki: { lat: 35.025, lng: 135.76736, src: "cat" },
  reikanji: { lat: 35.0206, lng: 135.79656, src: "cat" },
  shogunzuka: { lat: 35.00208, lng: 135.78694, src: "cat" },
  shimogoryo: { lat: 35.01694, lng: 135.76778, src: "cat" },
  jizoin: { lat: 34.99042, lng: 135.686, src: "cat" },
  nishikitenmangu: { lat: 35.00502, lng: 135.76739, src: "cat" },
  koshoji: { lat: 34.8901, lng: 135.813, src: "cat" },
  rurikoin: { lat: 35.06333, lng: 135.80861, src: "cat" },
  ikkyuji: { lat: 34.82103, lng: 135.75756, src: "cat" },
  honmanji: { lat: 35.03225, lng: 135.76767, src: "cat" },
  yukijinja: { lat: 35.11608, lng: 135.77142, src: "cat" },
  hoonji: { lat: 35.03314, lng: 135.75303, src: "cat" },
  konkaikomyoji: { lat: 35.01964, lng: 135.78803, src: "cat" },
  shiraminejingu: { lat: 35.0303, lng: 135.753, src: "cat" },
  chorakuji: { lat: 35.00258, lng: 135.78347, src: "cat" },
  fujinomori: { lat: 34.95136, lng: 135.77169, src: "cat" },
  awatajinja: { lat: 35.00822, lng: 135.78542, src: "cat" },
  koshindo: { lat: 34.99838, lng: 135.77874, src: "cat" },
  okazakijinja: { lat: 35.01742, lng: 135.78878, src: "cat" },
  nyakuoji: { lat: 35.01569, lng: 135.79631, src: "cat" },
  kumanojinja: { lat: 35.01768, lng: 135.77806, src: "cat" },
  imakumano: { lat: 34.98461, lng: 135.77367, src: "cat" },
  shogoin: { lat: 35.01916, lng: 135.78028, src: "cat" },
  otoyo: { lat: 35.01831, lng: 135.79633, src: "cat" },
  anrakuji: { lat: 35.02164, lng: 135.79653, src: "cat" },
  sugajinja: { lat: 35.01826, lng: 135.78136, src: "cat" },
  konchiin: { lat: 35.01028, lng: 135.79043, src: "cat" },
  hokanji: { lat: 34.99855, lng: 135.77924, src: "cat" },
  tanukidani: { lat: 35.04107, lng: 135.80233, src: "cat" },
  rokusonno: { lat: 34.98462, lng: 135.74495, src: "cat" },
  imahie: { lat: 34.98889, lng: 135.77778, src: "cat" },
  hojuji: { lat: 34.98763, lng: 135.77273, src: "cat" },
  imakumanokannon: { lat: 34.97971, lng: 135.78084, src: "cat" },
  sokujoin: { lat: 34.98164, lng: 135.77731, src: "cat" },
  kaikoji: { lat: 34.98083, lng: 135.77811, src: "cat" },
  unryuin: { lat: 34.97722, lng: 135.78028, src: "photo" },
  hotoji: { lat: 34.9635, lng: 135.77529, src: "cat" },
  raigoin: { lat: 34.979, lng: 135.78067, src: "cat" },
  hosenin: { lat: 35.12135, lng: 135.83401, src: "cat" },
  kotoin: { lat: 35.04306, lng: 135.74333, src: "cat" },
  tojiin: { lat: 35.03155, lng: 135.72347, src: "cat" },
  taizoin: { lat: 35.02222, lng: 135.71944, src: "cat" },
  daisenin: { lat: 35.04457, lng: 135.74595, src: "cat" },
  zuihoin: { lat: 35.04215, lng: 135.74539, src: "cat" },
  ryogenin: { lat: 35.04209, lng: 135.74609, src: "cat" },
  keishunin: { lat: 35.02485, lng: 135.72243, src: "cat" },
  hoshunin: { lat: 35.04528, lng: 135.74508, src: "cat" },
  tenjuan: { lat: 35.01064, lng: 135.79225, src: "cat" },
  nanzenin: { lat: 35.0103, lng: 135.79387, src: "cat" },
  fundain: { lat: 34.9763, lng: 135.77208, src: "cat" },
  shunkoin: { lat: 35.024, lng: 135.719, src: "cat" },
  entokuin: { lat: 35.00058, lng: 135.77939, src: "cat" },
  otajinja: { lat: 35.06001, lng: 135.75839, src: "cat" },
  shodenji: { lat: 35.06236, lng: 135.73689, src: "cat" },
  torinin: { lat: 35.0229, lng: 135.722, src: "cat" },
  yogenin: { lat: 34.98786, lng: 135.77364, src: "cat" },
  hokyoin: { lat: 35.02247, lng: 135.67358, src: "cat" },
  hokyoji: { lat: 35.03404, lng: 135.75274, src: "cat" },
  myorenji: { lat: 35.034583, lng: 135.749944, src: "cat" },
  daishogun: { lat: 35.02666667, lng: 135.73394444, src: "cat" },
  hiraoka: { lat: 35.041, lng: 135.687694, src: "cat" },
  ryuhonji: { lat: 35.02483333, lng: 135.73852778, src: "cat" },
  kodo: { lat: 35.0163, lng: 135.767761, src: "cat" },
  himukai: { lat: 35.006252, lng: 135.795118, src: "cat" },
  seiganji: { lat: 35.00736111, lng: 135.76772222, src: "cat" },
  waratenjin: { lat: 35.03638889, lng: 135.73152778, src: "cat" },
  saiinkasuga: { lat: 35.005, lng: 135.72944444, src: "cat" },
  honryuji: { lat: 35.03175, lng: 135.7465, src: "cat" },
  saimyoji: { lat: 35.05721389, lng: 135.67496944, src: "cat" },
  jinkoin: { lat: 35.06030556, lng: 135.74363889, src: "cat" },
  hogonin: { lat: 35.01478333, lng: 135.67370833, src: "cat" },
  mikami: { lat: 35.017569, lng: 135.669967, src: "photo" },
  jishu: { lat: 34.995239, lng: 135.785144, src: "cat" },
  shorinin: { lat: 35.121222, lng: 135.834528, src: "cat" },
  jikishian: { lat: 35.0335, lng: 135.677028, src: "cat" },
  eshinin: { lat: 34.890766, lng: 135.812332, src: "cat" },
  jikkoin: { lat: 35.12058333, lng: 135.83413889, src: "cat" },
  saginomori: { lat: 35.04956389, lng: 135.798525, src: "cat" },
  miyakehachiman: { lat: 35.06836111, lng: 135.79408333, src: "cat" },
  myomanji: { lat: 35.06733333, lng: 135.77497222, src: "cat" },
  kenkun: { lat: 35.03638917, lng: 135.74277778, src: "photo" },
  shugakuin: { lat: 35.053283, lng: 135.801391, src: "photo" },
  shojiji: { lat: 34.958839, lng: 135.65448, src: "photo" },
  jurinji: { lat: 34.94429444, lng: 135.65701944, src: "photo" },
  jojuji: { lat: 34.996113, lng: 135.678663, src: "photo" },
  daihikaku: { lat: 35.01583333, lng: 135.66555556, src: "photo" },
  gangyoji: { lat: 34.98828028, lng: 135.8009175, src: "photo" },
  kisshoin: { lat: 34.97344028, lng: 135.73520639, src: "photo" },
  rozanji: { lat: 35.0245778, lng: 135.7653415, src: "photo" },
  bukkoji: { lat: 35.00063889, lng: 135.76244444, src: "photo" },
  anshoji: { lat: 34.995716, lng: 135.8131741, src: "photo" },
  shojokein: { lat: 35.025154, lng: 135.768707, src: "photo" },
  kadode: { lat: 35.03042, lng: 135.746799, src: "photo" },
  suika: { lat: 35.03625, lng: 135.751917, src: "cat" },
  shinsenen: { lat: 35.011508, lng: 135.748259, src: "photo" },
  hokoji: { lat: 34.992106, lng: 135.772064, src: "cat" },
  sekihoji: { lat: 34.964911, lng: 135.774871, src: "photo" },
  jonangu: { lat: 34.95056, lng: 135.74674, src: "cat" },
  kajuji: { lat: 34.96121, lng: 135.80756, src: "cat" },
  kamigamo: { lat: 35.06051, lng: 135.75275, src: "cat" },
  kamigoryo: { lat: 35.03653, lng: 135.76168, src: "cat" },
  kegonji: { lat: 34.99363, lng: 135.68486, src: "cat" },
  kenninji: { lat: 35.00099, lng: 135.77366, src: "cat" },
  kifune: { lat: 35.12173, lng: 135.76299, src: "cat" },
  kinkakuji: { lat: 35.0395, lng: 135.7285, src: "cat" },
  kitanotenmangu: { lat: 35.03101, lng: 135.7351, src: "photo" },
  kiyomizudera: { lat: 34.99483, lng: 135.785, src: "cat" },
  kodaiji: { lat: 35.00076, lng: 135.78111, src: "cat" },
  koetsuji: { lat: 35.05339, lng: 135.73035, src: "cat" },
  komyoji: { lat: 34.93847, lng: 135.67519, src: "cat" },
  koryuji: { lat: 35.01434, lng: 135.70738, src: "photo" },
  kozanji: { lat: 35.06014, lng: 135.67856, src: "cat" },
  kuramadera: { lat: 35.11806, lng: 135.77074, src: "cat" },
  kurumazaki: { lat: 35.01583, lng: 135.68917, src: "cat" },
  manpukuji: { lat: 34.91389, lng: 135.8075, src: "cat" },
  manshuin: { lat: 35.04882, lng: 135.80306, src: "cat" },
  matsunoo: { lat: 34.99997, lng: 135.68501, src: "cat" },
  mibudera: { lat: 35.0016, lng: 135.74334, src: "cat" },
  mimurotoji: { lat: 34.90048, lng: 135.81919, src: "photo" },
  myohoin: { lat: 34.99036, lng: 135.77561, src: "cat" },
  myoshinji: { lat: 35.02317, lng: 135.72018, src: "cat" },
  nagaokatenmangu: { lat: 34.92283, lng: 135.68633, src: "cat" },
  nanzenji: { lat: 35.01111, lng: 135.79417, src: "cat" },
  nijojo: { lat: 35.01351, lng: 135.7497, src: "cat" },
  ninnaji: { lat: 35.03111, lng: 135.71389, src: "cat" },
  nishihonganji: { lat: 34.99141, lng: 135.7517, src: "cat" },
  nisonin: { lat: 35.0212, lng: 135.668, src: "cat" },
  nonomiya: { lat: 35.01778, lng: 135.67417, src: "cat" },
  oharano: { lat: 34.96028, lng: 135.65611, src: "cat" },
  rokkakudo: { lat: 35.00722, lng: 135.76028, src: "cat" },
  rokudochinnoji: { lat: 34.99845, lng: 135.77522, src: "cat" },
  rokuharamitsuji: { lat: 34.99711, lng: 135.77333, src: "cat" },
  rokuoin: { lat: 35.01667, lng: 135.68444, src: "cat" },
  ryoanji: { lat: 35.03444, lng: 135.71833, src: "cat" },
  saihoji: { lat: 34.9925, lng: 135.68417, src: "cat" },
  sanjusangendo: { lat: 34.98682, lng: 135.77243, src: "photo" },
  sanzenin: { lat: 35.11972, lng: 135.83444, src: "cat" },
  seimei: { lat: 35.02775, lng: 135.75103, src: "cat" },
  seiryoji: { lat: 35.02349, lng: 135.67429, src: "cat" },
  sekizanzenin: { lat: 35.05586, lng: 135.80133, src: "cat" },
  sennyuji: { lat: 34.97806, lng: 135.78056, src: "cat" },
  shimogamo: { lat: 35.03907, lng: 135.77301, src: "cat" },
  shinnyodo: { lat: 35.02189, lng: 135.79042, src: "cat" },
  shisendo: { lat: 35.04374, lng: 135.79624, src: "cat" },
  shokokuji: { lat: 35.03306, lng: 135.76235, src: "cat" },
  shorenin: { lat: 35.00731, lng: 135.7832, src: "cat" },
  tenryuji: { lat: 35.01575, lng: 135.674, src: "photo" },
  tofukuji: { lat: 34.97571, lng: 135.77368, src: "cat" },
  toji: { lat: 34.98032, lng: 135.7476, src: "cat" },
  toyokuni: { lat: 34.9914, lng: 135.773, src: "cat" },
  ujigami: { lat: 34.89207, lng: 135.8114, src: "cat" },
  umenomiya: { lat: 35.00407, lng: 135.69489, src: "cat" },
  yasaka: { lat: 35.00364, lng: 135.77853, src: "cat" },
  yasuikonpira: { lat: 34.99992, lng: 135.77578, src: "cat" },
  yoshiminedera: { lat: 34.93817, lng: 135.6442, src: "cat" },
  zuishinin: { lat: 34.95949, lng: 135.81629, src: "cat" },
};

const R = 6371000;
const rad = (d: number) => (d * Math.PI) / 180;

/** 2点のあいだの距離（メートル） */
export function distanceM(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** a から見た b の方角（北を0度として時計回り、0〜360） */
export function bearingDeg(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const y = Math.sin(rad(b.lng - a.lng)) * Math.cos(rad(b.lat));
  const x =
    Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) -
    Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lng - a.lng));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

const DIRS = ["北", "北東", "東", "南東", "南", "南西", "西", "北西"];
/** 方角のことば（8方位） */
export function dirWord(deg: number): string {
  return DIRS[Math.round(deg / 45) % 8];
}

/** 距離のことば（近いほど細かく） */
export function distWord(m: number): string {
  if (m < 1000) return `${Math.max(10, Math.round(m / 10) * 10)}メートル`;
  if (m < 10000) return `${(m / 1000).toFixed(1)}キロ`;
  return `${Math.round(m / 1000)}キロ`;
}
