# Página Abierta - Tu diario de lectura

Espacio donde cualquier persona puede registrar los libros que leyó o quiere leer, puntuarlos, escribir notas sobre lo que le dejó cada uno y recomendarlos a la comunidad.

Proyecto del curso de Desarrollo Web de Coderhouse.

## Sitio publicado

👉 [https://94nc.github.io/pagina-abierta/](https://94nc.github.io/pagina-abierta/)

## Páginas

| Página | Archivo | Responsive completo |
|---|---|---|
| Inicio | `index.html` | Sí |
| Cómo funciona | `pages/como-funciona.html` | Sí |
| Contacto | `pages/contacto.html` | Sí |
| Comunidad | `pages/comunidad.html` | Estilos y adaptación básica |
| Preguntas frecuentes | `pages/faq.html` | Estilos y adaptación básica |

## Estructura

```
pagina-abierta/
├── index.html
├── README.md
├── CHANGELOG.md
├── pages/
│   ├── como-funciona.html
│   ├── comunidad.html
│   ├── faq.html
│   └── contacto.html
├── img/
└── styles/
    └── styles.css
```

## Tecnologías

- **HTML5 semántico:** header, nav, main, section, article, figure, hgroup, footer.
- **CSS3 propio:** paleta en variables, Google Fonts (Playfair Display y Lato), Flexbox, CSS Grid con `grid-template-areas` y diseño mobile-first con breakpoints en 768px y 1024px.
- **Bootstrap 5.3 (CDN):** navbar con menú hamburguesa, carousel, modal, badges y barra de progreso, personalizados con la paleta propia.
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
