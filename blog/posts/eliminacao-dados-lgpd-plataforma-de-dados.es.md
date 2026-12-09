---
title: "Eliminación de datos en la LGPD: el DELETE no saca el dato de la plataforma"
slug: "eliminacao-dados-lgpd-plataforma-de-dados"
pillar: "data"
date: "2026-12-09"
readMinutes: 7
excerpt: "El DELETE marca la fila, pero el dato sigue en snapshots, time travel y copias. Cómo atender pedidos de eliminación de la LGPD en la plataforma."
tldr: "Eliminar datos personales en una plataforma de datos moderna exige tres pasos: borrar la fila, purgar las versiones antiguas que guardan el table format y el warehouse, y alcanzar las copias fuera de la tabla principal. Delta Lake, Apache Iceberg, Snowflake y BigQuery conservan el dato borrado durante días en time travel, snapshots y fail-safe, y el DELETE solo no lo resuelve. Con los derechos de los titulares en primer lugar en el mapa de fiscalización de la ANPD para 2026–2027, la eliminación tiene que volverse una rutina de pipeline con plazo medido, no un ticket manual."
keywords: ["eliminación de datos LGPD", "derecho de supresión", "datos personales en el data lake", "time travel", "Delta Lake VACUUM", "crypto-shredding"]
---

**La eliminación de datos personales** es el derecho de la LGPD que parece más simple de atender y es el más difícil de probar. El titular lo pide, el área jurídica lo deriva, alguien ejecuta un `DELETE` en el CRM y en el warehouse, y el ticket se cierra. Pero la plataforma de datos moderna fue diseñada justamente para no perder nada: guarda versiones, permite volver en el tiempo, replica para recuperación ante desastres. El dato borrado sigue ahí, durante días o semanas, en lugares a los que el `DELETE` no llega.

Esto dejó de ser un detalle técnico. En diciembre de 2025, la autoridad brasileña de protección de datos (ANPD) aprobó su Mapa de Temas Prioritarios de fiscalización para 2026–2027, y los **derechos de los titulares** aparecen en primer lugar, con 40 acciones previstas. Como ya mostramos al tratar [cómo la ANPD fiscaliza incluso sin ley nueva](/blog/es/anpd-fiscalizacao-ia-brasil.html), la agencia no necesita un reglamento nuevo para exigir lo que la LGPD ya dice.

## Qué pide la LGPD, y qué no dice

El artículo 18 de la LGPD da al titular el derecho a pedir la eliminación de los datos tratados con base en el consentimiento. El artículo 16 dice que, terminado el tratamiento, los datos deben eliminarse, con excepciones: cumplimiento de una obligación legal o regulatoria, estudio por un órgano de investigación, transferencia a un tercero en los términos de la ley y uso exclusivo del controlador con el dato anonimizado.

De ahí salen dos consecuencias prácticas. La primera es que no todo pedido se convierte en borrado. Facturas, contratos y registros exigidos por un regulador se quedan, y lo que se hace es bloquear su uso para otras finalidades. La segunda es que la ley no fija plazo para la eliminación. El artículo 19 da 15 días para la respuesta completa a pedidos de acceso, y el reglamento específico de derechos de los titulares sigue en la agenda regulatoria de la ANPD. Mientras no salga, un plazo razonable y la capacidad de comprobarlo son lo que cuenta en una fiscalización.

Aquí el problema cambia de dueño. El DPO decide **qué** eliminar. Quien responde **cómo** y **hasta cuándo** es el equipo de datos, y la mayoría de los equipos nunca midió cuánto tiempo sobrevive el dato borrado en su propia plataforma.

## Por qué el DELETE no borra el dato

**La eliminación lógica** marca el registro como removido; **la eliminación física** quita los bytes del almacenamiento. Las plataformas de datos modernas hacen la primera al instante y postergan la segunda a propósito, porque las versiones antiguas sirven para auditoría, recuperación y consultas reproducibles.

El comportamiento por defecto de las principales plataformas:

1. **Delta Lake (Databricks).** Con *deletion vectors* activos, el `DELETE` solo marca las filas como removidas; los archivos originales siguen en el storage. La documentación de Databricks indica ejecutar `REORG TABLE ... APPLY (PURGE)` y después `VACUUM`. Por defecto, los archivos removidos quedan disponibles para time travel durante 7 días, y el historial de la tabla se mantiene durante 30 días.
2. **Apache Iceberg.** En tablas *merge-on-read*, el delete escribe archivos de borrado junto a los datos. El dato solo sale cuando los archivos se reescriben (compactación) y los snapshots antiguos expiran. La expiración por defecto es de 5 días, y los archivos huérfanos requieren una limpieza aparte. Como escribimos sobre [Iceberg ganando la disputa de table format](/blog/es/apache-iceberg-table-format-lakehouse.html), operar el formato es responsabilidad de quien opera el lakehouse.
3. **Snowflake.** Las tablas permanentes tienen 1 día de Time Travel por defecto (hasta 90 días en la edición Enterprise) y, después, 7 días de *Fail-safe*, período en el que solo la propia Snowflake recupera el dato. El cliente no puede acortar el Fail-safe de una tabla permanente.
4. **BigQuery.** La ventana de time travel es configurable entre 2 y 7 días (7 por defecto), seguida de 7 días de fail-safe.

> En la plataforma de datos moderna, borrar es instantáneo. Olvidar solo ocurre cuando alguien configura la purga.

Sumando las ventanas, un registro borrado en una tabla de Snowflake con 90 días de Time Travel puede sobrevivir 97 días. En una tabla Delta sin `VACUUM` programado, no hay plazo alguno: se queda hasta que alguien se acuerde de limpiar.

