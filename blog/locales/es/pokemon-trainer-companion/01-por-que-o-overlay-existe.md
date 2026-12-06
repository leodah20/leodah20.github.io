Quería consultar información sin salir del juego ni buscar una captura en la galería. La parte interesante era cómo obtener e interpretar esa información.

## Del fotograma al contexto

El prototipo usa la captura autorizada por Android. El reconocimiento óptico de caracteres se ejecuta en el dispositivo e intenta extraer campos como la especie, CP y HP. La aplicación decide qué resultados puede mostrar. Para un análisis adicional, el diseño utiliza el texto extraído en lugar de la imagen completa.

Separar la captura, el reconocimiento y la interpretación permitió detectar el origen de cada error. Si el OCR devuelve texto incompleto, el backend no puede garantizar qué había en la imagen. El resultado debe admitir incertidumbre y un cambio de pantalla debe tratarse como un cambio de contexto.

## Qué demostró el prototipo

El estudio combinó React Native, código nativo de Android y un backend NestJS. La captura se verificó en el emulador. Las pruebas descritas en un dispositivo físico cubrieron las pantallas de la aplicación y la función de consulta. La validación del overlay completo en distintos dispositivos queda fuera de esas pruebas.

Cerré el trabajo como prototipo de integración, con el flujo documentado, la función de cada componente y los límites de sus pruebas.
