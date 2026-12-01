---
title: "Datos en tiempo real: cuándo el streaming compensa y cuándo basta el batch"
slug: "dado-em-tempo-real-streaming-ou-batch"
pillar: "data"
date: "2026-12-01"
readMinutes: 7
excerpt: "El streaming cuesta más y exige guardias. La regla es la latencia de la decisión: cuatro niveles y cinco preguntas para elegir entre streaming y batch."
tldr: "Los datos en tiempo real solo generan valor cuando alguien, persona o agente, actúa sobre ellos más rápido de lo que entregaría el próximo ciclo de batch. La elección entre streaming y batch se decide por la latencia de la decisión, no por la latencia que la plataforma puede ofrecer. En la mayoría de los casos de una empresa mediana, un micro-batch de 5 a 15 minutos basta; el streaming de verdad se paga en fraude, precios, inventario y acciones automáticas de agentes."
keywords: ["datos en tiempo real", "streaming vs batch", "micro-batch", "Apache Kafka", "latencia de datos", "costo de streaming"]
---

**Los datos en tiempo real** se volvieron un requisito por defecto en casi todo proyecto que llega a la mesa. El brief pide un "dashboard en tiempo real", el proveedor muestra latencia de milisegundos y la conversación termina con un clúster de Kafka cuyo costo en el tercer año nadie sabe estimar. En 2026 la presión aumentó: en marzo, IBM cerró la compra de Confluent, la empresa detrás del Kafka gestionado, por cerca de US$ 11.000 millones, y la vende como "el motor de datos en tiempo real de la IA". El mismo mes, Databricks llevó a disponibilidad general el modo de tiempo real de Structured Streaming.

El movimiento es real y tiene motivo: los agentes de IA consumen datos sin filtro humano y deciden ahora. Pero la pregunta que el decisor necesita hacerse no cambió. No es "¿la plataforma puede entregar en segundos?". Es "¿alguien va a actuar distinto si el dato llega en segundos en lugar de en quince minutos?". Cuando la respuesta es no, el streaming se vuelve un costo fijo sin retorno.

## Por qué todo proyecto pide tiempo real

El pedido de tiempo real casi nunca viene de una decisión que necesita segundos. Viene de tres lugares más comunes.

El primero es la desconfianza. El dashboard ya mostró un número equivocado, alguien descubrió que el dato era de ayer, y "tiempo real" pasó a ser sinónimo de "dato en el que confío". El problema ahí es calidad y transparencia de actualización, no latencia. Un sello visible de "actualizado a las 9:40" resuelve más que un pipeline de streaming.

El segundo es la comparación con el producto de consumo. El gerente ve que la app del banco actualiza el saldo al instante y espera lo mismo del reporte de ventas. Pero el saldo se actualiza al instante porque una transacción errónea cuesta caro en segundos. El reporte de ventas se lee dos veces al día.

El tercero, y el más legítimo en 2026, es el agente. Un agente que aprueba un descuento, reserva inventario o bloquea una transacción [necesita datos cercanos al tiempo real](/blog/es/dado-pronto-para-ia-arquitetura-agente.html), porque decide sin un humano que note que el número está viejo. Ese caso existe. Pero cubre una porción pequeña de los datos de la empresa, no el warehouse entero.

> El tiempo real no es un atributo del dato. Es un atributo de la decisión que alguien toma sobre él.

## La regla correcta es la latencia de la decisión

**La latencia de la decisión** es el intervalo entre que un hecho ocurre y alguien (persona, regla o agente) actúa sobre él. Es esa latencia la que define la arquitectura, no la que promete la herramienta.

En la práctica, los casos se reparten en cuatro niveles:

