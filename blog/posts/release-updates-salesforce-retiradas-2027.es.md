---
title: "Release updates de Salesforce: el calendario de 2027 que rompe integraciones"
slug: "release-updates-salesforce-retiradas-2027"
pillar: "sf"
date: "2026-12-16"
readMinutes: 7
excerpt: "Spring '27 retira Salesforce to Salesforce y el login OAuth por contraseña. Cómo tratar las release updates como rutina antes de que la integración se caiga."
tldr: "Las release updates de Salesforce son cambios de comportamiento de la plataforma con fecha de aplicación obligatoria, publicados tres veces al año junto con cada release; los retiros de funcionalidad son el caso extremo, en el que la funcionalidad deja de existir. El ciclo de Spring '27 concentra cambios en autenticación e integración: el flujo OAuth por usuario y contraseña deja de funcionar el 20 de febrero de 2027, sin opción de reactivarlo, y Salesforce to Salesforce se retira. El riesgo no está en la release en sí, sino en las integraciones sin dueño, que se rompen fuera de Salesforce y llegan como error en otro sistema."
keywords: ["release updates Salesforce", "Spring '27", "retiro OAuth username-password", "retiro Salesforce to Salesforce", "calendario de releases Salesforce", "integración Salesforce"]
---

**Las release updates de Salesforce** suelen tratarse como lectura opcional: una lista larga en Setup, con plazos que parecen lejanos y nombres que parecen demasiado técnicos para llegar a la dirección. Funciona hasta el día en que el ERP deja de recibir pedidos y el log muestra `invalid_grant`. Todo CRM en la nube cambia bajo los pies de quien lo usa. La diferencia de Salesforce es que avisa con meses de anticipación, en público, con fecha marcada.

El ciclo que empieza con Spring '27 es una buena prueba de esa disciplina. Los cambios más pesados no están en la interfaz ni en la automatización. Están en autenticación e integración, justamente la capa que el administrador menos ve y que, cuando se rompe, se rompe en otro sistema.

## Qué cambia entre diciembre de 2026 y febrero de 2027

Según el calendario público de Salesforce, el sandbox preview de Spring '27 empieza el 8 de enero de 2027, y producción se actualiza en tres fines de semana entre mediados de enero y el 20 de febrero, según la instancia. Algunos cambios ni siquiera esperan la release. Los puntos que más pesan para quien tiene integraciones:

1. **Flujo OAuth por usuario y contraseña (username-password).** Según el artículo oficial de ayuda de Salesforce, publicado el 14 de octubre de 2026, el flujo deja de funcionar para connected apps el 20 de febrero de 2027, en todas las ediciones, sin opt-out. El cambio se anunció en Spring '26 y se pospuso desde Winter '27. Los trackers de release indican que los flujos user-agent y hybrid user-agent salen en la misma fecha.
2. **Salesforce to Salesforce.** La función para compartir registros entre orgs ya no podía habilitarse en orgs nuevas y se retira en Spring '27.
3. **Autenticación heredada de Salesforce Connect entre orgs.** Las opciones por contraseña y OAuth heredado del adaptador cross-org desaparecen; las conexiones deben migrar a named credentials.
4. **Salesforce for Outlook.** El retiro del plugin de escritorio se adelantó de diciembre de 2027 al 30 de enero de 2027. La sincronización de contactos, eventos y tareas se detiene; los destinos de migración indicados son Outlook Integration y Einstein Activity Capture.
5. **Cambios ya aplicados.** El device flow quedó restringido a External Client Apps locales el 30 de noviembre de 2026, y el `login()` de la SOAP API pasó a exigir el permiso *Use Any API Auth* el 1 de diciembre de 2026. Los data loaders antiguos y los scripts de carga son los primeros en notarlo.

Hay además cambios de comportamiento en Spring '27, como el recálculo asíncrono de uso compartido y el rollback completo en triggers de platform event. No tiran integraciones, pero cambian el resultado de automatizaciones probadas en la versión anterior.

