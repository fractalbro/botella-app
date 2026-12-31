# Botella · Pixel 16-bit (modo claro) · cómo es HOY

> Actualizado con /map-design (design-superpowers), modo L1 "enriquecer", el 10/12/2026.
> Fuente: **una sola hoja, `pixel/pixel.css`** (paso 3, 10/12/2026), más los atributos `style=` que escribe el JavaScript. Antes eran el `<style>` de `index.html` (630 líneas) y `agencia.css`, `motion.css`, `entrada.css` e `interaccion.css`; se unieron en ese orden, sin selectores repetidos. El estilo calculado en el navegador quedó igual en todas las pantallas (iPhone SE, 13 mini y 340 px de ancho).
> Las marcas **⚠** señalan deudas que siguen abiertas.
> La revisión que acompaña este documento está en `/mnt/project-files/botella/revision-al-dia/informe.md`.

Proyecto aparte de Botella, con otra interfaz. No reemplaza a `nueva/`.
Estilo: **RPG de 16 bits con el orden de una app moderna.** El pixel va donde suma (botellas, isla, botones de consola, etiquetas cortas) y todo lo que se lee va en una letra limpia.

## 1. Tema visual
**Juguetona, serena, nítida, de consola: una isla de SNES con voces adentro.**
Fondo crema con una trama de puntos. La Playa es una isla isométrica donde flotan botellas de 12 × 19 pixeles con un "!" en las que no escuchaste. Los bloques tienen borde de tinta, bisel de pantalla CRT y una sombra sólida, sin desenfoques.

## 2. Color

### Base
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#FAF6EE` | Fondo, con puntos `rgba(24,20,37,.07)` cada 12 px |
| `--paper` | `#FFFFFF` | Tarjetas, barra de abajo |
| `--btn` | `#F7EFDF` | Botón secundario |
| `--ink` | `#181425` | Bordes, sombras y texto principal |
| `--ink-2` | `#4A4458` | Texto secundario (antes `#5A5468`) |
| `--ink-3` | `#6B6578` | Metadatos y nombres de la barra (antes `#8C8698`) |
| `--line` | `#E7DFCF` | Separadores |
| `--bevel` | `#C3B091` | Bisel oscuro del botón crema |
| `--sea` | `#368DDB` | Marca, botón central Lanzar y botón principal azul |
| `--sand` | `#F2DDB0` | Arena |
| Error | `#D63434` | Avisos de error |

### Color de tema (12 temas + 2 vidrios, en `CAT`)
**Cambio grande desde el 27/11:** la botella ya no es una de cinco "categorías" (roja, azul, morada, verde, amarilla). Ahora **cada tema tiene su color**, como en la elegante. Los nombres viejos solo se leen para lo guardado (`OLD`).
Cada tema tiene `c` vidrio · `k` borde o sombra · `h` brillo · `on` texto sobre `c`, y a veces `t`, más oscuro. **Fondo con texto encima: siempre `--cb` (`t` o `c`) con `--ob`**, que da 4.5:1 en los 12 temas. Arte, Filosofía y Trabajo ganaron su `t` (`#A443A6`, `#7D5CC8`, `#55748E`).

| Tema | `c` | `k` | `h` | Texto encima |
|---|---|---|---|---|
| Música | `#E8458B` | `#9E1F5C` | `#FF9CC6` | blanco |
| Cine | `#6C63E0` | `#3E3699` | `#B9B4FF` | blanco |
| Libros | `#2FA36B` | `#1B6E47` | `#9BEBC0` | blanco |
| Comida | `#FF7A45` | `#B5461E` | `#FFC2A0` | tinta |
| Viajar | `#2F8FE0` | `#1B5C9E` | `#A3D8FF` | blanco |
| La ciudad | `#F08A24` | `#A9570C` | `#FFD2A0` | tinta |
| Fútbol | `#5BBF3A` | `#347A1F` | `#BDF0A3` | tinta |
| Arte | `#C75AC9` | `#7E2E80` | `#F3B5F2` | blanco |
| Tecnología | `#1FB5A5` | `#12766C` | `#9CF0E4` | tinta |
| Filosofía | `#8A6BD1` | `#553C8F` | `#D2C3FF` | blanco |
| Amor | `#E03B3B` | `#9E2133` | `#FF9A8F` | blanco |
| Trabajo | `#5F7F9A` | `#3B5469` | `#BFD3E3` | blanco |
| **Dorada** | `#FFC93C` | `#C7891A` | `#FFF1A6` | tinta |
| **Vidrio** (tipos sin tema) | `#9AA8B8` | `#5E6B7A` | `#E6ECF2` | tinta |

