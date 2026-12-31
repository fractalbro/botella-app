// Botella · nueva. Prototipo navegable con datos de ejemplo. Una pantalla = una cosa.
{
// Con el servidor real (live.js), su código corre aquí adentro para usar los mismos nombres.
if (window.LVsrc) eval('(' + window.LVsrc + ')()');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), tabs = $('#tabs'), sheetRoot = $('#sheet-root');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Telemetría (plan en docs/ux-discovery/medicion.md): se guarda local y, con el servidor real (live.js), también va a la tabla `events`.
// Al servidor va sin bloquear y sin datos personales: nada de nombre, correo, teléfono, distrito, texto ni audio. En el modo demo no sale nada.
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__bip = e; });
const EV_NO = /^(id|nombre|name|correo|email|telefono|phone|distrito|district|texto|text|body|idea|audio|voz|voice|url)$/i;
const evProps = p => { const o = { version: 'elegante', did: (() => { try { let d = localStorage.getItem('bn.did'); if (!d) { d = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2); localStorage.setItem('bn.did', d); } return d; } catch (e) { return null; } })() };
  for (const [k, v] of Object.entries(p || {})) { if (EV_NO.test(k) || k in o) continue; if (v == null || typeof v === 'number' || typeof v === 'boolean') o[k] = v; else if (typeof v === 'string' && v.length <= 40) o[k] = v; else if (Array.isArray(v)) o[k] = v.filter(x => typeof x === 'string' && x.length <= 40).slice(0, 5); }
  return o; };
const track = (ev, props = {}) => { try { const k = 'bn.ev', a = JSON.parse(localStorage.getItem(k) || '[]'); a.push({ ev, t: Date.now(), ...props }); localStorage.setItem(k, JSON.stringify(a.slice(-500))); } catch (e) {}
  const sb = window.LV && window.LV.sb; if (sb) try { sb.from('events').insert({ name: ev, app: 'elegante', props: evProps(props) }).then(() => {}, () => {}); } catch (e) {} };
(() => { try { const l = +localStorage.getItem('bn.last') || 0, now = Date.now(); track('sesion_iniciada', { dias_desde_ultima: l ? Math.floor((now - l) / 864e5) : null, alto: innerHeight, ancho: innerWidth }); localStorage.setItem('bn.last', now); } catch (e) {} })();
const AUD = (() => { const mem = {}; let dbp;
  const db = () => dbp || (dbp = new Promise((ok, ko) => { try { const q = indexedDB.open('bn-voz', 1); q.onupgradeneeded = () => q.result.createObjectStore('a'); q.onsuccess = () => ok(q.result); q.onerror = () => ko(q.error); } catch (e) { ko(e); } }));
  const tx = (m, f) => db().then(d => new Promise((ok, ko) => { const t = d.transaction('a', m), r = f(t.objectStore('a')); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }));
  return {
    async put(blob) { const k = 'idb:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); mem[k] = URL.createObjectURL(blob); try { await tx('readwrite', st => st.put(blob, k)); } catch (e) {} return k; },
    now: k => mem[k] || null,
    async blob(k) { if (k && k.startsWith('blob:')) return fetch(k).then(r => r.blob()).catch(() => null); try { const b = await tx('readonly', st => st.get(k)); if (b) return b; } catch (e) {} return mem[k] ? fetch(mem[k]).then(r => r.blob()).catch(() => null) : null; },
    async url(k) { if (mem[k]) return mem[k]; try { const b = await tx('readonly', st => st.get(k)); if (b) return mem[k] = URL.createObjectURL(b); } catch (e) {} return null; },
    // al abrir la app se cargan todas, para que el play responda al instante
    warm() { return tx('readonly', st => st.getAllKeys()).then(ks => Promise.all((ks || []).map(k => this.url(k)))).catch(() => {}); },
    wipe() { try { indexedDB.deleteDatabase('bn-voz'); } catch (e) {} } }; })();
AUD.warm();
const HOY = { q: '¿Qué le dirías a tu yo de hace diez años?', done: () => store.get('hoy') };
const store = { get(k, d) { try { const v = localStorage.getItem('bn.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('bn.' + k, JSON.stringify(v)); } catch (e) {} } };

// ---------- datos de ejemplo (voces sintéticas) ----------
const PK = {"answer-3":[10,[0.77,0.42,0.12,0.12,0.81,0.64,0.63,0.59,0.79,0.22,0.12,1.0,0.82,0.72,0.67,0.51,0.12,0.12,0.83,0.64,0.58,0.6,0.6,0.58,0.29,0.97,0.12,0.12]],"majo-reply":[12,[0.84,0.58,0.87,0.12,0.48,0.87,0.79,0.82,0.12,0.12,1.0,0.79,0.82,0.7,0.55,0.76,0.57,0.12,0.8,0.95,0.87,0.89,0.4,0.91,0.77,0.82,0.12,0.12]],"majo-call":[9,[0.82,0.45,0.12,0.12,1.0,0.94,0.77,0.61,0.81,0.61,0.62,0.68,0.36,0.12,0.12,0.83,0.8,0.81,0.71,0.78,0.8,0.63,0.63,0.71,0.49,0.45,0.12,0.12]],"caro-reply":[9,[0.79,0.89,0.61,0.66,0.63,0.6,0.23,0.12,0.12,0.89,0.9,0.67,0.76,0.22,0.12,0.12,0.93,1.0,0.74,0.74,0.12,0.69,0.89,0.62,0.8,0.15,0.12,0.12]],"caro-call":[7,[0.88,0.85,0.12,0.12,0.12,0.12,0.98,0.64,0.71,0.81,0.68,0.93,0.61,0.57,1.0,0.12,0.12,0.12,0.12,0.81,0.67,0.82,0.77,0.63,0.56,0.12,0.12,0.12]],"ivan-call":[11,[0.97,0.54,0.86,0.12,0.12,0.41,0.9,0.66,0.77,0.38,0.12,0.12,1.0,0.39,0.74,0.63,0.79,0.62,0.37,0.12,0.12,0.95,0.63,0.83,0.84,0.43,0.12,0.12]],"belen-reply":[9,[0.89,0.64,0.63,0.72,0.79,0.12,0.12,0.5,0.76,0.73,0.73,0.63,1.0,0.15,0.12,0.12,0.9,0.76,0.93,0.68,0.74,0.59,0.7,0.48,0.7,0.28,0.12,0.12]],"belen-call":[8,[0.76,0.55,0.12,0.12,0.12,0.96,1.0,0.59,0.78,0.12,0.12,0.12,0.9,0.78,0.81,0.56,0.64,0.64,0.12,0.82,0.69,0.88,0.93,0.49,0.71,0.12,0.12,0.12]],"majo-say":[16,[0.88,0.12,0.85,1.0,0.97,0.69,0.53,0.12,0.75,0.68,0.78,0.48,0.88,0.65,0.12,0.92,0.95,0.75,0.82,0.76,0.93,0.9,0.72,0.54,1.0,0.73,0.78,0.12]],"leo-say":[13,[0.83,1.0,0.22,0.12,0.88,0.93,0.72,0.64,0.82,0.61,0.53,0.51,0.34,0.12,0.85,0.97,0.9,0.78,0.98,0.12,0.89,0.66,0.51,0.53,0.43,0.38,0.12,0.12]],"ivan-say":[16,[0.93,0.67,0.87,0.83,0.89,0.27,0.12,0.81,0.85,0.72,0.85,0.24,0.12,0.94,0.94,0.63,0.83,1.0,0.93,0.95,0.97,0.12,0.9,0.89,0.88,0.9,0.15,0.12]],"caro-say":[16,[0.88,0.12,0.89,0.71,0.72,0.62,0.62,0.12,1.0,0.83,0.63,0.82,0.89,1.0,0.81,0.74,0.12,0.96,0.65,1.0,0.67,0.72,0.88,0.12,0.99,0.75,0.54,0.12]],"belen-say":[17,[0.92,1.0,0.12,0.85,0.77,0.74,0.71,0.72,0.67,0.12,0.96,0.94,0.98,0.95,0.99,0.77,0.78,0.63,0.66,0.74,0.26,0.85,0.74,0.75,0.79,0.89,0.89,0.12]],"leo-reply":[11,[0.97,0.71,1.0,0.78,0.56,0.77,0.69,0.12,0.12,0.82,0.61,0.3,0.12,0.39,0.8,0.68,0.99,0.71,0.64,0.55,0.81,0.49,0.35,0.53,0.43,0.47,0.12,0.12]],"leo-call":[10,[0.92,0.44,0.12,0.12,0.74,0.97,0.86,0.62,0.22,0.57,0.81,0.83,0.85,0.52,0.27,0.12,0.12,0.72,1.0,0.28,0.12,0.12,0.67,0.88,0.6,0.2,0.12,0.12]],"answer-1":[13,[1.0,0.83,0.84,0.71,0.65,0.87,0.8,0.38,0.12,0.72,0.77,0.76,0.53,0.12,0.81,0.71,0.74,0.69,0.66,0.67,0.48,0.61,0.62,0.73,0.54,0.72,0.12,0.12]],"answer-2":[11,[0.61,1.0,0.68,0.56,0.64,0.12,0.12,0.71,0.64,0.73,0.26,0.92,0.39,0.12,0.42,0.83,0.64,0.5,0.32,0.12,0.12,0.78,0.64,0.57,0.52,0.31,0.12,0.12]],"ivan-reply":[13,[0.91,0.79,0.12,0.12,1.0,0.62,0.71,0.82,0.17,0.12,0.76,0.76,0.77,0.62,0.12,0.12,0.99,0.78,0.82,0.78,0.77,0.91,0.92,0.66,0.74,0.76,0.12,0.12]]};
const B = {
  majo: { theme: 'la música', tag: 'Música', name: 'Majo', kind: 'Pregunta', q: '¿Qué harías un domingo si nadie en esta ciudad te conociera?', v: 'majo-say', c: '#FF70A9' },
  caro: { theme: 'la ciudad', tag: 'La ciudad', name: 'Caro', kind: 'Pregunta', q: '¿Cuál es el mejor atardecer que has visto en Lima?', v: 'caro-say', c: '#FFB061', gold: true },
  ivan: { theme: 'la música', tag: 'Música', name: 'Iván', kind: 'Pregunta', q: '¿Qué canción te devuelve a tus 15 años?', v: 'ivan-say', c: '#FF70A9' },
  leo: { theme: 'el cine', tag: 'Cine', kind: 'Confesión', q: 'Me mudé a Lima hace tres meses y todavía no tengo con quién ir al cine.', v: 'leo-say', c: '#8E8CFF', name: 'Leo' },
  belen: { theme: 'los libros', tag: 'Libros', kind: 'Historia', q: 'El día que me perdí en el Centro y terminó siendo lo mejor.', v: 'belen-say', c: '#9FE3B0', name: 'Belén' }
};
const TEMAS = ['Música', 'Cine', 'Libros', 'Comida', 'Viajes', 'La ciudad', 'Fútbol', 'Arte', 'Tecnología', 'Filosofía', 'Amor', 'Trabajo'];
const TC = { 'Música': '#FF70A9', 'Cine': '#8E8CFF', 'Libros': '#9FE3B0', 'Comida': '#FF9F7A', 'Viajes': '#7CC8FF', 'La ciudad': '#FFB061', 'Fútbol': '#9BE38B', 'Arte': '#F59BD5', 'Tecnología': '#7FD8C9', 'Filosofía': '#C7B8FF', 'Amor': '#FF8E9E', 'Trabajo': '#A9BCCB' };
const tc = t => (typeof TC !== 'undefined' && TC[t]) || '#7FD8C9';
// El color de cada botella es el de su tema (como en la pixel). Solo la dorada tiene color propio.
Object.values(B).forEach(b => { if (b.tag) b.c = tc(b.tag); });
// El tipo de botella (normal, llega lejos, dorada, de regalo). Las especiales tienen vidrio propio (SPC).
const corkOf = x => x ? (x.gold || x.dorada ? 'tide' : x.far ? 'far' : x.gift ? 'gift' : '') : '';
const PRECIO = { '': 'S/ 0.90', far: 'S/ 3.90', tide: 'S/ 5.90', gift: 'S/ 2.90' };
const precio = k => `<span class="price"><s>${PRECIO[k]}</s><b>Gratis</b></span>`;
const AMA = { 'Música': 'la música', 'Cine': 'el cine', 'Libros': 'los libros', 'Comida': 'la comida', 'Viajes': 'viajar', 'La ciudad': 'la ciudad', 'Fútbol': 'el fútbol', 'Arte': 'el arte', 'Tecnología': 'la tecnología', 'Filosofía': 'la filosofía', 'Amor': 'el amor', 'Trabajo': 'su trabajo' };
const IDEAS = {
  Pregunta: ['¿Qué canción te devuelve a tus 15 años?', '¿Cuál es tu huarique favorito?', '¿Qué harías si mañana no tuvieras que trabajar?', '¿Qué película verías mil veces?', '¿Cuál fue el mejor consejo que te dieron?', '¿A qué lugar de Lima llevarías a alguien que no la conoce?', '¿Qué te hace reír aunque no quieras?', '¿Qué plato te recuerda a tu casa?', '¿Cuál es tu plan perfecto para un domingo?', '¿Qué aprendiste tarde y te hubiera gustado saber antes?', '¿Qué libro le recomendarías a un desconocido?', '¿A quién le darías las gracias hoy?', '¿Qué te da miedo y lo haces igual?', '¿Cuál es la mejor conversación que tuviste con un extraño?', '¿Qué serie te hizo desvelarte?', '¿Qué sonido te da paz?', '¿Qué harías con un día libre en la playa?', '¿Qué cosa pequeña te alegra el día?', '¿Qué viaje sigues soñando?', '¿Qué canción pondrías para empezar una fiesta?', '¿Cuál es tu mayor manía?', '¿Qué le preguntarías a tu yo de 80 años?', '¿Qué es lo más valiente que has hecho?', '¿Dónde se come el mejor ceviche, según tú?'],
  Confesión: ['Algo que nunca le he dicho a nadie…', 'Lo que más extraño de cuando era niño', 'Una costumbre rara que tengo', 'Lo que me cuesta pedir', 'Una vez fingí que me gustaba algo y…', 'Lo que hago cuando nadie me ve', 'La última vez que lloré con una película', 'Algo de lo que me arrepiento poco', 'Mi placer culposo musical', 'Lo que más me da vergüenza de mi celular', 'Algo que todavía no sé hacer', 'Un sueño que no le cuento a nadie', 'Lo que me pongo nervioso de decir en voz alta', 'Una mentira piadosa que sigo sosteniendo', 'La persona a la que todavía le debo una disculpa', 'Lo que me hace sentir solo en esta ciudad', 'Algo que me gustaría que alguien me pregunte', 'Lo más raro que he buscado en internet', 'Un miedo que parece tonto pero es real', 'Lo que haría si nadie me juzgara'],
  Historia: ['Lo más raro que me pasó en una combi', 'El mejor día de este año', 'Cómo conocí a mi mejor amigo', 'La vez que me perdí y terminó bien', 'Mi primer trabajo', 'Un viaje que salió todo mal', 'La noche en que no dormí y valió la pena', 'Un desconocido que me ayudó', 'La comida más rara que probé', 'La vez que dije que sí sin pensarlo', 'Mi peor cita', 'Un concierto que no olvido', 'El día que me mudé', 'La vez que me reí en el peor momento', 'Una tradición de mi familia', 'Lo que aprendí de mi abuela', 'Un verano que recuerdo', 'La vez que llegué tarde a algo importante', 'Algo que encontré en la calle', 'El mejor regalo que me dieron']
};
// Muestra 4 ideas a la vez y rota sin repetir hasta agotar; así nunca se ven las mismas.
const deck = {}; const nextIdeas = (k, pool, n = 4) => { const d = deck[k] = deck[k] && deck[k].length >= n ? deck[k] : [...(deck[k] || []), ...pool.slice().sort(() => Math.random() - .5).filter(x => !(deck[k] || []).includes(x))]; return d.splice(0, n); };
const S = {
  shore: store.get('shore', ['caro', 'ivan', 'leo', 'belen']),
  name: store.get('name', ''),
  convs: store.get('convs', null) || {
    leo: { stage: 0, unread: true, when: '9:41', msgs: [{ f: 'them', v: 'leo-say' }, { f: 'me', v: 'answer-1' }, { f: 'them', v: 'leo-reply' }] },
    belen: { stage: 0, when: 'Ayer', msgs: [{ f: 'them', v: 'belen-say' }, { f: 'me', v: 'answer-1' }] }
  },
  temas: store.get('temas', ['Música', 'Cine', 'La ciudad']),
  left: store.get('left', 3),
  mine: store.get('mine', null)
};
// Tipos de botella: la misma definición en la versión pixel y en el servidor (launch_bottle). Ninguna se paga: todas se ganan.
// Toda botella sigue llegando a más gente hasta que alguien responde; el tipo solo cambia con cuánta gente empieza y dónde se ve.
const TIPO = {
  '': ['Normal', 'Empieza con 12 personas que aman tu tema', 12],
  far: ['Que llega lejos', 'Empieza con 30 personas, también de temas cercanos', 30],
  tide: ['Dorada', 'Llega a 12 personas de tu tema y, por 48 horas, sale primero en el mar de todos', 12]
};
// Cómo se gana cada una: la misma regla que el servidor (tide, answer_delivery, home, unlock_plan).
const GANA = {
  '': 'Te llega una cada día, hasta juntar 9, y ganas otra por cada botella que respondes (hasta 3 al día).',
  far: 'La ganas al completar tu primer día (escuchar, responder y lanzar una botella) y a los 10 y 14 días seguidos.',
  tide: 'La ganas a los 2, 7 y 30 días seguidos, y cada lunes si esa semana respondiste a alguien.',
  gift: 'La ganas a los 5 y a los 21 días seguidos.'
};
const baseOf = x => x.far ? 30 : x.duo ? 20 : 12;
const reachOf = x => x ? (window.LV ? x.reached || 0 : x.reached || baseOf(x) + (x.heard || 0) * 3) : 0;
// Normales del día en la demo: la misma regla que el servidor (una por día hasta juntar 9; hasta 3 por responder).
const today = () => new Date().toLocaleDateString('en-CA');
const save = () => { store.set('shore', S.shore); store.set('convs', S.convs); store.set('name', S.name); store.set('temas', S.temas); store.set('left', S.left); store.set('mine', S.mine); };

// ---------- iconos ----------
const I = {
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/></svg>',
  plan: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/></svg>',
  bottle: '<svg viewBox="0 0 24 24"><path d="M10 2.5h4M10.5 2.5v4.2L8 10v9.5A2 2 0 0 0 10 21.5h4a2 2 0 0 0 2-2V10l-2.5-3.3V2.5"/></svg>',
  people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17.5 14.5a5 5 0 0 1 3.5 5"/></svg>',
  gift: '<svg viewBox="0 0 24 24"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8ZM12 8s1.5-4.5 4-3.5S15 8 12 8Z"/></svg>',
  rules: '<svg viewBox="0 0 24 24"><path d="M12 3l7.5 3v6c0 4.5-3.3 7.7-7.5 9-4.2-1.3-7.5-4.5-7.5-9V6Z"/><path d="M9 12l2 2 4-4"/></svg>',
  key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9Z"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>',
  out: '<svg viewBox="0 0 24 24"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 8l-4 4 4 4M5 12h10"/></svg>',
  dock: '<svg viewBox="0 0 24 24"><path d="M3 18h18M5 18V9l7-5 7 5v9M9 18v-5h6v5"/></svg>',
  knob: '<svg viewBox="0 0 48 48"><path d="M10 18h18c3 0 5 3 8 3h4v6h-4c-3 0-5 3-8 3H10a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><rect x="11" y="21.5" width="13" height="5" rx="2.5" fill="currentColor" opacity=".5"/></svg>'
};
I.micoff = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M4 4l16 16"/></svg>';
I.speaker = '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
I.logo = '<svg class="logo" viewBox="0 0 24 32" aria-hidden="true"><path d="M9.2 2.5h5.6M9.8 2.5v5.2C9.8 9.6 5 11.3 5 15.8v10.4A3.3 3.3 0 0 0 8.3 29.5h7.4a3.3 3.3 0 0 0 3.3-3.3V15.8c0-4.5-4.8-6.2-4.8-8.1V2.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.6 21.5v-1.6M10.6 23.4v-5.4M12.6 24.6v-7.8M14.6 22.8v-4.2M16.4 21.2v-1" stroke="#7FD8C9" stroke-width="1.6" stroke-linecap="round"/></svg>';
I.reel = '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="3"/><path d="M9 7.5h6"/></svg>';
I.sea = '<svg viewBox="0 0 24 24"><path d="M5 8.5v-2l1-1.5v-1h2v1l1 1.5v2M15 13.5v-2l1-1.5v-1h2v1l1 1.5v2M6 8.5h2v3H6zM16 13.5h2v3h-2z"/><path d="M3 19c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/></svg>';
I.shuffle = '<svg viewBox="0 0 24 24"><path d="M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 3.8c1.1 1.6 2.3 2.6 4.3 2.6H21M17.5 13.5 21 17l-3.5 3.5M3 17h3.5c1.3 0 2.2-.4 3-1.2M13.2 8.2c.8-.8 1.8-1.2 3.3-1.2H21M17.5 3.5 21 7l-3.5 3.5"/></svg>';
let bn = 0;
const CORKH = { far: '<path d="M104 18h6l8 7-8 7h-6z" fill="#4FB3E8"/>', tide: '<rect x="104" y="18" width="10" height="14" rx="2" fill="#F5B82E"/><path d="M114 18l5 3-3 4 3 4-5 3z" fill="#FFD447"/>', gift: '<rect x="104" y="18" width="10" height="14" rx="2" fill="#E8455B"/><path d="M113 25l7-7v14z" fill="#FF7A8E"/>' };
// Las especiales tienen vidrio propio, con colores que ningún tema usa.
const SPC = { far: '#00E1FF', tide: '#FFC24B', gift: '#E4ECF4' };
const bottleSVG = (c, cork) => { if (SPC[cork]) c = SPC[cork]; const id = 'g' + (bn++); return `<svg class="bt" viewBox="0 0 120 50" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".55" stop-color="${c}" stop-opacity=".14"/><stop offset="1" stop-color="${c}" stop-opacity=".38"/></linearGradient></defs><path d="M14 6h52c8 0 12 6 18 10h20v18H84c-6 4-10 10-18 10H14C8 44 4 40 4 34V16C4 10 8 6 14 6Z" fill="url(#${id})" stroke="${c}" stroke-opacity=".85" stroke-width="1.6"/><rect x="14" y="17.5" width="46" height="15" rx="7.5" fill="#F3E6C8"/><rect x="104" y="18" width="10" height="14" rx="2" fill="#8A5A33"/><path d="M15 11.5h44" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></svg>`; };
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const fakePeaks = n => Array.from({ length: 28 }, (_, i) => +(0.3 + Math.abs(Math.sin(i * 1.7 + n)) * .7).toFixed(2));

// ---------- audio: un solo elemento para toda la app (así iOS lo desbloquea una vez y sirve para todas las voces) ----------
// curP: el reproductor que suena o carga ahora (null si nada suena). lodV: la voz que está puesta en `audio`.
// POS guarda por dónde iba cada voz, para seguir desde ahí aunque la pantalla se vuelva a pintar.
const DEMO = !window.LV, audio = new Audio(); audio.preload = 'auto';
let curP = null, lodV = null, lodOk = false, raf = 0, loadT = 0, hangT = 0, fakeT0 = 0;
const POS = {}, ALT = {};
const vKey = v => (window.LV && LV.vkey ? LV.vkey(v) : v);
const oida = v => store.get('oidas', []).includes(vKey(v));
function player(v, { mine = false, secs, peaks, real = false, who = '' } = {}) {
  const [s, pk] = PK[v] || [Math.max(1, Math.round(secs || 8)), peaks || fakePeaks(v.length)], f = (POS[v] || 0) / s, on = Math.round(f * pk.length);
  return `<button class="player${mine ? ' mine' : ''}"${real ? ' data-r="1"' : ''} data-v="${esc(v)}" data-s="${s}" data-who="${esc(who || (mine ? 'Tu voz' : 'Nota de voz'))}" aria-label="${POS[v] ? `Seguir escuchando, va en ${fmt(POS[v])} de ${fmt(s)}` : `Escuchar nota de ${fmt(s)}`}" aria-keyshortcuts="ArrowLeft ArrowRight"><span class="pb">${I.play}</span><span class="wave">${pk.map((p, i) => `<i${i < on ? ' class="on"' : ''} style="height:${Math.round(p * 100)}%"></i>`).join('')}</span><span class="t">${fmt(POS[v] || s)}</span><span class="pmsg" hidden>No cargó. Toca para reintentar</span></button>`;
}
const srcOf = p => { const v = p.dataset.v; if (ALT[v]) return ALT[v]; if (/^(blob:|data:|https?:|\/)/.test(v)) return v; if (v.startsWith('idb:')) return AUD.now(v) || 'idb'; return PK[v] && (!v.startsWith('answer') || p.dataset.r) ? `v/${v}.mp3?v=2` : null; };
const samePlayer = v => [...$$('.player', cur || app), ...$$('.player', sheetRoot)].find(x => x.dataset.v === v);
const secsOf = p => lodV === p.dataset.v && isFinite(audio.duration) && audio.duration > 0 ? audio.duration : +p.dataset.s;
function paint(p, t) { const s = secsOf(p), bars = $$('.wave i', p), n = Math.round(Math.min(1, t / s) * bars.length); if (p._n !== n) { p._n = n; bars.forEach((b, i) => b.classList.toggle('on', i < n)); } const tx = fmt(t || +p.dataset.s), T = $('.t', p); if (T.textContent !== tx) T.textContent = tx; }
// Estados: '' quieto o en pausa · 'load' cargando · 'play' suena · 'err' no cargó.
function pst(p, st) { if (!p) return; const v = p.dataset.v, s = +p.dataset.s, was = p.dataset.st || ''; p.dataset.st = st; p.classList.toggle('load', st === 'load'); p.classList.toggle('err', st === 'err'); $('.pmsg', p).hidden = st !== 'err'; p.toggleAttribute('aria-busy', st === 'load');
  const run = st === 'load' || st === 'play', ran = was === 'load' || was === 'play'; if (run !== ran) $('.pb', p).innerHTML = run ? I.pause : I.play;
  p.setAttribute('aria-label', st === 'err' ? 'No cargó. Toca para reintentar' : run ? `Pausar nota de ${fmt(s)}` : POS[v] ? `Seguir escuchando, va en ${fmt(POS[v])} de ${fmt(s)}` : `Escuchar nota de ${fmt(s)}`); }
const noWait = () => { clearTimeout(loadT); clearTimeout(hangT); };
// Pausa y recuerda por dónde iba.
function stopAudio() { cancelAnimationFrame(raf); raf = 0; noWait(); const p = curP; if (p) { const v = p.dataset.v; if (lodV === v && lodOk) { POS[v] = audio.currentTime; if (POS[v] < 1) { delete POS[v]; audio.currentTime = 0; } } curP = null; pst(p, ''); paint(p, POS[v] || 0); } audio.pause(); mediaSt('paused'); }
function ended(p) { const v = p.dataset.v; heard(p); cancelAnimationFrame(raf); raf = 0; noWait(); curP = null; delete POS[v]; pst(p, ''); paint(p, 0); mediaSt('none');
  // En una conversación, después de una nota de la otra persona sigue la próxima que no escuchaste.
  const m = p.closest('.thread .msg.them'); if (m) { const L = $$('.msg.them', m.parentNode), n = L.slice(L.indexOf(m) + 1).map(x => $('.player', x)).find(x => !oida(x.dataset.v)); if (n) { n.scrollIntoView({ block: 'nearest' }); playP(n); } } }
// Una voz cuenta como escuchada cuando pasó la mitad.
function heard(p) { if (p._oida) return; p._oida = 1; const k = vKey(p.dataset.v), L = store.get('oidas', []); if (!L.includes(k)) store.set('oidas', [...L, k].slice(-400)); p.dispatchEvent(new CustomEvent('oida', { bubbles: true })); }
function failP(p) { if (!p || curP !== p) return; const v = p.dataset.v; cancelAnimationFrame(raf); raf = 0; noWait(); curP = null; lodV = null; lodOk = false; audio.pause(); pst(p, 'err'); mediaSt('none'); say('No cargó. Toca para reintentar.'); window.LV && LV.fresh && LV.fresh(v).then(u => { if (u) ALT[v] = u; }).catch(() => {}); }
function tick() { if (!curP) return; let p = curP;
  // Si la pantalla se volvió a pintar mientras suena, se sigue en el reproductor nuevo de la misma voz.
  if (!p.isConnected) { const n = samePlayer(p.dataset.v); if (!n) return stopAudio(); pst(n, p.dataset.st); curP = p = n; }
  const sim = p.dataset.st === 'play' && lodV !== p.dataset.v, t = sim ? (performance.now() - fakeT0) / 1000 : audio.currentTime, s = secsOf(p);
  if (p.dataset.st === 'play' && (sim || lodOk)) { if (sim) POS[p.dataset.v] = t; paint(p, Math.min(t, s)); if (t / s >= .5) heard(p); if (sim && t >= s) return ended(p); }
  raf = requestAnimationFrame(tick); }
// Se llama dentro del toque de la persona: play() va directo, sin esperar nada antes. `after` (ms) deja sonar el corcho primero.
function playP(p, { after = 0 } = {}) {
  if (!p) return; if (REC) return toast('Termina de grabar para escuchar.');
  const v = p.dataset.v, src = window.__noAudio ? null : srcOf(p); if (curP && curP !== p) stopAudio(); noWait(); cancelAnimationFrame(raf); curP = p; p._oida = 0;
  if (src === 'idb') { pst(p, 'load'); AUD.url(v).then(u => { if (curP !== p) return; curP = null; u ? playP(p) : (curP = p, failP(p)); }); return; }
  if (!src) { if (!DEMO) return failP(p); fakeT0 = performance.now() - (POS[v] || 0) * 1000; if (lodV === v) lodV = null; pst(p, 'play'); raf = requestAnimationFrame(tick); return; }
  if (lodV !== v || audio.error) { lodV = v; lodOk = false; audio.src = src; }
  pst(p, 'play'); paint(p, POS[v] || 0);
  loadT = setTimeout(() => curP === p && pst(p, 'load'), after + 150); hangT = setTimeout(() => failP(p), after + 12000);
  const run = () => { const pr = audio.play(); pr && pr.catch(e => { if (curP !== p || !e || e.name === 'AbortError') return; if (e.name === 'NotAllowedError') { noWait(); curP = null; pst(p, ''); p.dataset.wait = '1'; } else failP(p); }); };
  run(); if (after) { audio.pause(); setTimeout(() => curP === p && run(), after); }
  mediaMeta(p); raf = requestAnimationFrame(tick);
}
// Desbloquea el audio dentro de un toque corto y deja la voz cargando, para que suene cuando el corcho salte solo.
function prime(v) { const p = document.createElement('i'); p.dataset.v = v; const src = window.__noAudio ? null : srcOf(p); sonidos() && acx(); if (!src || src === 'idb') return; if (lodV !== v) { lodV = v; lodOk = false; audio.src = src; } const pr = audio.play(); audio.pause(); pr && pr.catch(() => {}); }
function seekP(p, t) { const v = p.dataset.v, s = secsOf(p); t = Math.max(0, Math.min(s - .05, t)); POS[v] = t; if (lodV === v && lodOk) audio.currentTime = t; else if (curP === p) fakeT0 = performance.now() - t * 1000; paint(p, t); if (curP !== p) pst(p, ''); }
const posOf = p => curP === p && lodV === p.dataset.v ? audio.currentTime : POS[p.dataset.v] || 0;
audio.addEventListener('loadedmetadata', () => { lodOk = true; const t = POS[lodV]; if (t && Math.abs(audio.currentTime - t) > .1) try { audio.currentTime = t; } catch (e) {} });
audio.addEventListener('playing', () => { noWait(); if (curP && lodV === curP.dataset.v) { pst(curP, 'play'); mediaSt('playing'); } });
audio.addEventListener('waiting', () => { const p = curP; if (!p || lodV !== p.dataset.v || !lodOk) return; clearTimeout(loadT); loadT = setTimeout(() => curP === p && pst(p, 'load'), 150); clearTimeout(hangT); hangT = setTimeout(() => failP(p), 12000); });
audio.addEventListener('ended', () => curP && lodV === curP.dataset.v && ended(curP));
audio.addEventListener('error', () => { if (curP && lodV === curP.dataset.v) failP(curP); });
// El teléfono la pausó (una llamada, otra app): la pantalla dice lo mismo que se oye.
audio.addEventListener('pause', () => { const p = curP; if (p && lodV === p.dataset.v && p.dataset.st === 'play' && lodOk && !audio.ended) setTimeout(() => curP === p && audio.paused && !audio.ended && stopAudio(), 400); });
// Pantalla bloqueada y audífonos: quién habla (con nombre solo si ya lo compartieron) y los controles.
const MS = navigator.mediaSession, mediaSt = s => { if (MS) try { MS.playbackState = s; if (s === 'playing' && MS.setPositionState && isFinite(audio.duration)) MS.setPositionState({ duration: audio.duration, position: Math.min(audio.currentTime, audio.duration), playbackRate: 1 }); } catch (e) {} };
const mediaMeta = p => { if (!MS || !window.MediaMetadata) return; const v = p.dataset.v, me = () => samePlayer(v), on = (k, f) => { try { MS.setActionHandler(k, f); } catch (e) {} };
  try { MS.metadata = new MediaMetadata({ title: p.dataset.who, artist: 'Botella', artwork: [{ src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }); } catch (e) {}
  on('play', () => playP(me())); on('pause', stopAudio); on('seekto', d => me() && seekP(me(), d.seekTime)); on('seekbackward', () => me() && seekP(me(), posOf(me()) - 5)); on('seekforward', () => me() && seekP(me(), posOf(me()) + 5)); };
// Arrastrar la onda para moverte: arranca a los 6 px de lado (si vas hacia arriba o abajo, la pantalla baja como siempre) y el toque que sigue no cuenta.
let scrub = null, noClick = 0;
document.addEventListener('pointerdown', e => { const w = e.target.closest && e.target.closest('.player .wave'); if (!w || scrub || e.button > 0) return; scrub = { id: e.pointerId, w, p: w.parentNode, x: e.clientX, y: e.clientY, on: false }; });
document.addEventListener('pointermove', e => { const s = scrub; if (!s || e.pointerId !== s.id) return; const dx = Math.abs(e.clientX - s.x), dy = Math.abs(e.clientY - s.y);
  if (!s.on) { if (dy > 6 && dy >= dx) { scrub = null; return; } if (dx <= 6) return; s.on = true; s.p.classList.add('scrub'); try { s.w.setPointerCapture(s.id); } catch (x) {} }
  const r = s.w.getBoundingClientRect(); s.t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * secsOf(s.p); if (curP === s.p) seekP(s.p, s.t); else { POS[s.p.dataset.v] = s.t; paint(s.p, s.t); } });
const scrubEnd = e => { const s = scrub; if (!s || e.pointerId !== s.id) return; scrub = null; if (!s.on) return; noClick = performance.now(); s.p.classList.remove('scrub'); seekP(s.p, s.t); };
document.addEventListener('pointerup', scrubEnd); document.addEventListener('pointercancel', scrubEnd);
document.addEventListener('keydown', e => { const p = e.target.closest && e.target.closest('.player'); if (!p || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; e.preventDefault(); seekP(p, posOf(p) + (e.key === 'ArrowRight' ? 2 : -2)); say(`${fmt(posOf(p))} de ${fmt(+p.dataset.s)}`); });
document.addEventListener('click', e => { const p = e.target.closest('.player'); if (!p) return; if (performance.now() - noClick < 350) { noClick = 0; e.preventDefault(); e.stopPropagation(); return; } curP === p ? stopAudio() : playP(p); });

// ---------- sonidos: solo tres (abrir, lanzar, te respondieron), bajos y cortos. Nunca encima de una voz ni mientras grabas ----------
let AC = null; const acx = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume().catch(() => {}); } catch (e) {} return AC; };
const sonidos = () => store.get('ajustes', {}).sonidos !== false;
// Se despierta con el primer toque: así "te respondieron", que llega solo, también puede sonar.
addEventListener('pointerup', () => { if (sonidos() && !REC) { acx(); napAC(); } }, { once: true });
let napT; const napAC = () => { clearTimeout(napT); napT = setTimeout(() => AC && AC.state === 'running' && AC.suspend().catch(() => {}), 1500); };
function sfx(k) { if (!sonidos() || REC || curP) return; const ac = acx(); if (!ac) return; try { const t = ac.currentTime + .01, out = ac.createGain(); out.connect(ac.destination);
    const env = (g, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
    const tone = (f0, f1, at, d, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f0, t + at); o.frequency.exponentialRampToValueAtTime(f1, t + at + d); g.gain.setValueAtTime(.0001, t + at); g.gain.exponentialRampToValueAtTime(v, t + at + .01); g.gain.exponentialRampToValueAtTime(.0001, t + at + d); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + d + .02); };
    const hiss = (type, f0, f1, q, d, v) => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, v, d); s.connect(f).connect(g).connect(out); s.start(t); };
    if (k === 'abrir') { hiss('bandpass', 1800, 420, 3, .16, .32); tone(520, 140, 0, .1, .2); }
    else if (k === 'lanzar') { hiss('lowpass', 1400, 240, .8, .42, .12); tone(210, 90, .02, .22, .12); }
    else { tone(660, 658, 0, .34, .07); tone(990, 988, .13, .44, .06); }
    napAC(); } catch (e) {} }

// ---------- grabar: el micrófono de verdad. Solo se simula en la demo de un equipo sin micrófono ----------
// La voz se graba tal cual; de ella solo se mide el volumen, para dibujar su onda.
const MAX_S = 60; let REC = null;
const bins = (L, n = 28) => { const mx = Math.max(.02, ...L); return Array.from({ length: n }, (_, i) => { const a = L.slice(Math.floor(i * L.length / n), Math.max(Math.floor(i * L.length / n) + 1, Math.floor((i + 1) * L.length / n))); return +Math.max(.12, Math.min(1, Math.max(0, ...a) / mx)).toFixed(2); }); };
// on.pide(): el teléfono está pidiendo permiso · on.graba(): ya graba · on.tick(segundos, ondas) · on.fin(grabación, motivo) · on.falla(motivo)
// Motivos de fin: 'toque', 'limite', 'fondo' (la app pasó a segundo plano), 'corte' (el teléfono quitó el micrófono), 'salir' (cambiaste de pantalla).
function recorder(on) {
  const me = { stop }; let mr, stream, ac, frm = 0, simT = 0, t0 = 0, end = null, st = 'pide', askT; const chunks = [], vols = [];
  const secs = () => t0 ? Math.min(MAX_S, (performance.now() - t0) / 1000) : 0;
  const hide = () => document.hidden && st === 'graba' && stop('fondo');
  function clean() { cancelAnimationFrame(frm); clearInterval(simT); clearTimeout(askT); document.removeEventListener('visibilitychange', hide); removeEventListener('pagehide', bye); stream && stream.getTracks().forEach(t => t.stop()); if (ac && ac.state !== 'closed') ac.close().catch(() => {}); if (REC === me) REC = null; }
  const bye = () => stop('salir');
  function stop(why = 'toque') { if (st === 'fin') return; const was = st; st = 'fin'; end = { why, secs: secs() }; if (REC === me) REC = null;
    if (was === 'pide') { clean(); on.falla('nada', why); return; }
    if (mr && mr.state !== 'inactive') mr.stop(); else if (!mr) { clean(); on.fin({ secs: end.secs, url: null, pk: bins(vols) }, why); } }
  async function finish() { if (!end) { st = 'fin'; end = { why: 'corte', secs: secs() }; } clean(); const b = new Blob(chunks, { type: mr.mimeType }); if (!b.size || end.secs < .8) return on.falla('corta', end.why); on.fin({ secs: end.secs, url: await AUD.put(b), pk: bins(vols) }, end.why); }
  const live = () => { t0 = performance.now(); st = 'graba'; on.graba(); };
  const step = v => { vols.push(v); const s = secs(), n = vols.length; on.tick(s, Array.from({ length: 28 }, (_, i) => vols[n - 28 + i] || 0)); if (s >= MAX_S) stop('limite'); };
  (async () => { REC = me; askT = setTimeout(async () => { let p; try { p = (await navigator.permissions.query({ name: 'microphone' })).state; } catch (e) {} if (st === 'pide' && p !== 'granted') on.pide(); }, 350);
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}   // dentro del toque: iOS lo deja andar
    try { if (!navigator.mediaDevices || !window.MediaRecorder) throw { name: 'NotFoundError' }; const s = await navigator.mediaDevices.getUserMedia({ audio: true }); if (st === 'fin') { s.getTracks().forEach(t => t.stop()); return; } stream = s; }
    catch (e) { if (st === 'fin') return; if (DEMO && e.name === 'NotFoundError') { clearTimeout(askT); live(); simT = setInterval(() => step(.3 + .3 * Math.abs(Math.sin(performance.now() / 190)) + .2 * Math.random()), 60); return; }
      st = 'fin'; clean(); return on.falla(e.name === 'NotAllowedError' || e.name === 'SecurityError' ? 'negado' : e.name === 'NotFoundError' ? 'sinmic' : 'ocupado'); }
    clearTimeout(askT); document.addEventListener('visibilitychange', hide); addEventListener('pagehide', bye);
    const tr = stream.getAudioTracks()[0]; tr.addEventListener('ended', () => stop('corte')); tr.addEventListener('mute', () => setTimeout(() => tr.muted && stop('corte'), 500));
    try { mr = new MediaRecorder(stream); } catch (e) { st = 'fin'; clean(); return on.falla('ocupado'); }
    mr.ondataavailable = e => e.data.size && chunks.push(e.data); mr.onstop = finish; mr.onerror = () => stop('corte');
    let an, buf; try { an = ac.createAnalyser(); an.fftSize = 1024; ac.createMediaStreamSource(stream).connect(an); buf = new Uint8Array(an.fftSize); ac.resume().catch(() => {}); } catch (e) {}
    const vol = () => { if (!an) return 0; an.getByteTimeDomainData(buf); let q = 0; for (const x of buf) q += (x - 128) ** 2; return Math.sqrt(q / buf.length) / 128 * 3.5; };
    let last = 0; const frame = t => { if (st !== 'graba') return; if (t - last >= 55) { last = t; step(vol()); } frm = requestAnimationFrame(frame); };
    mr.onstart = () => { if (st !== 'pide') return; live(); frm = requestAnimationFrame(frame); }; mr.start(); setTimeout(() => st === 'pide' && mr.state === 'recording' && mr.onstart(), 300);
  })();
  return me;
}
const CORTE = { limite: 'Llegaste a los 60 segundos. Escúchala antes de enviarla.', fondo: 'Guardamos lo que alcanzaste a grabar.', corte: 'Guardamos lo que alcanzaste a grabar.' };
// Cuando no hay micrófono: qué pasó y qué hacer, según el teléfono.
const micHelp = k => { const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), app = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const pasos = ios ? (app ? ['Cierra Botella por completo y vuelve a abrirla.', 'Toca el micrófono y elige Permitir.'] : ['Toca el botón que está junto a la dirección, en Safari.', 'Entra a la configuración del sitio web.', 'En Micrófono, elige Permitir.']) : ['Toca el ícono que está junto a la dirección.', 'Entra a Permisos.', 'En Micrófono, elige Permitir.'];
  const [t, s] = k === 'negado' ? ['Falta permitir el micrófono.', 'Botella solo lo usa mientras grabas.'] : k === 'sinmic' ? ['No encontramos un micrófono.', 'Conecta uno o abre Botella en tu celular.'] : ['Tu micrófono está ocupado.', 'Cierra la llamada o la app que lo está usando y vuelve a intentar.'];
  return `<h2 class="head">${t}</h2><p class="sub">${s}</p>${k === 'negado' ? `<ol class="dsteps">${pasos.map((x, i) => `<li><b>${i + 1}</b>${x}</li>`).join('')}</ol>` : ''}`; };

// ---------- deslizar para lanzar ----------
function slider(el, label, done) {
  el.classList.remove('done', 'hit');
  el.innerHTML = `<div class="fill"></div><div class="lbl"><em>${esc(label)}</em></div><div class="knob" role="button" tabindex="0" aria-label="${esc(label)}">${I.knob}</div>`;
  const k = $('.knob', el), fill = $('.fill', el); let x0 = 0, x = 0, drag = false, max = 0, vx = 0, lt = 0, lx = 0;
  const set = v => { x = v; k.style.transform = `translateX(${v}px)`; fill.style.width = (v + 60) + 'px'; $('.lbl', el).style.opacity = 1 - v / max * 1.4; };
  // Llega al final: la botella se aplasta un instante al chocar (squash and stretch) y el texto avisa que se está enviando (Doherty).
  const finish = (anim) => { if (anim) { k.style.transition = fill.style.transition = 'transform var(--d-out) var(--in),width var(--d-out) var(--in)'; } set(max); el.classList.add('done'); navigator.vibrate && navigator.vibrate(18);
    setTimeout(() => { k.style.transition = fill.style.transition = ''; el.classList.add('hit'); $('.lbl em', el).textContent = 'Enviando…'; say('Enviando…'); }, anim ? 200 : 0); setTimeout(done, anim ? 380 : 180); };
  // Al soltar: si pasó el 82 %, o si la lanzaste rápido desde más de un tercio (fling), se completa. Si no, vuelve con un rebote.
  const end = () => { if (!drag) return; drag = false; const fast = vx > .55 && x > max * .3; if (x > max * .82 || fast) finish(fast && x < max * .82); else { k.style.transition = fill.style.transition = 'transform var(--d-panel) var(--spring),width var(--d-panel) var(--spring)'; set(0); setTimeout(() => k.style.transition = fill.style.transition = '', 460); } };
  // Alternativa al gesto (WCAG 2.5.7): un toque sin arrastrar, o el doble toque de VoiceOver/TalkBack, también envía.
  let moved = 0; k.addEventListener('click', () => { if (el.classList.contains('done') || moved > 6) return; max = el.clientWidth - 64; finish(true); });
  k.addEventListener('pointerdown', e => { if (el.classList.contains('done')) return; drag = true; moved = 0; max = el.clientWidth - 64; k.style.transition = fill.style.transition = ''; const m = getComputedStyle(k).transform; x = m && m !== 'none' ? new DOMMatrix(m).m41 : x; x0 = e.clientX - x; vx = 0; lt = e.timeStamp; lx = e.clientX; k.setPointerCapture(e.pointerId); });
  k.addEventListener('pointermove', e => { if (!drag) return; const dt = e.timeStamp - lt; if (dt > 0) { vx = vx * .4 + ((e.clientX - lx) / dt) * .6; lt = e.timeStamp; lx = e.clientX; } let v = e.clientX - x0; moved = Math.max(moved, Math.abs(v - x)); if (v < 0) v = v / 4; if (v > max) v = max + (v - max) / 4; set(Math.max(-12, v)); });
  k.addEventListener('pointerup', end); k.addEventListener('pointercancel', end);
  k.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !el.classList.contains('done')) { e.preventDefault(); max = el.clientWidth - 64; finish(true); } });
}

