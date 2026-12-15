---
title: "Agentes de código en la empresa: más código no se tradujo en más entrega"
slug: "agentes-de-codigo-gargalo-revisao"
pillar: "ai"
date: "2026-12-15"
readMinutes: 8
excerpt: "Los agentes de código suben un 30% el volumen de código, pero la entrega no acompaña. El cuello de botella pasó a la revisión, y ahí se mide la ganancia."
tldr: "Los agentes de código son asistentes de IA que escriben, prueban y modifican software a partir de una tarea descrita en lenguaje natural, y en 2026 aumentan el volumen de código sin aumentar, en la misma proporción, el software entregado. Un estudio de Harvard con 718 empresas midió un 30% más de líneas de código y un 23% más de pull requests, sin cambio significativo en tareas completadas, porque el tiempo hasta el merge subió un 49%. La ganancia real depende de medir entrega y estabilidad en lugar de volumen y de rediseñar la revisión de código, que se volvió el recurso escaso."
keywords: ["agentes de código", "productividad de desarrollo con IA", "revisión de código", "métricas DORA", "AI coding agents", "Agentforce Vibes"]
---

**Los agentes de código** se volvieron la herramienta de IA más adoptada dentro de las áreas de tecnología, y la más difícil de justificar en el presupuesto. El desarrollador describe la tarea, el agente lee el repositorio, escribe el cambio, corre las pruebas y abre el pull request. Quien lo usa siente velocidad. El número que llega a la dirección, sin embargo, suele ser el equivocado: líneas de código, cantidad de pull requests, porcentaje de código "escrito por la IA".

Los datos publicados a lo largo de 2026 muestran por qué ese número engaña. El código aumenta. La entrega, no siempre. Entre los dos hay una etapa que casi ningún plan de adopción considera: alguien tiene que leer, entender y aprobar todo lo que el agente produce.

## Qué muestran los datos de 2026 sobre los agentes de código

