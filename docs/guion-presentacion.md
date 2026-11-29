# Guion de Presentación (5 minutos + 2 de preguntas) · Grupo 5 · Ventas

**Versión del 26 de noviembre** (la que se mandó al grupo). Puede ir cambiando.

**Idea central:** *"Esto es lo que dicen nuestros specs, y aquí lo ven funcionando."* No es una venta: hay que mostrar que el MVP funciona, cumple los objetivos y no es genérico.

**Duración:** 5 minutos de presentación + 2 minutos de preguntas. Presenta alguien al azar, así que los seis tenemos que saberlo.

| Tiempo | Parte | Qué cubre |
|---|---|---|
| 0:00 – 0:30 | Para quién y qué problema | Rúbrica 3: cliente y usuarios |
| 0:30 – 1:00 | Usuarios y roles | Rúbrica 5: página principal y menús |
| 1:00 – 2:50 | Demo: cada paso es una historia | Rúbrica 2: funcional y no genérico |
| 2:50 – 3:30 | Datos (MER) | Rúbrica 2 y 4 |
| 3:30 – 4:10 | Riesgos y sesgos | Rúbrica 5 |
| 4:10 – 4:35 | Método de análisis y escalabilidad | Panel y crecimiento |
| 4:35 – 5:00 | Cómo lo desarrollamos (SDD) | Rúbrica 6 |

## 0:00 – 0:30 · Para quién y qué problema

> "Somos el Grupo 5 y nos tocó el módulo de Ventas. Lo pensamos para **Distribuidora Biobío**, una pyme que vende materiales de construcción a constructoras, colegios y ferreterías. Hoy cotiza con planillas y correos. Por eso **pierde ventas sin saber por qué**, **cada vendedor da el descuento que quiere** y a veces **le vende a clientes sin crédito**. Nuestro spec describe ese problema y cómo lo resolvemos, y eso es lo que les vamos a mostrar funcionando."

Frase clave: **cotizar rápido, controlar crédito y descuentos, aprender de lo que se pierde.**

## 0:30 – 1:00 · Usuarios y roles

> "El sistema tiene dos usuarios con cuenta. El **vendedor** crea clientes y cotizaciones, pero solo cambia sus propios pedidos. La **jefa de ventas** aprueba descuentos sobre 10 %, decide el crédito, ve el margen y maneja las cuentas. Finanzas y Gerencia quedan fuera del MVP. Cada permiso se revisa en la pantalla y también por dentro del sistema, para que nadie se lo salte."

Frase clave: **dos roles, cada uno ve y hace solo lo que le toca.**

## 1:00 – 2:50 · Demo en vivo (cada paso es una historia de usuario)

1. **Entrar como Camila** (`camila@biobio.cl` / `Venta2026`) · **US-15**: "Es un inicio de sesión real. Si alguien se equivoca 5 veces, la cuenta se bloquea 15 minutos." (10 s)
2. **Panel de inicio** · **US-20**: "La saluda por su nombre y le muestra sus pendientes de hoy. Cada pendiente se abre con un clic." (15 s)
3. **Nueva cotización** · **US-02 y US-04**: elegir un cliente, 2 productos y poner **15 % de descuento** en uno. "Los precios salen de la lista, el IVA y el total se calculan solos, el vendedor ya dice Camila y, como el descuento pasa el 10 %, pide un motivo." Guardar. (35 s)
4. **Pedido de Diego** · **US-16**: "Camila lo puede ver, pero dice *solo lectura*: no lo puede cambiar." (10 s)
5. **Cerrar sesión y entrar como Andrea, la jefa** (`jefa@biobio.cl` / `Jefa2026`) · **US-04, US-12 y US-03**: abrir *Aprobar descuento*. "Si lo rechaza, tiene que escribir por qué." Aprobar con un comentario. Mostrar el **margen** (solo ella lo ve) y el **historial de estados** con quién hizo cada cambio. "Si el pedido pasara el crédito del cliente, no se podría confirmar." (35 s)
6. **Equipo** · **US-17**: "La jefa crea cuentas y las desactiva cuando alguien se va. No se borran, para no perder sus ventas." (15 s)

Cierre del bloque: *"Esto no es la plantilla con otro nombre: roles, crédito, aprobaciones, IVA, RUT, historial y panel de pendientes son propios del módulo de ventas."*

## 2:50 – 3:30 · Datos (mostrar `docs/mer.png`)

> "Al centro está el **pedido de venta** con sus líneas, conectado a clientes, productos y lista de precios. Todo lo que vieron en la demo está en el MER. Agregamos **4 tablas propias**: **motivos de pérdida**, **aprobaciones de descuento**, **historial de estados** y **usuarios**. Cada tabla y cada columna está justificada en el data-model. Y el modelo ya deja la conexión con Inventario, RR.HH., Logística y Finanzas."