// ---------- hojas y avisos ----------
let killSheet = null;
function sheet(html, bind) {
  killSheet && killSheet();
  sheetRoot.innerHTML = `<div class="scrim"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t">${html}</div>`;
  [app, tabs].forEach(x => x.inert = true);
  let close = () => { const s = $('.sheet', sheetRoot), c = $('.scrim', sheetRoot); if (!s) return; if (s._flung) { s._flung(); } else { s.classList.add('out'); c.classList.add('out'); } setTimeout(() => s.isConnected && (sheetRoot.innerHTML = ''), 200); };
  const prev = document.activeElement, sh = $('.sheet', sheetRoot); sh.tabIndex = -1;
  const key = e => { if (e.key === 'Escape') { close(); } else if (e.key === 'Tab') { const f = $$('button,input,select,textarea,a[href]', sh).filter(x => !x.disabled && x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } };
  document.addEventListener('keydown', key); const shut = close; close = () => { document.removeEventListener('keydown', key); killSheet = null; [app, tabs].forEach(x => x.inert = false); shut(); if (prev && prev.focus && prev.isConnected) prev.focus(); };
  killSheet = () => { document.removeEventListener('keydown', key); killSheet = null; [app, tabs].forEach(x => x.inert = false); sheetRoot.innerHTML = ''; };
  // El foco cae en el título: así se lee primero de qué trata la hoja y Enter nunca confirma algo (menos aún borrar).
  const ht = $('h2,.title', sh); if (ht) { ht.id = ht.id || 'sheet-t'; ht.tabIndex = -1; } else sh.removeAttribute('aria-labelledby');
  setTimeout(() => (ht || sh).focus({ preventScroll: true }), 30);
  dragSheet(sh, $('.scrim', sheetRoot), () => close());
  $('.scrim', sheetRoot).onclick = close; $$('[data-close]', sheetRoot).forEach(b => b.onclick = close);
  bind && bind($('.sheet', sheetRoot), close);
}
// Hojas que se arrastran con el dedo: siguen al dedo desde donde estén (aunque sigan entrando), hacia arriba ceden
// con resistencia (rubber banding) y, si las lanzas hacia abajo o las bajas un tercio, se cierran con esa misma velocidad (fling).
function dragSheet(sh, scrim, close) {
  const grab = document.createElement('div'); grab.className = 'grab'; grab.setAttribute('aria-hidden', 'true'); sh.prepend(grab);
  let y0 = 0, y = 0, on = false, v = 0, lt = 0, ly = 0, H = 0;
  const put = t => { sh.style.transform = `translate(-50%,${t}px)`; scrim.style.opacity = Math.max(0, 1 - Math.max(0, t) / (H * .9)); };
  const band = d => -(1 - 1 / (-d * .55 / 60 + 1)) * 60;
  const ty = () => { const m = getComputedStyle(sh).transform; return m && m !== 'none' ? new DOMMatrix(m).m42 : 0; };
  const start = e => { if (e.button > 0) return; const r = sh.getBoundingClientRect(); if (e.target !== grab && (e.clientY - r.top > 64 || sh.scrollTop > 0 || e.target.closest('button,input,a,select,textarea'))) return;
    H = sh.offsetHeight; const cur = ty(); sh.style.animation = 'none'; scrim.style.animation = 'none'; put(cur); y0 = e.clientY - Math.max(0, cur); on = true; v = 0; lt = e.timeStamp; ly = e.clientY; sh.setPointerCapture(e.pointerId); sh.classList.add('dragging'); e.preventDefault(); };
  sh.addEventListener('pointerdown', start);
  sh.addEventListener('pointermove', e => { if (!on) return; const dt = e.timeStamp - lt; if (dt > 0) { v = v * .4 + ((e.clientY - ly) / dt) * .6; lt = e.timeStamp; ly = e.clientY; } const d = e.clientY - y0; put(d < 0 ? band(d) : d); });
  const end = () => { if (!on) return; on = false; sh.classList.remove('dragging'); const t = ty();
    if (t > H * .33 || v > .5) { sh._flung = () => { const left = H - t, ms = Math.max(120, Math.min(260, left / Math.max(v, 1.2))); sh.style.transition = `transform ${ms}ms cubic-bezier(.2,.7,.4,1)`; scrim.style.transition = `opacity ${ms}ms`; put(H + 20); }; close(); }
    else { sh.style.transition = 'transform var(--d-panel) var(--spring)'; scrim.style.transition = 'opacity var(--d-in) var(--in)'; put(0); setTimeout(() => { sh.style.transition = scrim.style.transition = ''; }, 400); } };
  sh.addEventListener('pointerup', end); sh.addEventListener('pointercancel', end);
}
// Una sola región viva, presente desde el inicio: así VoiceOver y TalkBack leen cada aviso (una región creada al vuelo a veces no se lee).
const say = m => { const r = $('#say'); if (!r) return; r.textContent = ''; setTimeout(() => { r.textContent = m; }, 60); };
let tt; function toast(t, c = '#7FD8C9', undo) { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; if (undo) { d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Aviso'); } say(undo ? t + ' Puedes deshacerlo.' : t); d.innerHTML = `<i class="orb" style="background:${c}"></i>${esc(t)}${undo ? '<button class="undo">Deshacer</button>' : ''}`; document.body.append(d); const bye = () => { d.classList.add('out'); setTimeout(() => d.remove(), 220); }; if (undo) $('.undo', d).onclick = () => { clearTimeout(tt); bye(); undo(); }; clearTimeout(tt); tt = setTimeout(bye, undo ? 5000 : 2600);
  if (undo) { const hold = () => clearTimeout(tt), rel = () => { clearTimeout(tt); tt = setTimeout(bye, 3000); }; d.addEventListener('focusin', hold); d.addEventListener('focusout', rel); d.addEventListener('pointerenter', hold); d.addEventListener('pointerleave', rel); } }

// ---------- navegación ----------
const R = {}; let cur = null, curName = '', curPar = {};
const TABBED = { mar: 'mar', charlas: 'charlas' };
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Números que ruedan como un cuentakilómetros: cada cifra sube por su columna, la de la derecha gira más (rolling numbers).
function roll(el, n, { ms = 900 } = {}) {
  const txt = String(n); if (still()) { el.textContent = txt; return; }
  if (!el.classList.contains('odo') || el.dataset.len !== String(txt.length)) { el.classList.add('odo'); el.dataset.len = txt.length;
    el.innerHTML = [...txt].map(() => `<span class="od" aria-hidden="true"><span>${'0123456789'.split('').map(d => `<i>${d}</i>`).join('')}</span></span>`).join(''); }
  const cols = $$('.od>span', el), L = txt.length; el.setAttribute('aria-label', txt);
  [...txt].forEach((d, i) => { const c = cols[i]; c.style.transitionDuration = ms + 'ms'; c.style.transitionDelay = ((L - 1 - i) * 40) + 'ms'; c.style.transform = `translateY(${-d * 10}%)`; });
}
// El mar 3D se descarga solo si una pantalla lo pide, y recibe el modo que toca cuando termina de llegar.
let marMode = 'off'; const mar = m => { marMode = m; if (window.Mar) return Mar.set(m); if (m !== 'off' && !$('#mar3d')) { const s = document.createElement('script'); s.type = 'module'; s.id = 'mar3d'; s.src = '3d/mar.js'; document.body.append(s); } };
addEventListener('mar-ready', () => Mar.set(marMode), { once: true });
function go(name, p = {}) {
  if (!R[name]) name = 'mar';
  if (window.LV) name = LV.guard(name);
  // Elemento compartido: de una conversación de la lista a su chat (y de vuelta), la tarjeta se transforma en la ficha
  // y la marca de voz viaja a la cabecera. Usa View Transitions donde existen; donde no, todo sigue igual.
  const vt = document.startViewTransition && !still() && cur && ((curName === 'charlas' && name === 'chat') || (curName === 'chat' && name === 'charlas'));
  if (vt && !p._vt) { const id = curName === 'chat' ? curPar.id : p.id, row = curName === 'charlas' ? $(`.conv[data-p*='"${id}"']`, cur) : null;
    const nm = (e, n) => e && (e.style.viewTransitionName = n);
    if (row) { nm(row, 'vt-card'); nm($('.vmark', row), 'vt-mark'); } else { nm($('.ficha', cur), 'vt-card'); nm($('.chead .vmark', cur), 'vt-mark'); }
    const t = document.startViewTransition(() => { go(name, { ...p, _vt: 1 }); const n = cur;
      if (name === 'chat') { nm($('.ficha', n), 'vt-card'); nm($('.chead .vmark', n), 'vt-mark'); }
      else { const r = $(`.conv[data-p*='"${id}"']`, n); if (r) { nm(r, 'vt-card'); nm($('.vmark', r), 'vt-mark'); } } });
    t.finished.finally(() => $$('[style*="view-transition-name"]').forEach(e => e.style.viewTransitionName = '')); return; }
  const fromVT = !!p._vt; if (fromVT) { p = { ...p }; delete p._vt; }
  snap(); REC && REC.stop('salir'); stopAudio(); killSheet && killSheet(); const old = cur, prevN = curName;
  const first = pre.isConnected; first && pre.remove(); if (first && window.__tap && name === 'bienvenida') { const [n, q] = window.__tap; setTimeout(() => go(n, q ? JSON.parse(q) : {}), 0); }
  const el = document.createElement('section'); el.className = 'scr' + (fromVT || first ? '' : ' enter'); el.dataset.s = name;
  const r = R[name](p); el.innerHTML = r.html; if (r.cls) el.className += ' ' + r.cls;
  app.append(el); cur = el; curName = name; curPar = p; window.__snap = null;
  if (old) { if (fromVT) old.remove(); else { old.classList.add('leave'); setTimeout(() => old.remove(), 190); } }
  tabs.hidden = !TABBED[name]; $$('.tab', tabs).forEach(t => t.dataset.go === TABBED[name] ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  // Ceguera al cambio: si aparece una conversación nueva mientras miras otra cosa, el punto no solo se prende: salta.
  const un = $('#unread'), was = un.hidden; un.hidden = !Object.values(S.convs).some(c => c.unread); if (was && !un.hidden && !tabs.hidden) { un.classList.remove('pop'); void un.offsetWidth; un.classList.add('pop'); }
  mar(r.mar || 'off');
  $$('[data-go]', el).forEach(b => b.addEventListener('click', () => go(b.dataset.go, b.dataset.p ? JSON.parse(b.dataset.p) : {})));
  r.bind && r.bind(el);
  $$('.cnt[data-n]', el).forEach(b => { const n = +b.dataset.n; if (!n || still()) return; roll(b, 0, { ms: 0 }); requestAnimationFrame(() => requestAnimationFrame(() => roll(b, n))); });
  if (name === 'cargando') return;
  if (old && prevN !== name) { const h = $('h1', el) || $('h2,.title,.display', el); if (h) { h.tabIndex = -1; setTimeout(() => { if (cur === el && !el.contains(document.activeElement) && !$('.sheet', sheetRoot)) h.focus({ preventScroll: true }); }, 60); } }
  if (location.hash.slice(1) !== name && !p.nohash) history.replaceState(null, '', '#' + name);
  const { nohash, ...keep } = p; store.set('route', { n: name, p: keep });
  window.LV && LV.on(name, p);
}
const snap = () => { try { window.__snap && window.__snap(); } catch (e) {} };
addEventListener('pagehide', snap); document.addEventListener('visibilitychange', () => document.hidden && snap());
$$('.tab', tabs).forEach(t => t.onclick = () => go(t.dataset.go));


// ---------- tu voz: su forma (avatar) y los días seguidos grabando ----------
const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: 'America/Lima' });
const DAYS = store.get('days', null) || (window.LV ? [] : [4, 3, 2, 1].map(i => dayKey(new Date(Date.now() - i * 864e5))));
const recToday = () => DAYS.includes(dayKey());
const streak = () => { let n = 0, d = new Date(); if (!recToday()) d = new Date(d - 864e5); while (DAYS.includes(dayKey(d))) { n++; d = new Date(d - 864e5); } return n; };
const markDay = () => { const k = dayKey(); if (!DAYS.includes(k)) { DAYS.push(k); store.set('days', DAYS.slice(-60)); track('racha_dia', { dias: streak() }); } };
const myPk = () => store.get('mypk', null) || Array.from({ length: 28 }, (_, i) => +(0.35 + Math.abs(Math.sin(i * 1.3 + (S.name || 'tu').length)) * .65).toFixed(2));
const myColors = () => { const c = S.temas.map(tc); return [c[0] || '#7FD8C9', c[1] || c[0] || '#7FD8C9', c[2] || c[0] || '#7FD8C9']; };
const marks = (pk, n) => Array.from({ length: n }, (_, i) => { const v = pk[Math.floor(i * pk.length / n)] || .5, env = Math.sin(Math.PI * (i + .5) / n); return Math.max(.12, v * env); });
const voiceMark = (cls = '', pk = myPk(), cs = myColors()) => { const n = 9, w = 26 / n;
  return `<span class="vmark ${cls}" style="--c1:${cs[0]};--c2:${cs[1]};--c3:${cs[2]}" aria-hidden="true"><svg viewBox="0 0 40 40">${marks(pk, n).map((v, i) => { const h = 4 + v * 22; return `<rect x="${(7 + i * w + w * .2).toFixed(2)}" y="${(20 - h / 2).toFixed(2)}" width="${(w * .6).toFixed(2)}" height="${h.toFixed(2)}" rx="${(w * .3).toFixed(2)}"/>`; }).join('')}</svg></span>`; };
const waveLine = (pk, n = 48) => `<svg class="wline" viewBox="0 0 ${n * 4} 40" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const v = pk[i % pk.length] * (.55 + .45 * Math.sin(i * .37) ** 2), h = 3 + v * 34; return `<rect x="${i * 4 + .8}" y="${(20 - h / 2).toFixed(1)}" width="2.4" height="${h.toFixed(1)}" rx="1.2"/>`; }).join('')}</svg>`;

// ================= PANTALLAS =================

// Formularios: errores claros, en español y junto al campo (sin las burbujas del navegador).
function check(form) {
  form.noValidate = true; let ok = true; $$('.ferr', form).forEach(x => x.remove()); $$('[aria-invalid]', form).forEach(x => x.removeAttribute('aria-invalid'));
  $$('input', form).forEach(i => { let m = '';
    if (i.type === 'checkbox') { if (i.required && !i.checked) m = 'Botella es solo para mayores de 18.'; }
    else if (i.required && !i.value.trim()) m = i.type === 'email' ? 'Escribe tu correo.' : i.type === 'password' ? 'Escribe tu contraseña.' : 'Escribe tu nombre.';
    else if (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) m = 'Revisa tu correo: falta algo, como la @ o el punto.';
    else if (i.minLength > 0 && i.value.length < i.minLength) m = `Usa al menos ${i.minLength} caracteres.`;
    if (m) { ok = false; i.setAttribute('aria-invalid', 'true'); const e = document.createElement('p'); e.className = 'ferr'; e.textContent = m; (i.closest('label') || i).after(e); }
  });
  const first = $('[aria-invalid]', form); first && first.focus();
  if (first) { const t = first.type === 'checkbox' ? first.closest('label') || first : first; t.classList.remove('shk'); void t.offsetWidth; t.classList.add('shk'); navigator.vibrate && navigator.vibrate([8, 40, 8]); }
  return ok;
}
// Foto viva: sobre una imagen fija se animan solo las luces (olas bioluminiscentes, estrellas, brillo de la luna y la luz dentro de la botella).
// Las posiciones van en fracciones de la imagen; se recalculan con background-size: cover anclado arriba.
const CINE = {
  hero: { src: 'img/hero.jpg', w: 864, h: 1536, glow: [0.46, 0.39, 0.13], band: [0.23, 0.37], moon: [0.81, 0.105], stars: 0.2 },
  abrir: { src: 'img/abrir.jpg', w: 864, h: 1536, glow: [0.44, 0.35, 0.12], band: [0.22, 0.44], moon: [0.81, 0.085], stars: 0.19 },
  lanzada: { src: 'img/lanzada.jpg', w: 864, h: 1536, glow: [0.385, 0.355, 0.05], band: [0.36, 0.6], bandX: [0.22, 0.6], moon: [0.585, 0.205], stars: 0.22 },
  web: { src: 'img/hero-cine.jpg', w: 1536, h: 864, glow: [0.72, 0.68, 0.09], band: [0.4, 0.66], moon: [0.84, 0.13], stars: 0.35, pos: 'center' }
};
// Teñir la foto: solo cambia el turquesa (botella, olas que brillan) al color de la botella; el cielo y la arena quedan igual.
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const tintCache = {};
const tintPhoto = (src, hex) => tintCache[src + hex] || (tintCache[src + hex] = new Promise(ok => { const im = new Image(); im.onload = () => {
  try { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), a = d.data, [tr, tg, tb] = hexRgb(hex);
  const tmx = Math.max(tr, tg, tb) / 255, tmn = Math.min(tr, tg, tb) / 255; let th = 0; { const r = tr / 255, g = tg / 255, b = tb / 255, dd = tmx - tmn; if (dd) th = tmx === r ? ((g - b) / dd) % 6 : tmx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; th *= 60; if (th < 0) th += 360; }
  const ts = tmx ? (tmx - tmn) / tmx : 0;
  for (let i = 0; i < a.length; i += 4) { const r = a[i] / 255, g = a[i + 1] / 255, b = a[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), dl = mx - mn; if (!dl || mx < .08) continue;
    let h = mx === r ? ((g - b) / dl) % 6 : mx === g ? (b - r) / dl + 2 : (r - g) / dl + 4; h *= 60; if (h < 0) h += 360; const sat = dl / mx;
    // peso: turquesa puro (175°) pesa 1; se apaga hacia 150° y 200° (el azul de la noche queda fuera)
    const w = Math.min(1, Math.max(0, 1 - Math.abs(h - 176) / 28) * 2) * Math.min(1, Math.max(0, dl - .04) * 6); if (w < .02) continue;
    // el color nuevo se calcula entero y se mezcla con el original (así no aparecen tonos intermedios como el verde)
    const ns = Math.min(sat, ts * .85), v = mx, cc = v * ns, X = cc * (1 - Math.abs((th / 60) % 2 - 1)), m = v - cc, k = Math.floor(th / 60) % 6;
    const [R, G, Bb] = [[cc, X, 0], [X, cc, 0], [0, cc, X], [0, X, cc], [X, 0, cc], [cc, 0, X]][k]; a[i] = a[i] * (1 - w) + (R + m) * 255 * w; a[i + 1] = a[i + 1] * (1 - w) + (G + m) * 255 * w; a[i + 2] = a[i + 2] * (1 - w) + (Bb + m) * 255 * w; }
  x.putImageData(d, 0, 0); c.toBlob(b => ok(b ? URL.createObjectURL(b) : src), 'image/jpeg', .9); } catch (e) { ok(src); } }; im.onerror = () => ok(src); im.src = src; }));
