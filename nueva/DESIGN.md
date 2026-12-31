# Botella elegante · Lenguaje de diseño (cómo es HOY)

> Actualizado con /map-design (design-superpowers), modo L1 "enriquecer", el 10/12/2026.
> Fuente: **una sola hoja, `nueva/botella.css`** (paso 3, 10/12/2026), más los estilos que escribe `app.js`. Antes eran 8 hojas (`app`, `estilos`, `mejoras`, `premium`, `agencia`, `motion`, `entrada`, `interaccion`); se unieron en ese orden de carga, sin selectores repetidos, y gana lo que se veía. Se comprobó con el estilo calculado y con capturas por píxeles en iPhone SE y 13 mini.
> La dirección **Vidrio nocturno** es la única. Las direcciones 2, 4 y 5 (`?estilo=N`, `data-dir`) se borraron, y con ellas Geist Mono.
> Las escalas de abajo son las de `:root` en `botella.css`. Escribe con ellas: no agregues valores sueltos.
> La revisión que acompaña este documento está en `/mnt/project-files/botella/revision-al-dia/informe.md`.

## 1. Tema visual
**Nocturna, íntima, cinematográfica, precisa: una voz que llega por el mar.**
Todo pasa de noche frente al mar. Detrás de cada pantalla está el mismo mar (foto real con grano). Los momentos grandes (bienvenida, abrir, lanzada, te respondieron) usan fotos vivas a pantalla completa: la imagen está quieta y solo se animan las luces (olas que brillan, estrellas, luna). El resto de la app es vidrio oscuro sobre ese mar, con letra Geist y mucho aire.
La botella se dibuja distinto según el momento (foto, vidrio con la onda de voz adentro, botella acostada del Muelle, dibujo pequeño de las listas). **Es una decisión del dueño: no se unifica.**

## 2. Color

### Noche (neutros)
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#05121F` | Fondo de todo |
| `--bg-2` | `#0A1B2B` | Superficie elevada (hoja, tarjeta) |
| `--s1` | `rgb(var(--cream) / .04)` | Superficie plana (filas de conversación) |
| `--s2` | `#0C1E2F` | Superficie sólida (tarjeta del mes) |
| `--fg` | `#F4EFE7` | Texto principal |
| `--fg-2` | `rgb(var(--cream) / .62)` | Texto secundario (≈ 6.8:1) |
| `--fg-3` | `rgb(var(--cream) / .56)` | Texto terciario (≈ 5:1). Ya pasa AA (antes era .40) |
| `--line` / `--line-2` | `rgb(var(--cream) / .08)` / `.16` | Divisores / bordes de chips |
| Placeholder | `rgb(var(--cream) / .48)` | ≈ 4:1 (pista, no texto que haya que leer) |

### Marca
| Token | Valor | Uso |
|---|---|---|
| `--a` | `#7FD8C9` | Turquesa: botón principal, micrófono de la barra, "Gratis", estado vivo |
| `--on-a` | `#020A14` | Texto sobre turquesa (11:1) |
| `--a-soft` | `rgb(var(--turq) / .16)` | Fondo de estado activo |
| Crema (botón) | `#F4EFE7` sólido | Botón **Escuchar** del Mar y opción elegida (chip o idea). Ya no es "el papel de la voz" |
| `--paper` | `#F3E6C8` | Solo queda en Lecturas y en la tarjeta "Así funciona". ⚠ En el chat se quitó (premium: "sin crema") |
| `--ink` / `--ink-2` | `#2A2016` / `rgb(var(--umber) / .8)` | Texto sobre crema (`--ink-2` subió de .62 a .8 para pasar 4.5:1) |
| `--warm` | `#FFE7B0` | Luz del faro, Muelle, dorada |
| `--danger` | `#FF7B7E` (`#FF8E9E` en errores de formulario) | ⚠ dos rojos para lo mismo |

