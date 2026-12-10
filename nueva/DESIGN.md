# Botella elegante · Lenguaje de diseño (cómo es HOY)

> Actualizado con /map-design (design-superpowers), modo L1 "enriquecer", el 10/12/2026.
> Fuente: el CSS que carga `nueva/index.html` en este orden: `app.css` → `estilos.css` → `mejoras.css` → `premium.css` → `agencia.css` → `motion.css` → `entrada.css`, más los estilos que escribe `app.js`. Se midió también el estilo calculado en el navegador (iPhone SE y 13 mini).
> La dirección visual activa es la **3 · Vidrio nocturno** (`data-dir="3"`, por defecto). Las direcciones 2, 4 y 5 de `estilos.css` siguen en el archivo, pero nadie las ve si no usa `?estilo=N`.
> Las marcas **⚠ choque** señalan valores que se pisan entre capas. Son la lista de trabajo del paso 3 (juntar las capas en una sola hoja).
> La revisión que acompaña este documento está en `/mnt/project-files/botella/revision-al-dia/informe.md`.

## 1. Tema visual
**Nocturna, íntima, cinematográfica, precisa: una voz que llega por el mar.**
Todo pasa de noche frente al mar. Detrás de cada pantalla está el mismo mar (foto real con grano, `premium.css`). Los momentos grandes (bienvenida, abrir, lanzada, te respondieron) usan fotos vivas a pantalla completa: la imagen está quieta y solo se animan las luces (olas que brillan, estrellas, luna). El resto de la app es vidrio oscuro sobre ese mar, con letra Geist y mucho aire.
La botella se dibuja distinto según el momento (foto, vidrio con la onda de voz adentro, botella acostada del Muelle, dibujo pequeño de las listas). **Es una decisión del dueño: no se unifica.**

## 2. Color

### Noche (neutros)
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#05121F` | Fondo de todo |
| `--bg-2` | `#0A1B2B` | Superficie elevada (hoja, tarjeta) |
| `--s1` | `rgba(244,239,231,.05)` | Superficie plana (filas de conversación) |
| `--s2` | `#0C1E2F` | Superficie sólida (tarjeta del mes) |
| `--fg` | `#F4EFE7` | Texto principal |
| `--fg-2` | `rgba(244,239,231,.62)` | Texto secundario (≈ 6.8:1) |
| `--fg-3` | `rgba(244,239,231,.56)` | Texto terciario (≈ 5:1). Ya pasa AA (antes era .40) |
| `--line` / `--line-2` | `rgba(244,239,231,.09)` / `.18` | Divisores / bordes de chips |
| Placeholder | `rgba(244,239,231,.24)` | ⚠ ≈ 2:1, se lee muy poco |

### Marca
| Token | Valor | Uso |
|---|---|---|
| `--a` | `#7FD8C9` | Turquesa: botón principal, micrófono de la barra, "Gratis", estado vivo |
| `--on-a` | `#04121C` | Texto sobre turquesa (11:1) |
| `--a-soft` | `rgba(127,216,201,.14)` | Fondo de estado activo |
| Crema (botón) | `#F4EFE7` sólido | Botón **Escuchar** del Mar y opción elegida (chip o idea). Ya no es "el papel de la voz" |
| `--paper` | `#F3E6C8` | Solo queda en Lecturas y en la tarjeta "Así funciona". ⚠ En el chat se quitó (premium: "sin crema") |
| `--ink` / `--ink-2` | `#2A2016` / `rgba(42,32,22,.6)` | Texto sobre crema |
| `--warm` | `#FFE7B0` | Luz del faro, Muelle, dorada |
| `--danger` | `#FF7B7E` (`#FF8E9E` en errores de formulario) | ⚠ dos rojos para lo mismo |

### Color de tema (12, en `app.js` → `TC`)
Música `#FF70A9` · Cine `#8E8CFF` · Libros `#9FE3B0` · Comida `#FF9F7A` · Viajes `#7CC8FF` · La ciudad `#FFB061` · Fútbol `#9BE38B` · Arte `#F59BD5` · Tecnología `#7FD8C9` · Filosofía `#C7B8FF` · Amor `#FF8E9E` · Trabajo `#A9BCCB`.
Se usan en el vidrio de la botella, en el punto de cada etiqueta, en las ondas de la conversación (premium: la voz de la otra persona lleva el color de su tema) y en las fichas de Temas.
**Vidrios especiales** (colores que ningún tema usa): llega lejos `#00E1FF`, dorada `#FFC24B`, de regalo `#E4ECF4`.
⚠ Tecnología usa el mismo turquesa que la marca (`#7FD8C9`), así que una botella de Tecnología parece "la acción".

### Cuántos colores hay de verdad
En las 7 hojas activas hay **188 colores distintos** escritos a mano (55 hex y 133 `rgba`), más 68 atributos `style=` en `app.js`. La mayoría son el mismo crema o la misma noche con otra opacidad (`.04`, `.05`, `.06`, `.08`, `.085`, `.09`, `.1`, `.12`, `.14`…). `#000` aparece 17 veces en sombras, aunque la regla dice que las sombras van teñidas de noche.

