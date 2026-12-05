\set ON_ERROR_STOP 0
\set ON_ERROR_ROLLBACK on
insert into auth.users (id,email,raw_user_meta_data,email_confirmed_at) values
 ('00000000-0000-0000-0000-00000000000a','robinhoreus11@gmail.com','{"name":"Moataz"}',null),
 ('00000000-0000-0000-0000-00000000000b','student@x.com','{"name":"Ahmed"}',now()),
 ('00000000-0000-0000-0000-00000000000c','other@x.com','{"name":"Sara"}',now());
select 'owner before confirm role', role from profiles where name='Moataz';
update auth.users set email_confirmed_at=now() where email='robinhoreus11@gmail.com';
select 'owner after confirm role', role from profiles where name='Moataz';
insert into lessons(code,level,title,published) values ('A2.1.1','A2','What are you doing?',true),('A2.1.2','A2','draft',false);
-- ===== as student Ahmed
begin; set local role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000b',true); select set_config('request.jwt.claim.role','authenticated',true);
select 'student sees lessons', count(*) from lessons;
select 'student sees profiles', count(*) from profiles;
update profiles set role='admin', plan='pro', points=9999, name='Ahmed M' where id=auth.uid();
select 'after self-escalation', role, plan, points, name from profiles where id=auth.uid();
select 'award lesson', award_points('lesson','A2.1.1');
select 'award same again', award_points('lesson','A2.1.1');
select 'award bogus'; select award_points('hack','x');
commit;
begin; set local role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000b',true); select set_config('request.jwt.claim.role','authenticated',true);
select 'points/streak now', points, streak from profiles where id=auth.uid();
insert into progress(user_id,lesson_code) values (auth.uid(),'A2.1.1');
insert into progress(user_id,lesson_code) values ('00000000-0000-0000-0000-00000000000c','A2.1.1');
insert into lessons(code,level,title) values ('X','A1','hack');
insert into points_log(user_id,pts,reason) values (auth.uid(),500,'x');
select 'admin_overview as student'; select admin_overview();
select 'leaderboard', * from weekly_leaderboard();
insert into posts(user_id,body) values (auth.uid(),'Hello everyone');
insert into words(user_id,word) values (auth.uid(),'missed');
select 'pass level fail', pass_level('A2',60,80);
select 'pass level ok', pass_level('A2',85,75) is not null;
commit;
-- ===== as Sara: privacy
begin; set local role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000c',true); select set_config('request.jwt.claim.role','authenticated',true);
select 'sara sees ahmed words', count(*) from words;
select 'sara sees ahmed progress', count(*) from progress;
select 'sara sees posts', count(*) from posts;
delete from posts; select 'posts after sara delete', (select count(*) from posts);
select 'names', name from member_names(array['00000000-0000-0000-0000-00000000000b'::uuid]);
commit;
-- ===== anon
begin; set local role anon;
select 'anon lessons', count(*) from lessons;
select 'anon posts'; select count(*) from posts;
select 'anon verify', name, level from verify_certificate((select id from certificates limit 1));
commit;
-- ===== as owner admin
begin; set local role authenticated; select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-00000000000a',true); select set_config('request.jwt.claim.role','authenticated',true);
select 'admin overview', admin_overview();
select 'admin students', count(*) from admin_students();
select admin_set_plan('00000000-0000-0000-0000-00000000000b','pro', now()+interval '30 days');
select 'ahmed plan', plan from profiles where name like 'Ahmed%';
select 'admin sees drafts', count(*) from lessons;
select admin_set_role('00000000-0000-0000-0000-00000000000a','student');
commit;