### Color de tema (12, en `app.js` → `TC`)
Música `#FF70A9` · Cine `#8E8CFF` · Libros `#9FE3B0` · Comida `#FF9F7A` · Viajes `#7CC8FF` · La ciudad `#FFB061` · Fútbol `#9BE38B` · Arte `#F59BD5` · Tecnología `#7FD8C9` · Filosofía `#C7B8FF` · Amor `#FF8E9E` · Trabajo `#A9BCCB`.
Se usan en el vidrio de la botella, en el punto de cada etiqueta, en las ondas de la conversación (premium: la voz de la otra persona lleva el color de su tema) y en las fichas de Temas.
**Vidrios especiales** (colores que ningún tema usa): llega lejos `#00E1FF`, dorada `#FFC24B`, de regalo `#E4ECF4`.
⚠ Tecnología usa el mismo turquesa que la marca (`#7FD8C9`), así que una botella de Tecnología parece "la acción".

### Cuántos colores hay de verdad
Antes: **188 colores distintos** escritos a mano en 8 hojas. Ahora todo color sale de `:root`:
- **Tonos base** en tripletas `r g b`, para usar con transparencia: `--cream`, `--white`, `--night`, `--abyss` (en lugar del negro), `--night-2`, `--night-3`, `--sea`, `--sea-2`, `--sky`, `--mist`, `--turq`, `--sand`, `--umber`, `--honey`, `--coral`, `--a-2`, `--a-hi`, `--gold`, `--rose`, `--violet`, `--lilac`, `--pink`, `--amber`, `--green`. Ejemplo: `rgb(var(--cream) / .08)`.
- **Opacidades permitidas:** .04 · .08 · .12 · .16 · .24 · .32 · .48 · .56 · .62 · .72 · .8 · .9 · .96.
- **Colores con nombre:** `--bg`, `--bg-2`, `--s1`, `--s2`, `--fg`, `--fg-2`, `--fg-3`, `--line`, `--line-2`, `--a`, `--on-a`, `--a-soft`, `--paper`, `--ink`, `--ink-2`, `--warm`, `--danger`.
- Solo quedan escritos a mano los tonos de las ilustraciones (atardecer de Salidas, botellas del Muelle) y dos tonos de texto de estado (`#FFB3B5`, `#FFD27A`). No hay `#000`: las sombras van teñidas de noche (`--abyss`).

## 3. Letra
**Familia:** Geist 300 / 400 / 500 (Google Fonts). Geist Mono ya no se descarga.
**Regla de titulares:** dos tonos por peso (500 y luego 300), nunca en color. Nada pasa de 500.
**Tracking:** −0.035em en titulares (premium), −0.01em en el cuerpo, +0.01em en la etiqueta de la barra.

**Escala (paso 3):** de **41 valores** de `font-size` a **12 tokens**: 9 de texto y 3 de cifras grandes. Entre paréntesis, el tamaño a 375 px de ancho.

| Token | Valor | Rol |
|---|---|---|
| `--fs-xs` | 12 px | Etiqueta de la barra, precio tachado, metadatos mínimos |
| `--fs-s` | 13 px | Leyenda, metadatos, texto de apoyo en filas |
| `--fs-m` | 15 px | Cuerpo (`.sub`, filas) |
| `--fs-l` | 17 px | Botón, pregunta en una fila, campos (no bajar: iOS hace zoom con menos de 16) |
| `--fs-xl` | 20 px | Título de bloque |
| `--fs-2xl` | 24 px | Título de sección o de hoja, campo del registro |
| `--fs-3xl` | `clamp(26px,7.4vw,30px)` (27.75) | Pregunta de registro, pregunta en papel, cifra del mes |
| `--fs-title` | `clamp(30px,8.6vw,36px)` (32.25) | Título de pantalla (uno solo para todas) |
| `--fs-display` | `clamp(34px,10.4vw,44px)` (39) | Momento: "Te respondieron.", "Va en camino." |
| `--fs-num` | `clamp(56px,17vw,72px)` (63.75) | Cifra grande |
| `--fs-big` | `clamp(80px,23vw,96px)` (86.25) | Racha, cifra del Mes |
| `--fs-giant` | `clamp(96px,30vw,150px)` (112.5) | Número gigante de Tu mes |

