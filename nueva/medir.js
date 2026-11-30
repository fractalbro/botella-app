// Medición para la pauta (Meta Píxel). Apagada hasta poner el número del Píxel en config.js (BOTELLA.metaPixel).
// No manda nombre, correo ni voz: solo el paso del embudo y el código del anuncio con el que llegó la persona.
(function () {
  var cfg = window.BOTELLA || {}, id = cfg.metaPixel;
  var qs = new URLSearchParams(location.search), ls = window.localStorage;
  try { if (qs.get('c')) ls.setItem('bn.origen', qs.get('c').toUpperCase()); } catch (e) {}
  var origen = function () { try { return ls.getItem('bn.origen') || ''; } catch (e) { return ''; } };
  var once = function (k) { try { if (ls.getItem('bn.m.' + k)) return false; ls.setItem('bn.m.' + k, '1'); return true; } catch (e) { return true; } };
  if (!id) { window.medir = function () {}; return; }
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id); fbq('track', 'PageView', { origen: origen() });
  // Pasos del embudo (ver marketing/README.md). Cada uno se manda una sola vez por persona.
  var PASOS = {
    botella_escuchada: ['custom', 'Escucho'],
    cuenta_creada: ['std', 'CompleteRegistration'],
    respuesta_enviada: ['custom', 'PrimeraVoz'],
    botella_lanzada: ['custom', 'PrimeraVoz'],
    momento_respuesta: ['custom', 'Activado'],
    invitacion_copiada: ['custom', 'Invito']
  };
  window.medir = function (ev, props) {
    var p = PASOS[ev];
    if (ev === 'racha_dia' && props && props.dias >= 2) p = ['custom', 'Volvio'];
    if (!p || !once(p[1])) return;
    var data = { origen: origen() };
    try { p[0] === 'std' ? fbq('track', p[1], data) : fbq('trackCustom', p[1], data); } catch (e) {}
  };
})();
