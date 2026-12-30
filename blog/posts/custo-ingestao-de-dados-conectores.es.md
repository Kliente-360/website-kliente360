---
title: "Costo de ingesta de datos: la misma tabla tiene tres precios distintos"
slug: "custo-ingestao-de-dados-conectores"
pillar: "data"
date: "2026-12-30"
readMinutes: 7
excerpt: "El costo de ingesta de datos depende de qué mide el conector: fila modificada, volumen o tiempo de máquina. La cuenta y cómo elegir por fuente."
tldr: "El costo de ingesta de datos depende de la unidad que cobra el conector: fila distinta modificada en el mes, volumen movido o tiempo de cómputo. Una tabla de 200 mil contactos puede costar cerca de US$ 10 o US$ 401 al mes con el mismo proveedor, según un job reescriba las filas y el historial esté activado. Desde 2026 Fivetran cobra también las eliminaciones, mientras Databricks ofrece una franquicia diaria gratuita en conectores gestionados. La elección debe hacerse por fuente, después de medir cuántas filas cambian de verdad."
keywords: ["costo de ingesta de datos", "conectores de datos", "Fivetran MAR", "precio Airbyte", "Lakeflow Connect", "ELT gestionado"]
---

El **costo de ingesta de datos** es lo que la empresa paga por copiar CRM, ERP, medios y bases de aplicaciones a la plataforma de datos. Depende menos del tamaño de la tabla que de la unidad que mide el conector. Hay proveedores que cobran por fila modificada, otros por volumen y otros por el tiempo de máquina encendida.

La diferencia aparece en una cuenta pequeña. Una tabla de 200 mil contactos, de los que 10 mil cambian en el mes, sale por cerca de US$ 10 en un conector que cobra por fila. Si un job semanal reescribe un campo en todos los contactos y el historial está activado, la misma tabla supera los US$ 400. Nadie contrató nada nuevo entre una factura y la otra.

## Qué mide cada conector antes de cobrar

Tres medidores dominan el mercado, y cada uno premia un comportamiento distinto. Verificamos las reglas siguientes en las páginas oficiales de los proveedores el 30 de diciembre de 2026.