## 3. Letra
**Familia:** Geist 300 / 400 / 500 (Google Fonts). Geist Mono se descarga, pero solo la usa la dirección 5, que nadie ve: ⚠ es una carga de letra que sobra.
**Regla de titulares:** dos tonos por peso (500 y luego 300), nunca en color. `agencia.css` fija que nada pase de 500.
**Tracking:** −0.035em en titulares (premium), −0.01em en el cuerpo, +0.01em en la etiqueta de la barra.

| Rol | Tamaño real (medido) | Peso | Dónde |
|---|---|---|---|
| Momento | 39–56 px (`clamp`) y números de 72–88 px | 500 / 300 | "Te respondieron.", "Va en camino.", racha |
| Título de pantalla | 27.75 px (Perfil), 31.5 px (Lanzar), 32.25 px (Mis botellas, Muelle, Temas) | 500 | ⚠ tres tamaños para el mismo rol |
| Pregunta de registro | 26–30 px (`--t4`) | 500 | Cuenta, Entrar |
| Título de sección o de hoja | 22 px | 500 | "Las que mandaste", hojas |
| Botón | 17 px | 500 | `.btn` |
| Cuerpo | 15 px | 400 | `.sub`, filas |
| Pregunta en una fila | 17 px | 400 | Conversaciones (`.cq`) |
| Leyenda | 13 px | 400 | `.cap`, metadatos |
| Precio tachado | 12 px | 400 | Muelle. ⚠ bajo el mínimo de 13 px que fija `mejoras.css` |
| Nombre en la barra | 11 px | 400–500 | ⚠ `agencia.css` lo baja a 11 px; `mejoras.css` dice "mínimo 13 px" |

**Cuántos tamaños hay de verdad:** **41 valores de `font-size`** distintos en las hojas activas: 25 en píxeles (3.4, 3.6, 11, 12, 12.5, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 25, 26, 28, 30, 44, 48, 56, 72, 84 y 88), 11 `clamp()` y 5 variables (`--t1` a `--t5`). Las variables cubren menos de la cuarta parte de los usos. La escala objetivo del 26/11 (6 pasos) **no se aplicó**.
⚠ Los tokens de `:root` ya no coinciden con lo que decía este documento: hoy `--t4` es `clamp(26px,7.4vw,30px)` y `--t5` es `clamp(34px,10.4vw,44px)`.

## 4. Espacio, radios y profundidad

### Espacio
Base de 4 px (`.mt1` 8, `.mt2` 16, `.mt3` 24, `.mt4` 36). Margen lateral `--pad` 24 px (20 px en pantallas bajas). Columna máxima de 480 px.
En la práctica hay **36 valores distintos** de `gap`, `margin` y `padding`. Los más usados son 8, 10, 6, 14, 12, 4, 16 y 18 px: 6, 10, 14 y 18 no están en la base de 4.

### Radios
Tokens: `--r-s` 12 px · `--r-m` 20 px · `--r` 22 px · redondo 999 px / 50%.
En las hojas activas hay **26 valores de `border-radius` distintos** (2, 3, 4, 5, 7, 8, 9, 12, 13, 14, 16, 18, 20, 24, 26 y 28 px, más 999 px, 50% y radios de cuatro esquinas, como las burbujas del chat `22 22 22 8`). El objetivo de 3 radios del 26/11 **no se cumplió**.
⚠ `premium.css` aplica `border-radius:12px` a **todo** lo que recibe foco (`:focus-visible`). Por eso el campo de texto del registro, que es una línea sin caja, se ve como una caja redondeada con el texto pegado al borde.

### Profundidad
| Nivel | Valor de hoy | Uso |
|---|---|---|
| 0 | Foto del mar + `--bg` | Fondo |
| 1 | `rgba(244,239,231,.05)` plano, o vidrio `linear-gradient(180deg,rgba(244,239,231,.085),rgba(244,239,231,.03))` con brillo arriba (dir 3) | Filas, tarjetas, ideas |
| 2 | `--bg-2` + `0 24px 48px -24px rgba(2,10,20,.85)` | Hoja, papel |
| Botón | Brillo interior arriba + `0 10px 24px -12px rgba(0,0,0,.8)` | `.btn-a`, Escuchar |
| Cápsula | `backdrop-filter: blur(22px) saturate(1.3)` | Barra de abajo |

**Cuántas sombras hay de verdad:** **93 `box-shadow` distintas** en las hojas activas. ⚠ Las sombras negras (`rgba(0,0,0,.8)` y `.9`) volvieron con `premium.css`.

