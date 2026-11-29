// アオハルパスポートの集計の検査（npx tsx scripts/check-passport.ts）。
// lib/station/passport.ts の buildPassport・periodOf が、日本時間の日またぎ・期間の上限・範囲外の行を正しく扱うかを確かめる。
// テストの道具は入れていないので、node:assert で確かめ、ちがえば「✕」を出して終了コード1で終わる。
import assert from "node:assert/strict";
import {
  buildPassport,
  PASSPORT_DEFAULT_DAYS,
  PASSPORT_MAX_DAYS,
  periodOf,
  periodOfDays,
} from "../lib/station/passport";

let n = 0;
const errors: string[] = [];
function check(name: string, fn: () => void) {
  n++;
  try {
    fn();
  } catch (e) {
    errors.push(
      `${name}: ${e instanceof Error ? e.message.split("\n")[0] : String(e)}`,
    );
  }
}

const NOW = Date.parse("2026-11-29T05:00:00Z"); // 日本時間 11/29 14:00

check("期間：指定なしは、きょうまでの28日", () => {
  assert.equal(PASSPORT_DEFAULT_DAYS, 28);
  assert.deepEqual(periodOf(undefined, undefined, NOW), {
    from: "2026-11-02",
    to: "2026-11-29",
  });
});
check("期間：日本時間で日付が変わった直後は、新しい日がきょう", () => {
  assert.equal(
    periodOf(undefined, undefined, Date.parse("2026-11-29T15:30:00Z")).to,
    "2026-11-30",
  );
});
check("期間：指定どおり（両端を含む）", () => {
  assert.deepEqual(periodOf("2026-11-01", "2026-11-20", NOW), {
    from: "2026-11-01",
    to: "2026-11-20",
  });
});
check("期間：長すぎるときは、おわりの日から上限の日数に切る", () => {
  const p = periodOf("2026-01-01", "2026-11-20", NOW);
  assert.equal(p.to, "2026-11-20");
  const span =
    (Date.parse(`${p.to}T00:00:00Z`) - Date.parse(`${p.from}T00:00:00Z`)) /
      86400000 +
    1;
  assert.equal(span, PASSPORT_MAX_DAYS);
});
check("期間：逆さま・形がおかしい・先の日付は、既定にもどす", () => {
  assert.deepEqual(periodOf("2026-12-01", "2026-11-20", NOW), {
    from: "2026-10-24",
    to: "2026-11-20",
  });
  assert.deepEqual(periodOf("abc", "2026-13-40", NOW), {
    from: "2026-11-02",
    to: "2026-11-29",
  });
  assert.equal(periodOf(undefined, "2027-01-01", NOW).to, "2026-11-29");
});

check("期間：7日・28日・92日をえらべる（両端を含む）", () => {
  assert.deepEqual(periodOfDays("7", NOW), {
    days: 7,
    from: "2026-11-23",
    to: "2026-11-29",
  });
  assert.deepEqual(periodOfDays("92", NOW), {
    days: 92,
    from: "2026-08-30",
    to: "2026-11-29",
  });
});
check("期間：えらべない日数・形のおかしい値は28日", () => {
  for (const v of [undefined, "", "30", "-7", "abc", "7; drop"])
    assert.equal(periodOfDays(v, NOW).days, 28);
});