Contorno de 1 pixel `#181425`, corcho `#D69A5A`/`#94602F` y papel `#F6EBD0`/`#D9C49A` en todas las botellas.
⚠ El rojo de Amor (`#E03B3B`) es casi el rojo de error (`#D63434`).
⚠ Viajar (`#2F8FE0`) y la marca `--sea` (`#368DDB`) son casi el mismo azul.

### Cuántos colores hay de verdad
**49 colores distintos** en el CSS (43 hex y 6 `rgba`) y **118 hex distintos** en todo `index.html`, contando las paletas de los sprites. Es poco para una app de este tamaño: la paleta pixel es el sistema más ordenado del proyecto.

## 3. Letra
| Rol | Fuente | Tamaño y estilo |
|---|---|---|
| Logo | Press Start 2P | 15 px, letras que ondulan |
| Etiquetas, botones, HUD, barra | Jersey 10, en `fuentes/` (OFL), un solo peso, `size-adjust:125%`, sin negrita falsa | 13 a 18 px, minúsculas con mayúscula inicial. Pasa a la letra de lectura (`.lg`) si la etiqueta tiene más de 18 letras |
| Números y tiempos | VT323 | 20 a 120 px |
| Lectura | Plus Jakarta Sans 500 a 800 | 12 a 36 px; titulares de 26 a 36 px en 800 y apretados |

Reemplazó a Pixelify Sans (la C se leía como O, la B como G). Press Start 2P, VT323 y Plus Jakarta Sans siguen viniendo de Google, sin frenar el arranque.
**Cuántos tamaños hay de verdad:** **21 valores de `font-size`** (10, 11, 12, 12.5, 13, 14, 15, 16, 20, 22, 24, 26, 28, 30, 32, 36, 80 y 120 px, un `clamp()` y dos `!important`), más los tamaños que fija el JavaScript con `style=`.

## 4. Espacio, radios y profundidad
**Rejilla:** múltiplos de 4. De verdad hay **19 valores de espacio**; los más usados son 12, 8, 16, 4 y 24 px. Los que se salen (6, 10, 14, 2 y 3 px) son pocos.
**Columna:** máximo de 432 px, margen lateral `--pad` 20 px, 120 px de aire abajo para la barra.
**Radios:** ⚠ **ya no son rectos.** Desde la sección "esquinas medio redondeadas" hay `--r-s` 6 px (chips, etiquetas, avisos), `--r-m` 10 px (cajas y botones), `--r-l` 14 px (mic, barra) y 18 px en el botón Lanzar. **14 valores de radio distintos** en total. El documento anterior decía "las esquinas son rectas".
**Profundidad (sin desenfoque):**
| Nivel | Valor | Uso |
|---|---|---|
| Lo que se toca | borde de 3 px + bisel `inset 2px 2px 0 #fff, inset -2px -2px 0 <tono oscuro>` + `4px 4px 0 #181425` | `.push`, botones |
| Al apretar | se mueve 3 px y la sombra baja a `1px 1px 0` | `:active` |
| Información | borde de 2 px + `2px 2px 0` tinta, o sombra suave `3px 3px 0 #C9BDA6` | Bloques dentro de bloques |
**18 `box-shadow` distintas.**

