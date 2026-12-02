---
title: "Extracción de documentos con LLM: la precisión media esconde el error caro"
slug: "extracao-documentos-llm-acuracia"
excerpt: "Extraer datos de PDF con un LLM ya es una función SQL en el warehouse. El proyecto depende de los errores por campo y de quién revisa la excepción."
tldr: "La extracción de documentos con LLM es el uso de modelos de lenguaje para convertir PDF, digitalizaciones e imágenes en campos estructurados, hoy disponible como función SQL dentro de Snowflake y Databricks. La precisión media de 90% a 95% que publican los proveedores no alcanza para decidir: con 20 campos por documento, la mayoría de los documentos sigue saliendo con al menos un error. El proyecto se decide midiendo el error por campo crítico, validando con reglas deterministas y enviando a revisión humana solo lo que queda debajo del umbral."
keywords: ["extracción de documentos con LLM", "procesamiento inteligente de documentos", "AI_EXTRACT", "ai_extract Databricks", "OCR con IA", "cola de excepciones"]
---

**La extracción de documentos con LLM** dejó de ser un proyecto de integración y se volvió una línea de SQL. En Snowflake, la función `AI_EXTRACT` está en disponibilidad general desde octubre de 2025 y recibió [el 2 de noviembre de 2026 una actualización](https://docs.snowflake.com/release-notes/2026/other/2026-11-02-ai-extract) que, según el propio proveedor, mejora la precisión media en un 12,8% relativo y sube el límite de 125 a 1.000 páginas por documento. En Databricks, `ai_extract` sumó en agosto un [modo de precisión](https://databricks.com/blog/databricks-document-intelligence-pushing-frontier-complex-document-extraction) que llega al 94,7% de precisión media en unos 9.000 documentos de prueba, siete puntos por encima de la mejor alternativa comparada.

Son buenos números. Y justamente por eso engañan. La pregunta dejó de ser "¿se pueden extraer datos de este contrato?" y pasó a ser "¿cuántos errores acepto, en qué campos y quién atrapa cada uno antes de que llegue al ERP?". Quien decide el proyecto por la precisión media del benchmark descubre la respuesta en producción, en el cierre del mes.

## Por qué la precisión media engaña en la extracción de documentos

La precisión media es la fracción de campos extraídos correctamente, sumada sobre todos los campos y todos los documentos de la prueba. Es una métrica útil para comparar modelos. Es una métrica mala para prever lo que pasa en la operación, por tres motivos.

**El error se acumula por documento.** Un documento típico de operación, como un contrato, una póliza o un informe de laboratorio, tiene entre 15 y 30 campos de interés. Con 94,7% de acierto por campo y 20 campos, la probabilidad de que un documento salga completo y correcto queda cerca del 34%, en una cuenta simple que supone errores independientes. En la práctica los errores se concentran en algunos documentos, lo que ayuda un poco, pero el orden de magnitud no cambia: la mayoría de los documentos todavía tiene algo que alguien debe revisar.

**El error no cae en un campo al azar.** Se concentra en lo difícil: tablas densas, campos manuscritos, digitalizaciones torcidas, un documento de 80 páginas con la información en el anexo. Casi siempre son los campos que importan, como el importe total, la fecha de vigencia, la cláusula de penalidad. El nombre de la empresa en el encabezado rara vez falla y rara vez cuesta algo.

**El error se parece a un acierto.** Un OCR tradicional falla dejando el campo vacío o con basura visible. Un modelo de lenguaje falla completando un valor plausible: una fecha en el formato correcto, un identificador fiscal con la cantidad justa de dígitos, un total que parece razonable. Sin validación, nadie lo nota hasta que el dato causa daño en otro sistema.

> En la extracción con LLM, el error peligroso no es el campo vacío. Es el valor plausible que nadie verifica.

## Qué cambió de verdad y qué sigue igual

El cambio es real y grande. Los sistemas de captura anteriores exigían entrenar un modelo por layout: cada proveedor nuevo, cada versión de formulario, más retrabajo. Ahora el esquema se describe en lenguaje natural ("importe total de la factura, fecha de vencimiento, lista de ítems con cantidad y precio") y el mismo pedido funciona en documentos que el modelo nunca vio. Eso baja el costo de entrada de meses a días.

La segunda ganancia es que la extracción corre **dentro del warehouse**, junto al dato que la va a recibir. El PDF no necesita salir hacia una API de terceros, y el resultado nace en una tabla gobernada, con control de acceso y linaje. Para quien trata datos personales bajo leyes de privacidad como la LGPD brasileña, un camino menos por donde viaja el documento es una ventaja concreta.

Lo que no cambió es la disciplina de producción. Sigue siendo necesario tener un conjunto de documentos con respuesta conocida para medir. Sigue siendo necesario validar el resultado antes de grabarlo en el sistema de destino. Y sigue valiendo una regla que muchas empresas olvidan: **si el dato ya existe estructurado, no uses un LLM para leerlo desde una imagen**. La factura electrónica brasileña (NF-e) viene en XML. El boleto bancario trae una línea digitable. El extracto bancario tiene archivo de retorno. Usar un modelo de lenguaje para leer el PDF de algo que tiene versión estructurada es pagar inferencia para introducir errores.

## Cuándo compensa la extracción de documentos con LLM

La tecnología vale más donde la alternativa es la digitación humana de documentos que no tienen versión estructurada. Las señales de que el caso es bueno:

1. **Layouts variados y fuera de tu control.** Contratos de clientes, pólizas de aseguradoras distintas, informes de laboratorios, comprobantes enviados por terceros. Donde hay decenas de formatos, el LLM reemplaza el entrenamiento por plantilla.
2. **Volumen que justifique la cola.** Cientos a miles de documentos por mes. Por debajo de eso, la revisión manual directa suele salir más barata que armar un golden set y la validación.
3. **Campos críticos verificables.** Valores que se pueden contrastar con otra fuente (maestro de clientes, orden de compra, suma de los ítems). Cuanto más verificable, más automatización segura.
4. **Costo de error que la revisión puede absorber.** Donde un error atrapado en la cola le cuesta minutos a un analista, y no una multa regulatoria sin posibilidad de corrección.

Y las señales de que no lo es: documento con versión estructurada disponible, volumen de decenas por mes, campo crítico sin ninguna forma de verificación, o exigencia de 100% de acierto sin revisión humana. En esos escenarios, ningún modo de precisión lo resuelve.

## Cómo llevar la extracción de documentos a producción sin sorpresas

La secuencia que aplicamos en los proyectos es corta y casi siempre la misma:

1. **Clasifica los campos por costo del error.** Separa críticos (importe, fecha, identificador fiscal), importantes (dirección, contacto) y cosméticos. La meta de precisión es por clase, no una sola para el documento.
2. **Arma un golden set con documentos reales.** Entre 200 y 300 documentos con respuesta verificada por una persona, cubriendo los layouts y la calidad de digitalización que de verdad llegan. Es una estimación nuestra de tamaño mínimo útil, no una regla del proveedor. Un benchmark público no lo reemplaza: tu documento malo es distinto del documento malo de la prueba.
3. **Mide por campo y por tipo de documento.** Una precisión general de 95% puede esconder un 70% en un campo crítico de un proveedor específico. Si usas otro modelo para comparar respuestas en texto libre, recuerda que [un evaluador consistente no es necesariamente válido](/blog/es/llm-como-juiz-validar-o-avaliador.html): calibra al juez contra la respuesta humana antes de confiar en su nota.
4. **Valida con reglas deterministas.** Dígito verificador de identificadores fiscales, suma de los ítems igual al total, fecha de vencimiento posterior a la emisión, importe dentro del rango histórico del proveedor, cruce con el maestro de datos. Una regla barata atrapa buena parte del error plausible que produce el modelo.
5. **Usa umbral de confianza y cola de excepciones.** El `AI_EXTRACT` de Snowflake puede devolver una puntuación de confianza por campo; donde la plataforma no la ofrece, las reglas del paso anterior cumplen ese papel. El documento que pasa las reglas y queda por encima del umbral sigue directo; el resto va a revisión. El diseño de esa cola sigue la misma lógica del [humano en el loop que revisa la excepción, no todo](/blog/es/humano-no-loop-agentes-ia-aprovacao.html): si el revisor aprueba el 98% de lo que ve, el umbral está mal.
6. **Trata la versión del modelo como una dependencia.** La actualización de Snowflake de noviembre entra automáticamente, sin cambios de SQL, para quien tiene activada la inferencia entre regiones. Mejoró la media, pero puede haber cambiado el comportamiento en alguno de tus campos. Vuelve a correr el golden set en cada cambio, como en cualquier [retiro o cambio de modelo de LLM en producción](/blog/es/aposentadoria-modelo-llm-migracao-producao.html).
7. **Calcula el costo por documento aceptado.** Suma inferencia, almacenamiento y minutos de revisión humana, y divide por los documentos que llegaron correctos al destino. Ese número, y no el precio por página, es el que se compara con la digitación manual.

## La métrica que importa es la tasa de intervención humana

El indicador que resume el proyecto es la **tasa de procesamiento directo**: la fracción de documentos que llega al sistema de destino sin ninguna intervención humana y sin error detectado después. Junta precisión, calidad de la validación y calibración del umbral en un número que el director financiero entiende.

Una referencia práctica, estimación nuestra y no benchmark: en documentos de layout variado con buena validación determinista, los proyectos maduros suelen operar con 60% a 80% de procesamiento directo, y el resto en una revisión que toma una fracción del tiempo de la digitación. Es una ganancia grande. Pero es muy distinta del "95% automatizado" que sugiere la precisión media, y el presupuesto del proyecto tiene que reflejar esa diferencia desde el primer día.

> El objetivo no es eliminar la revisión humana. Es que cada revisión valga la pena.

## Preguntas que siempre vuelven

Dudas comunes de quien evalúa usar IA para extraer datos de documentos.

## ¿Se puede usar un LLM para extraer datos de PDF con seguridad?

Sí, siempre que el resultado pase por validación antes de grabarse en el sistema de destino. En la práctica eso significa medir la precisión por campo en un conjunto de documentos reales, verificar los campos críticos con reglas deterministas y enviar a revisión humana todo lo que queda debajo de un umbral de confianza. Correr la extracción dentro del warehouse, como en Snowflake y Databricks, también evita que el documento viaje a APIs externas.

## ¿Qué precisión tiene la extracción de documentos con IA?

Los proveedores publican precisión media de entre 90% y 95% en benchmarks de documentos complejos, como el 94,7% del modo de precisión de Databricks. Esa media es por campo: en documentos con 20 campos, la mayoría todavía sale con al menos un error, concentrado en tablas, manuscritos y digitalizaciones malas. La precisión que vale es la medida en tu propio conjunto de documentos, por campo crítico.

## ¿Vale la pena usar un LLM para leer facturas?

Para la factura electrónica brasileña, no: la NF-e ya existe en XML estructurado, y leer el PDF con un modelo de lenguaje solo agrega costo y riesgo de error. La extracción con LLM compensa en documentos sin versión estructurada y con layouts variados, como contratos, pólizas, informes de laboratorio y comprobantes enviados por terceros.
