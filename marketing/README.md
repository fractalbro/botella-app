# Marketing de Botella

Plan completo (Claude Doc): https://claude.ai/artifact/Fi4dDb18sMbf3KuMueM9iS

## Qué hay aquí
| Archivo | Para qué |
| --- | --- |
| `reglas.md` | Reglas de tono, contenido, normas de Meta/TikTok y dinero. Todo agente las lee primero. |
| `piezas/` | Las 6 piezas de la prueba (1080×1920) y `ad.html`, la plantilla con la que se generan. |
| `meta/plan-semana-1.json` | Campaña, público y anuncios de la semana 1. |
| `meta/meta.mjs` | Herramienta del comprador de medios: `revisar`, `crear` (todo en pausa), `informe`, `activar --ok-de-cesar`. |
| `codigos.sql` | Un código de invitación por anuncio: así Supabase sabe de qué pieza viene cada persona. |
| `../.claude/agents/mkt-*.md` | Los 8 agentes del equipo. |
| `../nueva/medir.js` | Píxel de Meta en la app. Apagado mientras `metaPixel` esté vacío en `config.js`. |

## Embudo que se mide
Visita (PageView) → Escuchó → Registro completo (CompleteRegistration) → Primera voz → Activado (recibió su primera respuesta) → Volvió (otro día).
Cada paso se manda una sola vez por persona, sin nombre, correo ni voz; solo el código con el que llegó (`origen`).

## Cómo corre el equipo
1. Lunes 9:00 Lima: `mkt-analista` hace el informe (Meta + Supabase) y aplica las reglas de corte.
2. `mkt-estratega` decide la semana y reparte: `mkt-investigador` → `mkt-redactor` → `mkt-creativo` → `mkt-guardian`.
3. `mkt-medios` deja todo creado en Meta EN PAUSA.
4. Cesar recibe un solo mensaje para aprobar. Con su OK, `mkt-medios` activa hasta el tope aprobado.
5. `mkt-comunidad` prepara respuestas a comentarios y mensajes como borradores.

## Lo que falta para encender
- Píxel: poner su número en `config.js` → `metaPixel`.
- Correr `codigos.sql` en Supabase.
- Secretos del entorno: `META_TOKEN`, `META_AD_ACCOUNT`, `META_PAGE_ID`, `META_IG_ID`, `META_PIXEL_ID`, `META_LIMA_KEY`, `META_TOPE_DIARIO`.
