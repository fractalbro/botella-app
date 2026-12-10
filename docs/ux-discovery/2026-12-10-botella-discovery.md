# Botella · Documento de descubrimiento UX (10/12/2026)

**Reemplaza a** `2026-11-26-botella-discovery.md`. **Estado:** borrador para revisar con el dueño.
**Hecho con:** `ux-superpowers:persona-builder`, `jobs-to-be-done`, `user-journey` e `insight-synthesizer`.

**De dónde sale cada cosa** (va entre corchetes al final de cada frase importante):

- **[R]** regla del dueño (ya decidida, no se discute aquí).
- **[P]** prueba real con personas (9/12/2026).
- **[S]** sintético: los 100 usuarios simulados del 26/11 o la revisión de diseño del 10/12 (`revision-al-dia/informe.md`), hecha sin usuarios reales.
- **[H]** hipótesis: la creemos, pero falta probarla.

---

## 0. Qué cambió desde el 26/11 (en una mirada)

| Antes (26/11) | Ahora (10/12) | Fuente |
|---|---|---|
| Producto "de Lima" | Botella es global. Los ejemplos pueden ser de cualquier ciudad | [R] |
| Varias frases para explicar Botella | Una sola: **"Conversa por voz con gente que comparte tus gustos"** | [R] |
| Había que ver una demo antes de crear la cuenta | Todos tienen cuenta y se registran al toque desde la bienvenida. Escuchar un audio primero es opcional | [R] [P] |
| La botella llega a 8 personas (+4 después) | Llega a **12** al lanzarla y **suma personas afines cada hora, sin tope**. **Deja de viajar cuando alguien responde** | [R] |
| Beta sin precios | **Todo es gratis.** Los precios tachados con "Gratis" se quedan | [R] |
| Nombre solo si los dos quieren | Igual: **el nombre solo se ve si los dos lo comparten** | [R] |
| Ni foto ni distrito | **El distrito es privado.** En su lugar se muestra **un tema en común** ("Alguien que ama el cine") | [R] |
| — | **La voz nunca se modifica** (sin filtros ni efectos) | [R] |
| Sin prueba real | Prueba con personas: el inicio se sentía atorado por la demo obligatoria (ya corregido) y **al presentar Botella la gente no la entiende enseguida** | [P] |
| Eventos solo en el teléfono | Plan de medición nuevo y eventos al servidor en las dos versiones: ver `medicion.md` | — |

---

## 1. El problema

- **Problema:** es difícil conocer gente nueva sin pasar primero por la foto. Mucha gente se siente sola y no tiene una forma fácil de empezar a hablar con alguien nuevo sobre algo que le gusta. [S]
- **Quién lo siente:** adultos (18+) de cualquier ciudad que quieren conversar, no necesariamente citas; personas tímidas o cansadas de las apps de fotos. [R] [S]
- **Qué usan hoy:** apps de citas (todo pasa por la cara), redes sociales (mucho mirar, poco conversar), apps anónimas de preguntas (sin conversación de verdad), grupos de chat (solo gente que ya conoces). [S]
- **Por qué no les sirve:** juzgan por la imagen, premian deslizar rápido, no hay conversación real o no hay gente nueva. [S]
- **Lo nuevo que dijo la prueba real:** el problema se entiende, pero **Botella como solución no se entiende a la primera**. Cuando alguien la presenta, la gente pregunta "¿y qué es, una app de citas?, ¿de audios?". [P]

---

## 2. Personas (máximo 3, por prioridad)

Se describen por lo que hacen y sienten, no por su ciudad. Ninguna vive "en Lima": pueden estar en cualquier lugar. [R]

### Persona 1 (primaria) · Andrea, la tímida que quiere hablar
- **Quién es:** alguien que quiere conversar con gente nueva, pero le cuesta empezar y no quiere que la juzguen por su foto. [S]
- **Qué hace hoy:** mira redes sin escribir a nadie; escucha audios largos de amigos. [S]
- **Meta:** decirle algo en voz alta a alguien nuevo que comparte sus gustos, y que le respondan. [S]
- **Cómo quiere sentirse:** escuchada, segura, sin presión. [S]
- **Le frustra:** no saber qué pasa después de lanzar su voz; que la otra persona sepa de más (nombre, barrio). [S] Ahora: su nombre solo se ve si los dos lo comparten y su distrito es privado. [R]
- **Cuándo y dónde:** de noche, en casa, con audífonos, en el teléfono. [S]
- **Frase:** "Quiero hablar con alguien, pero que primero me escuche, no que me mire."

