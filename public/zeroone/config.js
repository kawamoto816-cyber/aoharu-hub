// ゼロワンOS の接続先（アオハルOSのサイトの下に置く版）。
// 画面は、同じサイトの中継（/api/zeroone）だけを呼ぶ。Supabase の住所とキーは、サーバの中にだけある。
window.ZO_CONFIG = {
  mode: "supabase",
  relay: true,
  url: "/api/zeroone",
  anonKey: "",
  aiReviewUrl: ""   // AIの見立てを使うときだけ入れる（docs/handoff/zeroone-os.md）
};
