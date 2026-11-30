-- Códigos de invitación por anuncio. Cada pieza lleva su propio código en el enlace (?c=...),
-- así sabemos en Supabase de qué anuncio vino cada persona (profiles.code_used).
-- Tope por código = lugares de la tanda. Pegar en Supabase > SQL Editor. Se puede volver a correr.
insert into public.codes(code, max_uses) values
  ('META-PREGUNTA', 60),   -- pieza 1 · La pregunta
  ('META-SINFOTO', 60),    -- pieza 2 · Sin foto
  ('META-NOSOLO', 60),     -- pieza 3 · Nadie está tan solo
  ('META-MAREA', 60),      -- pieza 4 · La marea de las 21:00
  ('META-RESPONDIO', 60),  -- pieza 5 · Me respondió
  ('META-TANDA', 60),      -- pieza 6 · Tanda 1
  ('TIKTOK-01', 100),      -- enlace de la bio de TikTok
  ('CREADOR-01', 50), ('CREADOR-02', 50), ('CREADOR-03', 50)
on conflict (code) do nothing;

-- Reporte del embudo por código (lo usa el agente analista). Solo lectura.
-- Activado = alguna botella o respuesta suya recibió respuesta.
-- select p.code_used, count(*) cuentas from profiles p where p.code_used like 'META-%' group by 1 order by 2 desc;
