# Botella · Plan de medición (10/12/2026)

Hecho con `ux-superpowers:telemetry-designer`. Parte del descubrimiento `2026-12-10-botella-discovery.md`.
Vale para las dos versiones: **elegante** (`nueva/`) y **pixel** (`pixel/`). Las dos mandan **los mismos nombres** a la tabla `events` de Supabase.

## 1. Qué medimos

| | Qué es | Meta | De dónde sale |
|---|---|---|---|
| **Métrica principal** | Conversaciones por semana con **3 o más voces** en las que **hablaron los dos** | Subir semana a semana; primera línea base en 2 semanas | Tablas `convos` + `messages` (no depende de eventos) |
| **Activación** | % de cuentas nuevas que mandan su **primera voz** (respuesta o botella) en las **primeras 24 h** | 75 % (simulación: 65 %) | `profiles` + `messages` + `bottles` |
| **Retención D1 / D7** | % de cuentas que vuelven a usar Botella **el día 1** y **el día 7** después de crearla | D1 ≥ 35 %, D7 ≥ 20 % | `profiles` + `events` (cualquier evento con su cuenta) |
| **Invitaciones** | Enlaces compartidos, enlaces abiertos y cuentas creadas desde un enlace | 1 de cada 5 cuentas nuevas llega por enlace | `events` |
| **Entender Botella** | De los que abren la app, cuántos eligen algo en la bienvenida y cuántos crean la cuenta | Medir línea base (la prueba real dijo que no se entiende a la primera) | `events` (por teléfono, `did`) |

**Salud (que no se rompa nada):**

| Métrica | Alerta |
|---|---|
| Reportes por cada 100 conversaciones | más de 3 |
| % de botellas sin respuesta a las 24 h (interno, nunca se muestra) | más de 40 % |

**Señales que avisan antes:** `botella_escuchada` el día 1 (predice activación) y `respuesta_enviada` del primer día (predice D1).

## 2. Eventos

Todos llevan, además, **`version`** (`'elegante'` o `'pixel'`, también en la columna `app`) y **`did`** (un número al azar guardado en el teléfono, para unir lo que pasa antes y después de crear la cuenta). La cuenta (`user_id`) la pone el servidor con `auth.uid()`; el cliente no la manda.

| Evento | Cuándo | Propiedades | Elegante | Pixel |
|---|---|---|---|---|
| `sesion_iniciada` | Se abre la app | `dias_desde_ultima`, `alto`, `ancho` | ✓ | ✓ (antes `abrio`) |
| `invitacion_abierta` | Llega con un enlace `?c=` | `tipo`: codigo · lectura · duo | ✓ | ✓ |
| `bienvenida_elegida` | Toca algo en la bienvenida | `via`: cuenta · escuchar · entrar · cuenta_tras_escuchar | ✓ | ✓ (antes `cuenta_directa`, `destapo`, `cuenta_desde_ejemplo`) |
| `registro_google` | Elige entrar con Google | — | — | ✓ (antes `google`) |
| `cuenta_creada` | Termina de crear la cuenta | `con_respuesta`, `invitado` | ✓ | ✓ |
| `temas_elegidos` | Guarda sus temas | `n`, `temas` | ✓ | — |
| `botella_escuchada` | Abre o escucha una botella | `primera` | ✓ | ✓ (antes `escucho_primera`, `escucha_playa`) |
| `voz_grabada` | Termina de grabar | `segundos`, `pantalla` | ✓ | ✓ (antes `grabo`) |
| `respuesta_enviada` | Manda su voz a una botella | `primera`, `segundos` | ✓ | ✓ (antes `respondio_primera`) |
| `botella_lanzada` | Lanza una botella | `tipo`: normal · dorada · lejos · color · duo; `tema`; `ms_desde_grabar` (pixel) | ✓ | ✓ (antes `lanzo`) |
| `nombres_compartidos` | Acepta compartir su nombre | — | ✓ | ✓ |
| `reporte_creado` | Reporta | `motivo` | ✓ | ✓ |
| `bloqueo` | Bloquea | — | ✓ | ✓ |
| `invitacion_compartida` | Copia o comparte su enlace | `via`: copiar · compartir | ✓ (antes `invitacion_copiada`) | ✓ |