1. **Fila activa en el mes.** Fivetran cobra por MAR, sigla en inglés de filas activas mensuales. [Cada fila distinta cuenta una vez al mes](https://fivetran.com/docs/usage-based-pricing), aunque se sincronice treinta veces. La carga inicial es gratuita, y la fila releída sin cambios también.
2. **Volumen movido.** Airbyte, en su versión en la nube con cobro por volumen, usa [6 créditos por millón de filas en APIs y 4 créditos por GB en bases y archivos](https://docs.airbyte.com/platform/cloud/managing-airbyte-cloud/manage-credits). En una carga completa se cobra cada fila leída, haya cambiado o no.
3. **Tiempo de cómputo.** Databricks, Snowflake y Google cobran sus propios conectores por el procesamiento. En BigQuery, los conectores pagos se miden en slot-hora, con un [tope estimado por Google de US$ 1,20 por hora de transferencia](https://cloud.google.com/bigquery/pricing) en la región de Iowa.

La frecuencia muestra bien el contraste. Pasar una tabla de sincronización diaria a horaria casi no altera la cuenta en el primer medidor, porque la fila ya fue contada. En el tercero, cada ejecución adicional ocupa máquina. El ahorro que funciona en un contrato puede no tener ningún efecto en otro.

## La cuenta de una tabla de 200 mil contactos

Fivetran no publica una tarifa única por millón de filas. Publica [cuatro ejemplos de precio mensual en el plan Standard](https://www.fivetran.com/pricing), para empresas de hasta 200 empleados. Los cuatro encajan en la misma fórmula: US$ 5 fijos por conexión más cerca de US$ 495 por millón de filas activas, hasta el primer millón. La fórmula es deducción nuestra, y sirve para estimar el orden de magnitud antes de pedir la propuesta.

Aplicada a una conexión que solo carga la tabla de contactos, da tres resultados:

1. **Solo cambio real.** Diez mil contactos modificados en el mes cuestan US$ 5 fijos más US$ 4,95, es decir, US$ 9,95.
2. **Un job reescribe todos los contactos.** Una rutina recalcula un puntaje o graba la fecha de la última verificación en cada registro. Son 200 mil filas activas, y la cuenta sube a US$ 104.
3. **El mismo job, semanal, con historial activado.** En el modo que guarda cada versión de la fila, toda modificación cuenta. Cuatro ejecuciones generan 800 mil filas activas y US$ 401.

El segundo y el tercer caso no aportan información nueva a la mayoría de los informes. El conector registra correctamente que la fila cambió; no tiene cómo saber que el cambio era irrelevante.

> La factura de ingesta mide cuánto se mueve el origen, y casi nunca cuánto dato nuevo llegó.

El medidor de volumen castiga otro hábito. La misma tabla, releída por completo todos los días, suma 6 millones de filas al mes y consume 36 créditos en Airbyte. Leída de forma incremental, con 10 mil modificaciones, consume 0,06 créditos. El plan de entrada cuesta US$ 20 e incluye 5 créditos, así que la carga completa por sí sola ya obliga a cambiar de plan.

## Qué cambió en 2026 y aparece en la próxima renovación

Fivetran modificó tres reglas, descritas en su [página oficial de cambios de precio](https://fivetran.com/docs/usage-based-pricing/pricing-updates/2026-pricing-updates). Las eliminaciones pasaron a contar como fila activa paga, las modificaciones repetidas en el modo historial también, y cada conexión estándar con hasta un millón de filas activas pagas tiene ahora un cobro mínimo, de US$ 5 en el plan Standard.

Quien paga por mes lo siente desde el 1 de enero de 2026. En los contratos anuales firmados después del 1 de marzo de 2025, la regla entra en la renovación. Si el suyo todavía no se renovó, la factura actual no sirve de base para el próximo presupuesto. Una depuración de 500 mil registros antiguos en el CRM, por ejemplo, costaría cerca de US$ 253 en ese mes con la misma fórmula.

En sentido contrario, las plataformas empezaron a usar la ingesta como puerta de entrada. Desde abril, Databricks da a cada workspace [100 DBUs gratuitos por día para conectores gestionados](https://databricks.com/blog/accelerate-business-insights-lakeflow-connect-now-free-tier) de aplicaciones y bases. DBU es su unidad de procesamiento. La empresa estima que la franquicia cubre hasta 100 millones de registros diarios, con variación según la carga.

Es una buena oferta para quien ya opera ahí, y pide la misma lectura que hicimos sobre [lo que el zero-ETL resuelve y lo que ata](/blog/es/zero-etl-mito-ou-realidade.html): el conector gratuito escribe solo en esa plataforma. El precio de la ingesta baja y el costo de salir sube.

## Dónde el precio por cómputo esconde el costo fijo

Cobrar por tiempo de máquina parece más simple, y suele salir más barato en una tabla grande con muchas modificaciones. El cuidado está en lo que queda encendido sin trabajar.

En Openflow, de Snowflake, [el pool de gestión sigue corriendo y cobrando](https://docs.snowflake.com/en/user-guide/data-integration/openflow/cost-spcs) incluso sin ningún conector activo. Los conectores de base con captura de cambios usan además un warehouse, y la carga se cobra aparte. En Databricks, los conectores de base dependen de un gateway en cómputo clásico, con cobro propio. La página de precios no aclara si la franquicia diaria cubre ese gateway, y vale la pena preguntarlo por escrito.

Una estructura siempre encendida cuesta lo mismo para diez tablas activas que para trescientas quietas. Con pocas fuentes pequeñas, el precio por fila tiende a ganar. Con una base transaccional que modifica millones de filas por día, la ventaja suele invertirse.

Queda el conector hecho en casa, que desaparece de la factura y reaparece en la agenda. Si cada uno consume cuatro horas al mes entre cambios de API, fallas y reprocesamiento, diez conectores ocupan 40 horas, un cuarto de un ingeniero. Las cuatro horas son una hipótesis nuestra; cámbielas por el número de su equipo.

## Seis pasos para reducir el costo de ingesta de datos

El orden pone la medición antes de la negociación, porque el descuento sobre una fila innecesaria sigue siendo gasto.

1. **Ordene las tablas por consumo.** El panel de uso del proveedor muestra filas, volumen o tiempo por conexión. Empiece por las diez mayores.
2. **Compare filas activas con filas útiles.** Para cada una de las diez, cuente cuántos registros cambiaron en campos que algún informe usa. Una distancia grande apunta a un job que reescribe todo.
3. **Corrija en el origen.** Haga que la rutina grabe solo cuando el valor cambie. Es un ajuste pequeño en el CRM o en el ERP y reduce la cuenta en cualquiera de los tres medidores, siempre que la carga sea incremental.
4. **Active el historial solo donde haya preguntas sobre el pasado.** La etapa de oportunidad y el precio lo justifican. La fecha de última sincronización, no.
5. **Ajuste la frecuencia a la decisión.** Donde el medidor es tiempo de máquina, la cadencia pesa en la cuenta, y la [latencia que exige la decisión](/blog/es/dado-em-tempo-real-streaming-ou-batch.html) es la regla para definirla.
6. **Pruebe la alternativa en una fuente.** Ejecute los dos conectores en paralelo durante un mes completo, compare costo y conteo de filas, y recién entonces decida sobre las demás.

El destino entra en la misma planilla. Cada fila que llega todavía debe grabarse, transformarse y consultarse, y esas etapas pertenecen al [FinOps del data warehouse](/blog/es/custo-data-warehouse-finops-de-dados.html). Una carga completa diaria se paga dos veces: en el conector y en el procesamiento que viene después.

Usar dos medidores al mismo tiempo es una respuesta legítima. Las aplicaciones con pocas modificaciones quedan en el precio por fila, la base transaccional pasa a cómputo, y el equipo documenta el motivo de cada elección. Quien conoce la tasa de cambio de sus diez mayores tablas llega a la renovación discutiendo su propio consumo, y el proveedor pasa a responder a ese número.

## Preguntas que siempre vuelven

Tres dudas aparecen cuando la factura de ingesta crece sin que la empresa haya conectado nada nuevo.

## ¿Por qué subió la cuenta de Fivetran si el volumen de datos es el mismo?

La cuenta sube porque el cobro sigue las filas modificadas en el mes, y no el tamaño de las tablas. Un job que reescribe un campo en todos los registros activa la tabla entera, incluso sin dato nuevo.

Verifique también las reglas de 2026: las eliminaciones y las modificaciones repetidas en el modo historial pasaron a contar, y cada conexión estándar de hasta un millón de filas activas pagas tiene un cobro mínimo. En un contrato anual firmado después del 1 de marzo de 2025, llegan en la renovación.

## ¿Vale la pena cambiar el conector pago por el gratuito de la plataforma de datos?

Vale la pena cuando la fuente está en la lista de conectores gestionados, la empresa ya decidió quedarse en esa plataforma y el consumo cabe en la franquicia. En esas condiciones, el ahorro es directo.

Antes de cambiar, confirme qué queda fuera de la franquicia, como el gateway de base y el procesamiento en el destino. Ejecute los dos en paralelo durante un mes, en una sola fuente.

## ¿Es más barato construir el propio conector de datos?

Raramente para aplicaciones comunes, porque el mantenimiento continúa después de la entrega. Con cuatro horas mensuales por conector, una hipótesis nuestra, diez conectores consumen un cuarto del tiempo de un ingeniero.

El conector propio tiene sentido cuando no existe una opción lista para el sistema, o cuando el volumen es alto y el origen es estable. En ambos casos, defina quién responde por él antes de ponerlo en producción.