Al redondear: 14 px pasó a 13, 16 y 18 a 17, 19 a 20, 22 y 25 a 24, y los títulos de 27.75, 31.5 y 32.25 quedaron en `--fs-3xl` o `--fs-title`. La etiqueta de la barra subió de 11 a 12 px.

## 4. Espacio, radios y profundidad

### Espacio
Base de 4 px: todo `gap`, `margin` y `padding` es múltiplo de 4 (salvo bordes finos de 1 a 3 px). Clases `.mt1` 8, `.mt2` 16, `.mt3` 24, `.mt4` 36. Margen lateral `--pad` 24 px (20 px en pantallas bajas). Columna máxima de 480 px.
`--aire` `clamp(48px,16vh,144px)`: el respiro de arriba en las pantallas de una pregunta (Crear cuenta, Entrar, Olvidé). La pregunta va en `--fs-title`, el campo en `--fs-3xl` light, y el botón queda siempre abajo (también en pantallas altas).
Al redondear (paso 3), los valores que caían justo en medio bajaron: 6 → 4, 10 → 8, 14 → 12, 18 → 16, 22 → 20, 26 → 24, 30 → 28. Los demás fueron al más cercano (5 → 4, 7 y 9 → 8, 15 y 17 → 16, 45 → 44, 70 → 72).

### Radios
**4 tokens:** `--r-xs` 4 px (barras, puntos, rabito de la burbuja) · `--r-s` 12 px (campos, ideas, foco) · `--r-m` 20 px (tarjetas, hojas, burbujas) · `--r-f` 999 px (cápsulas). Más `50%` para círculos. Antes había 26 valores.
⚠ `:focus-visible` sigue poniendo `border-radius:var(--r-s)` a lo enfocado.

### Profundidad
**Sombras de altura: 3 niveles** (antes 93 sombras distintas):
| Token | Valor | Uso |
|---|---|---|
| `--sh-1` | `0 10px 24px -12px rgb(2 10 20 / .8)` | Botón, chip elevado |
| `--sh-2` | `0 20px 40px -20px rgb(2 10 20 / .85)` | Tarjeta, burbuja, micrófono |
| `--sh-3` | `0 30px 60px -30px rgb(2 10 20 / .8)` | Hoja, papel, tarjeta grande |

Lo demás que usa `box-shadow` no es altura: bordes finos por dentro (`inset 0 0 0 1px var(--line-2)`), brillo de arriba del vidrio (`inset 0 1px 0 rgb(var(--white) / .16)`) y halos con el color del tema (`var(--c)`) o turquesa. Esos se escriben con los tonos de `:root`.
| Nivel | Uso |
|---|---|
| 0 | Foto del mar + `--bg` (fondo) |
| 1 | `--s1` plano, o vidrio `linear-gradient(180deg, rgb(var(--cream) / .12), var(--s1))` con brillo arriba (filas, tarjetas, ideas) |
| 2 | `--bg-2` + `--sh-2`/`--sh-3` (hoja, papel) |
| Cápsula | `backdrop-filter: blur(22px) saturate(1.3)` (barra de abajo) |