const input = {
  logs: [
    {
      at: "2027-01-13T11:00:00Z",
      unit: "j-math-1-seifu",
      solved: 20,
      correct: 15,
      moshi: 1,
    },
    {
      at: "2027-01-13T14:59:00Z",
      unit: "j-math-1-seifu",
      solved: 4,
      correct: 4,
      moshi: 0,
    }, // 日本時間 23:59 → 13日
    {
      at: "2027-01-13T15:00:00Z",
      unit: "j-math-1-seifu",
      solved: 5,
      correct: 5,
      moshi: 0,
    }, // 日本時間 0:00 → 14日
    {
      at: "2027-01-09T01:00:00Z",
      unit: "j-math-1-seifu",
      solved: 99,
      correct: 99,
      moshi: 9,
    }, // 期間の外
    {
      at: "2027-01-12T01:00:00Z",
      unit: "no-such-unit",
      solved: 3,
      correct: 1,
      moshi: 0,
    },
  ],
  rides: [
    {
      bin_date: "2027-01-13",
      slot: "night",
      checkin_at: "2027-01-13T10:28:00Z",
      checkout_at: "2027-01-13T11:57:00Z",
      plan: "連立方程式を20問",
    },
    {
      bin_date: "2027-01-14",
      slot: "night",
      checkin_at: "2027-01-14T10:50:00Z",
      checkout_at: null,
      plan: "",
    }, // 下車の記録なし
    {
      bin_date: "2027-01-13",
      slot: "lunch",
      checkin_at: "2027-01-13T03:00:00Z",
      checkout_at: null,
      plan: "",
    }, // 知らない便
    {
      bin_date: "2027-01-20",
      slot: "night",
      checkin_at: "2027-01-20T10:30:00Z",
      checkout_at: "2027-01-20T12:00:00Z",
      plan: "",
    }, // 期間の外
  ],
  cycles: [
    { at: "2027-01-13T02:00:00Z", focus_sec: 1500 },
    { at: "2027-01-13T03:00:00Z", focus_sec: 1500 },
    { at: "2027-01-12T02:00:00Z", focus_sec: 900 },
    { at: "2027-01-10T02:00:00Z", focus_sec: 6000 }, // 期間の外
  ],
};
const r = buildPassport(input, "2027-01-11", "2027-01-14");
const day = (d: string) => r.days.find((x) => x.date === d);

check("集計：新しい日が先にならぶ・記録のある日だけ", () => {
  assert.deepEqual(
    r.days.map((d) => d.date),
    ["2027-01-14", "2027-01-13", "2027-01-12"],
  );
});
check("集計：日本時間の0時で日が分かれる", () => {
  assert.equal(day("2027-01-13")?.solved, 24);
  assert.equal(day("2027-01-13")?.correct, 19);
  assert.equal(day("2027-01-14")?.solved, 5);
});
check("集計：同じ日の同じ単元は1行にまとめ、名前と教科を引く", () => {
  const u = day("2027-01-13")?.units ?? [];
  assert.equal(u.length, 1);
  assert.equal(u[0].name, "正の数・負の数");
  assert.equal(u[0].subject, "中学校 数学");
  assert.equal(u[0].moshi, 1);
});
check(
  "集計：地図に無い単元は、id のまま・教科は空（教科別では「そのほか」）",
  () => {
    const u = day("2027-01-12")?.units[0];
    assert.equal(u?.name, "no-such-unit");
    assert.equal(u?.subject, "");
    assert.ok(
      r.subjects.some((s) => s.subject === "そのほか" && s.solved === 3),
    );
  },
);
check("集計：乗車は発車からの分数・完走の判定。下車なしは0分", () => {
  const ride = day("2027-01-13")?.rides ?? [];
  assert.equal(ride.length, 1);
  assert.equal(ride[0].min, 87);
  assert.equal(ride[0].full, true);
  const open = day("2027-01-14")?.rides[0];
  assert.equal(open?.outMs, null);
  assert.equal(open?.min, 0);
  assert.equal(open?.full, false);
});
check("集計：自習室は日ごとに分に直す", () => {
  assert.equal(day("2027-01-13")?.roomMin, 50);
  assert.equal(day("2027-01-13")?.roomCycles, 2);
  assert.equal(day("2027-01-12")?.roomMin, 15);
});
check("集計：期間の外・知らない便は数えない", () => {
  assert.deepEqual(r.total, {
    days: 3,
    solved: 32,
    correct: 25,
    moshi: 1,
    units: 2,
    rides: 2,
    rideMin: 87,
    roomMin: 65,
  });
});
check("集計：教科別は解いた数の多い順・日数つき", () => {
  assert.equal(r.subjects[0].subject, "中学校 数学");
  assert.equal(r.subjects[0].solved, 29);
  assert.equal(r.subjects[0].days, 2);
  assert.deepEqual(r.subjects[0].units, ["正の数・負の数"]);
});
check("集計：何も無ければ空", () => {
  const e = buildPassport(
    { logs: [], rides: [], cycles: [] },
    "2027-01-11",
    "2027-01-14",
  );
  assert.deepEqual(e.days, []);
  assert.equal(e.total.days, 0);
  assert.deepEqual(e.subjects, []);
});

for (const e of errors) console.log(`✕ ${e}`);
console.log(
  `${errors.length ? "✕" : "✓"} パスポートの検査 ${n}件・エラー ${errors.length}`,
);
process.exit(errors.length ? 1 : 0);
