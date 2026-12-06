En una porra de fútbol amateur, la discusión suele llegar después del partido: quién envió su pronóstico a tiempo, quién acertó y cómo cambió la clasificación. Quise modelar esas reglas sin dinero, monedero ni pagos.

## Las reglas quedan fuera de la interfaz

La base de datos representa competiciones, partidos, participantes y pronósticos. Un resultado solo puede puntuar los pronósticos de ese partido. La hora de inicio determina cuándo se cierran los envíos.

Aislé la comparación de marcadores en una función que recibe el pronóstico y el resultado. Así puedo probar aciertos exactos, errores y combinaciones sin iniciar el frontend ni conectarme a la base de datos. El modelo trata de forma distinta los pronósticos simples y múltiples.

## La clasificación se actualiza como una unidad

Al cerrar un partido, el resultado y los puntos deben seguir siendo coherentes. El caso de uso calcula los puntos y registra el cierre de forma atómica para evitar que un fallo deje la clasificación a medias. Repetir la operación no debe puntuar el mismo partido dos veces.

El estudio documentado cubre el modelado de dominio con NestJS, Prisma, PostgreSQL y un frontend en React. Queda como estudio de software, sin operación de apuestas ni servicio alojado.