### Persona 2 · Diego, el escéptico
- **Quién es:** alguien que viene de apps de citas y desconfía: cree que "ahí no hay nadie real". [S]
- **Meta:** comprobar rápido que hay gente real y que vale la pena. [S]
- **Le frustra:** cifras que no cuadran o voces que suenan falsas. La revisión del 10/12 encontró números que se contradicen entre pantallas (Perfil, Mis botellas, Mapa): justo la pista que él busca. [S] Como la voz nunca se modifica, lo que escucha es una persona de verdad. [R]
- **Cuándo y dónde:** ratos muertos, rápido, en el teléfono. [S]
- **Frase:** "Muéstrame que hay alguien del otro lado y me quedo."

### Persona 3 · Julio, el que usa pocas apps
- **Quién es:** alguien mayor que usa sobre todo el chat del teléfono y quiere pasar el rato conversando. [S]
- **Meta:** entender qué se toca y conversar sin complicaciones. [S]
- **Le frustra:** no descubrir qué hacer; miedo a que le cobren. Todo es gratis [R], pero palabras como "Tienda" lo asustan. [S]
- **Cuándo y dónde:** de día, con letra grande. [S]
- **Frase:** "Si me explicas en una línea qué es, lo pruebo."

**Prioridad:** cuando haya que elegir, gana Andrea. Lo que la prueba real enseña (entender Botella a la primera) le sirve sobre todo a Julio y a Diego. [P] [H]

---

## 3. Trabajos por hacer (JTBD)

### Trabajo principal
**Cuando** me siento solo o con ganas de hablar, **quiero** decirle algo con mi voz a alguien que ama lo mismo que yo, **para** empezar una conversación de verdad sin depender de mi foto. [S]
- **Funcional:** grabar, lanzar y recibir respuesta de alguien afín.
- **Emocional:** sentirme escuchado, seguro y no juzgado. [S]
- **Social:** tener algo bonito que contar ("conocí a alguien por su voz"). [S]
- **Importancia 9 · Satisfacción hoy 3 · Oportunidad 15.** [S]

### Trabajos secundarios
1. **Entender qué es antes de dar mis datos.** *Cuando alguien me habla de Botella o la abro por primera vez, quiero entender en una frase qué hace, para decidir si me registro.* Importancia 8 · Satisfacción 4 · **Oportunidad 12.** [P] Es el trabajo nuevo de este documento: la prueba real mostró que hoy no se cumple al presentarla.
2. **Responder rápido.** *Cuando me llega una voz, quiero escucharla y responder en segundos, para que la conversación no se enfríe.* Importancia 8 · Satisfacción 6 · Oportunidad 10. [S]
3. **Saber que mi botella sigue viva.** *Cuando lanzo mi voz, quiero saber que le está llegando a más gente afín, para no sentir que hablé al vacío.* Importancia 8 · Satisfacción 5 · Oportunidad 11. [S] La regla nueva lo resuelve: llega a 12 y suma personas afines cada hora hasta que alguien responde. [R]
4. **Invitar sin vergüenza.** *Cuando algo me gusta, quiero pasarle el enlace a un amigo, para tener con quién comentarlo.* Importancia 5 · Satisfacción 5 · Oportunidad 5. [H]

### Mapa del trabajo principal

| Etapa | Qué hace | Qué duele | Oportunidad |
|---|---|---|---|
| Entender | Oye o lee qué es Botella | "¿Es de citas? ¿De audios?" [P] | La frase del dueño + un ejemplo concreto ("Alguien que ama el cine pregunta…") antes de la metáfora del mar [H] |
| Entrar | Crea su cuenta | Antes: demo obligatoria, se sentía atorado [P] (corregido) | Registro al toque desde la bienvenida [R] |
| Prepararse | Elige 3 temas | No sabe cuántos lleva [S] | Contador "Te faltan 2" [S] |
| Hacer | Escucha y responde, o lanza su voz | Nervios de grabar [S] | Grabar, escuchar y deslizar; la voz no se toca [R] |
| Seguir | Espera respuesta | "¿Le llegó a alguien?" [S] | "Ya la recibieron 12 personas que aman la música, y sigue llegando a más" [R] |
| Cerrar | Conversa; comparte el nombre si los dos quieren | Miedo a exponerse [S] | Nombre solo con doble sí; distrito siempre privado; tema en común a la vista [R] |

### Con qué compite

| Solución | Bien | Mal | Costo de cambiar |
|---|---|---|---|
| Apps de citas | Mucha gente | Todo por la foto | Bajo |
| Redes sociales | Ya las usa | Mirar, no conversar | Bajo |
| Apps anónimas de preguntas | Fáciles | Sin conversación ni voz | Bajo |
| Grupos de chat | Confianza | Solo gente conocida | Ninguno |

**Lo más desatendido:** el trabajo principal (15) y, como puerta, **entender Botella a la primera (12)**: si no se entiende, nadie llega al trabajo principal. [P]

---

## 4. Recorrido (versión elegante, `nueva/`)

### Hoy (10/12)

