// Prueba de medición: con un Supabase falso, revisa que la elegante y la pixel manden a la tabla `events`
// los nombres del plan (docs/ux-discovery/medicion.md), con `version`, sin datos personales, y que ?demo no mande nada.
// Uso: node test/eventos.js   (sirve el repo dentro de este mismo proceso; no toca ningún servidor real)
const { chromium, devices } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), PORT = 4620;
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/json', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  if (p.startsWith('/api/')) { r.writeHead(200, { 'content-type': 'application/json' }); return r.end('{"ok":true}'); }
  if (p === '/vendor/supabase.js') p = '/test/fake-supabase.js';
  if (p === '/config.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end("window.BOTELLA={url:'https://t.supabase.co',key:'k'}"); }
  fs.readFile(path.join(root, p), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); });
});
// Nombres del plan (medicion.md). Cualquier otro nombre hace fallar la prueba.
const PLAN = new Set(['sesion_iniciada', 'bienvenida_elegida', 'invitacion_abierta', 'registro_google', 'cuenta_creada', 'temas_elegidos', 'botella_escuchada', 'voz_grabada', 'respuesta_enviada', 'botella_lanzada', 'nombres_compartidos', 'reporte_creado', 'bloqueo', 'invitacion_compartida',
  'racha_dia', 'mar_vista', 'momento_respuesta', 'mes_visto', 'mes_compartido', 'presentacion_grabada', 'botella_regalada', 'botella_retirada', 'bloqueo_deshecho', 'pausa_cambiada', 'avisos_cambiados', 'cuenta_borrada', 'comentario']);
const PII = /Ana Prueba|ana@prueba\.com|secreto1|Lince|Miraflores/;
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FALLA') + ' ' + m); if (!c) fails++; };

(async () => {
  await new Promise(res => srv.listen(PORT, res));
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const page = async url => { const ctx = await b.newContext({ ...devices['iPhone 13'], permissions: ['microphone'], serviceWorkers: 'block' }); const p = await ctx.newPage(); const errs = [];
    await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort()); p.on('pageerror', e => errs.push(e.message));
    await p.goto(`http://localhost:${PORT}${url}`); await p.waitForTimeout(1500); return { p, ctx, errs }; };
  const events = p => p.evaluate(() => (window.__db && window.__db.events) || []);
  const names = evs => evs.map(e => e.name);
  const check = (evs, who) => {
    ok(evs.every(e => PLAN.has(e.name)), `${who}: todos los nombres están en el plan (${[...new Set(names(evs))].join(', ')})`);
    ok(evs.every(e => e.app === who && e.props && e.props.version === who), `${who}: app y props.version = '${who}'`);
    ok(evs.every(e => typeof e.props.did === 'string' && e.props.did.length > 8), `${who}: cada evento lleva did (número al azar del teléfono)`);
    ok(evs.every(e => !('user_id' in e)), `${who}: user_id lo pone el servidor (auth.uid()), no el cliente`);
    ok(!PII.test(JSON.stringify(evs)), `${who}: sin nombre, correo, contraseña ni distrito`);
  };

  // 1) Elegante con servidor: bienvenida → cuenta → temas
  { const { p, ctx, errs } = await page('/nueva/?c=BOTELLA-01');
    await p.locator('.scr [data-go=cuenta]').first().click(); await p.waitForTimeout(700);
    for (const v of ['Ana Prueba', 'ana@prueba.com']) { await p.fill('#ci', v); await p.locator('.btn-a[form=f]').click(); await p.waitForTimeout(700); }
    await p.fill('#ci', 'secreto1'); await p.locator('.cage').click(); await p.locator('.btn-a[form=f]').click(); await p.waitForTimeout(1200);
    const chips = p.locator('.chip'); for (let i = 0; i < 3; i++) await chips.nth(i).click(); await p.locator('#go').click(); await p.waitForTimeout(2000);
    // lanzar una botella: grabar, escuchar y enviar (un toque en la botella del deslizador también envía)
    await p.evaluate(() => LV.ev("go('lanzar')")); await p.waitForTimeout(900);
    await p.locator('.scr #mic').last().click(); await p.waitForTimeout(2200); await p.locator('.scr #mic').last().click({ force: true }); await p.waitForTimeout(900);
    await p.locator('.scr #sl .knob').last().click(); await p.waitForTimeout(2500);
    const evs = await events(p), n = names(evs);
    const bl = evs.find(e => e.name === 'botella_lanzada'); ok(bl && bl.props.tipo === 'normal' && typeof bl.props.tema === 'string', "elegante: botella_lanzada{tipo:'normal', tema}");
    const vg = evs.find(e => e.name === 'voz_grabada'); ok(vg && vg.props.pantalla === 'lanzar' && vg.props.segundos >= 1, "elegante: voz_grabada{segundos, pantalla:'lanzar'}");
    for (const k of ['sesion_iniciada', 'invitacion_abierta', 'bienvenida_elegida', 'cuenta_creada', 'temas_elegidos']) ok(n.includes(k), `elegante: llegó ${k}`);
    const cc = evs.find(e => e.name === 'cuenta_creada'); ok(cc && cc.props.invitado === true, 'elegante: cuenta_creada{invitado:true} al llegar con enlace');
    const be = evs.find(e => e.name === 'bienvenida_elegida'); ok(be && be.props.via === 'cuenta', "elegante: bienvenida_elegida{via:'cuenta'}");
    const te = evs.find(e => e.name === 'temas_elegidos'); ok(te && te.props.n === 3, 'elegante: temas_elegidos{n:3}');
    check(evs, 'elegante'); ok(!errs.length, 'elegante: sin errores de página ' + errs.join(' | ')); await ctx.close(); }

  // 2) Elegante en demo: nada sale al servidor (el registro local sigue)
  { const { p, ctx } = await page('/nueva/?demo');
    await p.locator('.scr [data-go=cuenta]').first().click(); await p.waitForTimeout(700); await p.fill('#ci', 'Ana Prueba'); await p.locator('.btn-a[form=f]').click(); await p.waitForTimeout(500);
    ok((await events(p)).length === 0, 'elegante ?demo: 0 eventos al servidor');
    ok((await p.evaluate(() => JSON.parse(localStorage.getItem('bn.ev') || '[]').length)) > 0, 'elegante ?demo: sigue guardando en el teléfono (bn.ev)'); await ctx.close(); }

  // 3) Pixel con servidor: abrir con enlace → crear cuenta
  { const { p, ctx, errs } = await page('/pixel/?c=BOTELLA-01');
    await p.locator('#mk').click(); await p.waitForTimeout(800);
    const evs = await events(p), n = names(evs);
    for (const k of ['sesion_iniciada', 'invitacion_abierta', 'bienvenida_elegida']) ok(n.includes(k), `pixel: llegó ${k}`);
    ok(!n.some(k => ['abrio', 'lanzo', 'grabo', 'destapo', 'cuenta_directa'].includes(k)), 'pixel: ya no salen los nombres viejos');
    check(evs, 'pixel'); ok(!errs.length, 'pixel: sin errores de página ' + errs.join(' | ')); await ctx.close(); }

  // 4) Pixel en demo
  { const { p, ctx } = await page('/pixel/?demo'); await p.locator('#mk').click(); await p.waitForTimeout(800);
    ok((await events(p)).length === 0, 'pixel ?demo: 0 eventos al servidor'); await ctx.close(); }

  await b.close(); srv.close(); console.log(fails ? `\n${fails} fallas` : '\nTodo bien'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