Otros de la elegante, con el mismo formato: `racha_dia`, `mar_vista`, `momento_respuesta`, `mes_visto`, `mes_compartido`, `presentacion_grabada`, `botella_regalada`, `botella_retirada`, `bloqueo_deshecho`, `pausa_cambiada`, `avisos_cambiados`, `cuenta_borrada`, `comentario` (solo el ánimo; el texto no sale del teléfono).

**Privacidad.** Nunca se manda nombre, correo, teléfono, distrito, texto escrito, audio ni enlaces de voz. Un filtro en cada versión quita esas claves (y `id`) y cualquier texto de más de 40 letras. En el modo demo (`?demo`) no sale nada al servidor; los eventos solo se guardan en el teléfono (`bn.ev`), como antes. El envío no bloquea la app y los errores se ignoran.

## 3. Qué hacer según lo que veamos

| Métrica | Si sube | Si se queda igual | Si baja |
|---|---|---|---|
| Entender Botella (abre → cuenta) | Mantener la frase y el ejemplo | Probar otro ejemplo en la bienvenida | Prueba de 5 segundos con 5 personas reales |
| Activación | Seguir | Mirar dónde se cae: ¿escucha pero no graba? | Simplificar la primera respuesta |
| D1 / D7 | Invertir en invitar | Revisar avisos de "te respondieron" | Mirar el % de botellas sin respuesta antes de agregar funciones |
| Sin respuesta a 24 h | — | — | Subir el alcance de la botella antes que nada |

**Escuchar a la gente:** la hoja "¿Qué tal Botella?" (solo el ánimo va al servidor), una prueba con 5 personas reales por mes y los reportes, que revisa una persona del equipo.

## 4. Paso manual en Supabase (no se aplicó en ningún servidor)

1. En Supabase > SQL Editor, correr las tres líneas nuevas del bloque **MEDICIÓN** de `supabase/schema.sql` (o el archivo completo, que se puede correr varias veces):
   ```sql
   create index if not exists events_user_at on public.events (user_id, at) where user_id is not null;
   create index if not exists events_app_name_at on public.events (app, name, at);
   create index if not exists events_did on public.events ((props->>'did'));
   ```
   No hacen falta columnas nuevas: `events` ya tiene `app`, `name`, `props`, `user_id` y `at`.
2. (Opcional) Pasar los eventos viejos de la pixel a los nombres nuevos, para que el panel no se corte:
   ```sql
   update public.events set name = case name
     when 'abrio' then 'sesion_iniciada' when 'lanzo' then 'botella_lanzada' when 'grabo' then 'voz_grabada'
     when 'escucho_primera' then 'botella_escuchada' when 'escucha_playa' then 'botella_escuchada'
     when 'respondio_primera' then 'respuesta_enviada' when 'google' then 'registro_google'
     when 'cuenta_directa' then 'bienvenida_elegida' when 'destapo' then 'bienvenida_elegida' when 'cuenta_desde_ejemplo' then 'bienvenida_elegida'
     else name end
   where app = 'pixel' and name in ('abrio','lanzo','grabo','escucho_primera','escucha_playa','respondio_primera','google','cuenta_directa','destapo','cuenta_desde_ejemplo');
   ```

## 5. Consultas para el panel

Se corren en el SQL Editor de Supabase (la app no puede leer `events`). Las fechas están en hora del servidor (UTC).

**Métrica principal: conversaciones de ida y vuelta por semana**
```sql
select date_trunc('week', c.created_at)::date as semana,
       count(*) as conversaciones,
       count(*) filter (where v.voces >= 3 and v.hablantes = 2) as ida_y_vuelta
from public.convos c
cross join lateral (select count(*) as voces, count(distinct m.sender) as hablantes
                    from public.messages m where m.convo_id = c.id and m.voice is not null) v
where c.created_at > now() - interval '12 weeks'
group by 1 order by 1 desc;
```

**Activación: primera voz en 24 h, por semana y versión**
```sql
with nuevos as (
  select p.id, p.created_at,
         (select e.app from public.events e where e.user_id = p.id order by e.at limit 1) as version,
         least((select min(m.created_at) from public.messages m where m.sender = p.id and m.voice is not null),
               (select min(b.created_at) from public.bottles b where b.owner = p.id)) as primera_voz
  from public.profiles p where p.created_at > now() - interval '12 weeks')
select date_trunc('week', created_at)::date as semana, coalesce(version, '?') as version,
       count(*) as cuentas,
       count(*) filter (where primera_voz <= created_at + interval '24 hours') as activadas,
       round(100.0 * count(*) filter (where primera_voz <= created_at + interval '24 hours') / count(*), 1) as pct
from nuevos group by 1, 2 order by 1 desc, 2;
```