| Momento | Qué hace | Qué siente | Qué duele | Fuente |
|---|---|---|---|---|
| Oír de Botella | Alguien se la presenta o ve el enlace | Curiosidad y duda | **No la entiende enseguida** | [P] |
| Bienvenida | Lee "Conversa por voz con gente que comparte tus gustos" y toca "Crear mi cuenta" (o "Escuchar un audio primero") | Claro | En la revisión se entendió en 3 s, pero sin gente real; la prueba real dice otra cosa al presentarla | [S] [P] |
| Crear cuenta | Nombre, correo, contraseña, temas | Rápido | Antes: demo obligatoria (corregido). Hoy: campo que se ve como caja rota al recibir el foco; el texto dice "tres preguntas" y son cuatro pasos | [P] [S] |
| Primera voz | Abre una botella del Mar y escucha | Curiosidad | "Mantén para abrir" es el único gesto | [S] |
| Lanzar | Graba y desliza al mar | Nervios → alivio | Muchas opciones a la vez en "¿Qué quieres que te respondan?" en pantallas bajas | [S] |
| Esperar | Ve "Va en camino. 12 personas que aman la música ya la recibieron" | Expectativa | Los números de otras pantallas no cuadran | [R] [S] |
| Conversar | Responde con su voz; comparten nombre si los dos quieren | Cercanía | — | [R] |
| Volver | Abre al día siguiente | ¿? | No se sabe: hasta hoy la elegante no medía nada en el servidor | [H] |

### Momentos de la verdad
- **Se juega todo:** entender qué es (antes de la app) y la primera respuesta que recibe. [P] [H]
- **Más dolor:** presentar Botella [P]; esperar sin saber [S] (ya mejorado por la regla de 12 + cada hora [R]).
- **Lo que gusta y hay que cuidar:** la frase de la bienvenida, el Mar con una botella y un botón, "Así funciona", la seguridad dicha en positivo. [S]

### Deseado

| Momento | Qué hace | Qué siente | Qué lo hace posible | Cómo sabremos que funciona |
|---|---|---|---|---|
| Oír de Botella | Escucha una frase y un ejemplo | "Ah, es eso" | La frase del dueño + un ejemplo de tema ("gente que ama el cine te pregunta…") [H] | Más personas pasan de bienvenida a crear cuenta (`bienvenida_elegida` → `cuenta_creada`) |
| Entrar | Crea su cuenta al toque | Fácil | Registro directo, sin demo [R] | `cuenta_creada` en menos de 2 min |
| Primera voz | Escucha una botella de su tema | Curiosidad | Mar con botellas de sus temas | `botella_escuchada` el día 1 |
| Primera respuesta o botella | Responde o lanza | Orgullo | Grabar, escuchar, deslizar; voz sin tocar [R] | **Activación:** primera voz enviada en 24 h |
| Esperar | Ve que su botella llega a 12 y sigue sumando cada hora | Ilusión | La regla de viaje, dicha sin horas exactas [R] | Tiempo a la primera respuesta |
| Conversar | Ida y vuelta de voces | Cercanía | Chat solo de voz; tema en común; nombre con doble sí [R] | **Métrica principal:** conversaciones con 3+ voces |
| Volver | Abre al día siguiente | Ganas | "Te respondieron", días seguidos, pregunta del día | **D1 y D7** |
| Invitar | Pasa el enlace | Orgullo | "Invita a alguien" | `invitacion_compartida` → `cuenta_creada{invitado}` |

### Brechas

| Momento | Hoy | Deseado | Qué cambia | Prioridad |
|---|---|---|---|---|
| Oír de Botella | No se entiende a la primera [P] | Se entiende con frase + ejemplo | Guion de presentación y primera pantalla con un ejemplo concreto [H] | **Alta** |
| Volver | Sin datos | D1 ≥ 35 %, D7 ≥ 20 % | Medir en el servidor (hecho en esta entrega) | **Alta** |
| Esperar | Números que no cuadran [S] | Un solo dato de verdad | Una fuente de cifras | Media |
| Crear cuenta | Campo con foco raro, conteo de pasos [S] | Limpio | Paso 2 del rediseño | Media |

---

## 5. Métricas (resumen; el plan completo está en `medicion.md`)

- **Métrica principal:** conversaciones por semana con al menos 3 voces y las dos personas hablando. Sale de la tabla `messages`, no de eventos.
- **Activación:** % de cuentas nuevas que mandan su primera voz (respuesta o botella) en las primeras 24 h. Meta 75 % (hoy 65 % [S]).
- **Retención:** D1 ≥ 35 %, D7 ≥ 20 %. [H]
- **Invitaciones:** enlaces compartidos por persona activa y cuentas creadas desde un enlace.
- **Entender Botella:** % que pasa de la bienvenida a crear la cuenta. Es la primera señal de la prueba real. [P]
- **Salud:** reportes por 100 conversaciones; % de botellas sin respuesta a las 24 h (interno).