const cineLive = (host, key, tint) => {
  const C = CINE[key], cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.className = 'cinecv'; host.appendChild(cv);
  const glowRgb = tint ? hexRgb(tint).join(',') : '127,216,201', sparkRgb = tint ? hexRgb(tint).map(v => Math.min(255, v + 30)).join(',') : '127,232,214';
  if (tint) { host.style.opacity = 0; tintPhoto(C.src, tint).then(u => { host.style.backgroundImage = `url(${u})`; host.style.opacity = ''; }); } else host.style.backgroundImage = `url(${C.src})`; if (C.pos) host.style.backgroundPosition = C.pos;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let raf = 0, P = [], S = [], G = [], boost = 0, flash = 0, W = 0, H = 0, sc = 1, ox = 0, oy = 0;
  const map = (fx, fy) => [ox + fx * C.w * sc, oy + fy * C.h * sc];
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = host.clientWidth; H = host.clientHeight; if (!W) return; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
    sc = Math.max(W / C.w, H / C.h); ox = (W - C.w * sc) / 2; oy = C.pos === 'center' ? (H - C.h * sc) / 2 : 0;
    const bx = C.bandX || [0, 1], rnd = (a, b) => a + Math.random() * (b - a);
    P = Array.from({ length: Math.round(W * (C.band[1] - C.band[0]) * C.h * sc / 900) + 40 }, () => ({ fx: rnd(bx[0], bx[1]), fy: rnd(C.band[0], C.band[1]), p: Math.random() * 6.3, s: .6 + Math.random() * 1.6, z: .6 + Math.random() * 1.8, d: (Math.random() - .5) * .012 }));
    S = Array.from({ length: 70 }, () => ({ fx: Math.random(), fy: Math.random() * C.stars, p: Math.random() * 6.3, s: .3 + Math.random() * .9, z: .4 + Math.random() }));
    G = Array.from({ length: 26 }, () => ({ dx: (Math.random() - .5) * .05, fy: rnd(C.moon[1] + .1, Math.min(C.band[1] + .05, C.moon[1] + .5)), p: Math.random() * 6.3, s: 1 + Math.random() * 2 })); };
  const dot = (x, y, r, col, a) => { const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2); };
  const draw = t => { t /= 1000; cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
    for (const q of S) { const a = Math.max(0, Math.sin(t * q.s + q.p)) ** 6 * .9; if (a < .03) continue; const [x, y] = map(q.fx, q.fy); dot(x, y, 2.2 * q.z, '235,245,255', a); }
    for (const q of G) { const a = Math.max(0, Math.sin(t * q.s + q.p)) ** 8 * .8; if (a < .03) continue; const [x, y] = map(C.moon[0] + q.dx * (q.fy - C.moon[1]) * 4, q.fy); dot(x, y, 3, '255,236,200', a); }
    for (const q of P) { const a = Math.max(0, Math.sin(t * q.s + q.p)) ** 4 * (.55 + boost * .4); if (a < .03) continue; const [x, y] = map(q.fx + Math.sin(t * .4 + q.p) * q.d, q.fy); dot(x, y, 3.2 * q.z, sparkRgb, a); }
    const [gx, gy] = map(C.glow[0], C.glow[1]), gr = C.glow[2] * C.w * sc, br = .22 + .12 * Math.sin(t * 1.3) + boost * .45 + flash;
    dot(gx, gy, gr * (1 + boost * .5 + flash * 2), glowRgb, Math.min(1, br));
    if (flash > 0) flash = Math.max(0, flash - .012);
    cx.globalCompositeOperation = 'source-over'; };
  const loop = t => { if (!document.body.contains(cv)) return; if (host.clientWidth !== W || host.clientHeight !== H) size(); if (W) draw(t); raf = still ? 0 : requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { boost: v => { boost = v; }, flash: () => { flash = .9; } };
};

// Bienvenida: dos puertas del mismo tamaño de importancia. Quien ya quiere su cuenta la crea al toque;
// quien quiere probar primero escucha una botella. Entrar con una cuenta que ya existe va arriba, aparte.
// Su HTML vive en index.html (#pre): así se ve antes de que baje el código.
const pre = $('#pre'), BIEN = pre.innerHTML;
R.bienvenida = () => ({ cls: 'clear cine', html: BIEN,
  bind(el) { cineLive($('.cineimg', el), 'hero'); $$('[data-go]', el).forEach(b => b.addEventListener('click', () => track('bienvenida_elegida', { via: { cuenta: 'cuenta', abrir: 'escuchar', entrar: 'entrar' }[b.dataset.go] || b.dataset.go }))); } });

// Los pasos de entrada: los dos primeros ya están hechos cuando llegas a la cuenta (se siente avanzado, porque lo está).
const ONB = ['Escuchar', 'Responder', 'Tu cuenta', 'Tus temas'];
// Pasos del registro: las preguntas de la cuenta y, al final, los temas. Un solo contador en texto ("Paso 2 de 4").
const pasoN = () => CQ.length + 1;
const pasos = (i, n) => `<span class="cpaso" role="img" aria-label="Paso ${i + 1} de ${n}"><span class="cdots" aria-hidden="true">${Array.from({ length: n }, (_, x) => `<i class="${x <= i ? 'on' : ''}${x === i ? ' now' : ''}"></i>`).join('')}</span><small aria-hidden="true">Paso ${i + 1} de ${n}</small></span>`;
const onbBar = now => `<div class="onbp" aria-label="Paso ${now + 1} de ${ONB.length}">${ONB.map((t, i) => `<span class="${i < now ? 'done' : i === now ? 'now' : ''}"><i></i>${i < now ? I.check : ''}${t}</span>`).join('')}</div>`;

// Abrir: mantener para descorchar → papel crema con la voz.
R.abrir = ({ id = 'majo', first = false, zin = 0 }) => { const b = B[id]; return { cls: 'clear cine' + (zin ? ' zin' : ''), html: `
  <div class="cineimg" aria-hidden="true"></div>
  <div class="top"><button class="ib edge" data-go="${first ? 'bienvenida' : 'mar'}" aria-label="Cerrar">${I.x}</button>${first ? `<button class="toplink" data-go="cuenta" data-p='{"i":0,"fresh":1}'>Crear mi cuenta</button>` : '<span></span><span style="width:44px"></span>'}</div>
  <div class="grow center" id="fallback"></div>
  <div id="stage">
    <p class="center" style="margin:0"><span class="rtag" style="--c:${b.c}"><i></i>${esc(b.tag)}</span></p>
    <p class="head center mt2">Alguien que ama ${esc(b.theme)} te dejó ${b.kind === 'Pregunta' ? 'una pregunta' : b.kind === 'Confesión' ? 'una confesión' : 'una historia'}.</p>
    <div class="mt3"><button class="hold" id="hold" aria-label="Mantén para abrir"><svg class="r" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/></svg><svg class="ico" viewBox="0 0 24 24"><path d="M9 3h6v4H9zM10 7v3l-3 3v7.5A1.5 1.5 0 0 0 8.5 22h7a1.5 1.5 0 0 0 1.5-1.5V13l-3-3V7"/></svg></button></div>
    <p class="cap center mt2" id="hcap">Mantén para abrir</p>
  </div>`,
  bind(el) {
    const live = cineLive($('.cineimg', el), 'abrir', b.c); el.style.setProperty('--a', b.c);
    // Mantienes hasta completar el anillo, el corcho queda listo y al SOLTAR salta. La acción corre dentro de tu toque,
    // así el teléfono deja sonar el corcho y la voz. Un toque corto, Enter y el doble toque del lector también abren.
    const h = $('#hold', el), ring = $('circle', h), cap = $('#hcap', el); let t0 = 0, raf = 0, done = false, ready = false, auto = false, ms = 900, shut = 0, solto = 0;
    const paintH = p => { ring.style.strokeDashoffset = 295 * (1 - p); live.boost(p); el.style.setProperty('--u', p.toFixed(3)); };
    const tick = () => { const p = Math.min(1, (performance.now() - t0) / ms); paintH(p); if (p < 1) { raf = requestAnimationFrame(tick); return; } if (auto) return open(); ready = true; h.classList.add('ready'); cap.textContent = 'Suelta para abrir'; navigator.vibrate && navigator.vibrate(8); };
    const down = e => { if (done || auto || e.button > 0) return; ready = false; ms = 900; t0 = performance.now(); try { h.setPointerCapture(e.pointerId); } catch (x) {} cancelAnimationFrame(raf); tick(); };
    const back = () => { cancelAnimationFrame(raf); ready = false; t0 = 0; h.classList.remove('ready'); cap.textContent = 'Mantén para abrir'; ring.style.transition = 'stroke-dashoffset var(--d-in) var(--in)'; paintH(0); setTimeout(() => ring.style.transition = '', 300); };
    const up = () => { solto = performance.now(); if (done || auto || !t0) return; if (ready) return open(); const dt = performance.now() - t0;
      if (dt < 250) { auto = true; prime(b.v); ms = 420; t0 = performance.now() - dt / 900 * 420; return; } back(); };
    h.addEventListener('pointerdown', down); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', () => !done && !auto && back()); h.addEventListener('contextmenu', e => e.preventDefault());
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    h.addEventListener('click', () => { if (!t0 && performance.now() - solto > 600) open(); });   // lector de pantalla: clic sin toque previo
    // El toque que abrió la botella no puede caer en el botón que aparece debajo del dedo.
    el.addEventListener('click', e => { if (performance.now() - shut > 400 || !shut) return; e.preventDefault(); e.stopPropagation(); const p = $('.player', el); if (p && p.dataset.wait) { delete p.dataset.wait; playP(p); } }, true);
    function open() {
      if (done) return; done = true; shut = performance.now(); cancelAnimationFrame(raf); window.LV && LV.open(id); track('botella_escuchada', { primera: !!first }); navigator.vibrate && navigator.vibrate(12); el.classList.add('opened'); live.flash(); live.boost(0); sfx('abrir');
      $('#stage', el).innerHTML = `<article class="paper in" style="--c:${b.c}"><p class="who"><i class="orb" style="background:${b.c}"></i>Alguien que ama ${esc(b.theme)} · ${esc(b.kind)}</p><p class="q">${esc(b.q)}</p>${player(b.v, { who: `Alguien que ama ${b.theme}` })}</article>
        <div class="row-btns mt2"><button class="btn btn-a" id="reply">${I.mic}Responder con mi voz</button><button class="btn btn-q" id="pass">Devolverla al mar</button></div>`;
      const pl = $('.player', el); playP(pl, { after: 260 });
      $('#reply', el).onclick = () => go('grabar', { id, first });
      $('#pass', el).onclick = () => { if (window.LV && !first) return LV.pass(id); const before = [...S.shore]; S.shore = S.shore.filter(x => x !== id); save(); first ? go('cuenta') : (go('mar'), toast('Volvió al mar. Le llegará a otra persona.', '#7FD8C9', () => { S.shore = before; save(); go('mar'); })); };
      setTimeout(() => pl.isConnected && pl.focus({ preventScroll: true }), 60);
    }
  } }; };

// Grabar una respuesta.
R.grabar = ({ id = 'majo', first = false }) => { const b = B[id]; return { cls: 'nightbg', html: `
  <div class="top"><button class="ib edge" id="x" aria-label="Cerrar">${I.x}</button>${first ? `<button class="toplink" data-go="cuenta" data-p='{"i":0,"fresh":1}'>Crear mi cuenta</button>` : '<span class="cap">Tu respuesta</span><span style="width:44px"></span>'}</div>
  <div class="ficha"><p class="q" style="margin:0">${esc(b.q)}</p></div>
  <div class="grow"></div>
  <div class="rec-wrap" id="rw"></div>
  <div class="grow"></div>
  <div id="after"></div>`,
  bind(el) {
    $('#x', el).onclick = () => go(first ? 'abrir' : 'mar', { id, first });
    recUI(el, 'Desliza para enviar', r => { track('respuesta_enviada', { primera: !!first, segundos: Math.round(r.secs) });
      if (first) { store.set('pending', { id, secs: r.secs, url: r.url, pk: r.pk }); go('cuenta'); }
      else if (window.LV) return LV.answer(id, r);
      else { S.shore = S.shore.filter(x => x !== id); S.convs[id] = { stage: 0, when: 'Ahora', msgs: [{ f: 'them', v: b.v }, { f: 'me', v: r.url || 'mine', s: r.secs, pk: r.pk }] }; save(); const rw = earnDemo(); go('mar'); toast(rw ? 'Enviada. Ganaste una botella más.' : 'Enviada. Te avisamos cuando responda.'); }
    });
  } }; };

// Bloque de grabación compartido: micrófono → onda en vivo → escuchar → deslizar.
// Tu presentación: tu voz en vez de foto. Se abre junto con el nombre, cuando los dos deciden compartirlo.
R.presentacion = () => { const p = S.intro; return { cls: 'nightbg', html: `
  ${back('perfil')}
  <h1 class="title mt1">Tu presentación</h1>
  <p class="sub mt1">Tu voz en vez de una foto. Solo la escucha quien comparte su nombre contigo.</p>
  <p class="tipline mt2">${I.mic}Una idea: tu apodo y algo que te guste. Unos 15 segundos bastan.</p>
  ${p ? `<div class="half mt3"><p class="cap">La que tienes ahora</p>${player(p.url || 'mine' + p.secs, { mine: true, secs: p.secs, peaks: p.pk })}</div>` : ''}
  <div class="grow"></div><div class="rec-wrap" id="rw"></div><div class="grow"></div><div id="after"></div>`,
  bind(el) { recUI(el, 'Desliza para guardarla', r => { if (window.LV) return LV.intro(r); S.intro = { url: r.url, secs: r.secs, pk: r.pk }; saveX(); track('presentacion_grabada', { segundos: r.secs }); go('perfil'); toast('Presentación guardada'); }); } }; };