## Release update y retiro de funcionalidad no son lo mismo

Una **release update** es un cambio de comportamiento que Salesforce publica con ventana de prueba: aparece en Setup > Release Updates, puede activarse antes del plazo y pasa a valer para todos en la fecha de enforcement. Un **retiro de funcionalidad** es el fin de una capacidad, anunciado en un artículo de ayuda y en las notas de release, con fecha de apagado. La primera cambia cómo funciona algo. El segundo elimina ese algo.

La distinción importa porque los dos llegan por canales distintos. La release update aparece en la pantalla del administrador, con plazo y botón de prueba. El retiro vive en un artículo de ayuda al que nadie está suscrito y que, como en el caso de Salesforce for Outlook, puede adelantar su fecha casi un año. Quien sigue solo la página de Release Updates ve la mitad del calendario.

Salesforce también puede posponer, reducir o cancelar una release update de una release a otra. El flujo username-password es el ejemplo: estaba previsto para Winter '27 y pasó a febrero. Eso no es motivo para esperar. Es motivo para tener a alguien que revise el estado actual en cada ciclo, en lugar de confiar en la lista que alguien leyó hace seis meses.

## Por qué la ruptura ocurre fuera de Salesforce

La mayoría de los cambios de Spring '27 afecta a **quien se conecta** a Salesforce, no a quien trabaja dentro de él. Un usuario de ventas no nota nada el 20 de febrero. El middleware que sincroniza pedidos con el ERP, el script de carga nocturna y la herramienta de BI que se autentica con usuario y contraseña sí lo notan. Y el error aparece en su log, no en Salesforce.

Ese es el patrón que vuelve peligroso el ciclo. La integración la montó un proveedor que ya se fue, con un usuario de servicio sin dueño. El administrador recibe el aviso de la release update, pero no sabe que esa integración existe. El dueño de la integración sabe que existe, pero no lee las notas de release de Salesforce.

> La release update no avisa al dueño de la integración. Avisa al administrador, que muchas veces ni sabe que existe.

En nuestra experiencia con empresas medianas, una org de producción con cinco años o más carga entre 10 y 30 integraciones activas, y es común que un tercio no tenga dueño identificable. El rango es una estimación nuestra, pero el inventario de [connected apps y tokens OAuth olvidados](/blog/es/seguranca-connected-apps-salesforce.html) suele confirmar el tamaño del problema. La auditoría de seguridad y la preparación para la release usan la misma lista: quién se conecta, con qué método, en nombre de quién.

## Cómo encontrar lo que se va a romper antes de la fecha

La buena noticia es que el flujo username-password deja rastro. El artículo oficial de Salesforce indica el camino: en Setup > Login History, mostrar la columna *Login Subtype* y buscar entradas "OAuth Username-Password". La misma respuesta sale de una consulta SOQL sobre el objeto `LoginHistory`, filtrando `LoginSubType = 'OAuth Username-Password'` y listando el campo `Application`. Cada aplicación que aparezca ahí es una integración que se detiene el 20 de febrero.

Los reemplazos también están definidos. Para el login de usuario final, el flujo web server con la extensión PKCE. Para integración entre servidores, el client credentials flow, con JWT bearer como alternativa común. El cambio no es solo de parámetro: cambia dónde vive la credencial, quién la rota y qué usuario de integración aparece en la pista de auditoría. Bien hecha, la migración deja la integración más segura de lo que estaba.

Para Salesforce to Salesforce, el trabajo es de arquitectura. Quien usa la función para compartir registros entre orgs debe decidir qué la reemplaza: el adaptador cross-org de Salesforce Connect con named credentials, integración por API y eventos, o el uso compartido de datos vía Data 360. Es la misma discusión de [estrategia multi-org entre consolidar y gobernar la separación](/blog/es/multi-org-salesforce-consolidar-orgs.html), ahora con plazo.

## Seis pasos para tratar las release updates como rutina