## 5. Componentes
| Componente | Nivel | Para qué | Variantes de hoy | ⚠ Se define en |
|---|---|---|---|---|
| Botón `.btn` | Primitivo | Acción | `btn-a` turquesa sólido · crema (`rbtn`, Escuchar) · `btn-2` vidrio · `btn-q` solo texto · `danger` | `btn-a` en app + estilos (degradado) + premium (vuelve a sólido). Gana premium |
| Botón de icono `.ib` | Primitivo | Atrás, cerrar | 44 × 44, vidrio | app |
| Chip | Primitivo | Elegir | `sm` 44 px · ficha de tema `tcard` (72 px, color del tema) · elegido = crema | app + mejoras. En Proponer miden 40 px |
| Campo de una pregunta `.cin` | Primitivo | Registro, Entrar, Olvidé | Línea abajo, 24 px fino. Error en rosa | app (el foco de premium lo rompe) |
| Interruptor `.tog` | Primitivo | Avisos, Modo pausa | — | app |
| Marca de voz `.vmark` | Primitivo | Tu avatar (barras con tus 3 colores) | normal · `big` | app + premium |
| Etiqueta de tema | Primitivo | Punto de color + tema · tipo | dorada | app |
| Odómetro `.odo` | Primitivo | Números que ruedan | — | motion |
| Reproductor `.player` | Componente | Una nota de voz | en el chat lleva el color del tema de la otra persona; la tuya, vidrio | app + mejoras + premium (`.chat .msg.them` en las 3) |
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

**Estados que faltan:** el foco del campo de texto (sale una caja), carga en las listas (solo existe `#cargando`), error de red en la elegante (la pixel sí tiene "Te quedaste sin internet") y estado vacío de Conversaciones.

## 6. Movimiento (`motion.css`, `entrada.css` y `app.js`)
- **Curvas:** salida `--in` `cubic-bezier(.16,1,.3,1)` (la principal) · entrada `--out` `(.7,0,.84,0)` · movimiento `--move` `(.65,0,.35,1)` · rebote `(.34,1.56,.64,1)`. Hay **8 curvas** y **47 duraciones** distintas.
- **Duraciones:** toques de 100 a 150 ms; transiciones de 150 a 300 ms (entrar a una pantalla, 320 ms; salir, 180 ms); momentos de 600 a 900 ms (odómetro 900 ms, cascada de la bienvenida 600 ms).
- **Patrones:** números que ruedan; cascada en listas y en la bienvenida; elemento compartido (View Transitions) de la fila al chat; la pregunta del registro entra desde el lado hacia donde vas; un campo que falta se sacude; el tema elegido se aplasta y rebota; la hoja sigue al dedo; el botón de reproducir gira al cambiar; el punto de "nueva conversación" salta; la botella toma impulso antes de abrirse.
- **Bucles:** marca de voz (1.8 s), balanceo de las botellas del Mar (3.6 a 4.6 s), luces de la foto viva. El 3D no se pausa cuando la app queda en segundo plano.
- Todo se apaga con "reducir movimiento" (las reglas están repartidas en varias hojas).

## 7. Choques entre capas (para el paso 3)
| Qué | Capas | Qué pasa hoy |
|---|---|---|
| `.tabs` (barra de abajo) | app, mejoras, estilos dir 3, agencia | Cápsula de vidrio de mejoras + degradado de estilos encima + ancho de agencia. Nadie ve el blur de mejoras como se diseñó |
| `.tab` (etiqueta) | app 12 px, mejoras 13 px en fila, agencia 11 px en columna | Gana 11 px. Contradice "letra mínima 13 px" |
| `.btn-a` | app sólido, estilos degradado con halo, premium sólido con sombra negra | Gana premium. El degradado de estilos sobra |
| `.title` | app (`--t4`), premium (más apretado y más grande), agencia (peso 500) | El tamaño cambia según la pantalla: 27.75, 31.5 y 32.25 px |
| `.sub` | app, premium (15 px), entrada (animación) | Bien, pero en 3 hojas |
| `.chat .msg.them` | app (crema), mejoras (sin burbuja), premium (burbuja del color del tema) | Tres ideas distintas del mismo mensaje. Gana premium |
| `.month .mrow span` | app 12 px, mejoras 13 px, premium `!important` | Hace falta `!important` para ganar |
| `:focus-visible` | premium, global con `border-radius:12px` | Rompe el campo del registro y cambia el radio de cualquier cosa enfocada |
| `.field`, `.tabs`, `.mic` y 62 más | Repetidos dentro de `app.css` | 65 selectores se escriben 2 o más veces en la misma hoja |
| En total | — | **111 selectores** se definen en 2 o más hojas, y **10** en 3 o más |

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

## 10. Guía para agentes
- Usa los tokens de `:root`. No escribas un `rgba` nuevo de crema o de noche: elige `--fg-2`, `--fg-3`, `--s1`, `--line` o `--line-2`.
- Antes de tocar un componente, busca su selector en las 7 hojas: lo más probable es que ya esté definido en 2 o 3.
- Botón principal: uno por pantalla (`btn-a`, o `rbtn` crema en el Mar).
- Titulares: Geist 500 + 300, máximo 500, sin color.
- Texto de al menos 13 px y contraste de al menos 4.5:1; toques de al menos 44 px.