1. **Batch diario o de algunas horas.** Cierre financiero, reporte gerencial, análisis de churn, planificación. La decisión ocurre en una reunión o en un ciclo semanal. Actualizar más rápido no cambia nada.
2. **Micro-batch de 5 a 15 minutos.** Panel operativo de atención, cola de ventas, seguimiento de campañas, la mayor parte del consumo de agentes que responden preguntas. Las tablas incrementales lo resuelven sin infraestructura nueva: las *dynamic tables* de Snowflake, por ejemplo, se definen en SQL con una meta de retraso (*target lag*) de algunos minutos, y el propio warehouse se encarga de la actualización incremental.
3. **Streaming de segundos.** Detección de fraude, precios dinámicos, reserva de inventario, alertas de falla en equipos, acciones automáticas de agentes sobre un evento. Aquí el valor perdido por cada minuto de retraso es medible.
4. **Sub-segundo.** Personalización en pantalla, pujas en medios programáticos, control de máquinas. Pocas empresas medianas tienen este caso fuera de su producto principal. Databricks afirma, en la documentación del modo de tiempo real, latencias de extremo a extremo desde 5 milisegundos; es un número del proveedor, y la propia documentación recomienda medir con tu carga antes de confiar en él.

Nuestra estimación, a partir de los proyectos que acompañamos: en una empresa mediana, menos de uno de cada cinco casos de uso que llegan como "tiempo real" están de verdad en los niveles 3 o 4. El resto cabe en el nivel 2, y una parte relevante cabe en el nivel 1 con un sello de actualización bien visible.

## Cuánto cuesta el streaming de verdad

El streaming cuesta más que el batch, y la diferencia no está solo en la factura de cómputo. La propia FinOps Foundation, en su grupo de trabajo sobre plataformas de datos en tiempo real, parte de la premisa de que el streaming cuesta más y de que ese gasto extra debe comprar una capacidad que el batch no entrega. La discusión útil es si esa capacidad vale el precio en tu caso.

Los costos aparecen en cuatro lugares:

1. **Cómputo siempre encendido.** Un job de batch corre, termina y se apaga. Un consumidor de streaming queda en pie 24 horas al día, incluida la madrugada del domingo en que casi no llegan eventos. El escalado automático ayuda, pero no lo lleva a cero.
2. **Guardias.** Un pipeline de batch que falla a las 3 a. m. puede reprocesarse a las 8 a. m. Un pipeline de streaming que se detiene a las 3 a. m. acumula retraso, y el sistema que depende de él (el antifraude, el agente que reserva inventario) empieza a decidir a ciegas. Quien opera streaming en producción necesita gente de guardia.
3. **Corregir es más difícil.** Reprocesar un día de batch es volver a correr el job. Corregir un error en streaming implica eventos fuera de orden, duplicados, estado acumulado y reprocesamiento desde un punto del log. Todo tiene solución, pero exige ingeniería que el equipo de BI normalmente no tiene.
4. **Cambios de esquema.** Una columna nueva en el sistema de origen rompe al consumidor en minutos, no al día siguiente. Sin contratos de datos entre quien produce y quien consume, el streaming solo acelera la llegada del error.

El argumento contrario también existe y merece ser escuchado: el batch tiene costos ocultos, como decisiones tomadas sobre datos viejos y ventanas nocturnas que se desbordan. Confluent, por ejemplo, publica estimaciones de que Kafka autogestionado cuesta de 3 a 5 veces más que el servicio gestionado cuando se cuentan equipo y disponibilidad. Es una estimación de quien vende el servicio gestionado. La cuenta solo cierra cuando la haces con tu propia carga, como defendimos al tratar [el FinOps de datos que empieza en el modelo, no en la factura](/blog/es/custo-data-warehouse-finops-de-dados.html).

> El streaming no es un pipeline más rápido. Es un sistema de producción más, con sus propias guardias.

## Cinco preguntas antes de aprobar un pipeline de streaming

Usamos estas preguntas para decidir caso por caso. Si tres o más respuestas apuntan a batch o micro-batch, el streaming queda para después.

