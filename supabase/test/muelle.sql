-- El Muelle como una tienda: saldo, compras simuladas, gastos, devoluciones e historial (10/12).
\set ON_ERROR_STOP 1
create or replace function pg_temp.as_user(u uuid) returns void language sql as $$ select set_config('request.uid', u::text, false) $$;
create or replace function pg_temp.ok(c boolean, msg text) returns void language plpgsql as $$ begin if c is not true then raise exception 'FALLÓ: %', msg; end if; raise notice 'ok · %', msg; end $$;
create or replace function pg_temp.falla(q text, frag text) returns boolean language plpgsql as $$ begin execute q; return false; exception when others then return sqlerrm like '%' || frag || '%'; end $$;
insert into auth.users(id) values ('00000000-0000-0000-0000-0000000000a1'), ('00000000-0000-0000-0000-0000000000a2');
set role authenticated;
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a2'); insert into profiles(id, name, district, topics, code_used) values (auth.uid(), 'Bo', 'Lince', '{Música}', 'BOTELLA-01');
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a1'); insert into profiles(id, name, district, topics, code_used) values (auth.uid(), 'Al', 'Lince', '{Música}', 'BOTELLA-01');
select pg_temp.ok((select count(*) from my_moves() where reason = 'bienvenida') = 4, 'el regalo de bienvenida queda en el historial');
select launch_bottle('Pregunta', null, auth.uid() || '/d1.m4a', 10, null, 'free', 'Música', null, true);
select pg_temp.ok((select bottles = 3 and tide_left = 0 from profiles where id = auth.uid()), 'la dorada cuesta solo una dorada');
select launch_bottle('Pregunta', null, auth.uid() || '/n1.m4a', 10, null, 'free', 'Música', null, false);
select launch_bottle('Pregunta', null, auth.uid() || '/n2.m4a', 10, null, 'free', 'Música', null, false);
select launch_bottle('Pregunta', null, auth.uid() || '/n3.m4a', 10, null, 'free', 'Música', null, false);
select pg_temp.ok((select bottles = 0 from profiles where id = auth.uid()), 'sin normales');
select beta_get('tide');
select launch_bottle('Pregunta', null, auth.uid() || '/d2.m4a', 10, null, 'free', 'Música', null, true);
select pg_temp.ok((select tide_left = 0 and bottles = 0 from profiles where id = auth.uid()), 'sin normales igual se puede lanzar una dorada');
select launch_bottle('Pregunta', null, auth.uid() || '/f1.m4a', 10, null, 'far', 'Música', null, false);
select pg_temp.ok((select far_left = 0 from profiles where id = auth.uid()), 'y una que llega lejos');
select pg_temp.ok(pg_temp.falla($$select launch_bottle('Pregunta', null, auth.uid() || '/x.m4a', 10, null, 'free', 'Música', null, false)$$, 'Consigue más en el Muelle'), 'el error lleva al Muelle, donde ahora sí se consigue');
select beta_get('p1'); select beta_get('p1'); select beta_get('p1');
select pg_temp.ok((select bottles = 3 from profiles where id = auth.uid()), 'el Muelle da normales de a una');
select pg_temp.ok(pg_temp.falla($$select beta_get('p1')$$, 'ya conseguiste 3'), 'hasta 3 de cada botella al día');
select pg_temp.ok((select count(*) from my_moves() where reason = 'tienda') = 4 and (select count(*) from my_moves() where reason = 'lanzar') = 6, 'cada compra y cada lanzamiento queda en el historial');
-- regalo
reset role;
insert into convos(id, a, b) values ('0000c000-0000-4000-8000-0000000000a1', '00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-0000000000a2');
set role authenticated;
select send_gift('0000c000-0000-4000-8000-0000000000a1');
select pg_temp.ok((select count(*) from my_moves() where reason = 'regalo_mandado' and delta = -1) = 1, 'el regalo mandado queda en el historial');
select pg_temp.as_user('00000000-0000-0000-0000-0000000000a2');
select pg_temp.ok((select count(*) from my_moves() where reason = 'regalo_recibido') = 1 and (select bottles = 4 from profiles where id = auth.uid()), 'quien recibe ve el regalo y su botella');
select pg_temp.ok((select count(*) from wallet_moves) = (select count(*) from my_moves()), 'solo veo mis movimientos');
-- devolución: una dorada que pasó 7 días sin respuesta vuelve a su dueño
reset role;
delete from convos where id = '0000c000-0000-4000-8000-0000000000a1';
delete from convos where bottle_id = (select id from bottles where voice like '%0a1/d1.m4a'); -- las personas de ejemplo pudieron responderla
update bottles set created_at = now() - interval '8 days' where voice like '%0a1/d1.m4a';
select tick();
select pg_temp.ok((select tide_left = 1 from profiles where id = '00000000-0000-0000-0000-0000000000a1'), 'la dorada sin respuesta en 7 días vuelve como dorada');
select pg_temp.ok((select count(*) from notices where to_id = '00000000-0000-0000-0000-0000000000a1' and kind = 'refund') = 1, 'y llega un aviso');
select tick();
select pg_temp.ok((select tide_left = 1 from profiles where id = '00000000-0000-0000-0000-0000000000a1'), 'se devuelve una sola vez');
-- los días seguidos dan botellas (ya no vidrios)
select pg_temp.ok((select count(*) from unlock_plan() where kind = 'glass') = 0, 'los premios por días seguidos son botellas');
update profiles set streak = 2, streak_day = lima_today() - 1, unlocks = '{2}' where id = '00000000-0000-0000-0000-0000000000a2';
create temp table b0 as select bottles from profiles where id = '00000000-0000-0000-0000-0000000000a2';
select bump_streak('00000000-0000-0000-0000-0000000000a2');
select pg_temp.ok((select bottles from profiles where id = '00000000-0000-0000-0000-0000000000a2') = (select bottles from b0) + 2, 'a los 3 días seguidos ganas 2 normales');
select pg_temp.ok((select count(*) from wallet_moves where who = '00000000-0000-0000-0000-0000000000a2' and reason = 'racha' and item = 'free' and delta = 2) = 1, 'y queda en el historial');
\echo 'MUELLE OK'
