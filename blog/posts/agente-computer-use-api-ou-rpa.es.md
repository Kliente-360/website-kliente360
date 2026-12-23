---
title: "Computer use: el agente que opera la pantalla solo vale donde no hay API"
slug: "agente-computer-use-api-ou-rpa"
pillar: "ai"
date: "2026-12-23"
readMinutes: 8
excerpt: "Un agente que hace clic y escribe resuelve el sistema sin API, pero cuesta por paso y falla en silencio. Cuándo usar API, RPA o computer use."
tldr: "Computer use es la capacidad de un agente de IA de operar un sistema por la pantalla, leyendo la imagen y usando mouse y teclado como una persona. Conviene en tareas de bajo volumen, con variación y resultado reversible, en sistemas que no ofrecen API. Donde hay API, es más barata y confiable; donde la pantalla es estable y el volumen es alto, gana el RPA. Microsoft cita cerca de un 80% de éxito en tareas web y un 35% en aplicaciones de escritorio, así que la verificación del resultado tiene que quedar fuera del agente."
keywords: ["computer use", "agente que opera la pantalla", "RPA vs agente de IA", "automatización sin API", "sistemas heredados", "Copilot Studio"]
---

**Computer use** es el nombre que el mercado le dio al agente de IA que trabaja por la pantalla: recibe una captura de la imagen, decide dónde hacer clic, escribe, comprueba qué cambió y repite. El atractivo está en los sistemas que nadie logra integrar, como el portal del proveedor, el ERP antiguo y el sitio del organismo público, porque el agente usa la misma puerta que ya usa el empleado.

Esa puerta tiene un costo propio. Cada clic pasa por un modelo, así que la tarea es más lenta, se cobra por paso y puede dar resultados distintos en dos ejecuciones iguales. Con un 98% de acierto en cada paso, una tarea de 25 pasos termina bien cerca del 60% de las veces, si ningún error se corrige en el camino.

## Qué cambió en 2026 para el agente que opera la pantalla

