---
title: "Reforma tributaria de Brasil en BI: la serie de ingresos se rompe en 2027"
slug: "reforma-tributaria-serie-historica-receita"
pillar: "data"
date: "2026-12-22"
readMinutes: 7
excerpt: "PIS y Cofins salen del precio y la CBS se suma por fuera. Sin ajustar el modelo de datos, los ingresos de 2027 no se comparan con los de 2026."
tldr: "La reforma tributaria de Brasil rompe la serie histórica de ingresos porque, el 1 de enero de 2027, PIS y Cofins, incluidos en el precio, dan lugar a la CBS, que se cobra por fuera. La misma venta puede aparecer en el BI con una caída del 9,25%, un alza del 0,3% o variación cero, según el campo que suma el informe. La corrección es elegir los ingresos netos de tributos como métrica comparable, guardar cada tributo por ítem y con fecha de vigencia, y publicar un puente entre los dos regímenes. La estructura tiene que durar hasta 2033, porque las alícuotas cambian varias veces en el camino."
keywords: ["reforma tributaria Brasil BI", "CBS 2027", "ingresos netos", "serie histórica de ingresos", "PIS y Cofins", "modelado de datos fiscales"]
---

**La reforma tributaria de Brasil** llega al informe de ingresos antes que a cualquier otro panel de la empresa. El 1 de enero de 2027, PIS y Cofins, dos tributos federales sobre los ingresos, dejan de existir y empieza a cobrarse la CBS, un impuesto al valor agregado. Los tributos antiguos estaban incluidos en el precio; el nuevo se suma por fuera y aparece separado en la factura. La facturación que el BI suma cada mes cambia de composición de un día para otro, aunque la operación venda exactamente lo mismo.

La cuenta es directa. En una empresa que factura R$ 10 millones por mes con un 9,25% de PIS y Cofins incluido y mantiene el valor neto de sus ventas, el campo de valor sin tributo pasa a mostrar R$ 9,075 millones. Son R$ 925 mil que desaparecen del gráfico sin haber perdido ningún cliente, y alguien tendrá que explicarlo en la primera reunión de resultados del año.

## Qué cambia en los ingresos el 1 de enero de 2027

La [cartilla de la Receita Federal sobre la CBS](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/) (en portugués), publicada este mes, resume el cambio. PIS y Cofins se extinguen, y el IPI, el tributo sobre productos industrializados, va a cero para casi todos los productos. La alícuota estándar de la CBS en 2027 es del 10,4%: el Senado fijó la referencia en 10,5%, y la ley descuenta 0,1 puntos para abrir espacio al IBS, su equivalente estatal y municipal, que empieza en 0,1%. ICMS e ISS, los tributos estatales y municipales actuales, siguen como están hasta 2028.

Para quien cuida los datos, la alícuota importa menos que el lugar donde aparece el tributo. **El tributo por dentro** forma parte del propio precio: en R$ 100 de venta, una parte ya es impuesto. **El tributo por fuera** se suma al precio: un servicio de R$ 100 genera una factura de R$ 110,50 con CBS e IBS.

