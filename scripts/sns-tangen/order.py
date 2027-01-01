# 「1投稿＝1単元」の順番の表（lib/social/tangen-order.ts）を作る。
# じゅんさんの指示（2027-01-01 20:35）：「学生が今の時期に授業で学んでいるであろうと思われるところから着手」。
#
# 使い方（リポジトリのいちばん上で）：
#   npx tsx scripts/sns-tangen/export-units.ts out/sns-tangen/units.json
#   python3 scripts/sns-tangen/order.py out/sns-tangen/units.json 2027-01-01 > out/sns-tangen/order.txt
#   → 出た単元id（1行に1つ）を、lib/social/tangen-order.ts の配列に入れかえる。npx tsx scripts/check-sns-tangen.ts で確かめる。
# 注意：出している途中で表を作り直すと、順番が変わる（出した単元は、記録で飛ばすので二重には出ない）。
#       単元を足しただけのときは、作り直さずに、表の最後に足すほうが安全。
#
# 考え方（目安。学校ごとの進み方は、ちがう）：
#   ・単元の並びは、教科書の順（学校の地図＝lib/school。units.json の seq / gn）。
#   ・1年の授業は38週（4月3・5月4・6月4・7月3・9月4・10月4・11月4・12月3・1月3・2月4・3月2）とみて、
#     その学年・科目の中での位置から、「1年のうちの、いつごろ習うか（y＝0〜1）」を出す。
#   ・何年かにまたがる科目（中学の地理・歴史、高校の探究科目 など）は、かかる年数ぶんに広げて、1年の中の位置に直す。
#   ・いま（基準の日）の y から、先へ進む順にならべる（1月 → 2月 → 3月 → 4月 → … → 12月）。
#   ・同じ週の中では、中3・高校・中1〜2・小学校をまぜ、教科も回す。
import json, sys, datetime, collections

if len(sys.argv) < 2:
    sys.exit('使い方: python3 scripts/sns-tangen/order.py <units.json> [YYYY-MM-DD（基準の日。省くと、きょう）]')
U = json.load(open(sys.argv[1], encoding='utf-8'))
WEEKS = {4: 3, 5: 4, 6: 4, 7: 3, 8: 0, 9: 4, 10: 4, 11: 4, 12: 3, 1: 3, 2: 4, 3: 2}
ORDER = [4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3]
TOTAL = sum(WEEKS.values())  # 38


def y_of_date(d):
    """その日が、授業の1年（4月はじめ＝0、3月おわり＝1）の、どのあたりか"""
    acc = 0
    for m in ORDER:
        if m == d.month:
            days = 31 if m in (1, 3, 5, 7, 8, 10, 12) else 30 if m != 2 else 28
            # 休み：4月は8日ごろから、1月は8日ごろから、7月は20日ごろまで、12月は24日ごろまで、3月は20日ごろまで
            start, end = {4: (8, 30), 1: (8, 31), 7: (1, 20), 12: (1, 24), 3: (1, 20)}.get(m, (1, days))
            frac = min(1.0, max(0.0, (d.day - start) / max(1, end - start)))
            return (acc + WEEKS[m] * frac) / TOTAL
        acc += WEEKS[m]
    return 0.0


def course(u):
    """(はじまり, かかる年数, 季節に合わせるか)。はじまり＝その学年の4月を0とした位置。目安。"""
    lv, sub, g = u['level'], u['subject'], u['group']
    if lv == '小学校':
        return (0, 2, True) if '外国語' in g else (0, 1, True)
    if lv == '中学校':
        if g == '中3': return (0, 0.86, True)            # 中3は、1月ごろに教科書が終わる
        if g in ('中1', '中2'): return (0, 1, True)
        if g == '地理的分野': return (0, 2, True)         # 中1〜中2
        if g == '歴史的分野': return (0, 2.35, True)      # 中1〜中3の1学期
        if g == '公民的分野': return (0.30, 0.56, True)   # 中3の夏ごろ〜1月
        return (0, 3, False)                              # 美術は、季節に合わせない
    g2 = g.split('　')[0]
    if '特別授業' in g: return (0, 1, False)
    if g2 in ('数学Ⅲ', '数学C'): return (0, 0.72, True)   # 高3の秋までに終わる
    if g2 in ('物理', '化学', '生物', '地学'): return (0, 1.6, True)
    if g2 in ('日本史探究', '世界史探究', '地理探究', '倫理', '政治・経済', '論理国語', '文学国語', '古典探究'): return (0, 1.7, True)
    if sub == '英語': return (0, 1.5, True) if g2 == '文法' else (0, 1, False)
    return (0, 1, True)


def lane(u):
    lv, g = u['level'], u['group']
    if lv == '高校': return 'B'
    if lv == '小学校': return 'D'
    if g in ('中1', '中2'): return 'C'
    return 'A'


PRI = ['数学', '算数', '英語', '国語', '理科', '社会', '地理歴史', '公民', '情報', '美術']


def build(today):
    y_now = y_of_date(today)
    rows = []
    for u in U:
        st, dur, seasonal = course(u)
        f = (u['seq'] + 0.5) / max(1, u['gn'])
        y = (st + f * dur) % 1.0
        dist = (y - y_now) % 1.0 if seasonal else 2.0   # 季節に合わせないものは、いちばん後ろ
        # 1週間ぶん手前まで（ちょうど習い終えたところ）は「いま」に入れる
        if seasonal and dist > 1 - 1.0 / TOTAL: dist -= 1.0
        rows.append((dist, u))
    rows.sort(key=lambda r: r[0])
    # 週ごとの箱に分けて、箱の中は 中3・高校・中1〜2・小学校 をまぜ、教科を回す
    slots = collections.OrderedDict()
    for dist, u in rows:
        k = 99 if dist >= 2 else int((dist + 1.0 / TOTAL) * TOTAL)
        slots.setdefault(k, []).append(u)
    out = []
    for k, us in slots.items():
        lanes = {x: [] for x in 'ABCD'}
        for u in us: lanes[lane(u)].append(u)
        for x in lanes: lanes[x].sort(key=lambda u: (PRI.index(u['subject']) if u['subject'] in PRI else 99, u['group']))
        # 教科を回す
        for x in lanes:
            by = collections.OrderedDict()
            for u in lanes[x]: by.setdefault(u['subject'], []).append(u)
            mixed = []
            while any(by.values()):
                for s in list(by.keys()):
                    if by[s]: mixed.append(by[s].pop(0))
            lanes[x] = mixed
        idx = {x: 0 for x in lanes}; tot = {x: len(lanes[x]) for x in lanes}
        while any(idx[x] < tot[x] for x in lanes):
            x = max((x for x in lanes if idx[x] < tot[x]), key=lambda x: ((tot[x] - idx[x]) / tot[x], -'ABCD'.index(x)))
            out.append((k, lanes[x][idx[x]])); idx[x] += 1
    return y_now, out


if __name__ == '__main__':
    today = datetime.date.fromisoformat(sys.argv[2]) if len(sys.argv) > 2 else datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date()
    y_now, out = build(today)
    assert len({u['unit'] for _, u in out}) == len(U)
    cnt = collections.Counter(k for k, _ in out)
    print(f'基準の日 {today}（y={y_now:.3f}）・{len(U)}単元・週ごとの数（はじめの8週）：', [cnt[k] for k in sorted(cnt)[:8]], file=sys.stderr)
    print('\n'.join(u['unit'] for _, u in out))
