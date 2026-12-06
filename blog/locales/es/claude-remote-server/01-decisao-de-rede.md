Tenía un portátil sin usar y quería continuar un trabajo cuando estuviera lejos del escritorio. Lo utilicé para estudiar una pregunta de redes: ¿cómo llegar al equipo manteniendo el terminal fuera de Internet pública?

## Una VPN cambia el límite de acceso

Comparé usar un VPS, redirigir un puerto SSH y reutilizar el equipo que ya tenía. En el diseño que documenté, WireGuard termina en el router. Tras conectarse a la VPN, el dispositivo autorizado puede llegar al portátil que ejecuta SSH.

Separar las capas ayuda a diagnosticar problemas. La VPN proporciona la ruta de red, SSH autentica la sesión y tmux mantiene abierto el trabajo cuando el móvil pierde la conexión. Ese alcance termina al apagar o reiniciar el equipo.

## Qué quedó del laboratorio

El repositorio contiene la topología, ejemplos de configuración y scripts para preparar el equipo e iniciar sesiones. El trabajo quedó como laboratorio documentado, pendiente de una validación integral de despliegue. El requisito era llegar al equipo necesario y mantener el resto de la LAN fuera del alcance.

Me quedé con una idea para otros proyectos: identificar primero el servicio al que hace falta llegar y después decidir cuánto acceso debe dar la red.