## 5. Componentes
| Componente | Nivel | Para qué | Variantes de hoy | Venía de (antes del paso 3; hoy todo está en `botella.css`) |
|---|---|---|---|---|
| Botón `.btn` | Primitivo | Acción | `btn-a` turquesa sólido · crema (`rbtn`, Escuchar) · `btn-2` vidrio · `btn-q` solo texto · `danger` | `btn-a` en app + estilos (degradado) + premium (vuelve a sólido). Gana premium |
| Botón de icono `.ib` | Primitivo | Atrás, cerrar | 44 × 44, vidrio | app |
| Chip | Primitivo | Elegir | `sm` 44 px · ficha de tema `tcard` (72 px, color del tema) · elegido = crema | app + mejoras. En Proponer miden 40 px |
| Campo de una pregunta `.cin` | Primitivo | Registro, Entrar, Olvidé | Línea abajo, 24 px fino. Error en rosa | app (el foco de premium lo rompe) |
| Interruptor `.tog` | Primitivo | Avisos, Modo pausa | — | app |
| Marca de voz `.vmark` | Primitivo | Tu avatar (barras con tus 3 colores) | normal · `big` | app + premium |
| Etiqueta de tema | Primitivo | Punto de color + tema · tipo | dorada | app |
| Odómetro `.odo` | Primitivo | Números que ruedan | — | motion |
| Reproductor `.player` | Componente | Una nota de voz | estados: quieto · `load` (aparece a los 150 ms) · `play` · `err` ("No cargó. Toca para reintentar"). Se pausa, sigue donde quedó y la onda se arrastra. En el chat lleva el color del tema de la otra persona; la tuya, vidrio | app + mejoras + premium |
| Fila `.item` / conversación `.conv` | Componente | Lista navegable | con icono, con botella, nueva con línea de su color | app + mejoras + agencia |
| Ficha del chat `.ficha` | Componente | Lo que dijo primero + pasos (Notas de voz → Nombres → Llamada → Plan) | — | app + premium |
| Micrófono `.mic` | Componente | Grabar | anillo del color del tema (antes era una esfera) | app + estilos + premium |
| Deslizar para lanzar `.slide` | Componente | Confirmar el envío | — | app |
| Hoja `.sheet` | Componente | Decisión corta | se arrastra con el dedo, cierra con Esc, foco atrapado | app + motion |
| Aviso `.toast` | Componente | Confirmación, con "Deshacer" | — | app |
| Barra de abajo `.tabs` | Patrón | Mar · Lanzar (mic) · Conversaciones | cápsula flotante | **⚠ 4 hojas**: app (posición), mejoras (cápsula de vidrio), estilos dir 3 (le pone encima un degradado), agencia (ancho y etiqueta de 11 px) |
| Reel del Mar | Patrón | Una botella por pantalla, deslizar hacia arriba | "Una a una" / "Todo el mar", tarjeta "Así funciona" | app + mejoras |
| Carrusel del Muelle | Patrón | Botellas especiales | precio tachado + "Gratis" | mejoras + agencia |
| Tarjeta de salida | Patrón | Postal del lugar, hora grande, "Voy" | — | mejoras + agencia |
| Pantalla "momento" | Plantilla | Foto viva + una frase + un botón | bienvenida · abrir · lanzada · te respondieron | app |
| Pantalla "una pregunta" | Plantilla | Una pregunta por pantalla, puntos de pasos | cuenta · entrar · olvidé | app + mejoras + entrada |
| Pantalla "grabar" | Plantilla | Contexto, mic al centro | grabar · lanzar · hoy · lecnueva · dos · presentación | app |
| Pantalla "lista" | Plantilla | Título, subtítulo y grupos | perfil · mis botellas · muelle · salidas · lecturas | app + mejoras |

**Estados que faltan:** el foco del campo de texto (sale una caja), carga en las listas (solo existe `#cargando`) y estado vacío de Conversaciones.

## 6. Movimiento (`botella.css` y `app.js`)
**Pulido 2 (10/12/2026):** curvas y duraciones son variables de `:root`. No escribas un `cubic-bezier` ni un tiempo suelto: usa estas.

| Curva | Valor | Para qué |
|---|---|---|
| `--in` | `cubic-bezier(.16,1,.3,1)` | Entrar y casi todo (respuesta al toque, cambios de estado) |
| `--out` | `cubic-bezier(.7,0,.84,0)` | Salir (pantalla, hoja, aviso) |
| `--move` | `cubic-bezier(.65,0,.35,1)` | Algo que va de un lugar a otro en pantalla |
| `--spring` | `cubic-bezier(.34,1.56,.64,1)` | Rebote corto: tema elegido, punto nuevo, número que aparece, botón listo |
| `--drawer` | `cubic-bezier(.32,.72,0,1)` | Hoja que sube |
| `--shake` | `cubic-bezier(.36,.07,.19,.97)` | Campo que falta (se sacude) |
| `--rise` | `cubic-bezier(.2,.9,.25,1.1)` | Solo la botella que se abre |

