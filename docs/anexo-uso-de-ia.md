# Anexo: uso de inteligencia artificial · Grupo 5 · Módulo de Ventas

La política del curso (taller *Spec Driven Development*) pide que, **fuera de los comandos de SpecKit**, incluyamos los **modelos utilizados, el objetivo, la fecha y los prompts**. Este anexo lo reúne.

## 1. Cómo usamos la IA

Trabajamos con Spec Driven Development: **nosotros** definimos el problema, las reglas, las historias de usuario, el modelo de datos y los criterios de aceptación en `specs/002-modulo-ventas/`. **La IA** escribió código, pruebas y borradores de documentos a partir de esos specs. **Nosotros** revisamos cada cambio, corrimos las pruebas (`npx vitest run`) y lo probamos a mano (`npm run dev`) antes de unirlo por *pull request*.

## 2. Herramientas

| Herramienta | Para qué | Modelo |
|---|---|---|
| OpenCode + comandos de SpecKit (`/speckit.specify`, `/speckit.plan`, `/speckit.tasks`, `/speckit.implement`, `/speckit.analyze`) | Escribir y ordenar spec, plan y tareas; implementar el MVP desde los specs | El que tenía configurado OpenCode en cada computador *(completar)* |
| Claude (Anthropic), con Claude Code y claude.ai | Programar y revisar las iteraciones 2 y 3, redactar documentación y el guion | Claude, de Anthropic *(versión exacta: ver los commits marcados `Co-Authored-By`)* |

Los commits hechos con ayuda de Claude llevan la línea `Co-Authored-By` con el nombre del modelo, así que en el historial de GitHub se puede ver exactamente qué cambio se hizo con IA.

## 3. Registro (fecha, quién, objetivo y prompt)

| Fecha | Quién | Herramienta | Objetivo | Prompt (resumen fiel o texto) |
|---|---|---|---|---|
| 13 – 22 oct | Todo el grupo | OpenCode + SpecKit | Escribir spec, plan, data-model y tareas del módulo de Ventas, e implementar el MVP (US-01 a US-08) | Comandos de SpecKit sobre `specs/002-modulo-ventas` *(cada integrante completa sus prompts fuera de SpecKit, si usó)* |
| 16 nov | Pedro | Claude | Borrador de US-16: permisos por rol revisados dentro de `storage.js` | *(Pedro completa el prompt)* |
| 23 nov | Pedro | Claude | US-16 en el spec (FR-V37 a FR-V41, tareas T079 a T086) y M-01 y M-02 (montos con formato de pesos y líneas bloqueadas, T053 a T055) | *(Pedro completa el prompt)* |
| 23 nov | Sebastián | Claude | Iteración 3: inicio de sesión, permisos por rol, cuentas del equipo, panel de pendientes e historial de estados, a partir de las historias US-15 a US-20 | "Dejar bien hechos y bien detallados los usuarios y roles del MVP, y que la funcionalidad esté correcta" |
| 23 nov | Sebastián | Claude | Revisar el guion de la presentación contra el código y simplificar el lenguaje | "Revisa muy bien el guión y que esté como corresponde. Y que no esté con palabras complejas." |
| 26 nov | Sebastián | Claude | Guion nuevo según el correo de los profesores (demostración del MVP según specs y rúbrica, 5 + 2 minutos) | "Hazme otro documento PDF para mandárselo a mi grupo que sea el guión de nuestra presentación" (con el correo de los profesores adjunto) |
| 29 nov | Sebastián | Claude | Revisar todo el repositorio antes de la presentación y dejar los specs iguales al MVP (sección "Alcance del MVP presentado", tareas fuera de alcance sin casilla, este anexo) | "Antes de este día de presentación, puedes revisar todo nuestro trabajo, por si se nos pasó algo, y dime si falta algo o si ya está lista para presentarlo" |
| *(completar)* | Joaquín, Ezequiel, Antonio, Francisca | *(completar)* | *(completar)* | *(completar)* |

## 4. Qué revisamos nosotros

- Que cada regla del código esté en el spec (requisitos FR-V01 a FR-V45) y viceversa. Lo que no está programado quedó en "Fuera de este MVP" en `spec.md` y `tasks.md`.
- Que todas las pruebas pasen antes de unir a `main` (162 al 29 de noviembre).
- Que los datos de demostración sean ficticios y que las contraseñas no se guarden como texto.