## 5. Componentes
- **Botella (sprite):** 12 × 19 pixeles en SVG con `crispEdges`, siempre a escala entera (24 px en el mar, 36 px en la arena y al elegir).
- **Isla:** bloque isométrico casi cuadrado (335 × 285 en el mini, mínimo 200 px de alto en el SE; 152 px bajo 600 px). Botellas a escala del alto. Insignia "N nuevas" y un solo botón para ampliar.
- **Filtro por color:** solo en Todo el mar. Al volver a la Playa se limpia.
- **Reproductor:** anterior y siguiente sin caja. Antes de oír, Escuchar lleva el color; al terminar, el color pasa a **Responder** con un solo salto.
- **Lista para enviar:** en todas las pantallas se escucha antes de enviar; "Grabar otra vez" al lado o debajo.
- **Barra de consola:** Playa · Botellas · Lanzar (botón central azul que se hunde) · Voces · Perfil. Etiquetas de 12 px en `--ink-3`.
- **Lanzar:** estante de arena con tres botellas (temas), tipo Pregunta / Confesión / Historia (⚠ chips de 36 px), mic cuadrado del color del tema, ideas en cajas punteadas. Grabando: "Te escuchamos", onda de tu voz y cuadrado para terminar, nada más. Lista: "Viaja normal · Cambiar" en una línea.
- **Lanzada:** la cifra real en tinta y "Sigue llegando a más gente hasta que alguien te responda." Sin cifra real no se muestra 0.
- **Llamada:** dos ondas, la suya con su color y la tuya en tinta, con el volumen real (quietas si no hay). Silenciar y Colgar.
- **Muelle:** una caja con separadores, botella de 40 px y "Tienes N" junto al nombre. Lo gratis se dice solo en el precio.
- **Mis botellas:** "Te quedan N hoy", tarjetas de cada botella, "En números", "Cómo conseguir más botellas".
- **Voces:** filas con el camino Voces → Nombres → Llamada → Plan; chat con la voz del otro sobre `--cb` y la tuya en papel con onda tinta.
- **Perfil:** círculo de voz en píxeles (lienzo de 34 px, paleta de temas, trama 4 × 4, 8 cuadros por segundo), presentación, Muelle, "Tu mes", temas, "Lo que nadie ve".
- **Pantallas completas:** bienvenida, primera botella, cuenta (4 pasos), presentación, distrito, temas, entrar, olvidé, normas, hoy, te respondieron, llamada entrante, calma, sin internet, permiso de micrófono, borrar.
- **Ajustes** es una pantalla (en la elegante es una hoja), con interruptores de 56 × 32 px.

## 6. Movimiento
**Pulido 2 (10/12/2026):** curvas y duraciones son variables de `:root` en `pixel.css`.

| Variable | Valor | Para qué |
|---|---|---|
| `--px-step` | `steps(4,end)` | Entrar: tarjetas, pantalla, pregunta del registro, aviso, reproductor, menú "Más" |
| `--px-snap` | `steps(2)` | Interruptores, accesos, iconos de la barra |
| `--spring` | `cubic-bezier(.34,1.56,.64,1)` | Solo los saltos de las botellas (momentos), nunca la interfaz |
| `--d-press` | 50 ms | Botón de consola que se hunde 3 px |
| `--d-tap` | 100 ms | Interruptores, accesos, flecha de "Más" |
| `--d-in` | 240 ms | Entrar (tarjeta, nota de voz, pregunta, aviso, View Transition) |
| `--d-panel` | 400 ms | Reproductor y diapositivas; tope de la interfaz |
| `--d-moment` | 700 ms | Reservado para momentos |

- **Ritmo de consola:** todo lo que es interfaz va a saltos con `steps()`. La onda avanza a 12 cuadros por segundo sin cambiar de forma; el barrido entre pantallas y las partículas, a 15. El aviso y las tarjetas ya no rebotan suave: entran a saltos.
- **Flotar:** las botellas se mecen con un seno (de −3° a 3°, de 4 a 8 px); es el único movimiento suave a propósito.
- **Coreografías con tiempos propios:** saltar (`hop`), lanzar y caer (`drop` 1 s), destapar (`cork`, `popw`, `vap`: el corcho salta a los 560 ms y la voz empieza a los 900), campana (`jolt`) y el marcador que rueda a saltos (`steps(5)`).
- **Cascada:** 50 ms entre tarjetas. **Registro:** la pregunta entra desde el lado hacia donde vas (240 ms, `steps(4)`).
- **Toque:** botones con bisel bajan 3 px en 50 ms; chips 2 px; iconos de la barra bajan 2 px.
- **Cambiar de pestaña:** instantáneo. El barrido de bloques queda para los momentos grandes.
- **Reducir movimiento:** sin animaciones ni View Transitions; cada cosa queda en su estado final.

