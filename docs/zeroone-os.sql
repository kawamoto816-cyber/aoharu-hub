-- ゼロワンOS モニター版：テーブルと関数
-- Supabase の SQL Editor に全文を貼って実行する。何度実行してもよい。
-- 画面からは「関数」だけを呼ぶ。テーブルは行レベルの保護で閉じ、直接は読めない。

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

-- ---------- テーブル ----------
create table if not exists zo_teams (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort int not null default 0
);
create table if not exists zo_users (
  id uuid primary key default gen_random_uuid(),
  login_id text unique,
  name text not null,
  role text not null default 'student' check (role in ('student','staff','admin','client')),
  team_id uuid references zo_teams(id) on delete set null,
  status text not null default 'invited' check (status in ('invited','active','disabled')),
  pass_hash text,
  invite_code text unique,
  fails int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  joined_at timestamptz,
  last_seen timestamptz
);
create table if not exists zo_sessions (
  token_hash text primary key,
  user_id uuid not null references zo_users(id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create table if not exists zo_progress (
  user_id uuid not null references zo_users(id) on delete cascade,
  card_id text not null,
  quiz_pick int,
  quiz_correct boolean,
  conf int,
  answer text,
  checks jsonb,
  submitted_at timestamptz,
  review text check (review in ('pending','pass','retry')),
  comment text,
  reviewed_by uuid,
  reviewed_at timestamptz,
  lv3 boolean not null default false,
  lv3_by uuid,
  lv3_at timestamptz,
  recall_due date,
  recall_stage int not null default 0,
  recall_last int,
  assessments jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);
-- 判定役（AIなど）の結果。{"ai": {"verdict":"pass","feedback":"…","at":"…"}} の形。001 を流し直したときも足す
alter table zo_progress add column if not exists assessments jsonb not null default '{}'::jsonb;
create table if not exists zo_checks (
  scope char(1) not null check (scope in ('u','t')),
  owner_id uuid not null,
  item_id text not null,
  done boolean not null default false,
  note text,
  updated_by uuid,
  updated_at timestamptz not null default now(),
  primary key (scope, owner_id, item_id)
);
create table if not exists zo_team_notes (
  team_id uuid not null references zo_teams(id) on delete cascade,
  key text not null,
  body text not null default '',
  updated_by uuid,
  updated_at timestamptz not null default now(),
  primary key (team_id, key)
);
create table if not exists zo_activity (
  user_id uuid not null references zo_users(id) on delete cascade,
  day date not null,
  n int not null default 1,
  primary key (user_id, day)
);
create table if not exists zo_kudos (
  from_user uuid not null references zo_users(id) on delete cascade,
  to_user uuid not null references zo_users(id) on delete cascade,
  card_id text not null,
  at timestamptz not null default now(),
  primary key (from_user, to_user, card_id)
);
create table if not exists zo_settings (
  key text primary key,
  value jsonb not null
);
create table if not exists zo_project (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
-- 自分で作るタスク（scope 'u' は本人、't' はチーム）。owner_id は、本人のid か チームのid
create table if not exists zo_tasks (
  id uuid primary key default gen_random_uuid(),
  scope char(1) not null check (scope in ('u','t')),
  owner_id uuid not null,
  title text not null,
  note text,
  due date,
  assignee uuid references zo_users(id) on delete set null,
  card_id text,
  done boolean not null default false,
  done_at timestamptz,
  done_by uuid,
  created_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- チームが週ごとに自分たちで書く「ねらい・次の一歩・聞きたいこと」。week はその週の月曜
create table if not exists zo_team_plans (
  team_id uuid not null references zo_teams(id) on delete cascade,
  week date not null,
  goal text not null default '',
  step text not null default '',
  ask text not null default '',
  updated_by uuid,
  updated_at timestamptz not null default now(),
  primary key (team_id, week)
);
-- 運営への声（使いにくい所、まちがい）と、点検メモ
create table if not exists zo_voices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references zo_users(id) on delete set null,
  kind text not null default 'voice' check (kind in ('voice','review')),
  route text,
  body text not null,
  status text not null default 'open' check (status in ('open','done')),
  created_at timestamptz not null default now()
);
create index if not exists zo_tasks_owner on zo_tasks(scope, owner_id);
create index if not exists zo_sessions_user on zo_sessions(user_id);
create index if not exists zo_users_team on zo_users(team_id);

-- 行レベルの保護を有効にし、方針は1つも作らない（＝画面のキーでは直接読めない）
do $$ declare t text; begin
  foreach t in array array['zo_teams','zo_users','zo_sessions','zo_progress','zo_checks','zo_team_notes','zo_activity','zo_kudos','zo_settings','zo_project','zo_tasks','zo_team_plans','zo_voices'] loop
    execute format('alter table %I enable row level security', t);
    if exists (select 1 from pg_roles where rolname = 'anon') then execute format('revoke all on table %I from anon', t); end if;
    if exists (select 1 from pg_roles where rolname = 'authenticated') then execute format('revoke all on table %I from authenticated', t); end if;
  end loop;
end $$;

-- ---------- 内部の関数（画面からは呼べない） ----------
create or replace function zo__today() returns date language sql stable set search_path = public, extensions, pg_temp as
$$ select (now() at time zone 'Asia/Tokyo')::date $$;

create or replace function zo__hash(p text) returns text language sql immutable set search_path = public, extensions, pg_temp as
$$ select encode(sha256(convert_to(p, 'UTF8')), 'hex') $$;

create or replace function zo__new_token() returns text language sql volatile set search_path = public, extensions, pg_temp as
$$ select replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '') $$;

create or replace function zo__invite() returns text language plpgsql volatile set search_path = public, extensions, pg_temp as $$
declare
  b bytea := uuid_send(gen_random_uuid());
  a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  r text := '';
  i int;
begin
  foreach i in array array[0,1,2,3,4,5,10,11,12,13] loop
    r := r || substr(a, (get_byte(b, i) % 32) + 1, 1);
  end loop;
  return substr(r, 1, 5) || '-' || substr(r, 6, 5);
end $$;

create or replace function zo__norm_invite(p text) returns text language sql immutable set search_path = public, extensions, pg_temp as $$
  select case when length(x) = 10 then substr(x, 1, 5) || '-' || substr(x, 6, 5) else x end
  from (select upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')) x) s
$$;

create or replace function zo__auth(p_token text) returns zo_users
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; h text;
begin
  if p_token is null or length(p_token) < 32 then raise exception 'ZO_AUTH'; end if;
  h := zo__hash(p_token);
  select us.* into u from zo_sessions s join zo_users us on us.id = s.user_id
   where s.token_hash = h and s.expires_at > now() and us.status = 'active';
  if not found then raise exception 'ZO_AUTH'; end if;
  update zo_sessions set expires_at = now() + interval '30 days'
   where token_hash = h and expires_at < now() + interval '29 days';
  update zo_users set last_seen = now()
   where id = u.id and (last_seen is null or last_seen < now() - interval '5 minutes');
  return u;
end $$;

create or replace function zo__p(p zo_progress) returns jsonb language sql stable set search_path = public, extensions, pg_temp as $$
  select jsonb_build_object('quizPick', p.quiz_pick, 'quizCorrect', p.quiz_correct, 'conf', p.conf,
    'answer', p.answer, 'checks', p.checks, 'submittedAt', p.submitted_at, 'review', p.review,
    'comment', p.comment, 'reviewedAt', p.reviewed_at, 'lv3', p.lv3, 'recallDue', p.recall_due, 'recallStage', p.recall_stage,
    'assessments', p.assessments, 'updatedAt', p.updated_at)
$$;

create or replace function zo__task(t zo_tasks) returns jsonb language sql stable set search_path = public, extensions, pg_temp as $$
  select jsonb_build_object('id', t.id, 'scope', t.scope, 'title', t.title, 'note', t.note, 'due', t.due,
    'assignee', t.assignee, 'assigneeName', (select name from zo_users where id = t.assignee),
    'cardId', t.card_id, 'done', t.done, 'doneAt', t.done_at, 'doneBy', (select name from zo_users where id = t.done_by),
    'by', (select name from zo_users where id = t.created_by), 'at', t.created_at)
$$;

-- その持ち主のタスク。まだのものは全部、終わったものは30日ぶん
create or replace function zo__tasks(p_scope text, p_owner uuid) returns jsonb language sql stable set search_path = public, extensions, pg_temp as $$
  select coalesce(jsonb_agg(zo__task(t) order by t.done, t.due nulls last, t.created_at), '[]'::jsonb)
    from zo_tasks t where p_owner is not null and t.scope = p_scope and t.owner_id = p_owner and (not t.done or t.done_at > now() - interval '30 days')
$$;

create or replace function zo__plan(p zo_team_plans) returns jsonb language sql stable set search_path = public, extensions, pg_temp as $$
  select jsonb_build_object('week', p.week, 'goal', p.goal, 'next', p.step, 'ask', p.ask, 'at', p.updated_at,
    'by', (select name from zo_users where id = p.updated_by))
$$;

create or replace function zo__state(u zo_users) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare d date := zo__today(); wk date := date_trunc('week', zo__today())::date;
begin
  return jsonb_build_object(
    'today', d,
    'week', wk,
    'user', jsonb_build_object('id', u.id, 'loginId', u.login_id, 'name', u.name, 'role', u.role, 'teamId', u.team_id),
    'team', (select jsonb_build_object('id', t.id, 'name', t.name) from zo_teams t where t.id = u.team_id),
    'mates', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'name', m.name,
        'days', coalesce((select jsonb_agg(a.day order by a.day) from zo_activity a where a.user_id = m.id and a.day >= wk), '[]'::jsonb),
        'done', coalesce((select jsonb_agg(p.card_id) from zo_progress p where p.user_id = m.id and p.submitted_at is not null), '[]'::jsonb)
      ) order by m.name)
      from zo_users m where u.team_id is not null and m.team_id = u.team_id and m.role <> 'client' and m.status <> 'disabled'), '[]'::jsonb),
    'project', (select data from zo_project where id = 1),
    'settings', coalesce((select jsonb_object_agg(key, value) from zo_settings), '{}'::jsonb),
    'progress', coalesce((select jsonb_object_agg(p.card_id, zo__p(p)) from zo_progress p where p.user_id = u.id), '{}'::jsonb),
    'checks', coalesce((select jsonb_object_agg(c.item_id, jsonb_build_object('done', c.done, 'note', c.note, 'at', c.updated_at))
      from zo_checks c where c.scope = 'u' and c.owner_id = u.id), '{}'::jsonb),
    'teamChecks', coalesce((select jsonb_object_agg(c.item_id, jsonb_build_object('done', c.done, 'note', c.note, 'at', c.updated_at,
        'by', (select name from zo_users where id = c.updated_by)))
      from zo_checks c where c.scope = 't' and c.owner_id = u.team_id), '{}'::jsonb),
    'teamNotes', coalesce((select jsonb_object_agg(n.key, jsonb_build_object('body', n.body, 'at', n.updated_at,
        'by', (select name from zo_users where id = n.updated_by)))
      from zo_team_notes n where n.team_id = u.team_id), '{}'::jsonb),
    'activity', coalesce((select jsonb_agg(a.day order by a.day) from zo_activity a where a.user_id = u.id and a.day > d - 70), '[]'::jsonb),
    'tasks', zo__tasks('u', u.id),
    'teamTasks', zo__tasks('t', u.team_id),
    'teamPlan', (select zo__plan(p) from zo_team_plans p where p.team_id = u.team_id and p.week = wk),
    'teamPlanPrev', (select zo__plan(p) from zo_team_plans p where p.team_id = u.team_id and p.week < wk order by p.week desc limit 1)
  );