1. **¿Quién actúa sobre el dato, y en cuánto tiempo?** Si la respuesta es "el gerente, en la reunión del lunes", es batch. Si es "el motor antifraude, antes de aprobar la compra", es streaming. Si nadie sabe decirlo, el requisito todavía no existe.
2. **¿Cuánto cuesta cada minuto de retraso?** Estímalo en dinero: venta perdida, fraude aprobado, inventario vendido dos veces. Si el número no aparece, la ganancia tampoco va a aparecer.
3. **¿El dato de origen ya es un evento?** Los sistemas que publican eventos (pagos, clics, lecturas de sensores) encajan con streaming. Los sistemas que solo actualizan un registro en una base de datos exigen captura de cambios antes, y a veces la [replicación nativa del zero-ETL](/blog/es/zero-etl-mito-ou-realidade.html) entrega la frescura necesaria sin un pipeline de streaming propio.
4. **¿Quién atiende el incidente fuera de horario?** Si no hay un nombre para esta respuesta, el pipeline va a correr sin dueño. Define las guardias antes del primer evento.
5. **¿Ya se probó el micro-batch?** Antes de montar Kafka y Flink, corre el mismo caso con actualización incremental cada cinco minutos en el warehouse que la empresa ya opera. En muchos proyectos, la diferencia que percibe el usuario es nula y la diferencia en la factura es grande.

## Por dónde empezar cuando el caso es real

Cuando las respuestas apuntan al streaming, el camino de menor riesgo es estrecho: un caso de uso, un flujo de eventos, un consumidor con dueño. Fraude e inventario son buenos primeros candidatos porque el valor de cada minuto es fácil de medir y el alcance de datos es pequeño.

El error más común es el contrario: montar una "plataforma de streaming" para toda la empresa antes de que exista el primer caso que se paga solo. La plataforma queda lista, los equipos siguen consumiendo del warehouse en batch, y el costo fijo sigue corriendo.

Para el resto de los datos, el camino es mejorar el batch: actualizaciones incrementales, un sello de actualización visible en cada panel y alertas cuando una carga se atrasa. Eso resuelve la desconfianza, que suele ser el pedido real escondido detrás de "tiempo real".

La compra de Confluent por IBM y la madurez del streaming en las plataformas de datos hacen que el tiempo real sea más accesible que hace tres años. Eso no cambia la pregunta de fondo. Solo cambia el precio de equivocarse en la respuesta, que ahora parece menor de lo que es.

## Preguntas que siempre vuelven

Tres dudas aparecen en casi toda conversación sobre datos en tiempo real.

## ¿Cuál es la diferencia entre streaming y batch?

El batch procesa datos en bloques, en horarios definidos, como una carga cada hora o cada noche. El streaming procesa cada evento apenas ocurre, con latencia de segundos o menos, usando sistemas como Apache Kafka y Apache Flink. Entre los dos está el micro-batch, que procesa bloques pequeños cada pocos minutos y cubre la mayor parte de las necesidades operativas.

## ¿Cuándo vale la pena invertir en datos en tiempo real?

Vale la pena cuando alguien, persona o agente, actúa sobre el dato más rápido de lo que entregaría el próximo ciclo de batch, y cada minuto de retraso tiene un costo medible. Fraude, precios dinámicos, reserva de inventario y acciones automáticas de agentes son los casos típicos. Los reportes gerenciales, el cierre financiero y el análisis de tendencias casi nunca justifican el costo.

## ¿El micro-batch reemplaza al streaming?

Lo reemplaza en la mayoría de los casos operativos, en los que una actualización cada 5 a 15 minutos es indistinguible del tiempo real para quien usa el dato. No lo reemplaza cuando la decisión debe ocurrir en segundos, como bloquear una transacción sospechosa antes de aprobarla. La recomendación práctica es probar el micro-batch en el warehouse actual antes de montar infraestructura de streaming.