| Duración | Valor | Para qué |
|---|---|---|
| `--d-tap` | 120 ms | Apretar, hover, cambios mínimos |
| `--d-out` | 180 ms | Salir (siempre más rápido que entrar) |
| `--d-in` | 280 ms | Entrar a una pantalla o un estado |
| `--d-panel` | 400 ms | Hojas, cascadas, tarjetas grandes. Tope para la interfaz |
| `--d-moment` | 700 ms | Solo momentos grandes: el mar 3D que aparece, la foto viva, el papel que se desenrolla, el anillo de notas de voz |

- **Pares entrar / salir:** pantalla 280 / 180 ms; hoja 280 / 180 ms; aviso 400 / 180 ms; View Transition 280 / 120 ms.
- **Coreografías con tiempos propios (no se tocan):** abrir la botella (`morise` .95 s, `cork` 1.2 s, `moglow`, `moring`, `spark`, `motx`), el final de la ficha (`ffin` 1.6 s), la barra de "Tu mes" (`wbar` 5.2 s) y los bucles (balanceo, luces, marca de voz, foto viva).
- **Lo que se toca responde:** botón, chip, botón de icono, fila, "Más", pestaña y accesos se hunden (`scale` .92 a .98) en `--d-tap`.
- **Propiedades baratas:** todo es `transform` y `opacity`; la onda en vivo al grabar ahora usa `scaleY` (antes cambiaba la altura). Quedan en `width` solo los puntos de pasos (6 a 18 px).
- **Sin `transition: all`.** Origen: la hoja sale de abajo, el aviso de arriba, Lanzar crece desde el botón de la barra (`transform-origin: 50% 100%`).
- **Interrupciones:** la hoja sigue al dedo y al soltar vuelve desde donde está (`--spring`, 400 ms); el deslizador de lanzar igual.
- **Reducir movimiento:** duración de 1 ms, sin esperas de cascada y sin View Transitions: todo aparece ya terminado. El JavaScript (odómetro, cascadas) también lo mira.
- **Patrones de antes (siguen):** números que ruedan, cascada, elemento compartido de la fila al chat, la pregunta del registro entra hacia donde vas, el tema elegido rebota, el botón de reproducir gira, la botella toma impulso antes de abrirse.

## 7. Choques entre capas (resuelto en el paso 3)
Las 8 hojas se unieron en `botella.css`. Ya no hay selectores repetidos: cada componente (`.tabs`, `.btn-a`, `.title`, `.chat .msg.them`, `.mic`…) se define en un solo lugar con el valor que se veía. Las direcciones 2, 4 y 5 y las clases que ningún archivo usa se borraron.

## 8. Hacer y no hacer
### Hacer
- Una pantalla, una cosa. Un solo botón principal: turquesa para actuar, crema para escuchar.
- Mostrar en vez de explicar: odómetro de personas, onda de la voz, pasos Notas de voz → Nombres → Llamada → Plan.
- La voz de la otra persona lleva el color de su tema.
- Escribir para alguien que no conoce Botella: cada frase dice quién hace qué.
- Dejar que la botella cambie de estilo según el momento.
- Respetar "reducir movimiento".

### No hacer
- Etiquetas en MAYÚSCULAS, texto en color, pesos mayores a 500.
- Más de 3 decisiones visibles por pantalla.
- Fotos de personas, distrito, nombre antes de que los dos lo compartan.
- Sombras negras puras, halos de neón, esferas brillantes, degradados pastel (premium ya los quitó: que no vuelvan).
- Mencionar horas de espera o "N personas más": la botella sigue llegando hasta que alguien responde.
- Poner precios sin tachar: todo es gratis por ahora (precio tachado + "Gratis").