**Retención D1 y D7, por semana y versión**
```sql
with c as (
  select p.id, p.created_at::date as d0,
         (select e.app from public.events e where e.user_id = p.id order by e.at limit 1) as version
  from public.profiles p where p.created_at > now() - interval '12 weeks' and p.created_at::date < current_date),
dias as (select distinct user_id, at::date as d from public.events where user_id is not null)
select date_trunc('week', d0)::date as semana, coalesce(version, '?') as version, count(*) as cuentas,
       round(100.0 * count(*) filter (where exists (select 1 from dias x where x.user_id = c.id and x.d = c.d0 + 1)) / count(*), 1) as d1,
       round(100.0 * count(*) filter (where c.d0 <= current_date - 7 and exists (select 1 from dias x where x.user_id = c.id and x.d = c.d0 + 7))
             / nullif(count(*) filter (where c.d0 <= current_date - 7), 0), 1) as d7
from c group by 1, 2 order by 1 desc, 2;
```

**Invitaciones por semana**
```sql
select date_trunc('week', at)::date as semana,
       count(*) filter (where name = 'invitacion_compartida') as enlaces_compartidos,
       count(distinct coalesce(user_id::text, props->>'did')) filter (where name = 'invitacion_compartida') as personas_que_invitan,
       count(distinct props->>'did') filter (where name = 'invitacion_abierta') as enlaces_abiertos,
       count(*) filter (where name = 'cuenta_creada' and (props->>'invitado')::boolean) as cuentas_por_enlace,
       count(*) filter (where name = 'cuenta_creada') as cuentas
from public.events where at > now() - interval '12 weeks'
group by 1 order by 1 desc;
```

**Entender Botella: embudo de la bienvenida (últimos 7 días, por teléfono)**
```sql
select app as version,
       count(distinct props->>'did') filter (where name = 'sesion_iniciada') as abrieron,
       count(distinct props->>'did') filter (where name = 'bienvenida_elegida') as eligieron_algo,
       count(distinct props->>'did') filter (where name = 'cuenta_creada') as crearon_cuenta,
       count(distinct props->>'did') filter (where name = 'botella_escuchada') as escucharon,
       count(distinct props->>'did') filter (where name in ('respuesta_enviada', 'botella_lanzada')) as mandaron_voz
from public.events where at > now() - interval '7 days'
group by 1;
```

**Salud: botellas sin respuesta a las 24 h y reportes por 100 conversaciones (por semana)**
```sql
select date_trunc('week', b.created_at)::date as semana, count(*) as botellas,
       round(100.0 * count(*) filter (where not exists (select 1 from public.convos c where c.bottle_id = b.id and c.created_at <= b.created_at + interval '24 hours')) / count(*), 1) as pct_sin_respuesta_24h
from public.bottles b where b.created_at between now() - interval '12 weeks' and now() - interval '24 hours'
group by 1 order by 1 desc;

with r as (select date_trunc('week', at) as s, count(*) as n from public.events
           where name = 'reporte_creado' and at > now() - interval '12 weeks' group by 1),
     c as (select date_trunc('week', created_at) as s, count(*) as n from public.convos
           where created_at > now() - interval '12 weeks' group by 1)
select c.s::date as semana, round(100.0 * coalesce(r.n, 0) / c.n, 2) as reportes_por_100
from c left join r using (s) order by 1 desc;
```

## 6. Límites conocidos

- El código de invitación es el mismo para muchas personas, así que se sabe **cuántas** cuentas llegan por enlace, no **quién** las trajo. [H] Un código por persona lo resolvería.
- Las conversaciones con las botellas de ejemplo de la bienvenida cuentan en la métrica principal; si pesan mucho, hay que excluirlas.
- `respuesta_enviada` se registra al enviar; si la subida falla, el evento ya salió (se reintenta desde la misma pantalla).
- Prueba automática: `node test/eventos.js` (Supabase falso; revisa nombres, `version`, `did`, privacidad y que `?demo` no mande nada).
