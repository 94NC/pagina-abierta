# Historial de entregas

Registro de los cambios de cada entrega del curso. Cada sección corresponde a un tag de Git con el mismo nombre.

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