end $$;

-- ---------- ログイン ----------
create or replace function zo_join(p_invite text, p_login_id text, p_password text, p_name text default null) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; tok text; lid text;
begin
  perform pg_sleep(0.2);
  select * into u from zo_users where invite_code = zo__norm_invite(p_invite) and status <> 'disabled';
  if not found then raise exception 'ZO_INVITE'; end if;
  if p_password is null or length(p_password) < 10 or length(p_password) > 200 then raise exception 'ZO_WEAK'; end if;
  if u.login_id is null then
    lid := lower(trim(coalesce(p_login_id, '')));
    if lid !~ '^[a-z0-9][a-z0-9_.-]{2,31}$' then raise exception 'ZO_LOGINID'; end if;
    if exists (select 1 from zo_users where login_id = lid) then raise exception 'ZO_TAKEN'; end if;
  else
    lid := u.login_id;
  end if;
  update zo_users set login_id = lid, pass_hash = crypt(p_password, gen_salt('bf', 10)), invite_code = null,
      status = 'active', fails = 0, locked_until = null, joined_at = coalesce(joined_at, now()), last_seen = now(),
      name = case when nullif(trim(coalesce(p_name, '')), '') is not null then left(trim(p_name), 40) else name end
    where id = u.id returning * into u;
  delete from zo_sessions where user_id = u.id;
  tok := zo__new_token();
  insert into zo_sessions(token_hash, user_id, expires_at) values (zo__hash(tok), u.id, now() + interval '30 days');
  return jsonb_build_object('token', tok, 'state', zo__state(u));
