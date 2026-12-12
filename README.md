# Página Abierta - Tu diario de lectura

Espacio donde cualquier persona puede registrar los libros que leyó o quiere leer, puntuarlos, escribir notas sobre lo que le dejó cada uno y recomendarlos a la comunidad.

Proyecto del curso de Desarrollo Web de Coderhouse.

## Sitio publicado

👉 **https://94nc.github.io/pagina-abierta/**

## Páginas

| Página | Archivo | Responsive completo |
|---|---|---|
| Inicio | `index.html` | Sí |
| Cómo funciona | `pages/como-funciona.html` | Sí |
| Contacto | `pages/contacto.html` | Sí |
| Comunidad | `pages/comunidad.html` | Sí |
| Preguntas frecuentes | `pages/faq.html` | Sí |

## Estructura

```
pagina-abierta/
├── index.html
├── sitemap.xml          # mapa del sitio para buscadores
├── README.md
├── CHANGELOG.md
├── pages/
│   ├── como-funciona.html
│   ├── comunidad.html
│   ├── faq.html
│   └── contacto.html
├── package.json         # script para compilar SCSS
├── img/
├── js/
│   └── main.js          # inicializa AOS
├── css/
│   └── style.css        # generado por Sass: no se edita a mano
└── scss/
    ├── main.scss        # único punto de entrada (@use)
    ├── utilities/       # _variables.scss, _mixins.scss, _placeholders.scss
    ├── base/            # _base.scss, _animaciones.scss, _tipografia.scss
    ├── layout/          # _header.scss, _nav.scss, _grid.scss, _footer.scss
    └── components/      # _buttons.scss, _cards.scss, _carousel.scss, _forms.scss, ...
```

## Cómo compilar los estilos

Los estilos se escriben **solo** en `scss/`. El archivo `css/style.css` es el resultado de la compilación.

Requiere [Node.js](https://nodejs.org). La primera vez:

```bash
npm install
```

Después:

```bash
npm run build   # compila una vez
npm run watch   # recompila automáticamente cada vez que guardás un .scss
```

## Tecnologías

- **HTML5 semántico:** header, nav, main, section, article, figure, hgroup, footer.
- **SCSS (Sass):** arquitectura de partials en `utilities/`, `base/`, `layout/` y `components/`, variables, mapas con `@each`, mixins con parámetros, placeholders con `@extend`, operadores matemáticos, nesting y `&`, compilado a un único `css/style.css`.
- **Diseño propio:** paleta de colores, Google Fonts (Playfair Display y Lato), Flexbox, CSS Grid con `grid-template-areas` y diseño mobile-first con breakpoints en 768px y 1024px.
- **Animaciones:** `@keyframes` propios (entrada del hero y barra de progreso) y [AOS](https://michalsnik.github.io/aos/) por CDN para animar las secciones al hacer scroll. Se respeta la preferencia "reducir movimiento" del sistema.
- **Bootstrap 5.3 (CDN):** navbar con menú hamburguesa, carousel, modal, badges y barra de progreso, personalizados con la paleta propia.
- **SEO on-page:** `title` y `meta description` únicos por página, keywords en h1, h2 y texto, URL canónica, Open Graph (imagen para compartir en redes), `sitemap.xml` y nombres de archivo descriptivos.
- **Accesibilidad:** `alt` descriptivo en todas las imágenes, contraste AA verificado (mínimo 5.8:1), enlace "Saltar al contenido principal", avisos de enlaces externos para lectores de pantalla, `autocomplete` en el formulario y respeto de "reducir movimiento". Auditado con axe-core: 0 violaciones.
- **Git y GitHub:** commits descriptivos, ramas `feature/...` y publicación en GitHub Pages.

## Historial de entregas

Cada entrega está marcada con un **tag** de Git. Para ver el código tal como quedó en una entrega, entrá a la pestaña **Tags** del repositorio (o ejecutá `git checkout <tag>`). El detalle de cada una está en [CHANGELOG.md](CHANGELOG.md).

| Tag | Entrega |
|---|---|
| `entrega-01-estructura-html` | Estructura base del sitio web (HTML semántico) |
| `entrega-02-estilos` | Estilización visual (colores, tipografías y fondos) |
| `entrega-03-flexbox` | Layouts flexibles y espaciado (Flexbox y Box Model) |
| `entrega-04-grid-responsive` | Maquetación con CSS Grid y media queries |
| `entrega-05-bootstrap` | Integración de Bootstrap y estados interactivos |
| `entrega-06-git-github` | Estructura avanzada y control de versiones con GitHub |
| `entrega-07-scss` | Arquitectura SCSS y refactorización completa |
| `entrega-08-animaciones` | Animaciones y full-responsive |
| `entrega-09-seo-accesibilidad` | SEO on-page y accesibilidad |
