AGENCIA DE AUTOS — SITIO WEB HTML, CSS Y JAVASCRIPT
===================================================

CÓMO ABRIR
1. Descomprime el ZIP en una carpeta.
2. Abre index.html en tu navegador para probar el sitio.
3. Para editar el código, abre la carpeta en Visual Studio Code o Visual Studio.
   En Visual Studio Code: Archivo > Abrir carpeta...
4. Se necesita internet para cargar las fuentes y las fotografías de ejemplo alojadas en Unsplash.

ORGANIZACIÓN
index.html              Estructura, textos, secciones, enlaces y tarjetas de autos.
assets/css/styles.css   Colores, diseño, tamaños, responsive y fotografías.
assets/js/main.js       Selección neón, panel de detalles, slider y menú móvil.
assets/img/             Coloca aquí tus fotografías propias.

CÓMO CAMBIAR UNA FOTO DE AUTO
1. Copia tu imagen a assets/img/, por ejemplo: mi-audi.jpg
2. Abre assets/css/styles.css.
3. Busca .car-img-1, .car-img-2, .car-img-3 o .car-img-4.
4. Cambia la propiedad background-image por una ruta local, por ejemplo:
   background-image: url("../img/mi-audi.jpg");
5. Usa una imagen horizontal y de buena resolución para mejores resultados.

CÓMO AGREGAR OTRO AUTO
1. Abre index.html y busca la sección <!-- TARJETAS DE AUTOS -->.
2. Copia uno de los bloques <button class="car-card"...> completos.
3. Cambia data-name, data-price, data-year, data-km, data-fuel y data-description.
4. Cambia el nombre, precio y características visibles dentro de la tarjeta.
5. Asigna una clase nueva, por ejemplo car-img-5, al contenedor de la imagen.
6. En styles.css agrega .car-img-5 { background-image: url("../img/mi-auto.jpg"); }
   La selección y el panel de detalles funcionan automáticamente con las tarjetas nuevas.

CÓMO CAMBIAR COLORES
En la parte superior de styles.css, edita las variables dentro de :root:
--bg       fondo oscuro
--text     texto claro
--muted    texto secundario
--neon     color del marco seleccionado y acentos
--pink     acento rosa

CÓMO EDITAR CONTACTO Y SECCIONES
- En index.html busca "www.agencia.com", "+52 000 000 0000" y "Tu ciudad, México".
- Actualiza también los enlaces href de la web y WhatsApp.
- Puedes cambiar títulos, textos, servicios, navegación y cifras directamente en index.html.
- Para quitar una sección completa, elimina el <section> correspondiente y su enlace del menú.
- Las cifras y precios son ejemplos: sustitúyelos por información real antes de publicar.

NOTAS
- El sitio es adaptable a celulares, tabletas y computadoras.
- Las imágenes remotas son solo ejemplos y requieren conexión a internet. Puedes reemplazarlas por archivos propios.
- Los enlaces de contacto son demostrativos; revisa que sean correctos antes de publicar.