La tecnología salió del laboratorio y entró en el contrato que muchas empresas ya tienen. Microsoft llevó el computer use de Copilot Studio a [disponibilidad general el 13 de mayo de 2026](https://techcommunity.microsoft.com/blog/copilot-studio-blog/computer-using-agents-in-microsoft-copilot-studio-are-now-generally-available/4519427), con el argumento de alcanzar procesos atrapados en portales y sistemas que nunca van a exponer una API. Anthropic y OpenAI ofrecen la misma capacidad a quien desarrolla su propio agente.

Los modelos también mejoraron rápido. OSWorld 2.0 reúne [108 tareas largas, que a una persona le llevan una mediana de cerca de 1,6 horas](https://arxiv.org/abs/2606.29537). Cuando salió, en junio, el mejor agente completaba por entero el 20,6% de ellas. En el [ranking consultado en diciembre](https://snorkel.ai/leaderboard/os-world-2-0/), el mejor resultado es del 44,33%, ya en una versión corregida de la prueba.

El número se duplicó en seis meses y todavía deja más de la mitad de las tareas incompletas. El mismo agente alcanza un 77,67% en la puntuación parcial, que suma las etapas cumplidas. La distancia entre los dos porcentajes es lo que le interesa a la operación: un registro completado en tres cuartas partes no es un registro, y alguien tendrá que descubrir qué cuarta parte faltó.

## Por qué el piloto funciona y la operación falla

Un agente que acertó la tarea en la demostración probó que puede hacerla. Repetirla es otra propiedad, y necesita otra prueba. Un [estudio de abril de 2026 sobre confiabilidad](https://arxiv.org/html/2604.17849v1) ejecutó las mismas tareas diez veces con un agente fuerte: acertó al menos una vez en cerca del 78% de ellas y acertó las diez veces en apenas el 36%.

La documentación de los proveedores va en la misma dirección. El [material de capacitación de Microsoft](https://learn.microsoft.com/en-us/training/modules/automate-desktop-web-tasks-computer-use-copilot-studio/3-evaluate-computer-use-scenarios) informa un éxito de aproximadamente el 80% en tareas web y el 35% en aplicaciones de escritorio. Los selectores de fecha personalizados, las listas dinámicas y las pantallas que cargan de a poco son fuentes comunes de falla. El sistema heredado instalado en la computadora, que es el caso más citado para justificar el computer use, es justamente donde menos acierta.

La forma del error pesa tanto como la frecuencia. Un robot de RPA que no encuentra el botón suele detenerse y abrir una excepción. El agente busca otro camino, a veces encuentra un campo parecido, lo completa e informa que terminó.

> El robot que se rompe avisa; el agente que se equivoca puede entregar el error como tarea terminada.

## RPA o computer use: la cuenta que decide

RPA es la automatización que repite clics y teclas según un guion fijo, sin interpretar la pantalla. Un [experimento académico publicado en 2025](https://arxiv.org/abs/2509.04198) comparó UiPath con el agente de Anthropic en tres desafíos. En la extracción de documentos, el RPA tardó 20 segundos y acertó diez de diez; el agente tardó 203 segundos y acertó seis de diez. Para construirlo, el orden se invierte: cerca de 240 minutos en el RPA y 15 en el agente. La muestra es pequeña y los modelos evolucionaron desde entonces, pero la forma del intercambio sigue siendo útil: el agente es barato de crear y caro de ejecutar.

En Copilot Studio, [cada paso consume 5 créditos en el modelo estándar y 15 en el premium](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use). Con el paquete de 25 mil créditos a US$ 200, eso da US$ 0,04 o US$ 0,12 por paso. Una tarea de 25 pasos sale US$ 1 en el modelo estándar. Hecha 40 veces por día, en 22 días hábiles, cuesta cerca de US$ 880 por mes, y US$ 2.640 en el premium.

Un especialista en Power Platform estima en [US$ 230 por mes](https://forwardforever.com/computer-using-agents-not-yet-the-new-rpa/) la licencia de un robot de RPA con máquina alojada. Con esa referencia, el punto de equilibrio queda cerca de 230 ejecuciones mensuales de la misma tarea. Por debajo, la licencia del agente cuesta menos; por encima, el RPA lleva ventaja. La cuenta deja fuera desarrollo, mantenimiento y verificación, que mueven el punto de equilibrio en cada empresa.

## El orden de elección que recomendamos

La pantalla es la interfaz hecha para personas. Por eso entra al final de la lista, una vez agotadas las que se hicieron para sistemas.

1. **API o servidor MCP.** Si el sistema la ofrece, úsala. La respuesta es estructurada, el error tiene código y el permiso está controlado. Conviene volver a preguntarle al proveedor, porque la respuesta de hace tres años puede haber cambiado.
2. **Archivo o base de datos.** Una exportación programada o una vista de lectura en la base resuelve buena parte de las consultas sin abrir ninguna pantalla.
3. **RPA.** Sirve para pantalla estable, regla fija y volumen alto. El costo por ejecución baja con el uso, y la falla suele hacerse visible.
4. **Computer use.** Sirve para volumen bajo, pantallas que varían y tareas que piden interpretación, siempre que el resultado se pueda verificar y deshacer.
5. **Persona.** Los pagos, las firmas, la aceptación de términos y el envío de obligaciones legales siguen a cargo de alguien que responde por ellos.

El punto 1 suele trabarse por un motivo organizacional. Cuando la API existe y nadie decidió quién es dueño del dato, el agente en la pantalla se vuelve un desvío que esconde el pendiente. Es el mismo punto que hace que [la integración entre Salesforce y ERP se detenga en el acuerdo entre áreas](/blog/es/integracao-salesforce-erp.html), y automatizar el clic no lo resuelve.

El propio Salesforce ilustra la regla. En [SCUBA, una prueba del área de investigación de Salesforce con 300 tareas de CRM](https://arxiv.org/abs/2509.26506), publicada en septiembre de 2025, los mejores agentes de pantalla completaron hasta el 39% de las tareas sin demostración previa y el 50% con ella. La plataforma tiene API para casi todo eso. Un agente que actualiza una oportunidad haciendo clic en un botón paga más para acertar menos.

## Seis controles antes de poner el agente en producción

Cuando la tarea pasa el filtro y el computer use es de verdad la mejor opción, el proyecto pasa a ser de control. Estos son los seis puntos que pedimos antes de liberar.

1. **Verificación fuera del agente.** Otro mecanismo confirma el resultado: una consulta, un informe, el número de comprobante. La palabra del agente no cuenta como prueba.
2. **Prueba repetida.** Ejecuta cada caso al menos diez veces y registra cuántos salieron bien en todas. Ese es el porcentaje que vale para la operación.
3. **Máquina aislada.** Entorno dedicado, sin correo ni archivos de nadie, y acceso solo a los sitios de la tarea. La [documentación de Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) recomienda las dos medidas.
4. **Usuario propio.** El agente entra con [su propia identidad y sus permisos, nunca con el login prestado de un empleado](/blog/es/identidade-agente-ia-credencial-propria.html). Sin eso, el log del sistema heredado le atribuye el error a la persona equivocada.
5. **Límite de pasos y de costo.** Si la tarea normal usa 25 pasos, interrúmpela en 50 y envíala a una cola humana. El tope evita que una pantalla inesperada consuma el presupuesto.
6. **Detención antes de lo irreversible.** El agente completa y una persona envía. Después de medir la tasa de acierto, se pueden liberar los casos simples.

El aislamiento tiene un motivo adicional. El agente lee todo lo que aparece en la pantalla, incluso un texto plantado para engañarlo, y puede tratarlo como una orden. Es la inyección de instrucciones, uno de los [riesgos de seguridad que el piloto no prueba](/blog/es/seguranca-de-agentes-piloto-nao-testa.html). Las capturas de pantalla también registran datos personales, por lo que necesitan plazo de retención y control de acceso.

El mejor uso que vemos hoy para el computer use es el de puente. Cubre la tarea que nadie integró, muestra cuánto volumen hay ahí y genera el número que justifica pedir la API o construir el RPA. Tratado como puente, tiene fecha de revisión; tratado como solución definitiva, se vuelve un sistema heredado más, ahora cobrado por clic.

## Preguntas que siempre vuelven

Tres dudas aparecen cuando la empresa evalúa poner un agente a operar sistemas por la pantalla.

## ¿El computer use reemplaza al RPA?

El computer use no reemplaza al RPA en tareas estables y de alto volumen, donde el guion fijo es más rápido, más barato por ejecución y más previsible. El agente gana donde el RPA es caro de construir: bajo volumen, pantallas que varían y pasos que piden interpretación.

Los dos pueden convivir en el mismo proceso. El RPA hace el camino conocido y el agente trata la excepción, con verificación al final.

## ¿Cuánto cuesta un agente que opera la pantalla?

El costo depende del número de pasos por tarea. En Copilot Studio, un paso consume 5 créditos en el modelo estándar, lo que equivale a US$ 0,04 en el paquete de 25 mil créditos por US$ 200. Una tarea de 25 pasos ronda US$ 1, y en el modelo premium el valor se triplica.

Suma a ese valor la máquina, las pruebas repetidas y el tiempo de quien verifica el resultado.

## ¿Es seguro dejar que un agente de IA use la computadora de la empresa?

Es aceptable en un entorno aislado, con usuario propio, lista de sitios permitidos y aprobación humana antes de acciones irreversibles. En la computadora de un empleado, con sus sesiones abiertas, el riesgo es alto, porque el agente puede seguir instrucciones escondidas en una página y actuar con los permisos de esa persona.

Microsoft informa que la herramienta de Copilot Studio no está destinada a transacciones financieras. Es un buen punto de partida para definir qué queda fuera.