end $$;

-- 失敗の回数を残すため、まちがいは例外ではなく {"error": ...} で返す
create or replace function zo_login(p_login_id text, p_password text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; tok text;
begin
  select * into u from zo_users where login_id = lower(trim(coalesce(p_login_id, '')));
  if not found or u.pass_hash is null or u.status <> 'active' then
    perform pg_sleep(0.3);
    return jsonb_build_object('error', 'ZO_LOGIN');
  end if;
  if u.locked_until is not null and u.locked_until > now() then
    return jsonb_build_object('error', 'ZO_LOCKED');
  end if;
  if u.pass_hash <> crypt(coalesce(p_password, ''), u.pass_hash) then
    update zo_users set fails = fails + 1,
      locked_until = case when fails + 1 >= 5 then now() + interval '10 minutes' else null end
     where id = u.id;
    return jsonb_build_object('error', 'ZO_LOGIN');
  end if;
  update zo_users set fails = 0, locked_until = null, last_seen = now() where id = u.id returning * into u;
  delete from zo_sessions where expires_at < now();
  tok := zo__new_token();
  insert into zo_sessions(token_hash, user_id, expires_at) values (zo__hash(tok), u.id, now() + interval '30 days');
  return jsonb_build_object('token', tok, 'state', zo__state(u));
end $$;

create or replace function zo_logout(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
begin
  delete from zo_sessions where token_hash = zo__hash(coalesce(p_token, ''));
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_change_password(p_token text, p_old text, p_new text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.pass_hash <> crypt(coalesce(p_old, ''), u.pass_hash) then return jsonb_build_object('error', 'ZO_LOGIN'); end if;
  if p_new is null or length(p_new) < 10 or length(p_new) > 200 then raise exception 'ZO_WEAK'; end if;
  update zo_users set pass_hash = crypt(p_new, gen_salt('bf', 10)) where id = u.id;
  delete from zo_sessions where user_id = u.id and token_hash <> zo__hash(p_token);
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_state(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  return zo__state(u);
end $$;

-- ---------- 学ぶ人の操作 ----------
create or replace function zo_save_card(p_token text, p_card_id text, p_patch jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; p zo_progress; d date := zo__today(); ans text; r int;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_card_id is null or p_card_id !~ '^[A-Z][0-9A-Za-z-]{1,15}$' or p_patch is null or jsonb_typeof(p_patch) <> 'object' then raise exception 'ZO_INPUT'; end if;
  insert into zo_progress(user_id, card_id) values (u.id, p_card_id) on conflict do nothing;
  if p_patch ? 'quiz' then
    update zo_progress set quiz_pick = (p_patch->'quiz'->>'pick')::int,
        quiz_correct = (p_patch->'quiz'->>'correct')::boolean,
        conf = least(4, greatest(1, (p_patch->'quiz'->>'conf')::int)), updated_at = now()
      where user_id = u.id and card_id = p_card_id and quiz_pick is null;
  end if;
  if p_patch ? 'submit' then
    ans := trim(coalesce(p_patch->'submit'->>'answer', ''));
    if length(ans) < 20 or length(ans) > 4000 then raise exception 'ZO_INPUT'; end if;
    update zo_progress set answer = ans, checks = p_patch->'submit'->'checks', submitted_at = now(),
        review = 'pending', assessments = '{}'::jsonb, recall_due = case when submitted_at is null then d + 3 else recall_due end, updated_at = now()
      where user_id = u.id and card_id = p_card_id;
  end if;
  if p_patch ? 'recall' then
    r := least(3, greatest(1, (p_patch->'recall'->>'result')::int));
    update zo_progress set recall_last = r, recall_stage = recall_stage + 1,
        recall_due = case when r = 1 or recall_stage >= 1 then null else d + 4 end, updated_at = now()
      where user_id = u.id and card_id = p_card_id and recall_due is not null;
  end if;
  insert into zo_activity(user_id, day, n) values (u.id, d, 1)
    on conflict (user_id, day) do update set n = zo_activity.n + 1;
  select * into p from zo_progress where user_id = u.id and card_id = p_card_id;
  return jsonb_build_object('progress', zo__p(p), 'today', d);
end $$;

create or replace function zo_set_check(p_token text, p_item_id text, p_scope text, p_done boolean, p_note text default null) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; o uuid;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_item_id is null or p_item_id !~ '^[0-9A-Za-z_-]{1,40}$' or p_scope is null or p_scope not in ('u','t') then raise exception 'ZO_INPUT'; end if;
  if p_scope = 't' then
    if u.team_id is null then raise exception 'ZO_NOTEAM'; end if;
    o := u.team_id;
  else
    o := u.id;
  end if;
  insert into zo_checks(scope, owner_id, item_id, done, note, updated_by, updated_at)
    values (p_scope, o, p_item_id, coalesce(p_done, false), left(p_note, 4000), u.id, now())
  on conflict (scope, owner_id, item_id) do update
    set done = excluded.done, note = coalesce(excluded.note, zo_checks.note), updated_by = excluded.updated_by, updated_at = now();
  return (select jsonb_build_object('check', jsonb_build_object('done', c.done, 'note', c.note, 'at', c.updated_at, 'by', u.name))
            from zo_checks c where c.scope = p_scope and c.owner_id = o and c.item_id = p_item_id);
end $$;

create or replace function zo_save_team_note(p_token text, p_key text, p_body text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  if u.team_id is null then raise exception 'ZO_NOTEAM'; end if;
  if p_key is null or p_key !~ '^[0-9A-Za-z_-]{1,40}$' or length(coalesce(p_body, '')) > 20000 then raise exception 'ZO_INPUT'; end if;
  insert into zo_team_notes(team_id, key, body, updated_by, updated_at) values (u.team_id, p_key, coalesce(p_body, ''), u.id, now())
  on conflict (team_id, key) do update set body = excluded.body, updated_by = excluded.updated_by, updated_at = now();
  return jsonb_build_object('note', jsonb_build_object('body', coalesce(p_body, ''), 'at', now(), 'by', u.name));
end $$;

-- 自分で作るタスク。p_id が空なら新しく作る。p_patch = {scope, title, note, due, assignee, cardId, done}
create or replace function zo_task_save(p_token text, p_id uuid, p_patch jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; t zo_tasks; sc text; o uuid; ttl text; asg uuid; dn boolean;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_patch is null or jsonb_typeof(p_patch) <> 'object' then raise exception 'ZO_INPUT'; end if;
  if p_id is null then
    sc := coalesce(p_patch->>'scope', 'u');
    if sc not in ('u','t') then raise exception 'ZO_INPUT'; end if;
    if sc = 't' then
      if u.team_id is null then raise exception 'ZO_NOTEAM'; end if;
      o := u.team_id;
    else
      o := u.id;
    end if;
    ttl := left(trim(coalesce(p_patch->>'title', '')), 120);
    if ttl = '' then raise exception 'ZO_INPUT'; end if;
    if (select count(*) from zo_tasks where scope = sc and owner_id = o and not done) >= 100 then raise exception 'ZO_LIMIT'; end if;
    insert into zo_tasks(scope, owner_id, title, created_by) values (sc, o, ttl, u.id) returning * into t;
  else
    select * into t from zo_tasks where id = p_id;
    if not found then raise exception 'ZO_INPUT'; end if;
    if not ((t.scope = 'u' and t.owner_id = u.id) or (t.scope = 't' and u.team_id is not null and t.owner_id = u.team_id)) then raise exception 'ZO_FORBIDDEN'; end if;
    if p_patch ? 'title' then
      ttl := left(trim(coalesce(p_patch->>'title', '')), 120);
      if ttl = '' then raise exception 'ZO_INPUT'; end if;
      t.title := ttl;
    end if;
  end if;
  if p_patch ? 'note' then t.note := nullif(left(trim(coalesce(p_patch->>'note', '')), 2000), ''); end if;
  if p_patch ? 'due' then
    if coalesce(p_patch->>'due', '') = '' then t.due := null;
    else
      begin t.due := (p_patch->>'due')::date; exception when others then raise exception 'ZO_INPUT'; end;
    end if;
  end if;
  if p_patch ? 'assignee' then
    if t.scope <> 't' or coalesce(p_patch->>'assignee', '') = '' then t.assignee := null;
    else
      begin asg := (p_patch->>'assignee')::uuid; exception when others then raise exception 'ZO_INPUT'; end;
      if not exists (select 1 from zo_users where id = asg and team_id = t.owner_id and status <> 'disabled') then raise exception 'ZO_INPUT'; end if;
      t.assignee := asg;
    end if;
  end if;
  if p_patch ? 'cardId' then
    if coalesce(p_patch->>'cardId', '') = '' then t.card_id := null;
    elsif (p_patch->>'cardId') ~ '^[A-Z][0-9A-Za-z-]{1,15}$' then t.card_id := p_patch->>'cardId';
    else raise exception 'ZO_INPUT'; end if;
  end if;
  if p_patch ? 'done' then
    if jsonb_typeof(p_patch->'done') <> 'boolean' then raise exception 'ZO_INPUT'; end if;
    dn := (p_patch->>'done')::boolean;
    if dn and not t.done then t.done_at := now(); t.done_by := u.id; end if;
    if not dn then t.done_at := null; t.done_by := null; end if;
    t.done := dn;
  end if;
  update zo_tasks set title = t.title, note = t.note, due = t.due, assignee = t.assignee, card_id = t.card_id,
      done = t.done, done_at = t.done_at, done_by = t.done_by, updated_at = now()
    where id = t.id returning * into t;
  return jsonb_build_object('task', zo__task(t));
end $$;

create or replace function zo_task_delete(p_token text, p_id uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; t zo_tasks;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  select * into t from zo_tasks where id = p_id;
  if not found then raise exception 'ZO_INPUT'; end if;
  if not ((t.scope = 'u' and t.owner_id = u.id) or (t.scope = 't' and u.team_id is not null and t.owner_id = u.team_id)) then raise exception 'ZO_FORBIDDEN'; end if;
  delete from zo_tasks where id = t.id;
  return jsonb_build_object('ok', true);
end $$;

-- チームの今週の「ねらい・次の一歩・聞きたいこと」。週はサーバが決める（その週の月曜）
create or replace function zo_save_team_plan(p_token text, p_goal text, p_next text, p_ask text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; wk date := date_trunc('week', zo__today())::date; p zo_team_plans;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  if u.team_id is null then raise exception 'ZO_NOTEAM'; end if;
  if length(coalesce(p_goal, '')) > 2000 or length(coalesce(p_next, '')) > 2000 or length(coalesce(p_ask, '')) > 2000 then raise exception 'ZO_INPUT'; end if;
  insert into zo_team_plans(team_id, week, goal, step, ask, updated_by, updated_at)
    values (u.team_id, wk, trim(coalesce(p_goal, '')), trim(coalesce(p_next, '')), trim(coalesce(p_ask, '')), u.id, now())
  on conflict (team_id, week) do update set goal = excluded.goal, step = excluded.step, ask = excluded.ask, updated_by = excluded.updated_by, updated_at = now()
  returning * into p;
  return jsonb_build_object('plan', zo__plan(p));
end $$;

-- 運営への声と、点検メモ。1日に50件まで
create or replace function zo_send_voice(p_token text, p_body text, p_route text default null, p_kind text default 'voice') returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; b text := trim(coalesce(p_body, '')); k text := coalesce(p_kind, 'voice'); vid uuid;
begin
  u := zo__auth(p_token);
  if length(b) < 1 or length(b) > 2000 then raise exception 'ZO_INPUT'; end if;
  if k not in ('voice','review') then raise exception 'ZO_INPUT'; end if;
  if k = 'review' and u.role not in ('admin','staff') then k := 'voice'; end if;
  if (select count(*) from zo_voices where user_id = u.id and created_at > now() - interval '1 day') >= 50 then raise exception 'ZO_LIMIT'; end if;
  insert into zo_voices(user_id, kind, route, body) values (u.id, k, nullif(left(coalesce(p_route, ''), 80), ''), b) returning id into vid;
  return jsonb_build_object('id', vid);
end $$;

-- 声の一覧。管理者は全員の分、ほかの人は自分が送った分だけ
create or replace function zo_voices(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  return jsonb_build_object('items', coalesce((select jsonb_agg(q.o) from (
      select jsonb_build_object('id', v.id, 'name', x.name, 'role', x.role, 'team', (select name from zo_teams where id = x.team_id),
          'kind', v.kind, 'route', v.route, 'body', v.body, 'status', v.status, 'at', v.created_at, 'mine', v.user_id = u.id) o
        from zo_voices v left join zo_users x on x.id = v.user_id
       where u.role = 'admin' or v.user_id = u.id
       order by v.created_at desc limit 300) q), '[]'::jsonb));
end $$;

create or replace function zo_peers(p_token text, p_card_id text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; ok boolean;
begin
  u := zo__auth(p_token);
  ok := coalesce((select value = 'true'::jsonb from zo_settings where key = 'peer_answers'), true);
  if u.role = 'client' or (u.role = 'student' and not ok) then return jsonb_build_object('peers', '[]'::jsonb); end if;
  if u.role = 'student' and not exists (select 1 from zo_progress where user_id = u.id and card_id = p_card_id and submitted_at is not null) then
    return jsonb_build_object('peers', '[]'::jsonb);
  end if;
  return jsonb_build_object('peers', coalesce((select jsonb_agg(q.o) from (
      select jsonb_build_object('uid', x.id, 'name', x.name, 'answer', p.answer,
          'kudos', (select count(*) from zo_kudos k where k.to_user = x.id and k.card_id = p.card_id),
          'mine', exists (select 1 from zo_kudos k where k.to_user = x.id and k.card_id = p.card_id and k.from_user = u.id)) o
        from zo_progress p join zo_users x on x.id = p.user_id
       where p.card_id = p_card_id and p.submitted_at is not null and x.id <> u.id and x.status = 'active'
         and (x.role = 'student' or (u.role in ('admin','staff') and x.role in ('admin','staff')))
       order by (select count(*) from zo_kudos k where k.to_user = x.id and k.card_id = p.card_id) desc, p.submitted_at desc
       limit 30) q), '[]'::jsonb));
end $$;

create or replace function zo_kudos(p_token text, p_card_id text, p_to uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role = 'client' or p_to is null or p_to = u.id then raise exception 'ZO_FORBIDDEN'; end if;
  if not exists (select 1 from zo_progress where user_id = p_to and card_id = p_card_id and submitted_at is not null) then raise exception 'ZO_INPUT'; end if;
  insert into zo_kudos(from_user, to_user, card_id) values (u.id, p_to, p_card_id) on conflict do nothing;
  return jsonb_build_object('kudos', (select count(*) from zo_kudos where to_user = p_to and card_id = p_card_id));
end $$;

-- ---------- 運営（admin / staff） ----------
create or replace function zo_admin_overview(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; d date := zo__today();
begin
  u := zo__auth(p_token);
  if u.role not in ('admin','staff') then raise exception 'ZO_FORBIDDEN'; end if;
  return jsonb_build_object(
    'today', d,
    'users', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'loginId', x.login_id, 'name', x.name, 'role', x.role,
        'teamId', x.team_id, 'status', x.status, 'invite', case when u.role = 'admin' then x.invite_code end,
        'joinedAt', x.joined_at, 'lastSeen', x.last_seen) order by x.created_at, x.name) from zo_users x), '[]'::jsonb),
    'teams', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'name', t.name, 'sort', t.sort) order by t.sort, t.name) from zo_teams t), '[]'::jsonb),
    'progress', coalesce((select jsonb_agg(jsonb_build_object('u', p.user_id, 'c', p.card_id, 'qc', p.quiz_correct, 'conf', p.conf,
        'sub', p.submitted_at, 'rev', p.review, 'lv3', p.lv3)) from zo_progress p), '[]'::jsonb),
    'checks', coalesce((select jsonb_agg(jsonb_build_object('s', c.scope, 'o', c.owner_id, 'i', c.item_id, 'done', c.done)) from zo_checks c), '[]'::jsonb),
    'activity', coalesce((select jsonb_agg(jsonb_build_object('u', a.user_id, 'd', a.day)) from zo_activity a where a.day > d - 70), '[]'::jsonb),
    'notes', coalesce((select jsonb_agg(jsonb_build_object('t', n.team_id, 'k', n.key, 'body', n.body, 'at', n.updated_at,
        'by', (select name from zo_users where id = n.updated_by))) from zo_team_notes n), '[]'::jsonb),
    'ttasks', coalesce((select jsonb_agg(zo__task(t) || jsonb_build_object('t', t.owner_id) order by t.done, t.due nulls last, t.created_at)
        from zo_tasks t where t.scope = 't' and (not t.done or t.done_at > now() - interval '30 days')), '[]'::jsonb),
    'utasks', coalesce((select jsonb_agg(jsonb_build_object('u', q.owner_id, 'open', q.o, 'done', q.d)) from (
        select t.owner_id, count(*) filter (where not t.done) o, count(*) filter (where t.done) d from zo_tasks t where t.scope = 'u' group by t.owner_id) q), '[]'::jsonb),
    'plans', coalesce((select jsonb_agg(zo__plan(p) || jsonb_build_object('t', p.team_id) order by p.week desc)
        from zo_team_plans p where p.week > d - 28), '[]'::jsonb),
    'week', date_trunc('week', d)::date,
    'voices', (select count(*) from zo_voices where status = 'open')
  );
end $$;

create or replace function zo_admin_queue(p_token text, p_all boolean default false) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role not in ('admin','staff') then raise exception 'ZO_FORBIDDEN'; end if;
  return jsonb_build_object('items', coalesce((select jsonb_agg(q.o) from (
      select jsonb_build_object('uid', x.id, 'name', x.name, 'role', x.role, 'teamId', x.team_id, 'cardId', p.card_id, 'answer', p.answer,
          'checks', p.checks, 'submittedAt', p.submitted_at, 'review', p.review, 'comment', p.comment,
          'assessments', p.assessments) o
        from zo_progress p join zo_users x on x.id = p.user_id
       where p.submitted_at is not null and (coalesce(p_all, false) or p.review = 'pending')
       order by p.submitted_at desc limit 300) q), '[]'::jsonb));
end $$;

create or replace function zo_admin_person(p_token text, p_user_id uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role not in ('admin','staff') then raise exception 'ZO_FORBIDDEN'; end if;
  return jsonb_build_object(
    'progress', coalesce((select jsonb_object_agg(p.card_id, zo__p(p)) from zo_progress p where p.user_id = p_user_id), '{}'::jsonb),
    'checks', coalesce((select jsonb_object_agg(c.item_id, jsonb_build_object('done', c.done, 'note', c.note, 'at', c.updated_at))
      from zo_checks c where c.scope = 'u' and c.owner_id = p_user_id), '{}'::jsonb),
    'activity', coalesce((select jsonb_agg(a.day order by a.day) from zo_activity a where a.user_id = p_user_id), '[]'::jsonb),
    'tasks', zo__tasks('u', p_user_id));
end $$;

create or replace function zo_admin_review(p_token text, p_user_id uuid, p_card_id text, p_status text, p_comment text default null) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role not in ('admin','staff') then raise exception 'ZO_FORBIDDEN'; end if;
  if p_status is null or p_status not in ('pass','retry','pending') then raise exception 'ZO_INPUT'; end if;
  update zo_progress set review = p_status, comment = nullif(left(trim(coalesce(p_comment, '')), 2000), ''),
      reviewed_by = u.id, reviewed_at = now()
    where user_id = p_user_id and card_id = p_card_id and submitted_at is not null;
  if not found then raise exception 'ZO_INPUT'; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_admin_lv3(p_token text, p_user_id uuid, p_card_id text, p_pass boolean) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role not in ('admin','staff') then raise exception 'ZO_FORBIDDEN'; end if;
  if p_card_id is null or p_card_id !~ '^[A-Z][0-9A-Za-z-]{1,15}$' or not exists (select 1 from zo_users where id = p_user_id) then raise exception 'ZO_INPUT'; end if;
  insert into zo_progress(user_id, card_id, lv3, lv3_by, lv3_at) values (p_user_id, p_card_id, coalesce(p_pass, false), u.id, now())
  on conflict (user_id, card_id) do update set lv3 = excluded.lv3, lv3_by = excluded.lv3_by, lv3_at = now();
  return jsonb_build_object('ok', true);
end $$;

-- ---------- 管理者（admin）だけ ----------
create or replace function zo_admin_add_members(p_token text, p_rows jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; r jsonb; tid uuid; nu zo_users; res jsonb := '[]'::jsonb; nm text; tn text; rl text; code text;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_rows is null or jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 100 then raise exception 'ZO_INPUT'; end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    nm := left(trim(coalesce(r->>'name', '')), 40);
    if nm = '' then continue; end if;
    tn := left(trim(coalesce(r->>'team', '')), 40);
    rl := coalesce(nullif(r->>'role', ''), 'student');
    if rl not in ('student','staff','admin','client') then raise exception 'ZO_INPUT'; end if;
    tid := null;
    if tn <> '' then
      select id into tid from zo_teams where name = tn;
      if tid is null then
        insert into zo_teams(name, sort) values (tn, (select coalesce(max(sort), 0) + 1 from zo_teams)) returning id into tid;
      end if;
    end if;
    loop
      code := zo__invite();
      exit when not exists (select 1 from zo_users where invite_code = code);
    end loop;
    insert into zo_users(name, role, team_id, invite_code) values (nm, rl, tid, code) returning * into nu;
    res := res || jsonb_build_object('id', nu.id, 'name', nu.name, 'invite', code);
  end loop;
  return jsonb_build_object('users', res);
end $$;

create or replace function zo_admin_update_user(p_token text, p_user_id uuid, p_patch jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; t zo_users; nrole text; nstatus text; admins int;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  select * into t from zo_users where id = p_user_id;
  if not found or p_patch is null or jsonb_typeof(p_patch) <> 'object' then raise exception 'ZO_INPUT'; end if;
  nrole := coalesce(p_patch->>'role', t.role);
  nstatus := coalesce(p_patch->>'status', t.status);
  if nrole not in ('student','staff','admin','client') or nstatus not in ('invited','active','disabled') then raise exception 'ZO_INPUT'; end if;
  if nstatus <> t.status and not ((t.status = 'active' and nstatus = 'disabled') or (t.status = 'disabled' and nstatus = 'active' and t.pass_hash is not null)) then
    raise exception 'ZO_INPUT';
  end if;
  select count(*) into admins from zo_users where role = 'admin' and status = 'active' and id <> t.id;
  if t.role = 'admin' and t.status = 'active' and (nrole <> 'admin' or nstatus <> 'active') and admins = 0 then raise exception 'ZO_LASTADMIN'; end if;
  update zo_users set role = nrole, status = nstatus,
      name = case when p_patch ? 'name' and trim(coalesce(p_patch->>'name', '')) <> '' then left(trim(p_patch->>'name'), 40) else name end,
      team_id = case when p_patch ? 'teamId' then nullif(p_patch->>'teamId', '')::uuid else team_id end
    where id = t.id;
  if nstatus = 'disabled' then delete from zo_sessions where user_id = t.id; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_admin_reset_user(p_token text, p_user_id uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; code text;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_user_id = u.id then raise exception 'ZO_INPUT'; end if;
  loop
    code := zo__invite();
    exit when not exists (select 1 from zo_users where invite_code = code);
  end loop;
  update zo_users set invite_code = code, pass_hash = null, status = 'invited', fails = 0, locked_until = null
    where id = p_user_id and status <> 'disabled';
  if not found then raise exception 'ZO_INPUT'; end if;
  delete from zo_sessions where user_id = p_user_id;
  return jsonb_build_object('invite', code);
end $$;

create or replace function zo_admin_delete_user(p_token text, p_user_id uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  delete from zo_users where id = p_user_id and joined_at is null;
  if not found then raise exception 'ZO_INPUT'; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_admin_save_team(p_token text, p_name text, p_id uuid default null, p_sort int default null) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; tid uuid; nm text := left(trim(coalesce(p_name, '')), 40);
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  if nm = '' then raise exception 'ZO_INPUT'; end if;
  if exists (select 1 from zo_teams where name = nm and (p_id is null or id <> p_id)) then raise exception 'ZO_TAKEN'; end if;
  if p_id is null then
    insert into zo_teams(name, sort) values (nm, coalesce(p_sort, (select coalesce(max(sort), 0) + 1 from zo_teams))) returning id into tid;
  else
    update zo_teams set name = nm, sort = coalesce(p_sort, sort) where id = p_id returning id into tid;
    if tid is null then raise exception 'ZO_INPUT'; end if;
  end if;
  return jsonb_build_object('id', tid);
end $$;

create or replace function zo_admin_delete_team(p_token text, p_team_id uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  delete from zo_checks where scope = 't' and owner_id = p_team_id;
  delete from zo_tasks where scope = 't' and owner_id = p_team_id;
  delete from zo_teams where id = p_team_id;
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_admin_set_setting(p_token text, p_key text, p_value jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_key is null or p_value is null or p_key not in ('client_members','peer_answers','notice','ai_review','staff_review') or length(p_value::text) > 2000 then raise exception 'ZO_INPUT'; end if;
  insert into zo_settings(key, value) values (p_key, p_value) on conflict (key) do update set value = excluded.value;
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_admin_voice_done(p_token text, p_id uuid, p_done boolean) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  update zo_voices set status = case when coalesce(p_done, true) then 'done' else 'open' end where id = p_id;
  if not found then raise exception 'ZO_INPUT'; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function zo_admin_set_project(p_token text, p_project jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_project is null or jsonb_typeof(p_project) <> 'object' or coalesce(jsonb_typeof(p_project->'sessions'), '') <> 'array' or length(p_project::text) > 400000 then raise exception 'ZO_INPUT'; end if;
  insert into zo_project(id, data, updated_at) values (1, p_project, now())
  on conflict (id) do update set data = excluded.data, updated_at = now();
  return jsonb_build_object('ok', true);
end $$;

-- ---------- クライアント ----------
create or replace function zo_client_overview(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; d date := zo__today(); show boolean;
begin
  u := zo__auth(p_token);
  if u.role not in ('client','admin','staff') then raise exception 'ZO_FORBIDDEN'; end if;
  show := coalesce((select value = 'true'::jsonb from zo_settings where key = 'client_members'), false);
  return jsonb_build_object(
    'today', d,
    'showMembers', show,
    'totals', jsonb_build_object(
      'members', (select count(*) from zo_users where role = 'student' and status <> 'disabled'),
      'joined', (select count(*) from zo_users where role = 'student' and status = 'active'),
      'active7', (select count(distinct a.user_id) from zo_activity a join zo_users x on x.id = a.user_id
                   where x.role = 'student' and x.status = 'active' and a.day > d - 7),
      'submitted', (select count(*) from zo_progress p join zo_users x on x.id = p.user_id
                     where x.role = 'student' and x.status <> 'disabled' and p.submitted_at is not null)),
    'teams', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'name', t.name,
        'n', (select count(*) from zo_users x where x.team_id = t.id and x.role = 'student' and x.status <> 'disabled'),
        'active7', (select count(distinct a.user_id) from zo_activity a join zo_users x on x.id = a.user_id
                     where x.team_id = t.id and x.role = 'student' and x.status <> 'disabled' and a.day > d - 7),
        'done', coalesce((select jsonb_object_agg(q.card_id, q.n) from (
            select p.card_id, count(*) n from zo_progress p join zo_users x on x.id = p.user_id
             where x.team_id = t.id and x.role = 'student' and x.status <> 'disabled' and p.submitted_at is not null group by p.card_id) q), '{}'::jsonb),
        'lv3', coalesce((select jsonb_object_agg(q.card_id, q.n) from (
            select p.card_id, count(*) n from zo_progress p join zo_users x on x.id = p.user_id
             where x.team_id = t.id and x.role = 'student' and x.status <> 'disabled' and p.lv3 group by p.card_id) q), '{}'::jsonb),
        'checks', coalesce((select jsonb_object_agg(q.item_id, q.n) from (
            select c.item_id, count(*) n from zo_checks c join zo_users x on x.id = c.owner_id
             where c.scope = 'u' and c.done and x.team_id = t.id and x.role = 'student' and x.status <> 'disabled' group by c.item_id) q), '{}'::jsonb),
        'tchecks', coalesce((select jsonb_agg(c.item_id) from zo_checks c where c.scope = 't' and c.owner_id = t.id and c.done), '[]'::jsonb),
        'tasks', (select jsonb_build_object('open', count(*) filter (where not k.done), 'done', count(*) filter (where k.done))
                    from zo_tasks k where k.scope = 't' and k.owner_id = t.id)
      ) order by t.sort, t.name) from zo_teams t
      where exists (select 1 from zo_users x where x.team_id = t.id and x.role = 'student' and x.status <> 'disabled')), '[]'::jsonb),
    'weeks', coalesce((select jsonb_agg(jsonb_build_object('w', w.wk,
        'active', (select count(distinct a.user_id) from zo_activity a join zo_users x on x.id = a.user_id
                    where x.role = 'student' and a.day >= w.wk and a.day < w.wk + 7),
        'subs', (select count(*) from zo_progress p join zo_users x on x.id = p.user_id
                  where x.role = 'student' and (p.submitted_at at time zone 'Asia/Tokyo')::date >= w.wk
                    and (p.submitted_at at time zone 'Asia/Tokyo')::date < w.wk + 7)) order by w.wk)
      from (select (date_trunc('week', d)::date - 7 * g) wk from generate_series(0, 9) g) w), '[]'::jsonb),
    'members', case when show or u.role in ('admin','staff') then coalesce((select jsonb_agg(jsonb_build_object(
        'name', x.name, 'teamId', x.team_id,
        'done', coalesce((select jsonb_agg(p.card_id) from zo_progress p where p.user_id = x.id and p.submitted_at is not null), '[]'::jsonb),
        'days7', (select count(*) from zo_activity a where a.user_id = x.id and a.day > d - 7),
        'last', (select max(a.day) from zo_activity a where a.user_id = x.id)) order by x.name)
      from zo_users x where x.role = 'student' and x.status <> 'disabled'), '[]'::jsonb) end
  );
end $$;

-- ---------- 最初の管理者を作る（SQL Editor からだけ実行できる） ----------
-- 例： select zo_make_admin('運営');   → 招待コードが返る。アプリの「はじめての方」で使う。
create or replace function zo_make_admin(p_name text default '運営') returns text
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare code text;
begin
  loop
    code := zo__invite();
    exit when not exists (select 1 from zo_users where invite_code = code);
  end loop;
  insert into zo_users(name, role, invite_code) values (left(coalesce(nullif(trim(p_name), ''), '運営'), 40), 'admin', code);
  return code;
end $$;

insert into zo_settings(key, value) values ('client_members', 'false'::jsonb), ('peer_answers', 'true'::jsonb), ('ai_review', 'false'::jsonb), ('staff_review', 'false'::jsonb)
on conflict (key) do nothing;

-- ---------- サーバ専用の関数（AIの判定などの外部の仕組みが、service_role のキーで呼ぶ。画面からは呼べない） ----------
-- 学生のログインのしるしで本人を確かめ、そのカードの提出を返す
create or replace function zo_svc_submission(p_token text, p_card_id text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; p zo_progress;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  select * into p from zo_progress where user_id = u.id and card_id = p_card_id and submitted_at is not null;
  if not found then raise exception 'ZO_INPUT'; end if;
  return jsonb_build_object('userId', u.id, 'cardId', p.card_id, 'answer', p.answer, 'checks', p.checks, 'submittedAt', p.submitted_at,
    'enabled', coalesce((select value = 'true'::jsonb from zo_settings where key = 'ai_review'), false));
end $$;

-- 判定役の結果を書きこむ。運営の判定（review）は変えない。最後の判断は運営がする
create or replace function zo_svc_record_assessment(p_user_id uuid, p_card_id text, p_kind text, p_result jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
begin
  if p_kind is null or p_kind !~ '^[a-z][a-z0-9_]{1,20}$' or p_kind in ('self','staff') or p_result is null
     or jsonb_typeof(p_result) <> 'object' or length(p_result::text) > 8000
     or coalesce(p_result->>'verdict', '') not in ('pass','retry') then raise exception 'ZO_INPUT'; end if;
  update zo_progress set assessments = assessments || jsonb_build_object(p_kind, p_result || jsonb_build_object('at', now())), updated_at = now()
    where user_id = p_user_id and card_id = p_card_id and submitted_at is not null;
  if not found then raise exception 'ZO_INPUT'; end if;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- AIの見立ての利用料（全期間の合計で 2,000円まで） ----------
-- AIを呼ぶ前に「最大でかかる額」を先に取り置き（reserved）、合計が上限をこえるなら呼ばない。終わったら、実際の額に直す。
-- 途中で切れて額が分からないものは、取り置いた額のまま数える（少なく数えない）。人を消しても、使った額は残す。
create table if not exists zo_ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references zo_users(id) on delete set null,
  card_id text not null,
  submitted_at timestamptz not null,
  model text not null,
  status text not null default 'reserved' check (status in ('reserved','done','failed')),
  yen numeric(10,4) not null check (yen >= 0),
  input_tokens int not null default 0,
  output_tokens int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists zo_ai_usage_user on zo_ai_usage(user_id, created_at);
alter table zo_ai_usage enable row level security;
do $$ declare r text; begin
  foreach r in array array['anon','authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then execute format('revoke all on table zo_ai_usage from %I', r); end if;
  end loop;
end $$;

-- 上限（円）。画面からは変えられない。変えるときは、ここの数字を直して SQL Editor で流す
create or replace function zo__ai_cap() returns numeric language sql immutable set search_path = public, extensions, pg_temp as $$ select 2000::numeric $$;

-- はじめる：本人と設定と上限を確かめ、取り置いてから、提出の本文を返す（サーバ専用）
create or replace function zo_svc_ai_begin(p_token text, p_card_id text, p_model text, p_reserve numeric) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users; p zo_progress; v_id uuid;
begin
  u := zo__auth(p_token);
  if u.role = 'client' then raise exception 'ZO_FORBIDDEN'; end if;
  if p_reserve is null or p_reserve <= 0 or p_reserve > 50 or p_model is null or length(p_model) > 60 then raise exception 'ZO_INPUT'; end if;
  if not coalesce((select value = 'true'::jsonb from zo_settings where key = 'ai_review'), false) then raise exception 'ZO_AIOFF'; end if;
  perform pg_advisory_xact_lock(hashtext('zo_ai_usage'));   -- 同時に来ても、1件ずつ数える
  select * into p from zo_progress where user_id = u.id and card_id = p_card_id and submitted_at is not null;
  if not found then raise exception 'ZO_INPUT'; end if;
  if p.assessments ? 'ai' then raise exception 'ZO_AIDONE'; end if;
  if exists (select 1 from zo_ai_usage where user_id = u.id and card_id = p_card_id and submitted_at = p.submitted_at
             and status = 'reserved' and created_at > now() - interval '2 minutes') then raise exception 'ZO_AIBUSY'; end if;
  -- 1人で使い切らないように：1日15回、同じカードは全部で6回まで
  if (select count(*) from zo_ai_usage where user_id = u.id and (created_at at time zone 'Asia/Tokyo')::date = zo__today()) >= 15
     or (select count(*) from zo_ai_usage where user_id = u.id and card_id = p_card_id) >= 6 then raise exception 'ZO_AIUSER'; end if;
  if (select coalesce(sum(yen), 0) from zo_ai_usage) + p_reserve > zo__ai_cap() then raise exception 'ZO_AICAP'; end if;
  insert into zo_ai_usage(user_id, card_id, submitted_at, model, yen) values (u.id, p_card_id, p.submitted_at, p_model, p_reserve) returning id into v_id;
  return jsonb_build_object('id', v_id, 'answer', p.answer);
end $$;

-- おわる：実際の額に直し、見立てを書く。待っている間に出し直していたら、古い見立ては書かない（サーバ専用）
create or replace function zo_svc_ai_finish(p_id uuid, p_yen numeric, p_in int, p_out int, p_result jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare a zo_ai_usage; p zo_progress;
begin
  select * into a from zo_ai_usage where id = p_id and status = 'reserved' for update;
  if not found then raise exception 'ZO_INPUT'; end if;
  if p_result is not null and (jsonb_typeof(p_result) <> 'object' or length(p_result::text) > 8000
     or coalesce(p_result->>'verdict', '') not in ('pass','retry')) then raise exception 'ZO_INPUT'; end if;
  update zo_ai_usage set status = case when p_result is null then 'failed' else 'done' end,
    yen = case when p_yen is null then yen else greatest(p_yen, 0) end, input_tokens = coalesce(p_in, 0), output_tokens = coalesce(p_out, 0) where id = p_id;
  if p_result is not null then
    update zo_progress set assessments = assessments || jsonb_build_object('ai', p_result || jsonb_build_object('at', now())), updated_at = now()
      where user_id = a.user_id and card_id = a.card_id and submitted_at = a.submitted_at;
  end if;
  select * into p from zo_progress where user_id = a.user_id and card_id = a.card_id;
  if not found then return jsonb_build_object('ok', true); end if;
  return jsonb_build_object('ok', true, 'progress', zo__p(p));
end $$;

-- 管理者の「設定」に出す、使った額
create or replace function zo_admin_ai_usage(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions, pg_temp as $$
declare u zo_users;
begin
  u := zo__auth(p_token);
  if u.role <> 'admin' then raise exception 'ZO_FORBIDDEN'; end if;
  return (select jsonb_build_object('cap', zo__ai_cap(), 'yen', round(coalesce(sum(yen), 0), 1), 'n', count(*) filter (where status = 'done'),
    'failed', count(*) filter (where status <> 'done')) from zo_ai_usage);
end $$;

-- ---------- 権限：画面のキー（anon）には、公開する関数だけを許す ----------
do $$ declare f record; r text; begin
  for f in select p.oid::regprocedure::text as sig, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.proname like 'zo\_%' loop
    execute format('revoke all on function %s from public', f.sig);
    foreach r in array array['anon','authenticated'] loop
      if exists (select 1 from pg_roles where rolname = r) then
        execute format('revoke all on function %s from %I', f.sig, r);
        if f.proname not like 'zo\_\_%' and f.proname not like 'zo\_svc\_%' and f.proname <> 'zo_make_admin' then
          execute format('grant execute on function %s to %I', f.sig, r);
        end if;
      end if;
    end loop;
    -- サーバの役割（service_role）：サーバ専用の関数と、画面用の関数（サーバの中継から呼ぶとき）を許す
    if f.proname not like 'zo\_\_%' and exists (select 1 from pg_roles where rolname = 'service_role') then
      execute format('grant execute on function %s to service_role', f.sig);
    end if;
  end loop;
end $$;

notify pgrst, 'reload schema';