La contabilidad acompaña esa diferencia. La [Orientación Técnica nº 1/2026 del Consejo Federal de Contabilidad de Brasil](https://www.reformatributaria.com/wp-content/uploads/2026/07/CFC_Orientacao_Tecnica-1.pdf), que no es vinculante, dice que IBS y CBS no pasan por la cuenta de ingresos y van directo al pasivo. PIS y Cofins hacían el camino opuesto: entraban en los ingresos brutos y salían como deducción. La línea "ingresos brutos" conserva el nombre y pasa a medir otra cosa.

## La misma venta cuenta tres historias distintas

Considere una empresa en el régimen no acumulativo que vendía a R$ 100, con un 9,25% de PIS y Cofins por dentro. Descontados los dos tributos, quedaban R$ 90,75. En 2027 decide mantener exactamente ese valor neto. El ejemplo deja fuera ICMS e ISS para aislar el efecto.

1. **Informe que suma el valor total de la factura.** Pasa de R$ 100 a R$ 100,28, porque R$ 90,75 más el 10,5% de CBS e IBS dan ese total. Los ingresos parecen crecer un 0,3%.
2. **Informe que suma el valor sin tributos por fuera.** Pasa de R$ 100 a R$ 90,75. Los ingresos parecen caer un 9,25%.
3. **Informe que suma los ingresos netos de tributos.** Se queda en R$ 90,75 en los dos años. La variación es cero, y es la única de las tres que describe lo que pasó con el negocio.

> Cuando el impuesto cambia de lugar, los ingresos cambian de número sin que la empresa venda nada distinto.

El margen sufre la misma distorsión. Si el costo de esa venta es de R$ 60, la ganancia bruta es de R$ 30,75 en los dos años. Dividida por los ingresos brutos antiguos, da 30,8%. Dividida por el valor sin tributo de 2027, da 33,9%. Un panel que calcula el margen sobre ingresos brutos va a mostrar tres puntos de mejora que nadie consiguió.

También existe el caso en que el precio cambia de verdad. Si la empresa mantiene la lista de R$ 100 y suma CBS e IBS por encima, el cliente pasa a pagar R$ 110,50 y los ingresos netos suben un 10,2%. Eso es un aumento de precio, y el informe tiene que poder separarlo del efecto tributario. El porcentaje también varía según el régimen: en el acumulativo, con un 3,65% incluido, la caída aparente en el segundo informe es del 3,65%.

## Dónde se esconde el número antiguo en la plataforma

El mayor riesgo está en constantes que alguien escribió hace años y nadie documentó. Un `* 0.9075` en una transformación SQL, una medida de Power BI que descuenta 9,25%, un campo calculado en Tableau, una planilla de comisiones. Todos siguen corriendo en enero sin ningún error, y todos pasan a descontar un tributo extinto.

El segundo punto es el origen del valor. El CRM suele registrar la oportunidad por el valor negociado, el ERP por el valor de la factura, y cada integración eligió uno de los dos. Mientras el impuesto estaba dentro del precio, la diferencia era tolerable. Con la CBS por fuera, [la integración entre Salesforce y el ERP](/blog/es/integracao-salesforce-erp.html) tiene que declarar si el valor viaja con o sin tributo; de lo contrario, el embudo y la facturación dejan de cuadrar.

El tercero es todo lo que aprende del histórico. El pronóstico de ventas, la alerta de anomalías, la segmentación por ticket promedio y el modelo de churn que usa la caída del gasto tratan el escalón de enero como comportamiento del cliente. El modelo no sabe que la ley cambió, a menos que el dato lo diga.

Por último, 2026 pide un cuidado propio. Las facturas de este año ya traen CBS del 0,9% e IBS del 0,1%, sin cobro para quien cumple las obligaciones de información. Son valores de prueba. Descontarlos de los ingresos de 2026 en el BI, sin acordarlo con contabilidad, crea una segunda distorsión en el año que sirve de base de comparación.

## Seis pasos para mantener la serie comparable

El orden importa, porque los dos primeros se vuelven más difíciles cuando cambia el año.

1. **Congele 2026 con la definición antigua.** Guarde una copia del cierre con las reglas vigentes, para que el número ya reportado se pueda reproducir después.
2. **Busque las constantes.** Rastree 9,25, 3,65, 0,9075 y 0,9635 en SQL, dbt, medidas de BI y planillas. Cada aparición se convierte en un ítem con dueño.
3. **Elija los ingresos netos de tributos como métrica comparable.** Cruzan el cambio sin escalón artificial. Registre la fórmula en la [capa semántica, con nombre, dueño y cálculo únicos](/blog/es/camada-semantica-agente-pergunta-certa.html), y renombre las demás: "valor total de la factura" e "ingresos brutos (régimen hasta 2026)" evitan que alguien sume las dos.
4. **Guarde cada tributo por ítem de factura.** PIS, Cofins, ICMS, ISS, IPI, CBS e IBS en registros propios, con base, alícuota y valor leídos del documento fiscal. Recalcular con la alícuota estándar falla, porque hay ítems con alícuota cero y otros con una reducción del 60%.
5. **Trate la regla tributaria como una dimensión con vigencia.** Fecha de inicio, fecha de fin, régimen y clasificación. Es el uso clásico del [histórico en el modelado dimensional](/blog/es/modelagem-dimensional-2026.html), y evita editar código con cada cambio de alícuota.
6. **Publique el puente.** Durante 2027, todo comparativo anual debe abrir la variación en volumen, precio, mix y efecto tributario. El cuarto componente es el que impide la discusión equivocada en la reunión.

Las metas, las comisiones y los contratos con disparadores de facturación merecen la misma revisión. Una meta de crecimiento del 10% sobre ingresos brutos, definida en 2026, puede volverse casi inalcanzable o cumplirse sola, según el campo que suma el panel y la decisión de precio.

## Por qué el ajuste tiene que durar hasta 2033

Enero de 2027 es la primera ruptura de una secuencia. El Senado revisa la alícuota de referencia de la CBS cada año hasta 2033. De 2029 a 2032, ICMS e ISS bajan al 90%, 80%, 70% y 60% de las alícuotas actuales mientras sube el IBS, y en 2033 los dos dejan de existir. Cada paso desplaza otra parte del precio de dentro hacia fuera.

También hay reglas en disputa. El estado de Espírito Santo concluyó, en el [Dictamen Normativo nº 770, de noviembre de 2026](https://www.legisweb.com.br/legislacao/?id=504840), que CBS e IBS entran en la base del ICMS a partir de 2027. São Paulo respondió en la misma línea, y [parte de los tributaristas lo cuestiona](https://conjur.com.br/2026-set-09/inclusao-de-ibs-cbs-na-base-do-icms-e-limites-da-interpretacao-fiscal/) por falta de previsión en ley complementaria. El equipo de datos no decide esa cuestión, pero necesita un modelo que acepte las dos respuestas sin reescribir el pipeline.

Quien corrija solo la constante repetirá el trabajo en 2029 y en cada año siguiente. Nuestra estimación, para una empresa mediana con el modelo de ventas centralizado, es de tres a seis semanas para hacer los seis pasos una vez. La política contable y el encuadre fiscal se definen con el contador; al equipo de datos le toca garantizar que la definición elegida sea la misma en todos los informes.

## Preguntas que siempre vuelven

Tres dudas aparecen en casi toda conversación sobre la reforma tributaria y los informes de ingresos.

## ¿Los ingresos de la empresa caen en 2027 por la CBS?

Los ingresos netos no caen por el cambio en sí. Lo que puede caer es el número que muestran los informes de ingresos brutos, porque PIS y Cofins dejan de estar incluidos en el precio y la CBS no entra en los ingresos. Si la empresa mantiene el valor neto de la venta, los ingresos netos de tributos quedan iguales.

El resultado real depende de la decisión de precio, de los créditos aprovechados en las compras y del régimen tributario. Esos tres efectos deben aparecer separados en el comparativo.

## ¿Qué métrica usar para comparar 2026 con 2027?

Los ingresos netos de tributos sobre la venta son la métrica más segura para comparar los dos años. Excluyen PIS y Cofins en 2026 y excluyen CBS e IBS en 2027, así que miden lo que quedó en la empresa en los dos regímenes.

Los ingresos brutos y el valor total de la factura siguen siendo útiles para la conciliación, siempre que aparezcan con nombre propio y sin comparación directa entre los años.

## ¿Necesito recalcular el histórico de ingresos con las reglas nuevas?

No hace falta reescribir el histórico. El camino recomendado es preservar los valores reportados hasta 2026, agregar los ingresos netos como métrica paralela para los años anteriores y publicar el puente entre los dos. Reescribir el pasado con la alícuota de la CBS crea ingresos que nunca existieron e impide la conciliación con la contabilidad.