## 9. Responsive
App de 320 a 480 px de ancho; en escritorio queda centrada. Las pantallas bajas (menos de 700 px) reducen el padding (`--pad` 20 px), el mic y el Reel. En el iPhone SE: el mic de "¿Qué quieres que te respondan?" queda debajo del borde, y la hoja "Cuenta" no deja ver su título.

## 9b. Pulido 2 (10/12/2026)
- **Una pregunta por pantalla:** pregunta grande arriba tras `--aire`, campo grande y botón siempre abajo. En el 13 mini ya no flota a media pantalla.
- **Perfil:** fichas de tema de 28 px de alto con más aire (12 px a los lados, punto de 8 px, texto en `--fg`). Accesos: Mis botellas y Muelle lado a lado y Tu presentación a lo ancho (ya no se corta "presenta-ción").
- **Contraste:** hora del chat en `--fg-2` sin opacidad, etiqueta del mes sin opacidad, regalos bloqueados de la Bitácora con el dibujo apagado y el texto en `--fg-2`/`--fg-3` (antes toda la tarjeta al 62 %). Botón principal desactivado: vidrio `--line-2` con texto `--fg-2` (antes turquesa al 40 %). El precio tachado sigue en `--fg-2` con "Gratis".
- **Toques de 44 px:** `.chip` y `.chip.sm` (Proponer, Opinión), "Ya tengo cuenta", el campo del distrito y "Tu perfil" del Mar.
- **Barra de abajo:** nombres en `--fs-s` (13 px).

## 9c. La voz primero (31/12/2026)
- **Un solo motor de voz** (`playP`, `stopAudio`, `prime` en `app.js`): suena una nota a la vez, la siguiente que no escuchaste sigue sola en el chat y, al salir de una pantalla, se calla. Nunca se finge el sonido. Al soltar para abrir una botella, la voz arranca sola.
- **Un solo grabador** (`recorder`): pide permiso, recién después corre el tiempo, y el micrófono se apaga al salir, al pasar a segundo plano o al llegar al límite. Lo grabado se guarda como borrador (`setDraft`) y solo se borra cuando el envío salió bien. Nada se manda sin que la persona lo decida.
- **Onda propia:** la forma sale del volumen real de tu voz, al grabar y en la nota enviada.
- **`voiceDock`:** la barra para responder del chat, igual en la demo y en el modo real: grabar, escuchar, Enviar o Grabar otra vez.
- **Tres sonidos, no más:** abrir, lanzar y te respondieron. Se apagan en Ajustes, "Sonidos".
- **Llamada:** dos ondas, la tuya y la de la otra persona, con su color de tema. En el modo real siguen el volumen de verdad.
- **Mis botellas:** primero las que tienen voces por escuchar. "Responder" aparece después de escuchar. **Muelle:** "Conseguir" se ve sin bajar desde 320 × 568; los movimientos se ven de a 3 con "Ver todos". **Lanzar:** la nota lista, a quién le llega en una fila y el deslizador.
- **Arranque:** la bienvenida se pinta desde `index.html` (`#pre`), sin esperar a la letra ni al JavaScript. `3d/mar.js` solo se carga si una pantalla lo pide; hoy ninguna lo pide.

## 10. Guía para agentes
- Usa los tokens de `:root`. No escribas un `rgba` nuevo: elige `--fg-2`, `--fg-3`, `--s1`, `--line`, `--line-2` o un tono base con una opacidad de la lista (`rgb(var(--cream) / .12)`).
- Todo el estilo está en `botella.css`. Cada selector aparece una sola vez: edítalo ahí, no agregues otra regla igual más abajo.
- Usa las escalas de `:root`: `--fs-*` para letra, `--r-*` para radios, `--sh-*` para sombras, múltiplos de 4 para espacio.
- Botón principal: uno por pantalla (`btn-a`, o `rbtn` crema en el Mar).
- Titulares: Geist 500 + 300, máximo 500, sin color.
- Texto de al menos 13 px y contraste de al menos 4.5:1; toques de al menos 44 px.
