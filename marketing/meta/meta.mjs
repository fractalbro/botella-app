// Herramienta del agente comprador de medios. Habla con la API de Marketing de Meta.
// REGLA: todo se crea EN PAUSA. Activar solo con el OK escrito de Cesar y hasta el tope aprobado.
// Variables de entorno (secretos del entorno, nunca en el repo):
//   META_TOKEN        token de usuario del sistema con ads_management
//   META_AD_ACCOUNT   act_XXXXXXXX
//   META_PAGE_ID      página de Facebook de Botella
//   META_IG_ID        cuenta de Instagram profesional (opcional)
//   META_PIXEL_ID     conjunto de datos / Píxel
//   META_LIMA_KEY     clave de la ciudad de Lima en Meta (se busca con search?type=adgeolocation&q=Lima)
//   META_TOPE_DIARIO  tope diario en soles aprobado por Cesar (ej. 43)
// Uso:
//   node marketing/meta/meta.mjs revisar                       → muestra lo que haría, sin tocar Meta
//   node marketing/meta/meta.mjs crear plan-semana-1.json      → crea campaña, conjunto y anuncios EN PAUSA
//   node marketing/meta/meta.mjs informe [dias]                → gasto y resultados por anuncio
//   node marketing/meta/meta.mjs activar <id> --ok-de-cesar    → activa un objeto ya revisado
import fs from 'node:fs'; import path from 'node:path';
const V = 'v21.0', G = `https://graph.facebook.com/${V}`;
const E = process.env, [, , cmd, arg, flag] = process.argv;
const need = k => { if (!E[k]) { console.error(`Falta ${k}`); process.exit(1); } return E[k]; };
async function api(p, params = {}, method = 'GET') {
  const body = new URLSearchParams({ access_token: need('META_TOKEN'), ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, typeof v === 'object' ? JSON.stringify(v) : String(v)])) });
  const r = await fetch(method === 'GET' ? `${G}/${p}?${body}` : `${G}/${p}`, method === 'GET' ? {} : { method, body });
  const j = await r.json(); if (j.error) throw new Error(`${p}: ${j.error.message}`); return j;
}
const leer = f => JSON.parse(fs.readFileSync(path.resolve(path.dirname(new URL(import.meta.url).pathname), f), 'utf8'));
const tope = () => Number(E.META_TOPE_DIARIO || 0);

async function crear(planFile, soloMostrar) {
  const plan = leer(planFile || 'plan-semana-1.json'), acct = soloMostrar ? 'act_DEMO' : need('META_AD_ACCOUNT');
  const diario = plan.campana.presupuesto_diario_soles;
  if (!soloMostrar && !E.META_LIMA_KEY) throw new Error('Falta META_LIMA_KEY (la clave de Lima en Meta): sin ella el anuncio saldría a todo el Perú.');
  if (!soloMostrar && diario > tope()) throw new Error(`El plan pide S/ ${diario} al día y el tope aprobado es S/ ${tope()}.`);
  const pasos = [];
  pasos.push(['campaña', { name: plan.campana.nombre, objective: plan.campana.objetivo, status: 'PAUSED', special_ad_categories: [], daily_budget: Math.round(diario * 100), bid_strategy: 'LOWEST_COST_WITHOUT_CAP' }]);
  pasos.push(['conjunto', { name: `${plan.campana.nombre} · ${plan.publico.edad_min}-${plan.publico.edad_max}`, status: 'PAUSED', billing_event: 'IMPRESSIONS', optimization_goal: 'OFFSITE_CONVERSIONS', promoted_object: { pixel_id: E.META_PIXEL_ID || 'PIXEL', custom_event_type: 'COMPLETE_REGISTRATION' }, targeting: { geo_locations: E.META_LIMA_KEY ? { cities: [{ key: E.META_LIMA_KEY, radius: plan.publico.radio_km, distance_unit: 'kilometer' }] } : { countries: [plan.publico.pais] }, age_min: plan.publico.edad_min, age_max: plan.publico.edad_max, targeting_automation: { advantage_audience: 1 } } }]);
  for (const p of plan.piezas) pasos.push(['anuncio', { name: `Pieza ${p.id} · ${p.codigo}`, status: 'PAUSED', link: `${plan.enlace_base}?c=${p.codigo}&utm_source=meta&utm_content=${p.codigo}`, ...p }]);
  if (soloMostrar) { pasos.forEach(([t, o]) => console.log(t.padEnd(9), o.name, o.link || '')); return; }
  const camp = await api(`${acct}/campaigns`, pasos[0][1], 'POST');
  const set = await api(`${acct}/adsets`, { ...pasos[1][1], campaign_id: camp.id }, 'POST');
  const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../piezas');
  for (const [, a] of pasos.slice(2)) {
    const img = fs.readFileSync(path.join(dir, a.imagen)).toString('base64');
    const up = await api(`${acct}/adimages`, { bytes: img }, 'POST'), hash = Object.values(up.images)[0].hash;
    const cr = await api(`${acct}/adcreatives`, { name: a.name, object_story_spec: { page_id: need('META_PAGE_ID'), ...(E.META_IG_ID ? { instagram_user_id: E.META_IG_ID } : {}), link_data: { link: a.link, message: a.texto, name: a.titulo, image_hash: hash, call_to_action: { type: a.boton, value: { link: a.link } } } } }, 'POST');
    const ad = await api(`${acct}/ads`, { name: a.name, adset_id: set.id, creative: { creative_id: cr.id }, status: 'PAUSED' }, 'POST');
    console.log('anuncio en pausa', ad.id, a.name);
  }
  console.log(`Listo. Campaña ${camp.id} y todo lo demás quedó EN PAUSA. Falta el OK de Cesar para activar.`);
}
async function informe(dias = 7) {
  const r = await api(`${need('META_AD_ACCOUNT')}/insights`, { level: 'ad', date_preset: dias <= 7 ? 'last_7d' : 'last_30d', fields: 'ad_name,spend,impressions,clicks,actions,cost_per_action_type' });
  for (const x of r.data) { const reg = (x.actions || []).find(a => /complete_registration/.test(a.action_type)); console.log(`${x.ad_name.padEnd(28)} S/ ${(+x.spend).toFixed(2).padStart(8)}  clics ${String(x.clicks).padStart(5)}  cuentas ${reg ? reg.value : 0}`); }
}
async function activar(id) {
  if (flag !== '--ok-de-cesar') throw new Error('Activar necesita --ok-de-cesar: solo después de que Cesar lo apruebe por escrito.');
  const o = await api(id, { fields: 'daily_budget' }); if (o.daily_budget && o.daily_budget / 100 > tope()) throw new Error('Supera el tope diario aprobado.');
  await api(id, { status: 'ACTIVE' }, 'POST'); console.log('Activado', id);
}
({ revisar: () => crear(arg, true), crear: () => crear(arg, false), informe: () => informe(+arg || 7), activar: () => activar(arg) }[cmd] || (() => console.log('Comandos: revisar | crear | informe | activar')))().catch(e => { console.error(e.message); process.exit(1); });