// onSend(grabación) devuelve false (o una promesa que da false) si no se pudo enviar: la grabación se queda para reintentar.
const ENVIA = new Set(), draftKey = (s, p) => s + ':' + ((p && p.id) || (s === 'hoy' ? HOY.q : ''));
const setDraft = (k, r) => { const L = store.get('drafts', []).filter(d => d.k !== k); if (r) L.push({ k, url: r.url, secs: r.secs, pk: r.pk }); store.set('drafts', L.slice(-6)); };
const getDraft = k => store.get('drafts', []).find(d => d.k === k && !ENVIA.has(d.url)) || null;
const dropDraft = u => store.set('drafts', store.get('drafts', []).filter(d => d.url !== u));
const rsecs = r => Math.max(1, Math.round(r.secs));
const myWave = r => { const L = r.pk || []; if (L.length && Math.max(...L) > .13) store.set('mypk', L); };
const liveBars = (bars, lv) => bars.forEach((b, i) => b.style.transform = `scaleY(${Math.max(.09, Math.min(1, lv[i] || 0)).toFixed(3)})`);
function recUI(el, slideLabel, onSend, hintTop = '') {
  const rw = $('#rw', el), after = $('#after', el), dk = draftKey(el.dataset.s, curPar); let rec = null;
  const idle = (f, note) => { rw.innerHTML = `${hintTop}<button class="mic" id="mic" aria-label="Grabar tu voz">${I.mic}</button><p class="cap">${note || 'Toca para grabar · hasta 60 s'}</p>`; after.innerHTML = ''; $('#mic', el).onclick = start; f && $('#mic', el).focus({ preventScroll: true }); };
  const start = () => { stopAudio();
    rw.innerHTML = `<button class="mic ask" id="mic" aria-label="Cancelar">${I.mic}</button><p class="cap" id="rcap">Un momento…</p>`; after.innerHTML = '';
    const mic = $('#mic', el); mic.onclick = () => rec && rec.stop(); mic.focus({ preventScroll: true }); let bars = [], tm;
    rec = recorder({
      pide() { $('#rcap', el).textContent = 'Permite el micrófono'; say('Permite el micrófono para grabar.'); },
      graba() { mic.className = 'mic live'; mic.innerHTML = '<span class="sq"></span>'; mic.setAttribute('aria-label', 'Terminar de grabar'); $('#rcap', el).textContent = 'Toca para terminar'; say('Grabando. Toca de nuevo para terminar.');
        mic.insertAdjacentHTML('beforebegin', `<div class="timer" id="rtm">0:00</div><div class="livewave" id="lw">${'<i></i>'.repeat(28)}</div>`); bars = $$('#lw i', el); tm = $('#rtm', el); },
      tick(t, lv) { const x = fmt(t); if (tm.textContent !== x) tm.textContent = x; liveBars(bars, lv); mic.style.setProperty('--lv', (1 + Math.min(1, lv[27]) * .1).toFixed(3)); },
      fin(r, why) { rec = null; setDraft(dk, r); track('voz_grabada', { segundos: Math.round(r.secs), pantalla: el.dataset.s }); if (el.isConnected && cur === el) show(r, why); },
      falla(k, why) { rec = null; if (!el.isConnected || cur !== el) return; if (k === 'nada' || k === 'corta') return idle(true, k === 'corta' ? 'Fue muy corta. Toca y graba otra vez.' : '');
        rw.innerHTML = `<div class="michelp">${micHelp(k)}<button class="btn btn-2" id="mic">Intentar otra vez</button></div>`; $('#mic', el).onclick = start; const h = $('.head', rw); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    });
  };
  const show = (r, why) => { const secs = rsecs(r);
    rw.innerHTML = `${CORTE[why] ? `<p class="cap" id="rnote">${CORTE[why]}</p>` : ''}<div class="mynote">${player(r.url || 'mine' + secs, { mine: true, secs, peaks: r.pk })}</div><button class="btn btn-q" id="again">Grabar otra vez</button>`;
    $('#again', el).onclick = start;
    if (why) { say(`${CORTE[why] || `Grabación lista, ${fmt(secs)}.`} Escúchala o desliza para enviar.`); $('.player', rw).focus({ preventScroll: true }); }
    after.innerHTML = `<div class="slide" id="sl"></div>`; const arm = () => slider($('#sl', el), slideLabel, async () => {
      stopAudio(); let ok; ENVIA.add(r.url); try { ok = await onSend({ url: r.url, secs, pk: r.pk }); } catch (e) { ok = false; } finally { ENVIA.delete(r.url); }
      if (ok === false) { if ($('#sl', el) && el.isConnected) { arm(); $('#sl .knob', el).focus({ preventScroll: true }); } return; }
      dropDraft(r.url); myWave(r); markDay(); }); arm();
  };
  const dr = getDraft(dk); dr ? show(dr) : idle();
}
// La barra de abajo del chat: grabar hasta 60 s con tu onda en vivo, escucharte y enviar. Sirve igual en la demo y con tu cuenta.
// send(grabación) devuelve false si no se pudo: la nota se queda ahí para reintentar. next(): si la conversación ya tiene otra acción a la vista.
function voiceDock(el, id, send, mineLast) {
  const dock = $('.dock', el), rb = $('#rec', el), next = $('#next', el), dk = draftKey('chat', { id }), box = document.createElement('div'); let rec = null; box.className = 'dlive'; box.hidden = true; dock.prepend(box);
  const wide = () => { const w = box.hidden && next.hidden; rb.classList.toggle('wide', w); const t = mineLast() ? 'Grabar otra nota' : 'Responder con tu voz'; rb.innerHTML = w ? `${I.mic}<span>${t}</span>` : I.mic; rb.setAttribute('aria-label', w ? t : 'Grabar nota de voz'); };
  const idle = f => { box.hidden = true; box.innerHTML = ''; dock.classList.remove('busy', 'review'); rb.hidden = false; rb.classList.remove('live'); wide(); f && rb.focus({ preventScroll: true }); };
  const start = () => { stopAudio(); dock.classList.remove('review'); dock.classList.add('busy'); box.hidden = false; box.innerHTML = '<span class="cap" id="dcap">Un momento…</span>'; rb.hidden = false; rb.classList.remove('wide'); rb.classList.add('live'); rb.innerHTML = '<span class="sq"></span>'; rb.setAttribute('aria-label', 'Cancelar'); let bars = [], ct;
    rec = recorder({
      pide() { const c = $('#dcap', box); if (c) c.textContent = 'Permite el micrófono'; say('Permite el micrófono para grabar.'); },
      graba() { box.innerHTML = `<span class="rdot"></span><b id="ct">0:00</b><span class="livewave" aria-hidden="true">${'<i></i>'.repeat(28)}</span>`; bars = $$('.livewave i', box); ct = $('#ct', box); rb.setAttribute('aria-label', 'Terminar de grabar'); say('Grabando. Toca de nuevo para terminar.'); },
      tick(t, lv) { const x = fmt(t); if (ct.textContent !== x) ct.textContent = x; liveBars(bars, lv); },
      fin(r, why) { rec = null; setDraft(dk, r); if (el.isConnected && cur === el) show(r, why); },
      falla(k) { rec = null; if (!el.isConnected || cur !== el) return; idle(true); if (k === 'corta') return toast('Fue muy corta. Graba otra vez.'); if (k === 'nada') return;
        sheet(`${micHelp(k)}<div class="row-btns mt3"><button class="btn btn-a" id="y">Intentar otra vez</button><button class="btn btn-q" data-close>Ahora no</button></div>`, (s, close) => $('#y', s).onclick = () => { close(); start(); }); }
    }); };
  const show = (r, why) => { const secs = rsecs(r); rb.hidden = true; dock.classList.add('busy', 'review'); box.hidden = false;
    box.innerHTML = `${CORTE[why] ? `<p class="cap">${CORTE[why]}</p>` : ''}<div class="mynote">${player(r.url || 'mine' + secs, { mine: true, secs, peaks: r.pk })}</div><div class="drow"><button class="btn btn-2" id="again">Grabar otra vez</button><button class="btn btn-a" id="dsend">Enviar</button></div>`;
    $('#again', box).onclick = start; const b = $('#dsend', box);
    b.onclick = async () => { if (b.disabled) return; stopAudio(); b.disabled = $('#again', box).disabled = true; b.textContent = 'Enviando…'; say('Enviando…'); let ok; ENVIA.add(r.url); try { ok = await send({ url: r.url, secs, pk: r.pk }); } catch (e) { ok = false; } finally { ENVIA.delete(r.url); }
      if (ok === false) { if (b.isConnected) { b.disabled = $('#again', box).disabled = false; b.textContent = 'Enviar otra vez'; b.focus({ preventScroll: true }); } return; }
      dropDraft(r.url); myWave(r); markDay(); if (el.isConnected) { idle(true); say('Nota enviada.'); } };
    if (why) { $('.player', box).focus({ preventScroll: true }); say(`${CORTE[why] || `Nota lista, ${fmt(secs)}.`} Escúchala antes de enviarla.`); } };
  rb.onclick = () => rec ? rec.stop() : start();
  const d = getDraft(dk); d ? show(d) : idle();
  return { wide: () => box.hidden && wide() };
}

// Cuenta: una pregunta a la vez, en letra grande y sin cajas. Tu respuesta espera guardada.
const CQ = [
  { k: 'n', q: '¿Cómo te llamas?', h: 'Nadie lo ve hasta que tú quieras.', t: 'text', ac: 'given-name', ph: 'Tu nombre' },
  { k: 'e', q: '¿Cuál es tu correo?', h: 'Solo para entrar y avisarte cuando te respondan.', t: 'email', ac: 'email', ph: 'nombre@correo.com' },
  { k: 'p', q: 'Crea una contraseña.', h: 'Al menos 6 caracteres.', t: 'password', ac: 'new-password', ph: '••••••', min: 6 }];
R.cuenta = ({ i = 0, fresh = 0 } = {}) => { if (fresh) store.set('pending', null); const p = store.get('pending'), f = CQ[i], v = store.get('cta', {}), last = i === CQ.length - 1;
  // Origen y dirección: si avanzas, la pregunta nueva entra desde la derecha; si vuelves, desde la izquierda.
  const dir = curName === 'cuenta' ? ((curPar.i || 0) < i ? ' fwd' : ' bwd') : ''; return { cls: 'cta' + dir, html: `
  <div class="top"><button class="ib edge" id="bk" aria-label="Atrás">${I.back}</button>${pasos(i, pasoN())}<span style="width:44px"></span></div>
  ${p && i === 0 ? `<p class="csaved">${I.check}Tu respuesta está guardada. Crea tu cuenta para enviarla.</p>` : i === 0 ? `<p class="csaved">${CQ.length === 3 ? 'Tres preguntas y tus temas.' : `${CQ.length} preguntas y tus temas.`} Después, al mar.</p>` : '<div class="csaved-sp"></div>'}
  <form id="f" class="cform" autocomplete="on">
    <label class="cq" for="ci">${f.q}</label>
    <input class="cin" id="ci" name="${f.k}" type="${f.t}" autocomplete="${f.ac}" placeholder="${f.ph}" required ${f.min ? `minlength="${f.min}"` : ''} value="${f.t === 'password' ? '' : esc(v[f.k] || '')}">
    <p class="ch">${f.h}</p>
    ${last ? `<label class="cage"><input type="checkbox" required><span class="box">${I.check}</span>Tengo 18 años o más</label>` : ''}
  </form>
  <div class="grow"></div>
  <button class="btn btn-a" form="f">${last ? 'Crear mi cuenta' : 'Seguir'}</button>`,
  bind(el) { const fm = $('#f', el), inp = $('#ci', el); fm.noValidate = true; setTimeout(() => inp.focus({ preventScroll: true }), 350); if (f.t !== 'password') inp.oninput = () => store.set('cta', { ...store.get('cta', {}), [f.k]: inp.value });
    $('#bk', el).onclick = () => i ? go('cuenta', { i: i - 1 }) : go(p ? 'grabar' : 'bienvenida', p ? { id: p.id, first: true } : {});
    fm.onsubmit = e => { e.preventDefault(); if (!check(fm)) return; const nv = { ...v, [f.k]: inp.value.trim() }; if (f.t !== 'password') store.set('cta', nv);
      const btn = $('.btn-a', el);
      if (window.LV && f.k === 'code') return LV.code(inp.value, () => go('cuenta', { i: i + 1 }), btn);
      if (!last) return go('cuenta', { i: i + 1 });
      if (window.LV) { store.set('cta', null); return LV.signup(nv, inp.value, btn); } S.name = nv.n; save(); store.set('cta', null); track('cuenta_creada', { con_respuesta: !!p, invitado: !!store.get('vialink', false) }); go('temas'); }; } }; };

// Temas: lo único que se muestra de ti antes del nombre.
const faltan = n => n >= 3 ? `<b>Listo.</b> Tus tres temas están elegidos.` : `<span class="tc3" aria-hidden="true">${[0, 1, 2].map(k => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</span>${n ? `Te ${3 - n === 1 ? 'falta 1' : 'faltan ' + (3 - n)}.` : 'Elige tres temas.'}`;
R.temas = ({ edit = false } = {}) => { const T = TEMAS; return { html: `
  <div class="top"><button class="ib edge" data-go="${edit ? 'perfil' : 'cuenta'}" data-p='${edit ? '{}' : '{"i":2}'}' aria-label="Atrás">${I.back}</button>${edit ? '<span></span>' : pasos(pasoN() - 1, pasoN())}<span style="width:44px"></span></div>
  <h1 class="title mt2">${edit ? 'Tus temas' : '¿Qué te mueve?'}</h1>
  <p class="sub mt1 mb3">Elige tres. Tus botellas llegan a quien ama lo mismo.</p>
  <div class="tgrid" id="ch">${T.map((t, i) => `<button class="chip tcard" style="--c:${tc(t)};--d:${i * 28}ms" aria-pressed="${edit && S.temas.includes(t)}"><span class="tw" aria-hidden="true">${[.5, .9, .6, 1, .7, .4].map((h, k) => `<i style="height:${Math.round((h * .6 + .4 * Math.abs(Math.sin(i + k))) * 100)}%"></i>`).join('')}</span><b>${t}</b></button>`).join('')}</div>
  <p class="tcount mt2" id="tcount" aria-live="polite">${faltan(edit ? S.temas.length : 0)}</p>
  <div class="dsearch mt3"><label class="dlbl" for="dq">¿En qué distrito vives? <span class="lock">${I.lock}Nadie lo ve</span></label>
  <input class="cin dq" id="dq" placeholder="Busca tu distrito" autocomplete="off" value="${esc(store.get('dist', ''))}"><div class="dsug" id="dsug"></div></div>
  <div class="grow"></div>
  <button class="btn btn-a" id="go" ${edit ? '' : 'disabled'}>${edit ? 'Guardar' : 'Entrar al mar'}</button>`,
  bind(el) { const DIST = ['Ate', 'Barranco', 'Breña', 'Callao', 'Chorrillos', 'Comas', 'Independencia', 'Jesús María', 'La Molina', 'La Victoria', 'Lima Cercado', 'Lince', 'Los Olivos', 'Magdalena', 'Miraflores', 'Pueblo Libre', 'Rímac', 'San Borja', 'San Isidro', 'San Juan de Lurigancho', 'San Juan de Miraflores', 'San Miguel', 'Santiago de Surco', 'Surquillo', 'Villa El Salvador', 'Otro'];
    const dq = $('#dq', el), ds = $('#dsug', el), norm = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    dq.oninput = () => { const q = norm(dq.value.trim()); ds.innerHTML = q && !DIST.includes(dq.value) ? DIST.filter(d => norm(d).includes(q)).slice(0, 4).map(d => `<button type="button" class="dsg">${d}</button>`).join('') : ''; $$('.dsg', ds).forEach(b => b.onclick = () => { dq.value = b.textContent; store.set('dist', dq.value); ds.innerHTML = ''; navigator.vibrate && navigator.vibrate(5); }); };
    const sel = () => $$('.chip[aria-pressed=true]', el).length, kick = (x, c) => { x.classList.remove(c); void x.offsetWidth; x.classList.add(c); };
    $$('.chip', el).forEach(c => c.onclick = () => { if (c.getAttribute('aria-pressed') === 'false' && sel() >= 3) { kick(c, 'shk'); navigator.vibrate && navigator.vibrate([8, 40, 8]); !edit && toast('Ya elegiste tres. Quita uno para cambiarlo.'); return; } c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'false'); if (c.getAttribute('aria-pressed') === 'true') kick(c, 'pick'); const ok = sel() === 3, g = $('#go', el), was = !g.disabled; $('#tcount', el).innerHTML = faltan(sel()); g.disabled = !ok; if (ok && !was && !edit) kick(g, 'ready'); });
    $('#go', el).onclick = () => { S.temas = $$('.chip[aria-pressed=true]', el).map(c => c.textContent); save(); if (window.LV) return LV.temas(edit, $('#go', el)); if (edit) { go('perfil'); toast('Temas guardados'); return; } const p = store.get('pending'); if (p) { const b = B[p.id]; S.shore = S.shore.filter(x => x !== p.id); S.convs[p.id] = { stage: 0, when: 'Ahora', msgs: [{ f: 'them', v: b.v }, { f: 'me', v: p.url || 'answer-1', s: p.secs, pk: p.pk }] }; store.set('pending', null); save(); } store.set('onb', 1); track('temas_elegidos', { n: S.temas.length, temas: S.temas }); go('mar'); toast(p ? 'Tu voz va en camino. Te avisamos cuando te responda.' : 'Ya estás en el mar. Abre la primera botella.'); }; } }; };

// Entrar y recuperar contraseña.
const EQ = [{ k: 'e', q: '¿Cuál es tu correo?', h: 'El mismo con el que creaste tu cuenta.', t: 'email', ac: 'email', ph: 'nombre@correo.com' }, { k: 'p', q: 'Tu contraseña.', h: '', t: 'password', ac: 'current-password', ph: '••••••' }];
const oneQ = (f, i, n, btn, extra = '') => `
  <div class="top"><button class="ib edge" id="bk" aria-label="Atrás">${I.back}</button>${n > 1 ? pasos(i, n) : '<span></span>'}<span style="width:44px"></span></div>
  <div class="csaved-sp"></div>
  <form id="f" class="cform" autocomplete="on">
    <label class="cq" for="ci">${f.q}</label>
    <input class="cin" id="ci" type="${f.t}" autocomplete="${f.ac}" placeholder="${f.ph}" required value="${esc(f.v || '')}">
    ${f.h ? `<p class="ch">${f.h}</p>` : ''}${extra}
  </form>
  <div class="grow"></div>
  <button class="btn btn-a" form="f">${btn}</button>`;
// Entrar: igual que crear la cuenta, una pregunta a la vez y sin cajas.
R.entrar = ({ i = 0 } = {}) => { const f = { ...EQ[i], v: i ? '' : store.get('mail', '') }; return { cls: 'cta', html: oneQ(f, i, 2, i ? 'Entrar' : 'Seguir', i ? `<button type="button" class="lnk mt2" data-go="olvide">Olvidé mi contraseña</button>` : ''),
  bind(el) { const fm = $('#f', el), inp = $('#ci', el); fm.noValidate = true; setTimeout(() => inp.focus({ preventScroll: true }), 350);
    $('#bk', el).onclick = () => i ? go('entrar') : go('bienvenida');
    fm.onsubmit = e => { e.preventDefault(); if (!check(fm)) return; if (!i) { store.set('mail', inp.value.trim()); return go('entrar', { i: 1 }); } if (window.LV) return LV.login(store.get('mail', ''), inp.value, $('.btn-a', el)); store.set('onb', 1); go('mar'); }; } }; };
R.olvide = () => ({ cls: 'cta', html: oneQ({ q: '¿A qué correo te mandamos el enlace?', h: 'Con ese enlace creas una contraseña nueva.', t: 'email', ac: 'email', ph: 'nombre@correo.com', v: store.get('mail', '') }, 0, 1, 'Enviar enlace'),
  bind(el) { const fm = $('#f', el); fm.noValidate = true; setTimeout(() => $('#ci', el).focus({ preventScroll: true }), 350); $('#bk', el).onclick = () => go('entrar', { i: 1 });
    fm.onsubmit = e => { e.preventDefault(); if (!check(fm)) return; store.set('mail', $('#ci', el).value.trim()); if (window.LV) return LV.reset($('#ci', el).value.trim(), $('.btn-a', el)); go('entrar', { i: 1 }); toast('Listo. Revisa tu correo.'); }; } });

// Mar: lo que te llegó, tu botella y la pregunta de hoy. Nada más.
// Mar: voces a pantalla completa, una tras otra hacia arriba (como Reels).
// Portada = la forma de la voz dentro de la botella + la pregunta grande, en el color del tema.
let vb = 0;
const CORKV = { far: '<path d="M64 44V30l16-14 16 14v14z" fill="#4FB3E8"/><path d="M64 30l16-14 16 14" fill="none" stroke="#9EDCFA" stroke-width="3" stroke-linejoin="round"/>', tide: '<rect x="64" y="22" width="32" height="22" rx="5" fill="#F5B82E"/><path d="M64 24l5-14 11 9 11-9 5 14z" fill="#FFD447"/>', gift: '<rect x="64" y="22" width="32" height="22" rx="5" fill="#E8455B"/><path d="M80 23L62 12v18zM80 23l18-11v18z" fill="#FF7A8E"/>' };
const voiceBottle = (c, peaks, cork) => { if (SPC[cork]) c = SPC[cork]; const id = 'vb' + (vb++), pk = (peaks || []).slice(0, 18), n = pk.length || 18, w = 84 / n;
  return `<svg class="vbot" viewBox="0 0 160 300" aria-hidden="true"><defs>
    <clipPath id="${id}c"><path d="M62 70V40h36v30c0 10 26 22 26 52v128c0 14-10 24-24 24H60c-14 0-24-10-24-24V122c0-30 26-42 26-52Z"/></clipPath>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".55"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs>
    <path d="M62 70V40h36v30c0 10 26 22 26 52v128c0 14-10 24-24 24H60c-14 0-24-10-24-24V122c0-30 26-42 26-52Z" fill="url(#${id}s)"/>
    <g clip-path="url(#${id}c)">${Array.from({ length: n }, (_, i) => { const h = 26 + (pk[i] ?? Math.abs(Math.sin(i * 1.7))) * 110; return `<rect class="vbar" style="--i:${i}" x="${38 + i * w + w * .22}" y="${200 - h / 2}" width="${w * .56}" height="${h}" rx="${w * .28}" fill="url(#${id}g)"/>`; }).join('')}</g>
    <path d="M62 70V40h36v30c0 10 26 22 26 52v128c0 14-10 24-24 24H60c-14 0-24-10-24-24V122c0-30 26-42 26-52Z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
    <path d="M46 132c0-20 12-30 20-38" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
    <rect x="64" y="22" width="32" height="22" rx="5" fill="#9A6A3E"/><rect x="64" y="22" width="32" height="6" rx="3" fill="#B8865A"/>
  </svg>`; };