---

## 6. Principios de diseño

1. **Se entiende en una frase.** "Conversa por voz con gente que comparte tus gustos", y luego un ejemplo.
   - *Porque:* la prueba real mostró que no se entiende al presentarla. [P]
   - *Significa:* el ejemplo concreto va antes que la metáfora del mar.
   - *No significa:* explicar botellas, mareas y muelles antes de entrar.
2. **Entrar al toque.** La cuenta primero; la demo es opcional.
   - *Porque:* el inicio se sentía atorado con la demo obligatoria. [P] [R]
   - *No significa:* pantallas extra antes de la cuenta.
3. **Decir qué pasa después.** Cada acción termina diciendo qué viene.
   - *Porque:* esperar sin saber es el dolor más fuerte. [S] La botella llega a 12 y sigue sumando hasta que alguien responde. [R]
   - *No significa:* prometer horas exactas.
4. **La voz primero, la cara nunca, lo privado es privado.** Tema en común, no distrito; nombre solo con doble sí; la voz no se toca. [R]
   - *No significa:* textos que hablen de "ver la cara".
5. **Un verbo por pantalla y palabras de la calle.** Escuchar, responder o lanzar; nada de "Tienda" si todo es gratis. [R] [S]

---

## 7. Supuestos y riesgos

### Ya tienen evidencia
- Registrarse sin demo destraba el inicio. [P]
- La gente se anima a grabar (65 % lanza en la simulación). [S]
- La seguridad se entiende (93 % en la simulación). [S]

### Falta probar
| Supuesto | Cómo probarlo | Si falla |
|---|---|---|
| Una frase + un ejemplo bastan para entender Botella [H] | Prueba de 5 segundos con 5 personas reales; y `bienvenida_elegida` → `cuenta_creada` | Se van antes de registrarse |
| 12 personas + más cada hora bastan para recibir respuesta [H] | Tiempo a la primera respuesta y % sin respuesta a 24 h | Espera sin fin, abandono |
| Días seguidos y "te respondieron" traen de vuelta [H] | D1 y D7 | Volver se queda bajo |
| Invitar funciona aunque el código sea el mismo para todos [H] | `cuenta_creada{invitado}` | No sabremos quién trae gente |
| Moderar voces sin modificarlas escala [H] | Reportes por 100 conversaciones | Baja la seguridad |

### Riesgos
| Riesgo | Probabilidad | Impacto | Qué hacer |
|---|---|---|---|
| La gente no entiende Botella al presentarla [P] | Alta | Alto | Guion de una frase + ejemplo; medir la bienvenida |
| Mar vacío en una ciudad o tema nuevo (ahora es global) [H] | Media | Alto | La botella suma afines cada hora sin tope [R]; botellas de ejemplo |
| Cifras que no cuadran (Diego se va) [S] | Alta | Medio | Una sola fuente de datos de ejemplo |
| Medir mal por nombres distintos en las dos versiones | Media | Medio | Nombres unificados y `version` en cada evento (hecho) |

---

## 8. Límites

- **Técnicos:** PWA estática; Supabase como servidor; dos versiones (elegante `nueva/` y pixel `pixel/`) sobre la misma base. [R]
- **De las personas:** teléfono, a veces audífonos, a veces mala señal; texto legible para Julio. [S]
- **Del negocio:** todo gratis; global; voz sin modificar; nada de datos personales en la medición. [R]
- **Dentro:** conversar por voz por temas; cuentas para todos.
- **Fuera:** fotos, filtros de voz, cobros, mostrar el distrito.

---

## 9. Lo que dicen los estudios

- **Prueba real (9/12) [P]:** 1) el inicio se sentía atorado por obligar a ver la demo antes de crear la cuenta (ya corregido); 2) al presentar Botella, la gente no la entiende enseguida.
- **Revisión de diseño (10/12) [S]:** usabilidad 7/10 elegante y 6.5/10 pixel; 0 bloqueos, 7 problemas mayores. Los que tocan este documento: cifras que no cuadran (Diego), textos que hablan de "ver la cara" (principio 4), "Tienda" aunque todo es gratis (Julio), y los eventos que no llegaban al servidor desde la elegante.
- **Simulación (26/11) [S]:** llegar 81 %, lanzar 65 %, llamada 77 %, volver 19 %, seguridad 93 %.

---

## 10. Siguientes pasos

- [ ] Escribir y probar un guion de una frase + un ejemplo para presentar Botella (5 personas reales, prueba de 5 segundos). [P]
- [ ] Publicar la medición nueva (`medicion.md`) y mirar el panel una semana antes de decidir cambios.
- [ ] Una sola fuente para las cifras de ejemplo (revisión, hallazgo 2).
- [ ] Pasar este documento por `ux-validate` después del paso 2 del rediseño.
