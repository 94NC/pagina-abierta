# Historial de entregas

Registro de los cambios de cada entrega del curso. Cada sección corresponde a un tag de Git con el mismo nombre.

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
