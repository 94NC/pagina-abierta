# Historial de entregas

Registro de los cambios de cada entrega del curso. Cada sección corresponde a un tag de Git con el mismo nombre.

## entrega-09-seo-accesibilidad · SEO on-page y accesibilidad

- `title` único por página, con la keyword principal primero y la marca al final.
- `meta description` propia de cada página, de 140 a 160 caracteres.
- Keywords integradas sin repetirlas de más: "diario de lectura", "registrar y puntuar libros", "reseñas y recomendaciones de libros", "meta de lectura", "club de lectura".
- h1 y h2 reescritos con valor semántico; por ejemplo, "Comunidad" pasa a "Comunidad lectora: reseñas y recomendaciones de libros".
- URL canónica, Open Graph con imagen PNG para redes, favicon, `theme-color` y `sitemap.xml`.
- `lang="es-AR"`, porque el contenido está en español rioplatense.
- Imágenes renombradas con nombres descriptivos (por ejemplo, `preguntas.svg` pasa a `libro-preguntas-frecuentes.svg`).
- El `alt` del logo describe su función: es un enlace al inicio.
- Contraste: los enlaces de redes del footer pasaban de mostaza sobre marrón (4.38:1, no cumplía AA) a crema con subrayado mostaza (6.58:1).
- Enlace "Saltar al contenido principal" para teclado y lectores de pantalla.
- Aviso "(se abre en una pestaña nueva)" en los enlaces externos y `autocomplete` en el formulario.
- Auditoría con axe-core (WCAG 2.1 A/AA y buenas prácticas): 0 violaciones en las 5 páginas, en celular y escritorio.

## entrega-08-animaciones · Animaciones y full-responsive

- Animaciones nativas con `@keyframes` en `base/_animaciones.scss`: el texto y la imagen del hero entran desde abajo (escalonados) y la barra de progreso se llena desde 0.
- AOS por CDN en los 5 HTML (CSS en el `head`, JS antes de `</body>`) e inicializado en `js/main.js`: las secciones aparecen con `fade-up` al hacer scroll.
- Accesibilidad: con "reducir movimiento" activado en el sistema no se anima nada (mixin `animar()` y opción `disable` de AOS).
- SCSS avanzado:
  - Placeholders `%titulo-marca`, `%superficie` y `%pastilla` en `utilities/_placeholders.scss`, aplicados con `@extend`.
  - Mixins con parámetros nuevos: `animar($nombre, $duracion, $retraso, $curva)` y `grilla-columnas($columnas, $espacio)`.
  - Mapa `$etiquetas` recorrido con `@each` para generar las variantes de color de los badges.
  - Operadores: `$espacio-xl + $espacio-xs`, `$espacio-s * 1.5`, `math.div($altura-barra, 2)`.
- El modal se movió fuera del `<main>` para que la animación de AOS no afecte su posición.
- Responsive cerrado en las 5 páginas: verificado en 16 anchos entre 375px y 1400px sin scroll horizontal, sin contenido fuera de pantalla ni texto cortado.

## entrega-07-scss · Arquitectura SCSS y refactorización completa

- Todo el CSS propio migra a SCSS en `scss/`, con `main.scss` como único punto de entrada (`@use`).
- Partials organizados en `utilities/` (variables y mixins), `base/` (reset, estilos globales y tipografía), `layout/` (header, navbar, grilla y footer) y `components/` (secciones, tarjetas, figuras, listas, formulario, botones, carousel, badges, modal y barra de progreso).
- Variables Sass para colores, tipografías, espaciados, bordes, sombras, transiciones y breakpoints: ningún color escrito a mano fuera de `_variables.scss`.
- Mixins: `desde()` para media queries mobile-first, `flex-columna`, `flex-centrado`, `titulo-marca`, `colores` y `presionar`.
- Nesting y `&` para estados (`&:hover`, `&:active`) y variantes (`&-activo`, `&-texto`).
- Se compila a un único `css/style.css`. Se elimina `styles/styles.css`, que se escribía a mano.
- Los 5 HTML solo cambian la ruta del `<link>` a `css/style.css`. Bootstrap por CDN y la navbar no cambian.
- El sitio se ve idéntico: verificado comparando capturas píxel por píxel en las 5 páginas, en celular, tablet y escritorio.

## entrega-06-git-github · Estructura avanzada y control de versiones con GitHub

- Contacto pasa a ser la tercera página completamente responsive: en escritorio, canales de atención a la izquierda y formulario a la derecha (`grid-template-areas`).
- README con el link al sitio publicado en GitHub Pages, la estructura del proyecto y la tabla de entregas.
- Se agrega este CHANGELOG.
- Flujo de trabajo con ramas `feature/...`, merge a `main` y tags por entrega.

## entrega-05-bootstrap · Integración de Bootstrap y estados interactivos

- Bootstrap 5.3 por CDN en los 5 HTML (CSS en el `head`, JS antes de `</body>`).
- La navbar propia se reemplaza por la navbar de Bootstrap con menú hamburguesa.
- Inicio: galería de lecturas con carousel.
- Cómo funciona: badges, modal con la nota personal y barra de progreso de la meta anual.
- Componentes personalizados con la paleta propia mediante variables `--bs-*`.
- Estados `:hover`, `:focus` y `:active` con `transition` en todos los elementos clicables.

## entrega-04-grid-responsive · Maquetación con CSS Grid y media queries

- CSS reescrito con estrategia mobile-first (breakpoints `min-width` de 768px y 1024px).
- Grilla maestra con `grid-template-areas` en Inicio y Cómo funciona.
- Columnas en `fr` y títulos fluidos con `clamp()`.

## entrega-03-flexbox · Layouts flexibles y espaciado

- Reset universal del box model al inicio del CSS.
- Navbar con Flexbox (logo y enlaces en extremos opuestos).
- Secciones con `display: flex` y `gap`; padding mínimo de 20px en contenedores.

## entrega-02-estilos · Estilización visual

- Hoja de estilos externa `styles/styles.css` vinculada en los 5 HTML.
- Paleta de 3 colores en HEX, tipografías de Google Fonts y fondo personalizado.
- Estilos aplicados solo con clases.

## entrega-01-estructura-html · Estructura base del sitio web

- `index.html` + 4 páginas en `pages/` con HTML5 semántico.
- Una imagen por página dentro de `figure`, con `alt` y `figcaption`.
- Navegación entre páginas y footer con redes sociales.