R.mar = () => {
  // El mar nunca se queda vacío: si ya escuchaste todas, llegan otras voces de ejemplo.
  if (!S.shore.length && !window.LV) { const all = Object.keys(B); let nx = all.filter(id => !S.convs[id]); if (!nx.length) nx = all; S.shore = nx.slice(0, 3); save(); setTimeout(() => toast(S.shore.length === 1 ? 'Llegó una botella nueva' : `Llegaron ${S.shore.length} botellas nuevas`), 400); }
  // Las doradas salen primero: llegan a todas las orillas, sin importar el tema.
  const shore = [...S.shore].sort((a, b) => (B[b] && B[b].gold ? 1 : 0) - (B[a] && B[a].gold ? 1 : 0)), gtag = b => b.gold ? `Dorada · ${b.tag}` : b.tag;
  const reels = shore.map(id => ({ t: 'voz', id, b: B[id] })); const mode = store.get('marv', 'uno');
  // La pregunta de hoy va después de las tres primeras botellas, para que no quede al final de todo.
  let hi = Math.min(3, reels.length); reels.splice(hi, 0, { t: 'hoy' }); if (S.mine) reels.push({ t: 'mine' });
  // La primera vez, una tarjeta dice en tres frases qué es Botella (la gente no lo entendía al presentarlo).
  const como = !store.get('como') && reels.length > 1; if (como) { reels.unshift({ t: 'como' }); hi++; }
  const nv = S.shore.length, SHOWN = 10, more = Math.max(0, shore.length - SHOWN);
  const reel = (r, i) => {
    if (r.t === 'como') return `<section class="reel como" style="--c:#7FD8C9" data-i="${i}">
        <div class="cover"><ol class="como3" aria-label="Así funciona Botella">
          <li><span class="cn">${I.play}</span><span><b>Escuchas</b> la voz de alguien que comparte tus gustos.</span></li>
          <li><span class="cn">${I.mic}</span><span><b>Respondes</b> con tu voz, cuando quieras.</span></li>
          <li><span class="cn">${I.phone}</span><span><b>Si conectan,</b> siguen hablando y pueden llamarse.</span></li></ol></div>
        <div class="rtx"><h2 class="rq">Aquí la gente se conoce por lo que dice, no por cómo se ve.</h2>
          <p class="rmeta">Los nombres aparecen solo cuando los dos quieren compartirlos.</p>
          <div class="ract"><button class="btn rbtn" data-next>Escuchar la primera voz</button></div>
          <p class="rhint">${I.chev}O desliza hacia arriba</p></div></section>`;
    if (r.t === 'voz') { const b = r.b, secs = (PK[b.v] || [12])[0];
      return `<section class="reel" style="--c:${b.c}" data-i="${i}">
        <div class="cover">${voiceBottle(b.c, PK[b.v] && PK[b.v][1], corkOf(b))}</div>
        <div class="rtx"><span class="rtag"><i></i>${esc(gtag(b))} · ${esc(b.kind)}</span>
          <h2 class="rq">${esc(b.q)}</h2>
          <p class="rmeta">Alguien que ama ${esc(b.theme)} · ${fmt(secs)}</p>
          <div class="ract"><button class="btn rbtn" data-open="${r.id}"><span class="pl">${I.play}</span>Escuchar</button></div>
          ${i === 0 && !como && reels.length > 1 ? `<p class="rhint">${I.chev}Desliza hacia arriba</p>` : ''}</div></section>`; }
    if (r.t === 'hoy') return `<section class="reel" style="--c:#FFE7B0" data-i="${i}">
        <div class="cover moonc"><span class="bigmoon"></span></div>
        <div class="rtx"><span class="rtag"><i></i>Pregunta de hoy · para todos</span>
          <h2 class="rq">${esc(HOY.q)}</h2>
          <p class="rmeta">${HOY.done() ? 'Ya respondiste. Escucha lo que dijeron otros.' : 'Responde con tu voz y escucha a otros.'}</p>
          <div class="ract"><button class="btn rbtn" data-go="hoy">${I.mic}${HOY.done() ? 'Escuchar respuestas' : 'Responder'}</button></div></div></section>`;
    return `<section class="reel" style="--c:${tc(S.mine.tema)}" data-i="${i}">
        <div class="cover">${voiceBottle(tc(S.mine.tema), S.mine.pk || (PK[S.mine.url] || [])[1], corkOf(S.mine))}</div>
        <div class="rtx"><span class="rtag"><i></i>Tu ${esc(S.mine.kind.toLowerCase())} · ${esc(S.mine.tema)}</span>
          <h2 class="rq">${reachOf(S.mine) ? `Ya llegó a ${n_(reachOf(S.mine), 'persona', 'personas')}.` : 'Tu botella va en camino.'}</h2>
          <p class="rmeta">Y sigue viajando hasta que alguien te responda.</p>
          <div class="ract"><button class="btn rbtn" data-go="botellas">${I.bottle}Ver mis botellas</button></div></div></section>`;
  };
  return { cls: 'tabbed reels', html: `
  <div class="rtop"><button class="dockc${newW() ? ' new' : ''}" data-go="muelle" aria-label="Muelle: tienes ${S.left + X.far + X.tide} botellas para lanzar${newW() ? '. Hay botellas nuevas' : ''}">${I.dock}<b>Muelle</b></button><span class="vmode" role="group" aria-label="Cómo ver el mar"><button data-m="uno" aria-pressed="${mode === 'uno'}">Una a una</button><button data-m="todo" aria-pressed="${mode === 'todo'}">Todo el mar</button></span><button class="me-pill solo" data-go="perfil" aria-label="Tu perfil">${voiceMark()}</button></div>
  <div class="sea${shore.slice(0, SHOWN).length + (S.mine ? 2 : 1) > 6 ? ' dense' : ''}" id="sea" aria-label="Todas las botellas del mar"><canvas class="seacv" aria-hidden="true"></canvas>
    <div class="seahead"><h2>${nv === 1 ? '1 botella nueva' : `${nv} botellas nuevas`} flotando</h2><p>Toca una para ver qué dice.</p></div>
    ${(() => { const all = [...shore.slice(0, SHOWN).map(id => ({ k: 'voz', id, b: B[id] })), ...(S.mine ? [{ k: 'mine' }] : []), { k: 'hoy' }];
      // Hasta 12 en el dibujo: la luna arriba a la derecha y las botellas en tres columnas que se alternan, como si flotaran sueltas.
      const nb = all.length - 1, rows = Math.max(2, Math.ceil((nb + 1) / 3)), spots = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) { if (r === 0 && c === 2) continue; spots.push([[21, 50, 77][c] + (r % 2 ? 4 : -3), Math.round((nb > 5 ? 11 : 24) + r * ((nb > 5 ? 58 : 50) / (rows - 1 || 1)) + (c === 1 && r < rows - 1 ? 7 : 0))]); }
      const moonAt = [72, 4];
      return all.map((x, i) => { const [px, py] = x.k === 'hoy' ? moonAt : spots[i], rot = [-14, 10, -6, 16, -10, 8, -4][i % 7];
        if (x.k === 'hoy') return `<button class="fb moon" style="--x:${px}%;--y:${py};--d:${i * -.7}s" data-k="hoy"><span class="art"><span class="mmoon"></span></span><span class="lbl"><i style="background:#FFE7B0"></i>Pregunta de hoy</span></button>`;
        if (x.k === 'mine') return `<button class="fb mine" style="--x:${px}%;--y:${py};--d:${i * -.7}s;--r:${rot}deg;--c:${tc(S.mine.tema)}" data-k="mine"><span class="rip" aria-hidden="true"></span><span class="art">${voiceBottle(tc(S.mine.tema))}</span><span class="lbl"><i></i>La tuya</span></button>`;
        return `<button class="fb" style="--x:${px}%;--y:${py};--d:${i * -.7}s;--r:${rot}deg;--c:${x.b.c}" data-k="voz" data-id="${x.id}" data-i="${reels.findIndex(r => r.id === x.id)}"><span class="rip" aria-hidden="true"></span><span class="art">${voiceBottle(x.b.c, PK[x.b.v] && PK[x.b.v][1])}</span><span class="lbl"><i></i>${esc(x.b.tag)}</span></button>`; }).join(''); })()}
    ${more ? `<button class="seamore" id="seamore">Ver las otras ${more}${I.chev}</button>` : ''}
  </div>
  <div class="feed" id="feed">${nv ? '' : `<section class="reel calm" style="--c:#7FD8C9"><div class="cover">${voiceBottle('#7FD8C9')}</div><div class="rtx"><h2 class="rq">Vienen más botellas en camino.</h2><p class="rmeta">Ya escuchaste todas las de ahora. Mientras llegan otras, lanza la tuya: llega a todas las personas que aman tu tema.</p><div class="ract"><button class="btn rbtn" data-go="lanzar">${I.mic}Grabar mi botella</button></div></div></section>`}${reels.map(reel).join('')}</div>
  <div class="dots" id="dots">${reels.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`,
  bind(el) {
    const f = $('#feed', el), cnt = $('#cnt', el), ds = $$('#dots i', el), rs = $$('.reel', el);
    const run = seaWater($('.seacv', el));
    addEventListener('resize', () => { run.reset(); if (el.classList.contains('mapmode')) run(true); });
    const setMode = m => { el.classList.toggle('mapmode', m === 'todo'); $('#sea', el).inert = m !== 'todo'; f.inert = $('#dots', el).inert = m === 'todo'; run(m === 'todo' && document.body.contains(el)); $$('.vmode button', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); store.set('marv', m); };
    setMode(mode); $$('.vmode button', el).forEach(b => b.onclick = () => { setMode(b.dataset.m); track('mar_vista', { vista: b.dataset.m }); navigator.vibrate && navigator.vibrate(6); });
    const toReel = i => { setMode('uno'); f.scrollTo({ top: i * f.clientHeight, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); };
    $$('.fb', el).forEach(b => b.onclick = () => { const k = b.dataset.k;
      if (k === 'hoy') return toReel(hi);
      if (k === 'mine') return toReel(reels.length - 1);
      const id = b.dataset.id, x = B[id], i = +b.dataset.i, secs = (PK[x.v] || [12])[0];
      sheet(`<p class="rtag" style="--c:${x.c}"><i></i>${esc(gtag(x))} · ${esc(x.kind)}</p><h2 class="title mt2">${esc(x.q)}</h2><p class="sub mt1">Alguien que ama ${esc(x.theme)} · ${fmt(secs)}</p><div class="row-btns"><button class="btn btn-a" id="go"><span class="pl">${I.play}</span>Escuchar</button><button class="btn btn-q" id="one">Verla en grande</button></div>`, (s2, close) => { $('#go', s2).onclick = () => { close(); go('abrir', { id }); }; $('#one', s2).onclick = () => { close(); toReel(i); }; }); });
    rs[0] && rs[0].classList.add('on');
    if (como) { const nx = $('[data-next]', el); nx && (nx.onclick = () => f.scrollTo({ top: f.clientHeight, behavior: 'smooth' })); f.addEventListener('scroll', () => { if (f.scrollTop > f.clientHeight * .5) store.set('como', 1); }, { passive: true }); }
    const sm = $('#seamore', el); if (sm) sm.onclick = () => sheet(`<h2 class="title">Las otras ${more} botellas</h2><p class="sub mt1">No caben en el dibujo, pero también te llegaron.</p>
      <div class="slist mt2">${shore.slice(SHOWN).map(id => { const x = B[id]; return `<button class="srow" style="--c:${x.c}" data-sid="${id}"><span class="rtag"><i></i>${esc(gtag(x))} · ${esc(x.kind)}</span><b>${esc(x.q)}</b><span class="sgo">${I.play}Escuchar</span></button>`; }).join('')}</div>`,
      (s2, close) => $$('[data-sid]', s2).forEach(r => r.onclick = () => { close(); go('abrir', { id: r.dataset.sid }); }));
    $$('[data-open]', el).forEach(bt => bt.onclick = () => { const rl = bt.closest('.reel'); rl.classList.add('zoom'); navigator.vibrate && navigator.vibrate(8); setTimeout(() => go('abrir', { id: bt.dataset.open, zin: 1 }), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280); });
    const fresh = Object.keys(S.convs).filter(k => S.convs[k].unread && !S.convs[k].cel); if (fresh.length) setTimeout(() => curName === 'mar' && go('respondio', fresh.length > 1 ? { ids: fresh } : { id: fresh[0] }), 900);
    let last = 0; f.addEventListener('scroll', () => { const i = Math.round(f.scrollTop / f.clientHeight); if (i === last) return; last = i;
      rs.forEach((r, k) => r.classList.toggle('on', k === i)); ds.forEach((d, k) => d.classList.toggle('on', k === i));
      if (cnt && nv > 1) cnt.textContent = i < nv ? `${i + 1} de ${nv} botellas` : `${nv} botellas`; navigator.vibrate && navigator.vibrate(4); }, { passive: true });
  } }; };

// Agua del mar en canvas: oleaje suave, brillos de luna y destellos. Se usa en Todo el mar y en la bienvenida.
const seaWater = cv => {
  const cx = cv.getContext('2d'); let raf = 0, G = [];
    const spr = (w, h, col) => { const o = document.createElement('canvas'); o.width = w; o.height = h; const x = o.getContext('2d'), g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.setTransform(1, 0, 0, h / w, 0, h / 2 - h / 2 * (h / w) * (w / h)); x.fillStyle = g; x.fillRect(0, 0, w, w); return o; };
    const SG = spr(64, 64, 'rgba(200,238,246,1)'), SG2 = spr(64, 64, 'rgba(255,236,196,1)'), SW = spr(256, 256, 'rgba(120,200,215,1)');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = () => { const r = devicePixelRatio || 1; cv.width = cv.clientWidth * r; cv.height = cv.clientHeight * r; cx.setTransform(r, 0, 0, r, 0, 0);
      const W = cv.clientWidth, H = cv.clientHeight; G = Array.from({ length: Math.round(W * H / 900) }, () => { const d = Math.random() ** 1.6; return { x: Math.random() * W, y: H * (.12 + d * .9), d, l: 6 + d * 26, p: Math.random() * 6.3, s: .6 + Math.random() * 1.4, v: (Math.random() - .5) * 6 }; }); };
    const draw = t => { const W = cv.clientWidth, H = cv.clientHeight; t /= 1000;
      const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B2B40'); g.addColorStop(.45, '#082233'); g.addColorStop(1, '#03101A'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      const m = cx.createRadialGradient(W * .78, -H * .05, 0, W * .78, -H * .05, H * .75); m.addColorStop(0, 'rgba(255,231,176,.20)'); m.addColorStop(1, 'rgba(255,231,176,0)'); cx.fillStyle = m; cx.fillRect(0, 0, W, H);
      for (let k = 0; k < 7; k++) { const y = H * (.2 + k * .13) + Math.sin(t * .35 + k * 1.7) * 14, x = W * (.5 + Math.sin(t * .12 + k * 2.1) * .35), w = W * (1.1 + k * .12); cx.globalAlpha = .07 + k * .012; cx.drawImage(SW, x - w / 2, y - 26 - k * 3, w, 52 + k * 6); }
      cx.globalCompositeOperation = 'lighter';
      for (const q of G) { const a = Math.max(0, Math.sin(t * q.s + q.p)) ** 3 * (.25 + q.d * .65); if (a < .02) continue;
        const warm = Math.abs(q.x - W * .78) < W * .2, x = ((q.x + t * q.v) % W + W) % W, y = q.y + Math.sin(t * .8 + q.x * .02) * (1 + q.d * 3), h = 2 + q.d * 4;
        cx.globalAlpha = Math.min(1, a); cx.drawImage(warm ? SG2 : SG, x - q.l / 2, y - h / 2, q.l, h); }
      cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1;
      const v = cx.createRadialGradient(W / 2, H * .55, H * .25, W / 2, H * .55, H * .85); v.addColorStop(0, 'rgba(3,16,26,0)'); v.addColorStop(1, 'rgba(3,16,26,.55)'); cx.fillStyle = v; cx.fillRect(0, 0, W, H); };
    const loop = t => { if (!document.body.contains(cv)) return; if (cv.width !== Math.round(cv.clientWidth * (devicePixelRatio || 1))) size(); draw(t); raf = still ? 0 : requestAnimationFrame(loop); };
    const run = on => { cancelAnimationFrame(raf); raf = 0; if (!on) return; if (!G.length) size(); raf = requestAnimationFrame(loop); };
  run.reset = () => { G = []; }; return run; };

// Esqueleto mientras llegan tus datos del servidor: la forma del mar aparece al instante y se llena sola (skeleton screen).
R.cargando = () => ({ cls: 'skel', html: `
  <div class="rtop"><span class="sk sk-pill"></span><span class="sk sk-seg"></span><span class="sk sk-dot"></span></div>
  <div class="grow"></div><span class="sk sk-bot" aria-hidden="true"></span><div class="grow"></div>
  <span class="sk sk-tag"></span><span class="sk sk-l1"></span><span class="sk sk-l2"></span><span class="sk sk-l3"></span><span class="sk sk-btn"></span>
  <p class="sr">Cargando tus botellas</p>` });

// Lanzar: tipo → grabar (lo principal) → ideas solo si las pides → deslizar.
R.lanzar = ({ idea = '', dorada = false } = {}) => { const LZ = store.get('lzd', {}); let kind = LZ.kind || 'Pregunta', tema = S.temas.includes(LZ.tema) ? LZ.tema : S.temas[0]; idea = idea || LZ.idea || ''; const P = { Pregunta: '¿Qué quieres preguntar?', Confesión: '¿Qué quieres confesar?', Historia: '¿Qué quieres contar?' };
  if (S.left + (X.far || 0) + (X.tide || 0) <= 0) return { html: `
  <div class="top"><button class="ib edge" data-go="mar" aria-label="Cerrar">${I.x}</button><span></span><span style="width:44px"></span></div>
  <div class="grow"></div><h1 class="title">Te quedaste sin botellas.</h1><p class="sub mt1">Consigue más en el Muelle. También te llega una cada día, y ganas otra cada vez que respondes la botella de alguien.</p><div class="grow"></div>
  <button class="btn btn-a" data-go="muelle">${I.dock}Conseguir en el Muelle</button><button class="btn btn-q" data-go="mar">Responder una botella</button>` };
  return { cls: 'nightbg', html: `
  <div class="top"><button class="ib edge" data-go="mar" aria-label="Cerrar">${I.x}</button><span class="cap">${dorada ? 'Botella dorada' : ''}</span><span style="width:44px"></span></div>
  <div class="seg mt2" id="seg" role="group" aria-label="Qué vas a grabar">${Object.keys(P).map(k => `<button aria-pressed="${k === kind}">${k}</button>`).join('')}</div>
  <div class="lzhead">
    <h1 class="title" id="pq">${P[kind]}</h1>
    <p class="sub" id="idea" ${idea ? '' : 'hidden'}>${esc(idea)}</p>
  </div>
  <div class="grow"></div>
  <div class="rec-wrap" id="rw"></div>
  <div class="grow"></div>
  <div id="after"></div>
  <button class="btn btn-q" id="ideas">¿Sin ideas?</button>`,
  bind(el) {
    $$('#seg button', el).forEach(b => b.onclick = () => { kind = b.textContent; $$('#seg button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pq', el).textContent = P[kind]; });
    const paintT = () => el.style.setProperty('--c', TC[tema] || '#7FD8C9'); paintT();
    // Sin normales, la botella sale como especial: nadie queda bloqueado si todavía tiene especiales.
    const pre = store.get('lzsp', null); store.set('lzsp', null);
    let kindSp = dorada ? 'tide' : pre && X[pre] ? pre : S.left > 0 ? '' : X.far ? 'far' : 'tide';
    const ama = () => AMA[tema] || tema.toLowerCase();
    // Una sola línea dice a quién le llega; el saldo aparece solo cuando es la última.
    const paintD = () => { const d = $('#dest', el); if (!d) return; $('#tmn', d).textContent = `Personas que aman ${ama()}`; const v = $('#spv', d); v.hidden = !kindSp; v.textContent = kindSp ? TIPO[kindSp][0] : ''; d.style.setProperty('--k', SPC[kindSp] || 'var(--c)'); d.setAttribute('aria-label', `Le llega a personas que aman ${ama()}. ${TIPO[kindSp][0]}. Cambiar`);
      const l = $('#lzl', el), nm = { '': 'normal', far: 'que llega lejos', tide: 'dorada' }[kindSp]; l.hidden = (kindSp ? X[kindSp] : S.left) > 1; l.textContent = `Es tu última ${nm}. Consigue más en el Muelle.`; };
    const openDest = () => { const mine = S.temas, rest = TEMAS.filter(t => !mine.includes(t)), ch = t => `<button class="chip" style="--c:${tc(t)}" aria-pressed="${t === tema}"><i></i>${esc(t)}</button>`;
      sheet(`<h2 class="title">¿A quién le llega?</h2><p class="sub">A personas que aman el tema que elijas.</p><div class="chips tchips">${[...mine, ...rest].map(ch).join('')}</div><p class="cap tsec">Cómo viaja</p><div class="list">${Object.keys(TIPO).map(k => { const n = k ? X[k] : S.left; return `<button class="item spo" data-k="${k}" aria-pressed="${k === kindSp}" ${n <= 0 ? 'disabled' : ''}><span class="tx"><b>${TIPO[k][0]}</b><small>${TIPO[k][1]}. ${n > 0 ? `Tienes ${n}.` : 'No te quedan.'}</small></span>${I.check}</button>`; }).join('')}</div><button class="btn btn-q" id="gm">Conseguir más en el Muelle</button><div class="stick"><button class="btn btn-a" data-close>Listo</button></div>`,
        (sh, close) => { $$('.tchips .chip', sh).forEach(c => c.onclick = () => { tema = c.textContent; $$('.tchips .chip', sh).forEach(x => x.setAttribute('aria-pressed', x === c)); paintT(); paintD(); navigator.vibrate && navigator.vibrate(5); });
          $$('.spo', sh).forEach(b => b.onclick = () => { kindSp = b.dataset.k; $$('.spo', sh).forEach(x => x.setAttribute('aria-pressed', x === b)); paintD(); });
          $('#gm', sh).onclick = () => { close(); go('muelle'); }; }); };
    const ideas = $('#ideas', el);
    ideas.onclick = () => sheet(`<h2 class="title">Ideas para ${kind === 'Pregunta' ? 'preguntar' : kind === 'Confesión' ? 'confesar' : 'contar'}</h2><p class="sub">Tócala y dila con tus palabras.</p><div class="row-btns" id="il"></div><button class="btn btn-q mt1" id="imore">${I.shuffle}Ver otras ideas</button>`, (s, close) => {
      const fill = () => { const l = $('#il', s); l.classList.remove('in'); void l.offsetWidth; l.innerHTML = nextIdeas(kind, IDEAS[kind]).map(t => `<button class="idea">${esc(t)}</button>`).join(''); l.classList.add('in');
        $$('.idea', l).forEach(b => b.onclick = () => { const p = $('#idea', el); p.hidden = false; p.textContent = b.textContent; close(); }); };
      fill(); $('#imore', s).onclick = () => { fill(); navigator.vibrate && navigator.vibrate(5); }; });
    window.__snap = () => { const q = $('#idea', el); store.set('lzd', { kind, tema, idea: q && !q.hidden ? q.textContent : '' }); }; 
    recUI(el, 'Desliza al mar', r => { const p = $('#idea', el), dor = kindSp === 'tide', far = kindSp === 'far'; const listo = () => { window.__snap = null; store.set('lzd', null); }; if (window.LV) return LV.launch({ kind, tema, idea: p.hidden ? '' : p.textContent, kindSp, r }).then(ok => { if (ok !== false) listo(); return ok; }); listo(); if (dor) X.tide = Math.max(0, X.tide - 1); else if (far) X.far = Math.max(0, X.far - 1); else S.left = Math.max(0, S.left - 1); addMove(dor ? 'tide' : far ? 'far' : 'free', -1, 'lanzar'); S.mine = { kind, tema, idea: p.hidden ? '' : p.textContent, heard: 0, dorada: dor, far, url: r.url, secs: r.secs, pk: r.pk }; S.sent.unshift({ ...S.mine, ans: 0, when: 'Ahora' }); saveX(); track('botella_lanzada', { tipo: kindSp === 'tide' ? 'dorada' : kindSp === 'far' ? 'lejos' : 'normal', tema }); go('lanzada'); });
    // El destino se decide al final, junto al envío: primero hablas, después eliges a quién le llega.
    const LISTA = { Pregunta: 'Tu pregunta está lista.', Confesión: 'Tu confesión está lista.', Historia: 'Tu historia está lista.' };
    const settle = () => { const sl = $('#sl', el); ideas.hidden = !!sl || !!$('#rtm', el); $('#seg', el).hidden = !!sl; el.classList.toggle('lista', !!sl); $('#pq', el).textContent = sl ? LISTA[kind] : P[kind];
      if (sl && !$('#dest', el)) { sl.insertAdjacentHTML('beforebegin', `<button class="dest" id="dest"><i></i><span class="dv"><b id="tmn"></b><small id="spv"></small></span><span class="dc">Cambiar</span></button>`); $('#dest', el).onclick = openDest; sl.insertAdjacentHTML('afterend', `<p class="cap lzleft" id="lzl"></p>`); paintD(); } };
    new MutationObserver(settle).observe($('#after', el), { childList: true }); settle();
    new MutationObserver(() => el.classList.toggle('recing', !!$('#rtm', el))).observe($('#rw', el), { childList: true });
  } }; };

// Pregunta de hoy: la misma para todos. Respondes con tu voz y se abren las respuestas de los demás.
R.hoy = () => { const done = store.get('hoy'); const A = [['answer-1', 'el cine', '#8E8CFF'], ['answer-2', 'los libros', '#9FE3B0'], ['answer-3', 'la música', '#FF70A9']]; return { cls: 'nightbg', html: `
  <div class="top"><button class="ib edge" data-go="mar" aria-label="Cerrar">${I.x}</button><span class="cap">Pregunta de hoy</span><span style="width:44px"></span></div>
  <h1 class="title mt2">¿Qué le dirías a tu yo de hace diez años?</h1>
  ${done ? `<p class="sub mt1 mb3">Tú ya respondiste. Esto dijeron otros.</p>
  <div class="row-btns">${A.map(([v, t, c]) => `<div class="paper" style="padding:14px 16px"><p class="who" style="margin-bottom:8px"><i class="orb" style="background:${c}"></i>Alguien que ama ${t}</p>${player(v, { real: true, who: `Alguien que ama ${t}` })}</div>`).join('')}</div>
  <p class="cap center mt3">Mañana hay otra.</p>`
  : `<p class="sub mt1">Hoy todo Botella responde esta pregunta. Responde y escucha lo que dijeron los demás.</p>
  <div class="grow"></div><div class="rec-wrap" id="rw"></div><div class="grow"></div><div id="after"></div>`}`,
  bind(el) { if (!done) recUI(el, 'Desliza para enviar', () => { store.set('hoy', 1); go('hoy'); toast('Respuesta enviada'); }); } }; };

// Lanzada: el momento alto. El número de personas que la reciben sube en vivo.
R.lanzada = () => { const t = S.mine ? S.mine.tema : S.temas[0], ama = esc(AMA[t] || t.toLowerCase()); return { cls: 'clear cine', html: `
  <div class="cineimg" aria-hidden="true"></div>
  <div class="grow"></div>
  <h1 class="display center">Va en camino.</h1>
  <div class="bignum mt3 seek"><b id="rb"></b><span id="rs"><em class="lab">Buscando personas que aman ${ama}…</em><em class="got"></em></span></div>
  <p class="sub center mt2">Sigue llegando a más gente hasta que alguien te responda.</p>
  <button class="btn btn-2 mt3" data-go="mar">Volver al mar</button>`,
  bind(el) { const tc = TC[t] || '#7FD8C9'; cineLive($('.cineimg', el), 'lanzada', tc); el.style.setProperty('--a', tc); sfx('lanzar'); const b = $('#rb', el), bn = $('.bignum', el), goal = S.mine ? (window.LV ? S.mine.reached || 0 : baseOf(S.mine)) : 12; let n = 0;
    const got = () => $('.got', el).textContent = n === 1 ? `persona que ama ${AMA[t] || t.toLowerCase()} ya la tiene` : `personas que aman ${AMA[t] || t.toLowerCase()} ya la tienen`;
    // Mientras la botella cae al agua dice qué está pasando; después el número rueda hasta quienes ya la recibieron.
    // Si el servidor todavía no trae una cifra, no se muestra ningún número.
    setTimeout(() => { if (!document.body.contains(b)) return; bn.classList.remove('seek'); if (!goal) { bn.classList.add('sin'); return; } roll(b, 0, { ms: 0 }); n = Math.min(goal, 1); got(); bn.classList.add('found');
      const iv = setInterval(() => { if (!document.body.contains(b)) return clearInterval(iv); const add = n < goal ? Math.max(1, Math.round((goal - n) / 4)) : (!window.LV && Math.random() < .03 ? 1 : 0); if (!add) { roll(b, n, { ms: 420 }); return; } n += add; roll(b, n, { ms: 420 }); got(); if (S.mine) S.mine.reached = n; }, 160);
      setTimeout(() => { if (S.mine) { const m = S.sent[0]; if (m) m.reached = n; saveX(); } }, 4000);
      setTimeout(() => document.body.contains(b) && say(`${n} ${$('.got', el).textContent}.`), 1800); }, 1200); } }; };

// Conversaciones.
const stepsHTML = (st, cls = '') => `<span class="steps ${cls}">${[0, 1, 2, 3].map(i => `<i class="${i <= st ? 'on' : ''}"></i>`).join('')}</span>`;
const theirPk = id => (PK[B[id].v] || [0, fakePeaks(id.length)])[1];
const theirMark = (id, cls = '') => { const c = B[id].c; return voiceMark(cls, theirPk(id), [c, `color-mix(in oklab, ${c}, #fff 35%)`, `color-mix(in oklab, ${c}, #05121F 30%)`]); };
const STEPN = ['Notas de voz', 'Nombres', 'Llamada', 'Plan'];
const stepRing = (st, txt) => { const f = Math.min(1, (st + 1) / 4), C = 2 * Math.PI * 17; return `<span class="sring"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><circle class="on" cx="20" cy="20" r="17" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - f)}"/></svg><b>${st + 1}<small>/4</small></b></span><span class="stx"><small>${STEPN[st]}</small>${txt}</span>`; };
const pathHTML = st => `<span class="path">${STEP.map((t, i) => `<span class="${i < st ? 'done' : i === st ? 'now' : ''}"><i></i>${t}</span>`).join('')}</span>`;
// Te toca: la última voz es de la otra persona. Esperando: la última es tuya. Terminadas: volvieron al mar.
const grupoC = c => { const last = c.msgs.filter(m => m.v).pop(); return c.ended ? 'fin' : last && last.f === 'me' ? 'espera' : 'toca'; };
const convRow = id => { const c = S.convs[id], b = B[id], last = c.msgs.filter(m => m.v).pop(), named = c.stage >= 1 && b.name, secs = last ? (PK[last.v] ? PK[last.v][0] : last.s || 8) : 0;
  return `<button class="conv${c.unread ? ' new' : ''}${c.ended ? ' ended' : ''}" style="--c:${b.c}" data-go="${c.unread && !c.cel ? 'respondio' : 'chat'}" data-p='{"id":"${id}"}'>
      ${theirMark(id)}
      <span class="cx"><span class="ctop"><b>${named ? esc(b.name) : `Alguien que ama ${esc(b.theme)}`}</b><span class="when">${esc(c.when)}</span></span>
      <span class="cq">${esc(b.q)}</span>
      <span class="clast">${c.ended ? 'Volvió al mar sin respuesta' : last && last.f === 'them' ? `<span class="pip">${I.play}</span>${c.unread ? 'Nueva nota de voz' : 'Te respondió'} · ${fmt(secs)}` : `<span class="pip me">${I.check}</span>Le respondiste. Esperando su voz`}</span>
      </span></button>`; };
R.charlas = () => { const ids = Object.keys(S.convs).sort((x, y) => (S.convs[y].unread ? 1 : 0) - (S.convs[x].unread ? 1 : 0));
  const G = { toca: ids.filter(k => grupoC(S.convs[k]) === 'toca'), espera: ids.filter(k => grupoC(S.convs[k]) === 'espera'), fin: ids.filter(k => grupoC(S.convs[k]) === 'fin') };
  return { cls: 'tabbed', html: `
  <div class="top"><span class="wm">${I.logo}botella</span><button class="me-pill solo" data-go="perfil" aria-label="Tu perfil">${voiceMark()}</button></div>
  <h1 class="title mt1">Conversaciones</h1>
  <p class="sub mt1">${ids.length ? (G.toca.length ? `${G.toca.length === 1 ? 'Una persona espera' : `${G.toca.length} personas esperan`} tu voz.` : 'Estás al día. Nadie espera tu voz.') : 'Cuando respondas una botella, la conversación aparece aquí.'}</p>
  ${G.toca.length ? `<p class="eyebrow cgh">Te toca responder · ${G.toca.length}</p><div class="convs">${G.toca.map(convRow).join('')}</div>` : ''}
  ${G.espera.length ? `<p class="eyebrow cgh">Esperando su voz · ${G.espera.length}</p><div class="convs">${G.espera.map(convRow).join('')}</div>` : ''}
  ${G.fin.length ? `<details class="cfin"><summary>Terminadas · ${G.fin.length}${I.chev}</summary><div class="convs mt2">${G.fin.map(convRow).join('')}</div></details>` : ''}
  ${S.shore.length ? `<div class="grow"></div><button class="waitc mt3" data-go="mar"><span class="wb">${S.shore.slice(0, 3).map(k => `<span class="mb">${voiceBottle(B[k].c)}</span>`).join('')}</span><span class="tx"><b>${S.shore.length === 1 ? 'Una botella flota en el mar' : `${S.shore.length} botellas flotan en el mar`}</b><small>Escúchalas y responde la que quieras</small></span>${I.chev}</button>` : ''}` }; };

// Varias respuestas a la vez: una sola celebración con todas, en vez de una pantalla por cada una.
const varias = ids => { ids.forEach(k => { if (S.convs[k]) S.convs[k].cel = true; }); save(); track('momento_respuesta', { n: ids.length }); const b = B[ids[0]];
  return { cls: 'clear moment', html: `
  <div class="mo" style="--c:${b.c}">
    <div class="mo-glow"></div><div class="mo-rings"><i></i><i></i><i></i></div>
    <div class="mo-spark">${Array.from({ length: 18 }, (_, k) => `<i style="--a:${k * 20}deg;--d:${(k % 3) * .06}s;--r:${90 + (k % 4) * 22}px"></i>`).join('')}</div>
    <div class="mo-bot">${voiceBottle(b.c, PK[b.v] && PK[b.v][1])}<span class="mo-cork"></span></div>
    <div class="mo-tx"><h1 class="display">${ids.length} personas te respondieron.</h1>
      <div class="mo-who">${ids.slice(0, 4).map(k => `<span class="rtag" style="--c:${B[k].c}"><i></i>${esc(B[k].tag)}</span>`).join('')}${ids.length > 4 ? `<span class="rtag">y ${ids.length - 4} más</span>` : ''}</div>
      <div class="row-btns mt3"><button class="btn btn-a" data-go="charlas"><span class="pl">${I.play}</span>Escuchar sus respuestas</button><button class="btn btn-q" data-go="mar">Después</button></div></div>
  </div>`,
  bind(el) { setTimeout(() => { el.classList.add('pop'); sfx('resp'); navigator.vibrate && navigator.vibrate([18, 40, 70]); }, 950); } }; };

// Chat: la ficha arriba (pregunta y pasos), las voces al medio, el siguiente paso y el micrófono abajo.
const STEP = ['Voces', 'Nombres', 'Llamada', 'Plan'];
R.chat = p => { const { id = 'leo', play } = p; delete p.play; const b = B[id], c = S.convs[id]; c.unread = false; save(); const who = () => c.stage >= 1 && b.name ? b.name : `Alguien que ama ${b.theme}`; return { cls: 'chat', html: `
  <div class="top ctop2" style="--c:${b.c}"><button class="ib" data-go="charlas" aria-label="Atrás">${I.back}</button><span class="chead">${theirMark(id)}<span><b id="who">${esc(who())}</b><small>Los une ${esc(b.theme)}</small></span></span><button class="ib" id="menu" aria-label="Más opciones">${I.more}</button></div>
  <div class="ficha" style="--c:${b.c}"><p class="fk"><i></i>Su ${esc(b.kind.toLowerCase())}</p><p class="q">${esc(b.q)}</p><div id="st"></div></div>
  <div class="thread" id="th"></div>
  <div class="dock"><button class="next" id="next"></button><button class="rec" id="rec" aria-label="Grabar nota de voz">${I.mic}</button></div>`,
  bind(el) {
    const th = $('#th', el), st = $('#st', el), next = $('#next', el); th.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
    const counts = () => ({ them: c.msgs.filter(m => m.f === 'them').length, me: c.msgs.filter(m => m.f === 'me').length });
    el.style.setProperty('--c', b.c);
    const msgHTML = m => m.f === 'sys' ? `<p class="sys">${m.t}</p>` : m.f === 'intro' ? `<div class="plan introm"><small>La presentación de ${esc(b.name)}</small>${player(m.v, { secs: m.s, who: who() })}</div>` : m.f === 'plan' ? `<div class="plan"><small>${m.ok ? 'Plan aceptado' : 'Propusiste'}</small><b>${esc(m.t)}</b></div>` : `<div class="msg ${m.f}">${player(m.v, { mine: m.f === 'me', secs: m.s, peaks: m.pk, who: m.f === 'me' ? '' : who() })}</div>`; let vd;
    let lastSt = c.stage; const draw = () => {
      const bump = c.stage > lastSt; lastSt = c.stage;
      th.innerHTML = c.msgs.map(msgHTML).join(''); $('#who', el).textContent = who();
      const k = counts(), need = Math.max(0, 2 - k.them) + Math.max(0, 2 - k.me);
      const N = [
        need ? [need === 1 ? 'Una nota más y pueden compartir sus nombres' : `${need} notas más entre los dos y pueden compartir sus nombres`, null] : [`${I.eye}Compartir mi nombre`, askName],
        [`${I.phone}Pedir una llamada`, askCall], [`${I.plan}Proponer un plan`, askPlan], [`${I.check}Plan listo`, null]][c.stage];
      next.innerHTML = N[0]; next.disabled = !N[1]; next.onclick = N[1]; next.hidden = !N[1];
      st.innerHTML = stepRing(c.stage, N[1] ? ['Ya pueden compartir sus nombres, si los dos quieren.', 'Ya saben sus nombres. ¿Se escuchan en vivo?', 'Ya hablaron. ¿Se ven en un lugar público?'][c.stage] : c.stage === 3 ? 'Tienen un plan. Disfrútenlo.' : N[0]);
      // Ceguera al cambio: cuando suben de paso, la ficha se ilumina y el anillo avanza. En el último paso, un momento final (peak-end).
      if (bump && !still()) { const f = $('.ficha', el); f.classList.remove('bump', 'fin'); void f.offsetWidth; f.classList.add(c.stage === 3 ? 'fin' : 'bump'); const C = 2 * Math.PI * 17, o = $('.sring circle.on', st); if (o) { const to = o.getAttribute('stroke-dashoffset'); o.setAttribute('stroke-dashoffset', C * (1 - c.stage / 4)); requestAnimationFrame(() => requestAnimationFrame(() => o.setAttribute('stroke-dashoffset', to))); } navigator.vibrate && navigator.vibrate(c.stage === 3 ? [16, 50, 30] : 10); }
      vd && vd.wide(); requestAnimationFrame(() => el.scrollTop = el.scrollHeight);
    };
    const push = m => { c.msgs.push(m); save(); draw(); };
    function askName() { sheet(`<h2 class="title">¿Compartir tu nombre?</h2><p class="sub">Solo se muestra si los dos aceptan.</p><div class="row-btns"><button class="btn btn-a" id="y">Compartir</button><button class="btn btn-q" data-close>Todavía no</button></div>`, (s, close) => $('#y', s).onclick = () => { close(); push({ f: 'sys', t: 'Esperando su respuesta…' }); setTimeout(() => { c.msgs.pop(); c.stage = 1; track('nombres_compartidos', { id }); push({ f: 'sys', t: `Ahora saben sus nombres: <b>${esc(b.name)}</b> y <b>${esc(S.name || 'tú')}</b>` }); setTimeout(() => { push({ f: 'intro', v: b.v, s: 9 }); if (!S.intro) push({ f: 'sys', t: `Tu presentación falta. <button class="lnk" data-go="presentacion">Grábala aquí</button>` }); }, 900); }, 1800); }); }
    function askCall() { sheet(`<h2 class="title">¿Llamar a ${esc(b.name)}?</h2><p class="sub">Solo voz. Si no puede, no pasa nada.</p><div class="row-btns"><button class="btn btn-a" id="y">${I.phone}Pedir llamada</button><button class="btn btn-q" data-close>Ahora no</button></div>`, (s, close) => $('#y', s).onclick = () => { close(); toast(`${b.name} aceptó`); setTimeout(() => go('llamada', { id }), 900); }); }
    function askPlan() { const O = ['Ir al cine el martes', 'Café en el Centro', 'Caminar por el malecón']; sheet(`<h2 class="title">Propón un plan</h2><p class="sub">Un lugar público. Cada uno paga lo suyo.</p>${O.map(t => `<button class="idea">${t}</button>`).join('')}`, (s, close) => $$('.idea', s).forEach(o => o.onclick = () => { close(); push({ f: 'plan', t: o.textContent }); setTimeout(() => { c.msgs[c.msgs.length - 1].ok = true; c.stage = 3; save(); draw(); toast(`${b.name} dijo que sí`); }, 2000); })); }
    const RSN = ['Contenido sexual explícito', 'Insultos o burlas', 'Amenazas', 'Me hizo sentir incómodo', 'Otra cosa'];
    const block = () => sheet(`<h2 class="title">¿Bloquear a ${esc(who())}?</h2><p class="sub">No volverá a escucharte ni a escribirte, y esta conversación se cierra. No se lo avisamos.</p><div class="row-btns mt3"><button class="btn btn-2 danger" id="byes">Bloquear</button><button class="btn btn-q" data-close>Cancelar</button></div>`, (sh, close) => $('#byes', sh).onclick = () => { close(); const keep = S.convs[id]; delete S.convs[id]; save(); track('bloqueo', { id }); go('charlas'); toast('Bloqueaste esta conversación.', '#FF7B7E', () => { S.convs[id] = keep; save(); go('charlas'); track('bloqueo_deshecho', { id }); }); });
    const report = () => sheet(`<h2 class="title">¿Qué pasó?</h2><p class="sub">Lo revisa una persona del equipo. ${esc(who())} no sabe que lo reportaste.</p><div class="row-btns mt2" id="rsn">${RSN.map(r => `<button class="idea">${r}</button>`).join('')}</div>`, (sh, close) => $$('#rsn .idea', sh).forEach(b => b.onclick = () => { track('reporte_creado', { id, motivo: b.textContent }); close(); setTimeout(() => sheet(`<p class="okmark">${I.check}</p><h2 class="title">Gracias por avisar.</h2><p class="sub">Lo vamos a revisar. ¿Quieres bloquear también a ${esc(who())}?</p><div class="row-btns mt3"><button class="btn btn-2 danger" id="alsob">Bloquear también</button><button class="btn btn-q" data-close>Por ahora no</button></div>`, (s2, c2) => $('#alsob', s2).onclick = () => { c2(); setTimeout(block, 210); }), 210); }));
    $('#menu', el).onclick = () => sheet(`<h2 class="title">${esc(who())}</h2><p class="sub">Nadie se entera de lo que elijas aquí, salvo el regalo.</p><div class="row-btns"><button class="btn btn-2" id="gf">${I.gift}Regalarle una botella</button><button class="btn btn-2" id="rp">Reportar</button><button class="btn btn-2" id="bl">Bloquear</button><button class="btn btn-q" data-close>Cancelar</button></div>`, (s, close) => { $('#gf', s).onclick = () => { close(); const g = X.gift || 0; if (!g) return toast('No te quedan botellas de regalo. ' + GANA.gift); X.gift = g - 1; saveX(); track('botella_regalada', { id }); push({ f: 'sys', t: `Le regalaste una botella a ${esc(who())}. Ahora puede lanzar una más.` }); }; $('#rp', s).onclick = () => { close(); setTimeout(report, 210); }; $('#bl', s).onclick = () => { close(); setTimeout(block, 210); }; });
    const sendMine = r => { push({ f: 'me', v: r.url || 'mine' + c.msgs.length, s: r.secs, pk: r.pk });
      if (counts().them < 3 || c.stage === 0) { th.insertAdjacentHTML('beforeend', '<div class="typing"><i></i><i></i><i></i></div>'); el.scrollTop = el.scrollHeight; setTimeout(() => push({ f: 'them', v: `${id}-reply` }), 2400); } };
    draw(); vd = voiceDock(el, id, sendMine, () => { const l = c.msgs.filter(m => m.v).pop(); return l && l.f === 'me'; });
    if (play) playP($$('.msg.them .player', th).pop());
  } }; };


// "Te respondieron": el momento alto. Botella que sube, corcho que salta, sonido de descorche y vibración.
R.respondio = ({ id = 'leo', ids }) => { if (ids && ids.length > 1) return varias(ids); const b = B[id], c = S.convs[id] || {}; c.cel = true; save(); track('momento_respuesta', { id });
  return { cls: 'clear moment', html: `
  <div class="mo" style="--c:${b.c}">
    <div class="mo-glow"></div><div class="mo-rings"><i></i><i></i><i></i></div>
    <div class="mo-spark">${Array.from({ length: 18 }, (_, k) => `<i style="--a:${k * 20}deg;--d:${(k % 3) * .06}s;--r:${90 + (k % 4) * 22}px"></i>`).join('')}</div>
    <div class="mo-bot">${voiceBottle(b.c, PK[b.v] && PK[b.v][1])}<span class="mo-cork"></span></div>
    <div class="mo-tx"><p class="rtag" style="--c:${b.c}"><i></i>${esc(b.tag)}</p>
      <h1 class="display">Te respondieron.</h1>
      <p class="sub">Alguien que ama ${esc(b.theme)} respondió tu botella.</p>
      <div class="row-btns mt3"><button class="btn btn-a" data-go="chat" data-p='{"id":"${id}","play":1}'><span class="pl">${I.play}</span>Escuchar su respuesta</button><button class="btn btn-q" data-go="mar">Después</button></div></div>
  </div>`,
  bind(el) { const go1 = () => { el.classList.add('pop'); sfx('resp'); navigator.vibrate && navigator.vibrate([18, 40, 70]); };
    setTimeout(go1, 950); } }; };


// Tu mes, estilo Wrapped: historias a pantalla completa. Toca a la derecha para avanzar, a la izquierda para volver.
R.mes = () => { const cs = myColors(), pk = myPk(), mesN = new Date().toLocaleDateString('es-PE', { month: 'long', timeZone: 'America/Lima' }).toLowerCase(), Mes = mesN[0].toUpperCase() + mesN.slice(1);
  const { heard, ans, notas, temas } = nums(), convs = Object.keys(S.convs).length, mins = Math.max(1, Math.round(notas * 34 / 60)), top = temas[0] || [S.temas[0] || 'Cine', 0, tc(S.temas[0])], best = streak() + 3;
  const SL = [
    { c1: cs[0], c2: cs[1], h: `<p class="wk">Tu ${mesN} en Botella</p>${voiceMark('wx', pk, cs)}<h2>Este mes, tu voz viajó lejos.</h2><p>Mira hasta dónde llegó.</p>` },
    { c1: '#7FD8C9', c2: '#3A6A8E', h: `<p class="wk">Te escucharon</p><b class="wn" data-n="${heard}">0</b><h2>personas escucharon tu voz.</h2><p>Les bastó escuchar lo que dijiste.</p>` },
    { c1: top[2], c2: '#05121F', h: `<p class="wk">Tu tema</p><h2 class="wt">${top[0]}</h2><p>Fue lo que más conectó contigo. ${top[1] === 1 ? '1 persona que lo ama te respondió' : `${top[1]} personas que lo aman te respondieron`}.</p><div class="wdots">${temas.map(([t, k, c]) => `<span style="--c:${c};--s:${10 + k * 6}px"><i></i>${t}</span>`).join('')}</div>` },
    { c1: cs[2], c2: cs[0], h: `<p class="wk">Hablaste</p><b class="wn" data-n="${mins}">0</b><h2>minutos con gente nueva.</h2><p>En ${notas} notas de voz y ${n_(convs, 'conversación', 'conversaciones')}.</p>${waveLine(pk, 40)}` },
    { c1: '#FFC24B', c2: '#FF8E9E', h: `<p class="wk">Tu racha más larga</p><b class="wn" data-n="${best}">0</b><h2>días seguidos grabando tu voz.</h2><p>Tu voz estuvo aquí todos esos días.</p>` },
    { c1: cs[0], c2: cs[2], h: `<div class="wcard"><p class="wk">Mi ${mesN} en Botella</p>${voiceMark('wx sm2', pk, cs)}<div class="wrow"><span><b>${heard}</b>me escucharon</span><span><b>${mins} min</b>de voz</span><span><b>${top[0]}</b>mi tema</span></div><p class="wbrand">botella · conoce gente por su voz</p></div><div class="row-btns mt3"><button class="btn rbtn" id="share">Compartir mi mes</button><button class="btn btn-q" data-go="perfil">Volver a mi perfil</button></div>` }
  ];
  return { cls: 'clear wrapped', html: `
  <div class="wbars">${SL.map(() => '<i><b></b></i>').join('')}</div>
  <button class="ib wclose" data-go="perfil" aria-label="Cerrar">${I.x}</button>
  <div class="wslides">${SL.map((x, i) => `<section class="ws" style="--c1:${x.c1};--c2:${x.c2}" data-i="${i}">${x.h}</section>`).join('')}</div>
  <button class="wnav wprev" aria-label="Anterior"></button><button class="wnav wnext" aria-label="Siguiente"></button>`,
  bind(el) { const ws = $$('.ws', el), bars = $$('.wbars i', el); let i = -1, tm; track('mes_visto');
    const count = s => $$('.wn', s).forEach(b => { const n = +b.dataset.n, t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1 && document.body.contains(b)) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    const show = k => { if (k < 0) k = 0; if (k >= ws.length) return go('perfil'); i = k; clearTimeout(tm);
      ws.forEach((s, j) => { s.classList.toggle('on', j === i); s.inert = j !== i; }); el.classList.toggle('last', i === ws.length - 1); bars.forEach((b, j) => { b.className = j < i ? 'done' : j === i ? 'run' : ''; });
      count(ws[i]); navigator.vibrate && navigator.vibrate(5); if (i < ws.length - 1 && !hold) tm = setTimeout(() => document.body.contains(el) && show(i + 1), 5200); };
    // Pausa (WCAG 2.2.2): con teclado o lector de pantalla, o con menos movimiento, cada parte espera a que avances tú.
    let hold = still(); el.addEventListener('keydown', () => { hold = true; clearTimeout(tm); });
    const step = k => { hold = true; show(k); say(`${i + 1} de ${ws.length}. ${ws[i].innerText.replace(/\s+/g, ' ')}`); };
    $('.wnav.wnext', el).onclick = () => step(i + 1); $('.wnav.wprev', el).onclick = () => step(i - 1);
    $('#share', el).onclick = () => { track('mes_compartido'); const t = 'Mi mes en Botella: me escucharon personas que no conozco, solo por mi voz.'; navigator.share ? navigator.share({ title: 'Botella', text: t, url: 'https://botella-app.vercel.app' }).catch(() => {}) : (navigator.clipboard && navigator.clipboard.writeText(t + ' https://botella-app.vercel.app').catch(() => {}), toast('Copiado para compartir')); };
    show(0); } }; };

// Llamada: dos voces, dos ondas. La suya con el color de su tema y la tuya en crema; quien habla, brilla.
const callWaves = (name, c) => `<div class="duov" style="--c:${c}"><div class="dv1" id="wt"><span class="livewave" aria-hidden="true">${'<i></i>'.repeat(28)}</span><b>${esc(name)}</b></div><div class="dv1 me" id="wm"><span class="livewave" aria-hidden="true">${'<i></i>'.repeat(28)}</span><b>Tú</b></div></div>`;
// them() y me() dan el volumen de cada voz (0 a 1). Sin dato, las barras se quedan quietas.
function runWaves(el, them, me) { const R2 = [[$('#wt', el), them], [$('#wm', el), me]].map(([n, f]) => ({ n, f, b: $$('i', n), h: new Array(28).fill(0), hold: 0 })), calm = still(); let last = 0;
  const frame = t => { if (!el.isConnected) return; requestAnimationFrame(frame); if (t - last < 55) return; last = t;
    R2.forEach(r => { const v = Math.max(0, Math.min(1, r.f() || 0)); if (v > .1) r.hold = t + 350; r.n.classList.toggle('on', t < r.hold); if (calm) return; r.h.push(v); r.h.shift(); liveBars(r.b, r.h); }); };
  requestAnimationFrame(frame); }
const muteUI = (el, on) => { $('#mute', el).setAttribute('aria-pressed', on); $('#wm', el).classList.toggle('mudo', on); $('#wm b', el).textContent = on ? 'Silenciado' : 'Tú'; navigator.vibrate && navigator.vibrate(6); say(on ? 'Silenciado. No te escucha.' : 'Te escucha otra vez.'); };
R.llamada = ({ id = 'leo' }) => { const b = B[id]; return { cls: 'call clear', html: `
  <p class="cap">Llamada de voz</p><h1 class="title">${esc(b.name)}</h1><p class="sub" id="ct">Conectando…</p>
  ${callWaves(b.name, b.c)}
  <div class="cctl"><button class="cbt" id="mute" aria-pressed="false"><span>${I.micoff}</span>Silenciar</button><button class="cbt" id="h"><span class="hang">${I.phone}</span>Colgar</button></div>
  <p class="cap csafe">${I.lock}Solo voz. Tu número no se comparte.</p>`,
  bind(el) { let t = 0, iv, off = false; const v = `${id}-call`, pk = (PK[v] || [9, []])[1], ph = () => audio.duration ? audio.currentTime / audio.duration : 0;
    setTimeout(() => { if (!el.isConnected) return; lodV = v; lodOk = false; audio.src = `v/${v}.mp3?v=2`; audio.play().catch(() => {}); iv = setInterval(() => { if (!el.isConnected) return clearInterval(iv); t++; const c = $('#ct', el); c && (c.textContent = fmt(t)); }, 1000); }, 1200);
    // En la demo su onda sigue la voz de ejemplo y la tuya se mueve cuando esa voz termina.
    runWaves(el, () => audio.paused ? 0 : (pk[Math.floor(ph() * pk.length)] || 0) * (.6 + .4 * Math.random()), () => t && audio.paused && !off && Math.sin(performance.now() / 700) > -.3 ? .35 + .5 * Math.random() : 0);
    $('#mute', el).onclick = () => { off = !off; muteUI(el, off); };
    $('#h', el).onclick = () => { clearInterval(iv); audio.pause(); const c = S.convs[id]; c.stage = 2; c.msgs.push({ f: 'sys', t: `Llamada · ${fmt(Math.max(t, 1))}` }); save(); go('chat', { id }); }; } }; };

// ================= LO DEMÁS: vive en tu perfil, una pantalla por cosa =================
const X = Object.assign({ far: 1, tide: 1, gift: 1, captain: false, streak: 4 }, store.get('x', {}));
// Movimientos del Muelle (en la demo se guardan aquí; con cuenta vienen del servidor: my_moves).
const MOVES = store.get('moves', null) || [['free', 3, 'bienvenida'], ['far', 1, 'bienvenida'], ['tide', 1, 'bienvenida'], ['gift', 1, 'bienvenida']].map(([item, delta, reason]) => ({ item, delta, reason, at: new Date().toISOString() }));
function addMove(item, delta, reason) { if (window.LV || !delta) return; MOVES.unshift({ item, delta, reason, at: new Date().toISOString() }); store.set('moves', MOVES.slice(0, 40)); }
const wallet = () => ({ free: S.left, far: X.far || 0, tide: X.tide || 0, gift: X.gift || 0 });
// Lo nuevo desde tu última visita al Muelle: así ganar se nota.
const newW = () => { const w = wallet(), seen = store.get('seenW', null); if (!seen) { store.set('seenW', w); return null; } const d = {}; let any = false; for (const k of ['far', 'tide', 'gift']) if (w[k] > seen[k]) { d[k] = w[k] - seen[k]; any = true; } return any ? d : null; };
// La botella del día y el premio por responder, también en la demo.
(function dailyDemo() { if (window.LV) return; const d = today(), last = store.get('dday', null); if (!last) return store.set('dday', d); if (last === d) return; store.set('dday', d); if (S.left < 9) { S.left += 1; save(); addMove('free', 1, 'dia'); } })();
function earnDemo() { const d = today(), e = store.get('earn', { d, n: 0 }); if (e.d !== d) { e.d = d; e.n = 0; } if (e.n >= 3) return false; e.n++; store.set('earn', e); S.left += 1; save(); addMove('free', 1, 'respuesta'); return true; }
S.sent = store.get('sent', [
  { kind: 'Pregunta', tema: 'Cine', idea: '¿Qué película verías mil veces?', heard: 9, ans: 2, when: 'Ayer' },
  { kind: 'Confesión', tema: 'Música', idea: '', heard: 4, ans: 0, when: 'Lunes' },
  { kind: 'Pregunta', tema: 'La ciudad', idea: '¿Dónde ves el mejor atardecer de tu ciudad?', heard: 6, ans: 1, when: 'Domingo' },
  { kind: 'Historia', tema: 'Música', idea: 'La canción que me hizo cambiar de carrera.', heard: 5, ans: 1, when: 'Sábado' }
]);
S.outs = store.get('outs', [
  { t: 'Caminata al atardecer', where: 'Malecón de Miraflores', when: 'Sábado · 5:30 p. m.', n: 5, max: 8, tema: 'La ciudad', go: false },
  { t: 'Cine y conversa', where: 'Un cine en Miraflores', when: 'Martes · 8:00 p. m.', n: 3, max: 6, tema: 'Cine', go: false },
  { t: 'Preguntas frente al mar', where: 'Bajada de Baños, Barranco', when: 'Domingo · 4:00 p. m.', n: 7, max: 8, tema: 'Filosofía', go: false }
]);
S.lec = store.get('lec', [{ q: '¿Qué fue lo primero que pensaste de mí?', ans: [['answer-1', 'Andrea'], ['answer-2', 'Pato'], ['answer-3', 'Lu']] }]);
S.duo = store.get('duo', null);
S.intro = store.get('intro', null);
const saveX = () => { store.set('x', X); store.set('sent', S.sent); store.set('outs', S.outs); store.set('lec', S.lec); store.set('duo', S.duo); store.set('intro', S.intro); save(); };
Object.assign(I, {
  bell: '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z"/></svg>',
  tide: '<svg viewBox="0 0 24 24"><path d="M3 9c2 0 2-1.5 4.5-1.5S9.5 9 12 9s2-1.5 4.5-1.5S19 9 21 9M3 14c2 0 2-1.5 4.5-1.5S9.5 14 12 14s2-1.5 4.5-1.5S19 14 21 14M3 19c2 0 2-1.5 4.5-1.5S9.5 19 12 19s2-1.5 4.5-1.5S19 19 21 19"/></svg>',
  map: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="2 3"/><circle cx="18" cy="6.5" r="1.4"/><circle cx="5" cy="14" r="1.4"/><circle cx="15" cy="19.5" r="1.4"/></svg>',
  quote: '<svg viewBox="0 0 24 24"><path d="M4 18V12a6 6 0 0 1 6-6M14 18V12a6 6 0 0 1 6-6M4 18h5v-5H4M14 18h5v-5h-5"/></svg>',
  two: '<svg viewBox="0 0 24 24"><path d="M6 3h3M6.5 3v3L5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h2A1.5 1.5 0 0 0 10 19V8.5L8.5 6V3M15 3h3M15.5 3v3L14 8.5V19a1.5 1.5 0 0 0 1.5 1.5h2A1.5 1.5 0 0 0 19 19V8.5L17.5 6V3"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.2"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>'
});
const back = (to = 'perfil', cap = '') => `<div class="top"><button class="ib edge" data-go="${to}" aria-label="Atrás">${I.back}</button><span class="cap">${cap}</span><span style="width:44px"></span></div>`;
const row = (ic, t, s, attr) => `<button class="item" ${attr}><span class="ic">${I[ic]}</span><span class="tx"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${I.chev}</button>`;
const free = () => '';
const n_ = (n, a, b) => `${n} ${n === 1 ? a : b}`;

// Perfil: arriba tu voz y tu mes; luego tus botellas; luego lo que haces con amigos; lo demás, junto al final.
const tile = (ic, t, attr) => `<button class="tile3" ${attr}><span class="ic">${I[ic]}</span><b>${t}</b></button>`;
// Cifras: todas salen de tus botellas (S.sent). Quien responde ama el tema de la botella, así que el mapa suma respuestas por tema.
const mapaT = () => { const m = {}; S.sent.forEach(x => { if (x.ans) m[x.tema] = (m[x.tema] || 0) + x.ans; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([t, k]) => [t, k, tc(t)]); };
const nums = () => { const temas = mapaT(); return { heard: S.sent.reduce((t, x) => t + (x.heard || 0), 0), ans: S.sent.reduce((t, x) => t + (x.ans || 0), 0), notas: S.sent.length + Object.values(S.convs).reduce((t, c) => t + c.msgs.filter(m => m.f === 'me').length, 0), top: temas[0], temas }; };
const weekStrip = () => { const L = ['D', 'L', 'M', 'M', 'J', 'V', 'S']; return Array.from({ length: 7 }, (_, k) => { const d = new Date(Date.now() - (6 - k) * 864e5), on = DAYS.includes(dayKey(d)); return `<span class="${on ? 'on' : ''}${k === 6 ? ' today' : ''}"><i></i>${L[d.getDay()]}</span>`; }).join(''); };
const friendRow = (c, ic, t, s, attr) => `<button class="frow" style="--c:${c}" ${attr}><span class="fic">${I[ic]}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${I.chev}</button>`;
R.perfil = () => { const LVm = !!window.LV, n = LVm ? Math.max(streak(), LV.streak()) : streak(), cs = myColors(), pk = myPk();
  const { heard, ans, notas, top, temas } = nums();
  const mes = new Date().toLocaleDateString('es-PE', { month: 'long', timeZone: 'America/Lima' }).toLowerCase();
  const sent = S.sent.slice(0, 3), lec = S.lec[0], la = S.lec.reduce((t, l) => t + l.ans.length, 0), goOut = S.outs.filter(o => o.go).length, esp = X.far + X.tide + X.gift;
  return { cls: 'pin', html: `
  <div class="top"><button class="ib edge" data-go="mar" aria-label="Atrás">${I.back}</button><span class="cap"></span><button class="ib edge" data-go="ajustes" aria-label="Ajustes">${I.gear}</button></div>
  <div class="me-head mt1">${voiceMark('big', pk, cs)}<span><h1 class="title">${esc(S.name || 'Tú')}</h1><span class="tchips">${S.temas.map(t => `<span style="--c:${tc(t)}"><i></i>${esc(t)}</span>`).join('')}</span></span></div>

  <div class="fl mt3">${friendRow('#7FD8C9', 'mic', S.intro ? 'Tu presentación' : 'Graba tu presentación', S.intro ? `${S.intro.secs} s · Se escucha al compartir nombres` : 'Tu voz en vez de una foto', 'data-go="presentacion"')}</div>

  ${LVm ? '' : `<button class="month mt2" data-go="mes" style="--c1:${cs[0]};--c2:${cs[1]};--c3:${cs[2]}">
    <span class="mlbl">Tu ${mes} en Botella · Toca para verlo</span>
    <b class="mbig">${heard === 1 ? '1 persona escuchó' : `${heard} personas escucharon`} tu voz.</b>
    <span class="mrow"><span><b>${ans}</b>te ${ans === 1 ? 'respondió' : 'respondieron'}</span><span><b>${notas}</b>notas de voz</span>${top ? `<span><b style="color:${top[2]}">${top[0]}</b>tu tema con más respuestas</span>` : ''}</span>
    ${waveLine(pk)}
  </button>`}

  <button class="dockhero mt2" data-go="muelle">
    <span class="dhart" aria-hidden="true"><span class="b1">${voiceBottle('#8E8CFF')}</span><span class="b2">${voiceBottle('#FFD27A')}</span><span class="b3">${voiceBottle('#FFB061')}</span></span>
    <span class="dhtx"><span class="dhk">${I.dock}Muelle</span><b>Que tu voz llegue más lejos</b><small>Consigue botellas, mira cuántas tienes y en qué las usaste.</small></span>
    <span class="dhcta">${n_(S.left + X.far + X.tide + X.gift, 'botella', 'botellas')}${newW() ? ' · hay nuevas' : ''}${I.chev}</span>
  </button>

  <p class="eyebrow">Tu voz</p>
  <div class="duo2"${LVm ? ' style="grid-template-columns:1fr"' : ''}>
    <button class="vcard" data-go="botellas"><span class="vart">${sent.length ? sent.map(x => `<span class="mb">${voiceBottle(tc(x.tema), null, corkOf(x))}</span>`).join('') : `<span class="mb">${voiceBottle('#7FD8C9')}</span>`}</span><b>Mis botellas</b><small>${S.sent.length ? `${n_(S.sent.length, 'botella', 'botellas')} · ${n_(S.sent.reduce((t, x) => t + (x.ans || 0), 0), 'respuesta', 'respuestas')}` : 'Todavía ninguna'}</small></button>
    ${LVm ? '' : `<button class="vcard" data-go="mapa"><span class="vart cst">${temas.map(([t, k, c], i) => `<i style="--c:${c};--s:${8 + k * 3}px;--x:${[18, 62, 34, 76, 48][i % 5]}%;--y:${[30, 22, 70, 66, 46][i % 5]}%"></i>`).join('')}<em></em></span><b>Mapa de tu voz</b><small>Conectó con ${n_(temas.length, 'tema', 'temas')}</small></button>`}
  </div>

  <button class="streakmini mt2" data-go="bitacora"><span class="smn"><b>${n}</b> ${n === 1 ? 'día seguido' : 'días seguidos'} grabando</span><span class="smw" aria-hidden="true">${weekStrip()}</span>${I.chev}</button>

  ${LVm ? '' : `<p class="eyebrow">Con tus amigos</p>
  <div class="fl">
    ${friendRow('#C7B8FF', 'quote', '¿Qué piensan de ti?', la ? `${n_(la, 'amigo respondió', 'amigos respondieron')} “${esc(lec.q)}”` : 'Tus amigos te responden con su voz', 'data-go="lecturas"')}
    ${friendRow('#FF8E9E', 'two', 'Botella para dos', S.duo ? (S.duo.friend ? 'Ya están las dos voces. Falta lanzarla.' : 'Falta la voz de tu amigo') : 'Graba una botella junto a un amigo', 'data-go="dos"')}
    ${friendRow('#FFB061', 'people', 'Salidas en grupo', goOut ? `Vas a ${n_(goOut, 'salida', 'salidas')}` : `${n_(S.outs.length, 'plan', 'planes')} esta semana`, 'data-go="salidas"')}
  </div>`}

  <div class="list mt3">
    ${row('tide', 'Botellas doradas', 'Salen primero en tu mar. Las abre cualquiera', 'data-go="mar"')}
    ${row('gift', 'Invitar a alguien', 'Comparte Botella con un amigo', 'data-a="inv"')}
    ${row('key', 'Ajustes', 'Avisos, tus temas y tu cuenta', 'data-go="ajustes"')}
  </div>`,
  bind(el) { const acts = cuentaActs(); $$('[data-a]', el).forEach(b => b.onclick = () => acts[b.dataset.a]());
  } }; };

// Ajustes: una pantalla, como en la pixel. Tres grupos (Avisos, Tu cuenta, Ayuda) y borrar la cuenta al final, aparte.
R.ajustes = () => { const set = { avisos: true, pausa: false, sonidos: true, ...store.get('ajustes', {}) };
  const tg = (k, ic, t, on, sOn, sOff) => `<button class="item tog" role="switch" aria-checked="${on}" data-t="${k}"><span class="ic">${I[ic]}</span><span class="tx"><b>${t}</b><small>${on ? sOn : sOff}</small></span><span class="sw" aria-hidden="true"><i></i></span></button>`;
  const tgs = () => tg('avisos', 'bell', 'Avisos', set.avisos, 'Te avisamos cuando alguien te responde', 'Apagados. El mar te espera cuando quieras volver') + tg('sonidos', 'speaker', 'Sonidos', set.sonidos, 'Al abrir, al lanzar y cuando te responden', 'Apagados. Las voces se escuchan igual') + tg('pausa', 'pause', 'Modo pausa', set.pausa, 'No te llegan botellas nuevas. Tus conversaciones siguen', 'Te llegan botellas nuevas');
  return { cls: 'pin', html: `
  ${back('perfil')}
  <h1 class="title mt1">Ajustes</h1>
  <p class="eyebrow">Avisos</p>
  <div class="list" id="tgs">${tgs()}</div>
  <p class="eyebrow">Tu cuenta</p>
  <div class="list">${row('tag', 'Tus temas', esc(S.temas.join(', ')), 'data-a="temas"')}${row('key', 'Cambiar contraseña', 'Te mandamos un enlace a tu correo', 'data-a="pw"')}${row('home', 'Instalar Botella', 'En la pantalla de inicio de tu celular', 'data-a="inst"')}${row('out', 'Cerrar sesión', 'Tus botellas te esperan', 'data-a="out"')}</div>
  <p class="eyebrow">Ayuda</p>
  <div class="list">${row('rules', 'Normas de la casa', 'Cuatro frases para que todos hablen tranquilos', 'data-a="rules"')}${row('quote', 'Cuéntanos qué te parece', 'Una frase basta', 'data-a="fb"')}</div>
  <button class="btn btn-q danger mt3 delrow" data-go="borrar">Borrar mi cuenta</button>`,
  bind(el) { const acts = cuentaActs();
    const wire = () => $$('.tog', el).forEach(b => b.onclick = () => { const k = b.dataset.t; set[k] = !set[k]; store.set('ajustes', set); k !== 'sonidos' && track(k === 'pausa' ? 'pausa_cambiada' : 'avisos_cambiados', { on: set[k] }); $('#tgs', el).innerHTML = tgs(); wire(); navigator.vibrate && navigator.vibrate(6);
      if (k === 'sonidos') return set.sonidos ? sfx('resp') : say('Sonidos apagados.'); toast(k === 'pausa' ? (set.pausa ? 'En pausa. No te llegan botellas nuevas.' : 'Listo. Vuelven a llegarte botellas.') : (set.avisos ? 'Avisos activados' : 'Avisos apagados')); });
    wire(); $$('[data-a]', el).forEach(b => b.onclick = () => acts[b.dataset.a]()); } }; };

// Borrar la cuenta: pantalla propia (como la pixel). Dice qué se borra, pide marcar que se entiende y deja "Me quedo" a mano.
R.borrar = () => ({ cls: 'cta', html: `
  ${back('ajustes')}
  <div class="delart mt2" aria-hidden="true">${['#FF70A9', '#8E8CFF', '#FFB061'].map(c => `<span class="mb">${voiceBottle(c)}</span>`).join('')}</div>
  <h1 class="title mt3">¿Borrar tu cuenta?</h1>
  <p class="sub mt1">Se borran tus botellas, tus voces y tus conversaciones. Quienes conversaban contigo ya no podrán escucharte.</p>
  <label class="cage"><input type="checkbox" id="entiendo"><span class="box">${I.check}</span>Entiendo que no se puede deshacer.</label>
  <div class="grow"></div>
  <button class="btn btn-2 danger" id="bye" disabled>Borrar mi cuenta</button>
  <button class="btn btn-q mt1" data-go="ajustes">Me quedo</button>`,
  bind(el) { const ok = $('#entiendo', el), bye = $('#bye', el); ok.onchange = () => { bye.disabled = !ok.checked; navigator.vibrate && navigator.vibrate(5); };
    bye.onclick = () => { if (!ok.checked) return; if (window.LV) { LV.del(bye); return; } track('cuenta_borrada', { dias_de_uso: DAYS.length }); Object.keys(localStorage).filter(k => k.startsWith('bn.') && k !== 'bn.ev').forEach(k => localStorage.removeItem(k)); AUD.wipe(); location.hash = ''; location.reload(); }; } });

// Acciones de la cuenta: invitar, normas, instalar, comentarios, contraseña, temas y cerrar sesión.
const cuentaActs = () => { const acts = {
      inv: () => sheet(`<h2 class="title">Invita a alguien</h2><p class="sub">Comparte este enlace. Tu amigo entra y se presenta con su voz, como tú.</p><div class="inp mt2" style="display:flex;align-items:center;color:var(--fg-2);font-size:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(window.LV ? LV.invite().replace(/^https?:\/\//, '') : 'botella-app.vercel.app/?c=TU-CODIGO')}</div><div class="row-btns mt2"><button class="btn btn-a" id="cp">Copiar enlace</button></div>`, (s, close) => $('#cp', s).onclick = () => { navigator.clipboard && navigator.clipboard.writeText(window.LV ? LV.invite() : 'https://botella-app.vercel.app').catch(() => {}); close(); track('invitacion_compartida', { via: 'copiar' }); toast('Enlace copiado'); }),
      rules: () => sheet(`<h2 class="title">Normas de la casa</h2><div class="list mt2 mb3">${['Coquetear está bien. Lo explícito, no.', 'Sin insultos ni amenazas.', 'Tu distrito nunca se muestra.', 'Puedes reportar o bloquear desde cualquier conversación.'].map(t => `<p class="item" style="margin:0;min-height:52px">${t}</p>`).join('')}</div><button class="btn btn-2" data-close>Entendido</button>`),
      cuenta: () => go('ajustes'),
      inst: () => sheet(`<h2 class="title">Botella en tu inicio</h2><p class="sub">Se abre como una app, a pantalla completa y sin la barra del navegador.</p><ol class="dsteps mt2"><li><b>1</b>En iPhone, toca Compartir en Safari. En Android, abre el menú de Chrome.</li><li><b>2</b>Elige “Agregar a inicio”.</li><li><b>3</b>Abre Botella desde el ícono nuevo.</li></ol><div class="row-btns mt3">${window.__bip ? '<button class="btn btn-a" id="ins">Instalar ahora</button>' : ''}<button class="btn btn-q" data-close>Listo</button></div>`, (s, close) => $('#ins', s) && ($('#ins', s).onclick = () => { close(); window.__bip.prompt(); window.__bip = null; })),
      del: () => go('borrar'),
      fb: () => sheet(`<h2 class="title">¿Qué tal Botella?</h2><p class="sub">Lo que te gusta, lo que te confunde o lo que te falta.</p><div class="chips mt2" id="fbm">${['Me encanta', 'Me confunde algo', 'Me falta gente'].map(t => `<button class="chip" aria-pressed="false">${t}</button>`).join('')}</div><textarea class="inp mt2" id="fbt" rows="3" placeholder="Escribe aquí (opcional)" style="height:auto;padding-top:12px;resize:none"></textarea><div class="row-btns mt2"><button class="btn btn-a" id="fbs">Enviar</button></div>`, (sh, close) => { $$('#fbm .chip', sh).forEach(c => c.onclick = () => $$('#fbm .chip', sh).forEach(x => x.setAttribute('aria-pressed', x === c))); $('#fbs', sh).onclick = () => { const m = $('#fbm [aria-pressed=true]', sh); track('comentario', { animo: m ? m.textContent : null, texto: $('#fbt', sh).value.slice(0, 500) }); close(); toast('Gracias por contarnos.'); }; }),
      pw: () => go('olvide'), temas: () => go('temas', { edit: true }), out: () => sheet(`<h2 class="title">¿Cerrar sesión?</h2><p class="sub">Tus botellas y conversaciones te esperan cuando vuelvas a entrar.</p><div class="row-btns mt3"><button class="btn btn-2" id="bye">Cerrar sesión</button><button class="btn btn-q" data-close>Seguir aquí</button></div>`, (sh, close) => $('#bye', sh).onclick = () => { close(); if (window.LV) return LV.out(); store.set('onb', 0); go('bienvenida'); })
    };
  return acts; };

// Muelle: una tienda de verdad, aunque por ahora todo es gratis. Ves cuántas tienes, consigues más, las usas y ves el historial.
// Conseguir llama a beta_get (hasta 3 de cada una al día); cada toque se mide con su precio para saber qué compraría la gente.
const SPECIAL = [
  ['', 'p1', 'Normal', 'Llega a 12 personas que aman tu tema.', '#7FD8C9', 'Normales'],
  ['far', 'far', 'Que llega lejos', 'Llega a 30 personas, también de temas cercanos.', '#00E1FF', 'Llegan lejos'],
  ['tide', 'tide', 'Dorada', 'Llega a 12 personas de tu tema y, por 48 horas, sale primero en el mar de todos.', '#FFC24B', 'Doradas'],
  ['gift', 'gift', 'De regalo', 'Se la mandas a alguien con quien conversas y recibe una botella normal.', '#E4ECF4', 'De regalo']
];
const NOMBRE = { free: ['normal', 'normales'], far: ['que llega lejos', 'que llegan lejos'], tide: ['dorada', 'doradas'], gift: ['de regalo', 'de regalo'] };
const RAZON = { bienvenida: 'Regalo de bienvenida', dia: 'Tu botella del día', respuesta: 'Por responder una botella', tienda: 'Conseguida en el Muelle', lanzar: 'La lanzaste', regalo_mandado: 'La regalaste', regalo_recibido: 'Te la regalaron', racha: 'Por tus días seguidos', lunes: 'Por responder esta semana', primer_dia: 'Por completar tu primer día', dos: 'Botella para dos', dos_devuelta: 'Volvió tu botella para dos', sin_respuesta: 'Volvió sin respuesta en 7 días' };
const ago = iso => { const m = Math.round((Date.now() - new Date(iso)) / 6e4); return m < 1 ? 'Ahora' : m < 60 ? `Hace ${m} min` : m < 1440 ? `Hace ${Math.round(m / 60)} h` : m < 2880 ? 'Ayer' : `Hace ${Math.round(m / 1440)} días`; };
const useSp = k => { if (k === 'gift') { go('charlas'); toast('Abre una conversación y toca el menú para regalarle una botella.'); return; } store.set('lzsp', k || null); go('lanzar'); };
async function claimSp(k, item, btn) { track('muelle_conseguir', { item: k || 'normal', precio: PRECIO[k] });
  if (window.LV) return LV.claim(item, btn);
  const d = today(), c = store.get('claims', { d, n: {} }); if (c.d !== d) { c.d = d; c.n = {}; }
  if ((c.n[item] || 0) >= 3) { toast('Por hoy ya conseguiste 3 de esta botella. Mañana puedes conseguir más.'); return false; }
  c.n[item] = (c.n[item] || 0) + 1; store.set('claims', c); if (k) X[k] = (X[k] || 0) + 1; else S.left += 1; addMove(k || 'free', 1, 'tienda'); saveX(); return true; }
const moveRows = (mv, all) => (mv && mv.length ? (all ? mv : mv.slice(0, 3)).map(m => { const nm = NOMBRE[m.item] || NOMBRE.free, a = Math.abs(m.delta); return `<div class="item mv"><span class="tx"><b>${RAZON[m.reason] || 'Movimiento'}</b><small>${ago(m.at || m.created_at)}</small></span><span class="mvd ${m.delta > 0 ? 'up' : ''}">${m.delta > 0 ? '+' : '−'}${a} ${a === 1 ? nm[0] : nm[1]}</span></div>`; }).join('') + (!all && mv.length > 3 ? '<button class="btn btn-q" id="mvall">Ver todos</button>' : '') : '<p class="cap">Todavía no hay movimientos.</p>');
function buyDone(sh, close, k, n) { const nm = NOMBRE[k || 'free'];
  $('.row-btns', sh).outerHTML = `<p class="buyok">${I.check}Listo. Ahora tienes ${n} ${n === 1 ? (k === 'gift' ? 'botella de regalo' : 'botella ' + nm[0]) : (k === 'gift' ? 'botellas de regalo' : 'botellas ' + nm[1])}.</p><div class="row-btns mt2"><button class="btn btn-a" id="use">${k === 'gift' ? 'Regalarla ahora' : 'Lanzarla ahora'}</button><button class="btn btn-q" id="stay">Seguir en el Muelle</button></div>`;
  $('#use', sh).onclick = () => { close(); setTimeout(() => useSp(k), 210); }; $('#stay', sh).onclick = () => { close(); setTimeout(() => go('muelle', { nohash: true }), 210); }; }
R.muelle = () => { const w = wallet(), nw = newW() || {}; store.set('seenW', w); const mv = window.LV ? LV.moves() : MOVES;
  return { cls: 'pin', html: `
  ${back()}
  <h1 class="title mt1">Muelle</h1>
  <p class="sub mt1">Mientras probamos Botella, todas son gratis.</p>
  <div class="wal mt2" aria-label="Las que tienes">${SPECIAL.map(([k, , , , c, pl]) => `<span class="wl" style="--c:${c}"><i></i><b>${w[k || 'free']}</b>${pl}${nw[k] ? `<em>+${nw[k]} ${nw[k] > 1 ? 'nuevas' : 'nueva'}</em>` : ''}</span>`).join('')}</div>
  <div class="mcar" id="mcar">${SPECIAL.map(([k, item, t, d, c]) => `<div class="mc" style="--c:${c}"><span class="mcart">${bottleSVG(c, k)}</span><div class="mch"><b>${t}</b>${precio(k)}</div><p>${d}</p><div class="mcact"><button class="btn btn-a sm" data-get="${k}">Conseguir</button>${w[k || 'free'] ? `<button class="btn btn-2 sm" data-use="${k}">${k === 'gift' ? 'Regalar' : 'Lanzar'}</button>` : ''}</div></div>`).join('')}</div>
  <div class="mdots" id="mdots">${SPECIAL.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
  <div class="list mt3">${row('two', 'Botella para dos', 'Tu voz y la de un amigo. Llega a 20 personas y usa una normal', 'data-go="dos"')}${row('sun', 'Tus días seguidos', 'Grabar cada día también te regala botellas', 'data-go="bitacora"')}</div>
  <p class="eyebrow">Movimientos</p>
  <div class="list moves" id="moves">${moveRows(mv)}</div>
  <p class="cap mt3">Si en 7 días nadie responde tu botella, te la devolvemos. Puedes lanzar hasta 6 por hora.</p>`,
  bind(el) { const mc = $('#mcar', el), md = $$('#mdots i', el); mc.addEventListener('scroll', () => { const w = mc.firstElementChild.offsetWidth + 12, k = Math.round(mc.scrollLeft / w); md.forEach((d, j) => d.classList.toggle('on', j === k)); }, { passive: true });
    const allMv = m => { const b = $('#mvall', el); if (b) b.onclick = () => { const l = $('#moves', el); l.innerHTML = moveRows(m, true); const f = $$('.mv', l)[3]; f.tabIndex = -1; f.focus({ preventScroll: true }); }; }; allMv(mv);
    track('muelle_visto', {});
    if (window.LV) LV.loadMoves().then(m => { const l = $('#moves', el); if (l && m) { l.innerHTML = moveRows(m); allMv(m); } }).catch(() => {});
    $$('[data-use]', el).forEach(b => b.onclick = () => useSp(b.dataset.use));
    $$('[data-get]', el).forEach(b => b.onclick = () => { const k = b.dataset.get, it = SPECIAL.find(x => x[0] === k);
      sheet(`<div class="buy"><span class="buyart">${bottleSVG(it[4], k)}</span><h2 class="title">${it[2]}</h2><p class="sub">${it[3]}</p>
        <div class="buyrow"><span>Precio</span>${precio(k)}</div>
        <div class="buyrow"><span>Tienes</span><b>${wallet()[k || 'free']}</b></div>
        <p class="sub buyg"><b>También se gana.</b> ${GANA[k]}</p>
        <p class="cap">Puedes conseguir hasta 3 de esta botella al día.</p></div>
        <div class="row-btns mt2"><button class="btn btn-a" id="ok">Conseguir gratis</button><button class="btn btn-q" data-close>Ahora no</button></div>`, (sh, close) => {
        $('#ok', sh).onclick = async () => { const ok = await claimSp(k, it[1], $('#ok', sh)); if (!ok) return; navigator.vibrate && navigator.vibrate([8, 40, 8]); buyDone(sh, close, k, wallet()[k || 'free']); }; }); });
  } }; };

// Mis botellas: a cuántas llegó cada una y quién respondió.
const reachRow = x => `<span class="rbar"><i style="width:${Math.min(100, (x.heard || 0) / Math.max(1, reachOf(x)) * 100)}%"></i></span>`;
// Respuestas de ejemplo para tus botellas (voz + quién respondió, sin nombre ni distrito).
const ANS = [['caro-reply', 'la ciudad', '#FFB061'], ['ivan-reply', 'la música', '#FFC24B'], ['majo-reply', 'la música', '#FF70A9'], ['belen-reply', 'los libros', '#9FE3B0']];
const ansOf = (x, i) => window.LV ? (x.ansL || []) : x.ans ? Array.from({ length: x.ans }, (_, k) => [ANS[(i * 2 + k) % ANS.length][0], AMA[x.tema] || x.tema.toLowerCase(), tc(x.tema)]) : [];
R.botellas = () => { const { heard, ans } = nums(), esp = (X.far || 0) + (X.tide || 0) + (X.gift || 0);
  // Cada botella aparece una sola vez: arriba las que tienen respuestas (la pregunta una vez y las voces como filas), abajo las que siguen viajando.
  const oidas = X.heardAns || [], key = (a, i) => a[3] || a[0] + (S.sent.length - i), all = S.sent.map((x, i) => ({ x, i, L: ansOf(x, i) }));
  const G = all.filter(g => g.L.length).map(g => ({ ...g, nu: g.L.filter(a => !oidas.includes(key(a, g.i))).length })).sort((a, b) => (b.nu ? 1 : 0) - (a.nu ? 1 : 0)), V = all.filter(g => !g.L.length), nu = G.reduce((t, g) => t + g.nu, 0);
  const tit = x => x.idea ? esc(x.idea) : `Una ${esc(x.kind.toLowerCase())} solo con tu voz`, tag = x => `<small class="btag"><i></i>Tu ${esc(x.kind.toLowerCase())} · ${esc(x.tema)} · ${esc(x.when)}</small>`;
  return { cls: 'pin', html: `
  ${back()}
  <h1 class="title mt1">Mis botellas</h1>
  <div class="mias mt2"><h2 class="mias-t">Tienes ${n_(S.left, 'botella', 'botellas')} para lanzar${esp ? ` y ${n_(esp, 'especial', 'especiales')}` : ''}.</h2>
    <button class="btn btn-a mt2" data-go="lanzar">${I.mic}Lanzar una botella</button></div>
  ${G.length ? `<p class="eyebrow">Te respondieron${nu ? `<span class="ecap"> · ${nu} por escuchar</span>` : ''}</p>
  <div class="anscards">${G.map(({ x, i, L }) => `<article class="anscard" style="--c:${tc(x.tema)}"><button class="ahead" data-i="${i}">${tag(x)}<b>${tit(x)}</b></button>${L.map(a => { const k = key(a, i), si = oidas.includes(k); return `<div class="avoz${si ? ' oida' : ''}" data-v="${esc(k)}">${player(a[0], { real: true, who: `Alguien que ama ${a[1]}` })}<button class="chip sm" ${si ? '' : 'hidden'} data-go="${a[3] ? 'chat' : 'charlas'}"${a[3] ? ` data-p='{"id":"${a[3]}"}'` : ''}>${I.mic}Responder</button></div>`; }).join('')}</article>`).join('')}</div>` : ''}
  ${V.length || !S.sent.length ? `<p class="eyebrow">${S.sent.length ? 'Siguen viajando' : 'Las que mandaste'}</p>${V.length ? '<p class="cap">Llegan a más gente hasta que alguien te responda.</p>' : ''}
  <div class="bcards mt1">${V.length ? V.map(({ x, i }) => `<button class="bcard" style="--c:${tc(x.tema)}" data-i="${i}"><span class="mb">${voiceBottle(tc(x.tema), x.pk || (PK[x.url] || [])[1], corkOf(x))}</span><span class="tx">${tag(x)}<b>${tit(x)}</b><small>${x.ans ? `<em class="hasans">${n_(x.ans, 'respuesta', 'respuestas')}</em> · ` : ''}${!x.heard ? 'Va en camino' : x.heard === 1 ? '1 persona la escuchó' : `${x.heard} personas la escucharon`}</small></span></button>`).join('') : `<div class="bempty"><span class="mb">${voiceBottle('#7FD8C9')}</span><p class="sub">Todavía no lanzas ninguna. Graba una pregunta y le llega a gente que ama lo mismo que tú.</p></div>`}</div>` : ''}
  ${S.sent.length ? `<p class="eyebrow" style="margin-top:24px">En números</p><div class="hero-n mt1"><b class="cnt" data-n="${heard}">${heard}</b><p>personas escucharon tus botellas.</p><small>${n_(S.sent.length, 'botella lanzada', 'botellas lanzadas')} · ${ans === 1 ? 'una persona te respondió' : `${ans} personas te respondieron`}</small></div>` : ''}
  <div class="list mt3">${row('dock', 'Muelle', 'Consigue más botellas', 'data-go="muelle"')}</div>`,
  bind(el) {
    // Responder aparece cuando ya la escuchaste.
    $$('.avoz', el).forEach(c => c.addEventListener('oida', () => { X.heardAns = [...new Set([...(X.heardAns || []), c.dataset.v])].slice(-200); saveX(); c.classList.add('oida'); $('.chip', c).hidden = false; }));
    $$('[data-i]', el).forEach(b => b.onclick = () => { const i = +b.dataset.i, x = S.sent[i], reach = reachOf(x), as = ansOf(x, i);
      sheet(`<p class="btag" style="--c:${tc(x.tema)};margin:6px 0 0"><i></i>Tu ${esc(x.kind.toLowerCase())} · ${esc(x.tema)}</p><h2 class="title mt1">${x.idea ? esc(x.idea) : `Una ${esc(x.kind.toLowerCase())} solo con tu voz`}</h2>
      <div class="hero-n sm mt2"><b>${x.heard || 0}</b><p>${x.heard === 1 ? 'persona escuchó' : 'personas escucharon'} esta botella.</p><small>Llegó a ${reach} · ${x.ans === 1 ? 'una respondió' : `${x.ans || 0} respondieron`}</small></div>
      ${as.length ? `<div class="row-btns mt2">${as.map(([v, th]) => `<div class="mini"><small>Alguien que ama ${esc(th)}</small>${player(v, { real: true, who: `Alguien que ama ${th}` })}</div>`).join('')}</div>` : '<p class="cap mt2">Sigue viajando hasta que alguien te responda.</p>'}
      ${window.LV ? '' : '<div class="row-btns mt3"><button class="btn btn-q" id="del">Retirarla del mar</button></div>'}`, (s2, close) => {
        if ($('#del', s2)) $('#del', s2).onclick = () => { close(); const was = S.sent.splice(i, 1)[0], mine = S.mine; if (S.mine && S.mine.idea === was.idea && S.mine.tema === was.tema) S.mine = null; saveX(); go('botellas', { nohash: true }); track('botella_retirada', { tema: was.tema });
          toast('La retiraste del mar. Ya nadie más la recibe.', '#FFE7B0', () => { S.sent.splice(i, 0, was); S.mine = mine; saveX(); go('botellas', { nohash: true }); }); };
      }); });
  } }; };

// El mapa de tu voz: los temas con los que conectó.
R.mapa = () => { const P = mapaT(), tot = P.reduce((a, p) => a + p[1], 0), mx = Math.max(1, ...P.map(p => p[1]));
  const pts = P.map(([t, n, c], i) => { const a = -Math.PI / 2 + i * (Math.PI * 2 / P.length) + .4, r = 18 + 18 * (1 - n / mx); return { t, n, c, x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r }; });
  return { cls: 'pin', html: `
  ${back()}
  <h1 class="title mt1">${P.length ? `Tu voz conectó con ${n_(P.length, 'tema', 'temas')}.` : 'Tu mapa empieza con tu primera respuesta.'}</h1>
  <p class="sub mt1">${P.length ? `${tot === 1 ? '1 persona te respondió' : `${tot} personas te respondieron`}. El tema más cercano al centro es el que más respuestas te dio.` : 'Cuando alguien responda una de tus botellas, su tema aparece aquí.'}</p>
  <svg class="mapsvg" viewBox="0 0 100 100" role="img" aria-label="Temas con los que conectó tu voz"><circle class="orbit" cx="50" cy="50" r="34"/>
    ${pts.map(p => `<line x1="50" y1="50" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${p.c}" stroke-opacity=".35" stroke-width="${(.3 + p.n * .12).toFixed(2)}"/>`).join('')}
    ${pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(1.6 + p.n * .55).toFixed(1)}" fill="${p.c}"/><text x="${p.x.toFixed(1)}" y="${(p.y + 5.4 + p.n * .55).toFixed(1)}" text-anchor="middle">${p.t}</text>`).join('')}
    <circle class="home" cx="50" cy="50" r="3.4"/><text class="you" x="50" y="58.5" text-anchor="middle">Tu voz</text></svg>
  <div class="list">${P.map(([t, n, c]) => `<div class="item" style="min-height:52px"><i class="orb" style="background:${c};width:10px;height:10px"></i><span class="tx"><b>${t}</b></span><span class="cap">${n_(n, 'persona', 'personas')}</span></div>`).join('')}</div>` }; };

// Racha: días seguidos grabando tu voz (una botella, una respuesta o una pregunta para amigos).
// Lo mismo que unlock_plan() en el servidor. Desde el 10/12 todo premio es una botella (los vidrios no cambiaban nada).
const UNLOCK = [[2, 'Una botella dorada', '#FFC24B'], [3, 'Dos botellas normales', '#7FD8C9'], [5, 'Una botella de regalo', '#E4ECF4'], [7, 'Otra botella dorada', '#FFC24B'], [10, 'Una que llega lejos', '#00E1FF'], [14, 'Otra que llega lejos', '#00E1FF'], [21, 'Dos botellas de regalo', '#E4ECF4'], [30, 'Dos botellas doradas', '#FFC24B']];
R.bitacora = () => { const n = window.LV ? Math.max(streak(), LV.streak()) : streak(), done = recToday(), nx = UNLOCK.find(u => u[0] > n);
  return { cls: 'pin', html: `
  ${back()}
  <div class="rhead mt1"><span class="rnum">${n}</span><h1 class="title">${n === 1 ? 'día seguido' : 'días seguidos'} grabando tu voz.</h1></div>
  <p class="sub mt2">Cuenta cada día en que grabas algo: una botella, una respuesta o una pregunta para tus amigos.</p>
  <div class="week mt3">${weekStrip()}</div>
  <div class="todayc mt3 ${done ? 'ok' : ''}">${done ? `${I.check}<span><b>Hoy ya grabaste.</b><small>Vuelve mañana y llegas a ${n + 1}.</small></span>` : `${I.mic}<span><b>Hoy todavía no grabas.</b><small>Graba algo hoy y sumas un día más.</small></span><button class="chip sm" data-go="lanzar">Grabar</button>`}</div>
  ${nx ? `<div class="next mt2"><span class="cap">Con ${nx[0]} días seguidos te regalamos</span><b>${nx[1]}</b><span class="bar" aria-hidden="true"><i style="width:${n / nx[0] * 100}%"></i></span><span class="cap">${n} de ${nx[0]} días</span></div>` : ''}
  <p class="eyebrow">Regalos por días seguidos</p>
  <div class="gifts">${UNLOCK.map(([d, t, c]) => `<div class="gft${d <= n ? ' got' : ''}"><span class="art">${bottleSVG(c)}</span><b>${t}</b><small>${d <= n ? 'Ya es tuyo' : `A los ${d} días`}</small></div>`).join('')}</div>` }; };

// Botellas doradas: ya no tienen pantalla aparte. Salen primero en el Mar; la ruta vieja lleva allí.
R.marea = () => R.mar();

// Salidas en grupo: planes en lugares públicos.
R.salidas = () => ({ cls: 'pin', html: `
  ${back()}
  <h1 class="title mt1">Salidas en grupo</h1>
  <p class="sub mt1">En lugares públicos. Cada uno paga lo suyo.</p>
  <div class="outs mt3">${S.outs.map((o, i) => { const [day, hr] = o.when.split(' · '), night = /8:|9:|10:/.test(hr || ''); return `<article class="out2${night ? ' night' : ''}" style="--c:${tc(o.tema)};--d:${i * 70}ms">
    <div class="opost" aria-hidden="true"><span class="osun"></span><span class="osea"></span><span class="olab">${I.pin}${esc(o.where)}</span></div>
    <div class="obody"><p class="otag"><i></i>Para quien ama ${esc(AMA[o.tema] || o.tema)}</p><h2 class="oh">${esc(o.t)}</h2>
      <p class="otime"><b>${esc(hr || '')}</b><span>${esc(day || '')}</span></p>
      <div class="ofoot"><span class="ovoices" aria-label="${o.n} personas van">${Array.from({ length: Math.min(o.n, 3) }, (_, j) => voiceMark('xs', fakePeaks(j + i * 3), [TC[TEMAS[(j * 5 + i) % 12]], '#F4EFE7', TC[TEMAS[(j * 3 + i) % 12]]])).join('')}<em>${o.n} van${o.max - o.n ? ` · quedan ${o.max - o.n}` : ' · completa'}</em></span><button class="gobtn" data-i="${i}" aria-pressed="${o.go}">${o.go ? `${I.check}Vas` : 'Voy'}</button></div></div></article>`; }).join('')}</div>
  <div class="grow"></div>
  <button class="btn btn-a mt3" data-go="proponer">Proponer una salida</button>`,
  bind(el) { $$('[data-i]', el).forEach(b => b.onclick = () => { const o = S.outs[+b.dataset.i]; if (!o.go && o.n >= o.max) return toast('Ya está completa.', '#FFE7B0'); o.go = !o.go; o.n += o.go ? 1 : -1; saveX(); go('salidas', { nohash: true }); toast(o.go ? 'Listo. El día antes te recordamos.' : 'Ya no vas.'); }); } });
R.proponer = () => { const IDE = ['Caminata al atardecer', 'Preguntas frente al mar', 'Confesiones y café', 'Cine y conversa'], PL = ['Malecón de Miraflores', 'Parque Kennedy', 'Bajada de Baños, Barranco', 'Parque del Amor'], DIA = ['Hoy', 'Mañana', 'Sábado', 'Domingo'], HR = ['5:00 p. m.', '6:30 p. m.', '8:00 p. m.'], N = [4, 6, 8];
  const st = { t: IDE[0], where: PL[0], d: DIA[2], h: HR[0], max: 6 };
  const grp = (k, arr, lbl) => `<p class="eyebrow">${lbl}</p><div class="chips" data-k="${k}">${arr.map(v => `<button class="chip" aria-pressed="${st[k] === v}">${v}</button>`).join('')}</div>`;
  return { cls: 'pin', html: `
  ${back('salidas')}
  <h1 class="title mt1">¿Qué proponemos?</h1>
  ${grp('t', IDE, 'El plan')}${grp('where', PL, 'Dónde · siempre un lugar público')}${grp('d', DIA, 'Qué día')}${grp('h', HR, 'A qué hora')}${grp('max', N, 'Cuántas personas')}
  <div class="grow"></div>
  <button class="btn btn-a mt3" id="pub">Publicar la salida</button>`,
  bind(el) { $$('.chips[data-k]', el).forEach(g => $$('.chip', g).forEach(c => c.onclick = () => { const k = g.dataset.k; st[k] = k === 'max' ? +c.textContent : c.textContent; $$('.chip', g).forEach(x => x.setAttribute('aria-pressed', x === c)); }));
    $('#pub', el).onclick = () => { S.outs.unshift({ t: st.t, where: st.where, when: `${st.d} · ${st.h}`, n: 1, max: st.max, tema: S.temas[0], go: true }); saveX(); go('salidas'); toast('Publicada. Le llega a quienes aman ' + (AMA[S.temas[0]] || S.temas[0]) + '.'); }; } }; };

// ¿Qué piensan de ti?: tus amigos responden con su voz; primero escuchas, después ves quién fue.
const FC = ['#C7B8FF', '#FF8E9E', '#7CC8FF', '#9FE3B0', '#FFB061'];
const LQ = ['¿Qué fue lo primero que pensaste de mí?', '¿Qué hago que nadie más hace?', '¿En qué canción me ves?', '¿Qué crees que no me animo a hacer?', '¿Qué película te recuerda a mí?', '¿Qué es lo que más te gusta de hablar conmigo?', '¿A qué lugar de tu ciudad me llevarías?', '¿Qué consejo me darías hoy?', '¿Qué te imaginas que hago un domingo?', '¿Cuál es tu recuerdo favorito conmigo?', '¿Qué superpoder crees que tengo?', '¿Qué plato pedirías por mí?', '¿Qué me dirías si fuera mi cumpleaños?', '¿Qué debería animarme a hacer este año?', '¿Cómo me describirías en tres palabras?', '¿Qué canción pondrías en mi viaje?'];
R.lecturas = () => ({ cls: 'pin', html: `
  ${back()}
  <h1 class="title mt1">¿Qué piensan de ti?</h1>
  <p class="sub mt1">Tus amigos te responden con su voz. Primero escuchas y después ves quién fue.</p>
  <div class="lcards mt3">${S.lec.map((l, i) => `<button class="lcard" data-go="lectura" data-p='{"i":${i}}'><b>${esc(l.q)}</b><span class="lfoot">${l.ans.length ? `<span class="faces">${l.ans.map((a, j) => voiceMark('sm', PK[a[0]] ? PK[a[0]][1] : fakePeaks(j), [FC[j % 5], FC[(j + 1) % 5], FC[(j + 2) % 5]])).join('')}</span><span class="cap">${n_(l.ans.length, 'voz', 'voces')} por escuchar</span>` : '<span class="cap">Todavía nadie responde. Te avisamos cuando alguien lo haga.</span>'}</span></button>`).join('')}</div>
  <p class="eyebrow">Otras preguntas para tus amigos</p>
  <div class="row-btns">${nextIdeas('lq', LQ.filter(q => !S.lec.some(l => l.q === q)), 3).map(q => `<button class="idea" data-go="lecnueva" data-p='${JSON.stringify({ q }).replace(/'/g, '&#39;')}'>${esc(q)}</button>`).join('')}</div>
  <div class="grow"></div>
  <button class="btn btn-a mt3" data-go="lecnueva">${I.mic}Grabar una pregunta</button>` });
R.lecnueva = ({ q: q0 } = {}) => { let q = LQ.includes(q0) ? q0 : null; const Q = [...(q ? [q] : []), ...nextIdeas('lqn', LQ.filter(x => x !== q), q ? 3 : 4)]; q = q || Q[0];
  return { html: `
  ${back('lecturas')}
  <h1 class="title mt1">¿Qué quieres que te respondan?</h1><p class="sub mt1 mb3">Elige una y grábala con tu voz.</p>
  <div class="row-btns" id="qs">${Q.map(t => `<button class="idea" aria-pressed="${t === q}">${t}</button>`).join('')}</div>
  <div class="grow"></div><div class="rec-wrap" id="rw"></div><div class="grow"></div><div id="after"></div>`,
  bind(el) { $$('#qs .idea', el).forEach(b => b.onclick = () => { q = b.textContent; $$('#qs .idea', el).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    recUI(el, 'Desliza para crear el enlace', () => { S.lec.unshift({ q, ans: [] }); saveX(); go('lecturas');
      sheet(`<h2 class="title">Mándalo a tus amigos</h2><p class="sub">Responden sin cuenta, solo con su voz.</p><div class="inp mt2" style="display:flex;align-items:center;color:var(--fg-2);font-size:14px">botella-app.vercel.app/l/TU-LECTURA</div><div class="row-btns mt2"><button class="btn btn-a" id="cp">Copiar enlace</button></div>`, (s, close) => $('#cp', s).onclick = () => { navigator.clipboard && navigator.clipboard.writeText('https://botella-app.vercel.app').catch(() => {}); close(); toast('Enlace copiado'); }); }, '<p class="cap center" style="margin:0 0 6px">Grábala con tu voz</p>'); } }; };
R.lectura = ({ i = 0 }) => { const l = S.lec[i] || S.lec[0]; return { cls: 'pin', html: `
  ${back('lecturas')}
  <h1 class="title mt1">${esc(l.q)}</h1>
  ${l.ans.length ? `<p class="sub mt1">Escucha primero. Después ves quién fue.</p>
  <div class="row-btns mt3">${l.ans.map(([v, who], j) => `<div class="paper lec" style="padding:14px 16px" data-j="${j}">${player(v, { real: true })}<span class="lecrow"><button class="reveal" disabled>Dale play y descubre quién fue</button><b class="who-is" hidden>${esc(who)}</b><button class="ib sm lecmore" aria-label="Opciones de esta respuesta">${I.more}</button></span></div>`).join('')}</div>`
  : '<p class="sub mt1">Todavía nadie responde. Cuando alguien lo haga, te avisamos.</p>'}`,
  bind(el) { $$('.lec', el).forEach(c => { const r = $('.reveal', c); c.addEventListener('oida', () => { r.disabled = false; r.textContent = '¿Quién fue?'; }); r.onclick = () => { r.hidden = true; const w = $('.who-is', c); w.hidden = false; w.tabIndex = -1; w.focus(); say('Fue ' + w.textContent); };
      $('.lecmore', c).onclick = () => sheet(`<h2 class="title">Esta respuesta</h2><p class="sub">Quien la grabó no se entera de lo que elijas.</p><div class="row-btns mt2"><button class="btn btn-2" id="lb">Borrarla</button><button class="btn btn-2" id="lr">Reportarla</button><button class="btn btn-q" data-close>Cancelar</button></div>`, (sh, close) => {
        const drop = msg => { close(); const j = +c.dataset.j; l.ans.splice(j, 1); saveX(); go('lectura', { i, nohash: true }); toast(msg); };
        $('#lb', sh).onclick = () => drop('Respuesta borrada'); $('#lr', sh).onclick = () => { track('reporte_creado', { lectura: true }); drop('Gracias. La vamos a revisar y ya no la ves.'); }; }); }); } }; };

// Botella para dos: grabas tu mitad, un amigo graba la suya y sale al mar con las dos voces.
R.dos = () => { const d = S.duo; return d ? { html: `
  ${back()}
  <h1 class="title mt1">Botella para dos</h1>
  <p class="sub mt1">${d.friend ? 'Ya están las dos voces. Lánzala.' : 'Falta la voz de tu amigo. Cuando la grabe, te avisamos.'}</p>
  <div class="row-btns mt3">
    <div class="pair sm"><span class="pb1">${voiceBottle(myColors()[0], myPk())}<small>Tu voz</small></span><span class="plus">+</span><span class="pb2${d.friend ? '' : ' wait'}">${voiceBottle('#7CC8FF')}<small>${d.friend ? 'Su voz' : 'Esperando'}</small></span></div>
    <div class="half"><p class="cap">Tu mitad</p>${player(d.url || 'mine' + d.secs, { mine: true, secs: d.secs, peaks: d.pk })}</div>
    <div class="half${d.friend ? '' : ' wait'}"><p class="cap">Su mitad</p>${d.friend ? player('majo-reply', { who: 'Tu amigo' }) : '<span class="typing"><i></i><i></i><i></i></span>'}</div>
  </div>
  <div class="grow"></div>
  ${d.friend ? '<div class="slide mt3" id="sl"></div>' : `<button class="btn btn-a mt3" id="share">Mandar el enlace otra vez</button><button class="btn btn-q" id="sim">Ver cómo queda cuando responda</button>`}
  <button class="btn btn-q" id="del">Empezar de nuevo</button>`,
  bind(el) { const sl = $('#sl', el); sl && slider(sl, 'Desliza al mar', () => { S.mine = { kind: 'Historia', tema: S.temas[0], idea: 'Botella para dos', heard: 0, duo: true }; S.sent.unshift({ ...S.mine, ans: 0, when: 'Ahora' }); S.duo = null; saveX(); track('botella_lanzada', { tipo: 'duo', tema: S.temas[0] }); go('lanzada'); });
    $('#share', el) && ($('#share', el).onclick = () => { navigator.clipboard && navigator.clipboard.writeText('https://botella-app.vercel.app').catch(() => {}); toast('Enlace copiado'); });
    $('#sim', el) && ($('#sim', el).onclick = () => { d.friend = true; saveX(); go('dos', { nohash: true }); });
    $('#del', el).onclick = () => { S.duo = null; saveX(); go('dos', { nohash: true }); }; } }
  : { html: `
  ${back()}
  <h1 class="title mt1">Botella para dos</h1>
  <p class="sub mt1">Tu voz y la de un amigo viajan juntas en una sola botella. Empieza con 20 personas.</p>
  <div class="pair merge mt3" aria-hidden="true"><span class="pb1">${voiceBottle(myColors()[0], myPk())}</span><span class="pglow"></span><span class="pb2">${voiceBottle('#7CC8FF')}</span></div>
  <p class="cap center pstep">Graba tu mitad. Después tu amigo graba la suya.</p>
  <div class="grow"></div><div class="rec-wrap" id="rw"></div><div class="grow"></div><div id="after"></div>`,
  bind(el) { recUI(el, 'Desliza para invitar', r => { S.duo = { url: r.url, secs: r.secs, pk: r.pk, friend: false }; saveX(); go('dos'); toast('Enlace copiado. Mándaselo a tu amigo.'); }); } }; };

// ---------- arranque ----------
const start = () => { if (window.LV) return LV.boot(); const h = location.hash.slice(1), rt = store.get('route'); go(R[h] ? h : (store.get('onb') ? 'mar' : 'bienvenida'), rt && rt.n === h ? rt.p : {}); };
start();
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (R[h] && h !== curName) go(h, { nohash: true }); });
window.__go = go;
}