## 6b. Voz
- **Escuchar** (`voice`, `play`, `stop`, `toggle`): un solo elemento `Audio` para toda la app. Guarda dónde quedó cada voz, se arrastra de lado (6 px) o con flechas, muestra carga a los 150 ms y "No cargó. Toca para reintentar". Nunca avanza sin sonar; el avance simulado existe solo en `?demo` sin archivo.
- **Grabar** (`MIC`, `session`): idle → ask → rec → ready. El tiempo cuenta desde que graba de verdad. Al salir, pasar a otra app, perder el micrófono o llegar al límite, se apaga y lo grabado queda en `DRAFT`. Solo se borra cuando el envío sale bien.
- **La onda** son 30 barras del volumen de esa voz. Solo se mira para dibujar: el audio no se toca.
- **Sonidos** (`snd`): destapar, lanzar y te respondieron. Nunca encima de una voz ni al grabar. Lo demás solo vibra.

## 7. Choques y deudas
| Qué | Qué pasa hoy |
|---|---|
| Selectores repetidos | Resuelto en el paso 3: cada selector aparece una vez en `pixel.css` (los `@media` llevan solo lo que cambia) |
| Radios | La regla era "esquinas rectas"; hoy son de 6, 10 y 14 px |
| Pantallas bajas | Resuelto (pulido 2): la isla de la Playa cede alto (`calc(100svh - 588px)`, o `- 464px` bajo 700 px de alto, mínimo 168 px) y Escuchar y Responder quedan sobre la barra en el SE y en el 13 mini |
| 210 `style=` en el JavaScript | Colores, márgenes y tamaños escritos fuera del CSS |
| "Tu noviembre en Botella" | El mes está escrito a mano (la elegante lo calcula) |

## 7b. Pulido 2 (10/12/2026)
- **Chat:** el compositor es una barra sólida pegada abajo (fondo `--bg`, línea de 2 px arriba y un degradado de 24 px); lo de arriba ya no se asoma por detrás. "Responde con tu voz" es una pista junto al mic, no una caja que parezca campo de texto.
- **Perfil:** Muelle y Mapa de tu voz lado a lado, Tu presentación a lo ancho (ya no se corta la palabra).
- **Toques de 44 px:** chips (filtro, Plan, Proponer, Pregunta/Confesión/Historia), controles de la Playa en lista, "Lanzar"/"Regalar" del Muelle, campos de Entrar y "Ajustes" en Avisos.
- **Contraste:** botón desactivado con texto `--ink-2`; el "+" de las botellas y "Marcar leído" en azul oscuro; la duración de tu nota en el color de texto del tema.
- **Barra:** "Lanzar" a 13 px, como las demás etiquetas.

## 8. Reglas que se mantienen
- El nombre aparece solo cuando los dos deciden compartirlo. El distrito nunca se muestra: se muestra un tema en común.
- La voz nunca se modifica.
- La botella sigue llegando a más gente hasta que alguien responde. No se habla de esperas ni de horas.
- Todo es gratis por ahora: precio tachado + "Gratis".
- No se usa "lacre" (el código traduce los avisos viejos "con lacre" a "de regalo").
- El color es del tema. Los tipos de botella (normal, llega lejos, de regalo) usan el vidrio neutro; la dorada tiene su propio color.

## 9. Responsive
De 320 a 432 px de ancho. Bajo 360 px de ancho, la barra se aprieta (etiquetas de 10 px). Bajo 700 px de alto, la bienvenida esconde una frase y la Playa intenta compactarse. Bajo 600 px de alto, la frase de la botella se corta en 2 líneas.

## 10. Guía para agentes
- El pixel es para dibujos y etiquetas de 1 o 2 palabras. Todo lo que se lee va en Plus Jakarta Sans.
- Lo que se toca lleva bisel y sombra de 4 px; la información, borde de 2 px.
- Medidas en múltiplos de 4. Toques de al menos 44 × 44 px.
- El color viene de `CAT[tema]`: nunca escribas un hex nuevo en un `style=`.
- Todo el CSS está en `pixel.css`. Cada selector aparece una sola vez: edítalo ahí, no agregues otra regla igual más abajo.