Frase clave: **el pedido al centro, más 4 tablas nuestras, cada una con su porqué.**

## 3:30 – 4:10 · Riesgos y sesgos

> "Las contraseñas no se guardan como texto: se guardan revueltas con un código distinto por persona. Hay bloqueo por intentos fallidos y la sesión se cierra a los 30 minutos sin uso. Del vendedor guardamos solo lo necesario, sin RUT ni dirección."

> "Y el diseño evita dos sesgos del curso. **Sesgo de supervivencia**: si solo guardamos lo que se vendió, nunca sabemos por qué perdemos; por eso el motivo de pérdida es obligatorio. **Suboptimización**: un vendedor que solo busca vender más puede regalar el margen; por eso los descuentos grandes los aprueba la jefa."

Frase clave: **contraseñas revueltas, pocos datos y dos sesgos que el diseño evita.**

## 4:10 – 4:35 · Método de análisis y escalabilidad

> "El **panel** es nuestro método de análisis: ventas del mes, tasa de conversión, margen, mejores clientes y un pronóstico con una recta de tendencia y el promedio de los últimos 3 meses. Hoy todo vive en el navegador; para una empresa real se necesita un servidor con base de datos, y el MER ya está separado en tablas para eso."

Frase clave: **el panel es nuestro método de análisis; para crecer hace falta un servidor.**

## 4:35 – 5:00 · Cómo lo desarrollamos (SDD)

> "Trabajamos con Spec Driven Development: primero escribimos el spec, el plan, el data-model y las tareas, y después la IA hizo el código. Por eso se puede rehacer desde cero con la carpeta de specs. Cada historia tuvo un responsable y un pull request revisado por otro compañero, y tenemos **162 pruebas automáticas**. Gracias, quedamos atentos a sus preguntas."

Frase clave: **primero los specs, después el código.**

## Antes del lunes

1. Unir el **PR #39** a main.
2. Revisar que los specs describan **todo** lo que se muestra en la demo.
3. **No tocar el código a mano.**
4. Agregar el **anexo de uso de IA** (modelos, objetivo, fecha y prompts).
5. Cada uno corre main en su computador y hace la demo una vez.

## El día de la presentación

- Abrir la app desde **main** con `npm run dev` (el link publicado queda de respaldo).
- Entrar como jefa, apretar **Cargar datos de demostración**, cerrar sesión.
- Tener `docs/mer.png` abierto en otra pestaña.

**Si algo falla:**

- No entra la contraseña: revisar la **V mayúscula** en `Venta2026`.
- No hay datos: entrar como jefa y **cargar los datos de demostración**.
- Falta tiempo: **saltar el paso 6** (Equipo) y decirlo en una frase.

## Preguntas probables (2 minutos)

| Pregunta | Respuesta corta |
|---|---|
| ¿Quién es el cliente y quién el usuario? | El cliente es la empresa (Distribuidora Biobío). Los usuarios son los vendedores y la jefa de ventas. |
| ¿Por qué solo dos roles? | Son los que usan el módulo todos los días. Finanzas y Gerencia quedan para después. |
| ¿Cómo evitan que un vendedor se salte un permiso? | La regla está en la pantalla y también donde se guardan los datos; las pruebas revisan las dos. |
| ¿Cómo guardan las contraseñas? | Revueltas (hash SHA-256) con un código distinto por persona (sal). En producción, bcrypt o Argon2 en un servidor. |
| ¿Por qué desactivar y no borrar? | Para no perder de quién era cada pedido. |
| ¿Cómo se calcula el IVA? | 19 % sobre el neto: (subtotal − descuento) × 0,19. |
| ¿Qué es el crédito usado? | La suma de pedidos confirmados y despachados que aún no se facturan. |
| ¿Cómo funciona el pronóstico? | Recta de mínimos cuadrados sobre los meses cerrados, más el promedio de los últimos 3 meses. |
| ¿Qué hizo la IA y qué hicieron ustedes? | Nosotros definimos el problema, las reglas y las historias; la IA escribió el código desde esos specs; nosotros revisamos y probamos. |
| Si rehacemos el sistema desde los specs, ¿saldría igual? | Sí, esa es la idea de SDD: todo lo que mostramos está escrito en `specs/002-modulo-ventas` (spec, data-model y tareas). |
| ¿En qué se diferencia del template? | Login con roles, aprobaciones de descuento, control de crédito, RUT, historial de estados, motivos de pérdida, panel de pendientes y pantalla Equipo. |
| ¿Qué pasa si se borran los datos del navegador? | Se pierden; por eso se puede exportar e importar. En una versión real estarían en un servidor. |