El estudio más amplio hasta ahora es el working paper ["Artificial Intelligence in the Firm: Bottlenecks in Software Production"](https://fion.ac/jellyfish.pdf), de Fiona Chen y James Stratton, de Harvard, en su versión de agosto de 2026. Los autores cruzaron cerca de 300 millones de eventos de trabajo de 718 empresas, a partir de la telemetría de ingeniería de Jellyfish, y compararon el antes y el después de la adopción de agentes de código. Después de la adopción, las líneas de código subieron un 30%, los commits un 20% y los pull requests un 23%. Las tareas y épicas completadas en Jira, que el estudio usa como medida de software entregado, no tuvieron cambio estadísticamente significativo.

El mismo estudio muestra adónde fue la diferencia. El tiempo entre abrir un pull request y hacer el merge subió un 49% en promedio. La fracción de pull requests que recibe pedidos de cambio casi se duplicó, y los comentarios por pull request subieron un 35%. Es un estudio observacional, no una prueba controlada de una herramienta específica, pero el patrón es claro: el código llegó más rápido a una cola que no creció al mismo ritmo.

Okta publicó en *Communications of the ACM*, en octubre de 2026, [un retrato interno](https://www.okta.com/blog/industry-insights/ai-engineering-productivity-okta-study/) que ayuda a leer esos números. Con GitHub Copilot, en 2024, los pull requests, las líneas de código y el tiempo de ciclo por ingeniero no cambiaron de forma significativa. Con Claude Code, en un análisis preliminar de 2026 con 295 contribuidores del repositorio más grande de la empresa, los pull requests mensuales subieron un 37%, el tiempo de ciclo bajó un 16% y las líneas de código subieron un 90%, impulsadas por código de prueba (+115%). La propia Okta recuerda que más de la mitad del tiempo de los ingenieros se va en comunicación, espera de decisiones y dependencias, procesos e infraestructura, y ningún agente acelera esa parte.

[El informe DORA 2025 de Google](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), con casi 5.000 encuestados, llegó a una conclusión compatible por otro camino: la IA ya mejora el rendimiento de entrega, pero sigue asociada a más inestabilidad, con más cambios que fallan en producción y más retrabajo.

## Por qué más código no se convierte en más entrega

El desarrollo de software es una línea de producción con varias etapas: entender el problema, escribir el cambio, revisar, probar, integrar, desplegar, observar. Los agentes de código aceleran mucho una etapa, la escritura. Cuando solo una etapa se acelera, el trabajo se acumula en la siguiente. En la mayoría de las empresas, la siguiente es la revisión.

Y la revisión se volvió más difícil, no solo más voluminosa. El revisor ahora lee código que nadie del equipo escribió línea por línea, en cambios más grandes, muchas veces con pruebas generadas por el mismo agente que escribió la lógica. Revisar exige entender la intención, verificar el efecto colateral y decidir si eso debería existir. Es trabajo de juicio, y lo hacen los mismos ingenieros senior que ya eran el recurso escaso. Como discutimos al analizar cómo [el valor del trabajo migra de la ejecución al juicio](/blog/ia-valor-trabalho-execucao-julgamento.html), la IA abarata producir y encarece evaluar.

> Un agente de código no elimina el cuello de botella del desarrollo. Lo cambia de lugar, de la escritura a la revisión.

Hay además un efecto de segundo orden. Cuando la cola de revisión crece, la presión para aprobar rápido crece con ella. El revisor mira el diff por encima, confía en las pruebas en verde y aprueba. Es la misma fatiga que aparece en agentes de negocio cuando [el humano en el loop aprueba todo y, en la práctica, no aprueba nada](/blog/es/humano-no-loop-agentes-ia-aprovacao.html). El resultado aparece meses después, como la inestabilidad que mide DORA: más incidentes, más retrabajo, más código que nadie sabe explicar.

## Qué medir en lugar de líneas de código

Si el objetivo es saber si los agentes de código se están pagando solos, las métricas de volumen tienen que salir del panel principal. Miden actividad, y la actividad es justamente lo que el agente infla. Las métricas que responden a la pregunta del negocio son estas:

1. **Ítems de valor entregados por período.** Funcionalidades, correcciones e historias que llegaron a producción, contadas en el sistema de gestión del trabajo, no en el repositorio. Es la métrica que el estudio de Harvard mostró estancada.
2. **Lead time de punta a punta.** Desde el pedido aceptado hasta el cambio en producción. Si el agente acelera la escritura y la cola de revisión absorbe la ganancia, el lead time lo delata.
3. **Tiempo de espera en revisión.** Cuánto tiempo queda el pull request parado esperando a alguien. Es el indicador adelantado del cuello de botella y el primero en empeorar.
4. **Tasa de fallo de cambios.** Fracción de despliegues que generan incidente, rollback o corrección urgente. Mide si la velocidad se está pagando con estabilidad.
5. **Retrabajo en código reciente.** Cuánto del código modificado en las últimas semanas vuelve a modificarse para corregirlo. El código generado y aprobado sin entendimiento tiende a volver.
6. **Costo por ítem entregado.** Licencias, consumo de inferencia y horas de ingeniería, divididos por los ítems que llegaron a producción. Es el número que se compara con el período anterior a la adopción.

Las cuatro métricas DORA (frecuencia de despliegue, lead time, tasa de fallo y tiempo de recuperación) cubren buena parte de esta lista y ya existen en muchas empresas. Lo que suele faltar es la línea de base: medir antes de encender los agentes, para que la comparación posterior no dependa de la percepción del equipo.

## Cómo adoptar agentes de código sin atascar la revisión

La secuencia que recomendamos parte del principio de que la capacidad de revisión es el límite del sistema, y trata la adopción como un cambio de proceso, no como una compra de licencias.

1. **Mide la línea de base antes.** Tres meses de lead time, tiempo en revisión, tasa de fallo e ítems entregados. Sin eso, cualquier conclusión es opinión.
2. **Limita el tamaño del cambio.** Un pull request generado por un agente sigue la misma regla de tamaño que uno humano, o una menor. Un cambio demasiado grande para revisar en una sesión vuelve para dividirse.
3. **Exige la intención junto con el código.** El pull request explica qué cambia, por qué y cómo se probó, en un texto que firma el autor humano. El desarrollador que activó el agente responde por el cambio como si lo hubiera escrito.
4. **Separa quién genera la prueba de quién genera la lógica.** Una prueba escrita por el mismo agente en la misma tarea tiende a confirmar lo que el código hace, no lo que debería hacer. Los criterios de aceptación vienen de la especificación, no del diff.
5. **Automatiza lo que no exige juicio.** Lint, análisis estático, escaneo de secretos y de dependencias, cobertura mínima: todo lo que una máquina verifica sola sale de la carga del revisor humano antes de llegar a él.
6. **Planifica la capacidad de revisión como un recurso.** Si el volumen de pull requests sube entre un 20% y un 40%, la revisión necesita tiempo asignado, rotación y reglas de prioridad. Sin eso, la ganancia en la escritura se convierte en cola.

Estos pasos no reducen el uso de los agentes. Reducen la cantidad de código que llega a la revisión sin condiciones de ser revisado.

## En Salesforce, el cuello de botella es la org, no el editor

El mismo patrón vale para quien desarrolla en Salesforce, con un agravante. Salesforce lanzó en octubre de 2025 Agentforce Vibes, un entorno de desarrollo con un agente que genera Apex, Lightning Web Components, pruebas y consultas SOQL a partir de lenguaje natural. Generar una clase Apex se volvió trivial. Entender cómo convive con los flows, triggers y reglas de validación que ya existen en la org sigue sin serlo.

En una org madura, el riesgo de un cambio rara vez está en el código nuevo. Está en su interacción con automatizaciones que ya se superponen, el mismo problema que tratamos al mostrar que [la deuda técnica en Salesforce está en la automatización superpuesta](/blog/es/divida-tecnica-salesforce-automacao.html). Un agente que escribe Apex rápido en una org con tres capas de automatización sobre el mismo objeto produce más de esa deuda, más rápido, si nadie revisa con el mapa de la org en la cabeza.

Por eso, en proyectos Salesforce, la revisión tiene que mirar más allá del diff: orden de ejecución, límites de gobernanza de la plataforma, cobertura de pruebas real e impacto en integraciones. Un agente de código ayuda mucho a escribir. Quien conoce la org sigue siendo quien decide si eso entra.

La pregunta correcta para la dirección, entonces, no es cuánto código escribió la IA en el trimestre. Es cuánto software llegó a producción, con qué estabilidad y a qué costo, comparado con antes. Las empresas que miden eso descubren dónde quedó atrapada la ganancia y pueden liberarla. Las que miden líneas de código solo descubren que están produciendo más cosas para revisar.

## Preguntas que siempre vuelven

Dudas comunes de quienes evalúan o ya usan agentes de código en el equipo de desarrollo.

## ¿Los agentes de código aumentan la productividad de los desarrolladores?

Aumentan la producción de código, pero no necesariamente la entrega de software. El estudio de Harvard con 718 empresas midió un 30% más de líneas de código y un 23% más de pull requests tras la adopción, sin cambio significativo en tareas completadas, porque el tiempo hasta el merge subió un 49%. La ganancia aparece en la entrega cuando la empresa rediseña la revisión de código y mide ítems entregados, lead time y estabilidad.

## ¿Cómo medir el retorno de las herramientas de IA para programación?

Midiendo entrega y estabilidad contra una línea de base anterior a la adopción, y no volumen de código. Las métricas más útiles son ítems de valor entregados por período, lead time de punta a punta, tiempo de espera en revisión, tasa de fallo de cambios, retrabajo en código reciente y costo por ítem entregado. Las líneas de código y la cantidad de pull requests miden actividad, que es justamente lo que el agente infla.

## ¿Por qué la revisión de código se volvió el cuello de botella con agentes de IA?

Porque el agente acelera la escritura, pero la revisión sigue dependiendo de ingenieros experimentados con tiempo limitado. Los pull requests son más numerosos y más grandes, el revisor lee código que nadie del equipo escribió línea por línea, y la presión de la cola lleva a aprobar sin entender. Sin planificar la capacidad de revisión ni automatizar las verificaciones mecánicas, la ganancia en la escritura se convierte en cola y, después, en inestabilidad en producción.