Salesforce tiene tres releases al año. Tratar cada una como proyecto aislado es caro; tratarla como rutina es barato. La secuencia que recomendamos:

1. **Nombrar un dueño del calendario.** Una persona responde por leer Release Updates, notas de release y artículos de retiro en cada ciclo. No tiene que hacerlo todo, tiene que garantizar que cada punto tenga destino.
2. **Clasificar cada cambio por capa.** Autenticación e integración, comportamiento de automatización, permisos y seguridad, interfaz. La capa define a quién hay que avisar fuera del equipo de Salesforce.
3. **Mantener vivo el inventario de integraciones.** Para cada integración: sistema, método de autenticación, usuario de integración, dueño técnico y dueño de negocio. Sin ese inventario, el paso 2 no tiene a quién enviar el aviso.
4. **Probar en el sandbox preview.** El preview de Spring '27 abre el 8 de enero. Tener al menos un sandbox en una instancia de preview, con datos e integraciones representativos, es lo que convierte el aviso en prueba. Una [estrategia de sandbox con refresh disciplinado](/blog/es/sandbox-strategy.html) es requisito previo, no lujo.
5. **Activar antes del enforcement, en ventana controlada.** La release update que puede activarse antes debe activarse antes: el error aparece un martes planificado, con el equipo disponible, y no un sábado de actualización.
6. **Cerrar con evidencia.** Registrar qué se probó, qué cambió y quién lo validó. En el ciclo siguiente, ese registro es el punto de partida, y en una auditoría es la prueba de que el cambio se gestionó.

> El calendario de retiros de Salesforce es público. Que tome a alguien por sorpresa es una elección operativa.

## El costo real es la integración sin dueño

Ninguno de los cambios de Spring '27 es arbitrario. Los flujos OAuth por contraseña exponen credenciales, y Salesforce to Salesforce y el plugin de Outlook ya tienen sustitutos. Salesforce está cerrando puertas que debieron cerrarse antes.

Lo que separa a la empresa que atraviesa febrero sin incidentes de la que abre un ticket de emergencia no es el tamaño de su equipo de Salesforce. Es tener, en algún lugar, la lista de quién se conecta a la org y de quién responde por cada conexión. Con ella, la release update es una tarea de calendario. Sin ella, cada release es una apuesta.

## Preguntas que siempre vuelven

Las dudas que más aparecen cuando el calendario de release updates de Salesforce llega a la mesa de quien responde por las integraciones.

## ¿Qué pasa con las integraciones que usan el flujo username-password después del 20 de febrero de 2027?

Dejan de autenticarse. Según Salesforce, los intentos aparecen en Login History con el estado "OAuth Username-Password Flow Disabled" y la solicitud de token falla con el error `invalid_grant`, sin opción de reactivar el flujo.

La corrección es migrar la integración al flujo web server con PKCE, cuando hay usuario final, o al client credentials flow, cuando la conexión es entre servidores. Para encontrar las integraciones afectadas, la consulta a Login History filtrando el subtipo "OAuth Username-Password" lista las aplicaciones que todavía usan el flujo.

## ¿Cuál es la diferencia entre release update y retiro de funcionalidad en Salesforce?

La release update es un cambio de comportamiento con ventana de prueba y fecha de aplicación obligatoria, visible en Setup > Release Updates. El retiro de funcionalidad es el fin de una capacidad, anunciado en un artículo de ayuda y en las notas de release, con fecha de apagado. Seguir solo la página de Release Updates deja los retiros afuera.

## ¿Qué reemplaza a Salesforce to Salesforce?

No hay un reemplazo único. Las opciones más comunes son el adaptador cross-org de Salesforce Connect con named credentials, integración entre orgs por API y eventos, o el uso compartido de datos vía Data 360, cuando la empresa ya usa la plataforma de datos de Salesforce.

La elección depende de por qué las orgs intercambiaban registros. Si el motivo era una visión única del cliente, la decisión es de estrategia multi-org; si era un flujo operativo puntual, una integración por API lo resuelve con menor costo.
