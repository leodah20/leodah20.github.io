Cada mes repetía el mismo trabajo: exportar una conversación, reunir fotos y descripciones, y averiguar a qué solicitud de servicio correspondía cada actualización. De esa rutina surgió la plataforma de incidencias de Runavolt.

## Guardar antes de interpretar

El colector archiva la fuente antes de enviar el texto para su análisis. Los mensajes, los archivos multimedia y el contexto cumplen funciones distintas. Cuando se vincula un registro a una incidencia, puedo volver al envío original y comprobar de dónde salió cada dato.

La IA local ayuda a interpretar el texto. Una foto registra lo fotografiado y una prueba registra lo medido. El equipo sigue decidiendo si el trabajo ha terminado. Una actualización puede aportar contexto y dejar la incidencia pendiente.

## La cola forma parte del producto

Si el equipo se reinicia durante una tarea, el colector necesita saber qué procesó, qué queda pendiente y qué confirmaciones ya existen. La persistencia en SQLite permite recuperar ese estado. También ayuda a distinguir la indisponibilidad temporal de la falta de información.

Esta parte del producto aporta un historial verificable para preparar el informe. El documento sigue pasando por la revisión de alguien que entiende la incidencia. La [demostración](https://leodah20.github.io/runavolt-blog-publico/es/demonstracao/) muestra el flujo con datos ficticios.