## Las copias que nadie inventarió

La tabla principal es la parte fácil. El dato personal que entra en la plataforma se esparce por capas que rara vez aparecen en el mapeo de datos del DPO:

- **Capa cruda.** Archivos JSON o CSV que la ingesta deposita en el storage antes de la primera transformación, muchas veces guardados "para reprocesar".
- **Colas y logs de eventos.** Los tópicos de Kafka retienen mensajes durante 7 días por defecto, y hay equipos que configuran retención infinita.
- **Extractos de BI.** Los extractos de Tableau y los datasets importados de Power BI son copias que solo cambian en el próximo refresh, y a veces nunca.
- **Ambientes de desarrollo.** Copias de producción usadas para pruebas, con los mismos datos personales y menos control.
- **Embeddings y bases vectoriales.** Fragmentos de atención vectorizados para RAG llevan nombre, documento de identidad y contexto del cliente.
- **Exportaciones sueltas.** La planilla que alguien descargó para un análisis de churn y guardó en el drive del equipo.

Databricks lo dice en su propia documentación: borrar un registro de Delta Lake no lo remueve de fuentes externas como colas, archivos y bases de datos. La eliminación tiene que seguir el linaje del dato, no el nombre de la tabla.

## Cómo convertir la eliminación en una rutina de pipeline

El patrón que funciona trata el pedido del titular como un evento de datos, con el mismo rigor que cualquier otra carga. Defendimos la lógica general al hablar de [gobernanza de datos como código](/blog/es/governanca-dados-como-codigo.html); aplicada a la eliminación, se convierte en siete pasos:

1. **Registrar el pedido en una tabla de control.** Identificador del titular, fecha del pedido, base legal evaluada por el DPO, decisión (eliminar, bloquear o anonimizar) y plazo objetivo.
2. **Resolver la identidad en todas las claves.** El mismo cliente aparece con documento fiscal en el ERP, e-mail en el CRM e ID de dispositivo en analytics. Sin una tabla de identidad, el pedido borra un tercio del titular.
3. **Propagar por el linaje.** El catálogo o el grafo de dependencias de dbt dice qué tablas, extractos e índices derivan del origen. Cada destino recibe el borrado.
4. **Purgar versiones en el mismo job.** `REORG` y `VACUUM` en Delta, compactación y expiración de snapshots en Iceberg. Las ventanas de time travel de las tablas con datos personales deben ser las más cortas que la operación tolere.
5. **Separar el dato personal desde el diseño.** Las tablas con datos personales identificables quedan aisladas, con retención corta; el resto usa una clave seudónima. Eso reduce el radio de cada eliminación.
6. **Usar crypto-shredding donde borrar es imposible.** En backups inmutables y logs que no pueden reescribirse, cifrar el dato personal con una clave por titular y destruir la clave ante el pedido. Si eso equivale a eliminación en tu caso es decisión del DPO; técnicamente, es el patrón que escala.
7. **Medir y guardar la evidencia.** El job registra qué borró, dónde y cuándo. El indicador es el tiempo entre el pedido y el fin de la última ventana de retención, por titular.

> Si la eliminación depende de que alguien se acuerde de ejecutar un script, no existe. Existe una intención de eliminar.

## El plazo que el equipo de datos puede prometer

La pregunta que el área jurídica debería hacerle al equipo de datos es directa: ¿cuántos días, en el peor caso, entre el pedido y el último byte borrado? En plataformas que nunca pasaron por este ejercicio, la respuesta honesta suele ser "no lo sabemos". Nuestra estimación, a partir de los ambientes que evaluamos: cuando alguien lo mide por primera vez, la suma de time travel, fail-safe, capa cruda y copias fuera del inventario supera con holgura los 30 días.

Con la rutina de arriba, el plazo pasa a ser una configuración. Se puede prometer, por ejemplo, 15 días corridos con evidencia, y defender ese número en una fiscalización. El costo es ingeniería de una sola vez y disciplina de diseño de aquí en adelante, mucho menor que reconstruir el inventario de copias a las apuradas después de una notificación de la ANPD.

## Preguntas que siempre vuelven

Tres dudas aparecen siempre que el tema es la eliminación de datos en la plataforma.

## ¿Cuál es el plazo de la LGPD para eliminar datos personales?

La LGPD no fija un plazo específico para la eliminación. El artículo 19 da 15 días para respuestas completas a pedidos de acceso, y el reglamento de derechos de los titulares sigue en la agenda regulatoria de la ANPD. En la práctica, lo que se defiende en una fiscalización es un plazo razonable, definido en una política, cumplido y comprobado con registros.

## ¿El DELETE en el data lake cumple con el derecho de eliminación?

Por sí solo, no. Delta Lake, Apache Iceberg, Snowflake y BigQuery mantienen el dato borrado accesible durante días en time travel, snapshots o fail-safe. Para la eliminación física, el job tiene que purgar las versiones antiguas, con `REORG` y `VACUUM` en Delta o expiración de snapshots en Iceberg, y alcanzar las copias fuera de la tabla principal.

## ¿Cuándo puedo conservar un dato incluso después del pedido de eliminación?

Cuando existe una base de conservación prevista en el artículo 16 de la LGPD, como el cumplimiento de una obligación legal o regulatoria. En ese caso el dato se queda, pero bloqueado para otras finalidades, y la decisión queda registrada por el DPO. Además, por regla general, el pedido de eliminación solo alcanza los datos tratados con base en el consentimiento.
