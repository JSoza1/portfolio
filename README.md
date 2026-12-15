# 👨‍💻 Portfolio personal

Portfolio de desarrollador Full Stack que presenta mis tecnologías, proyectos seleccionados, experiencia laboral y medios de contacto en una sola página.

## Características

- Diseño adaptable a pantallas de PC y celulares, con menú móvil.
- Hero con video de fondo en bucle y accesos al CV, LinkedIn y GitHub.
- Fondo animado mediante una secuencia de imágenes que avanza y retrocede con el scroll.
- Tecnologías agrupadas por categoría, con logos y nombres visibles.
- Secciones de proyectos, experiencia y contacto, además de un botón para volver arriba.
- La secuencia de scroll respeta la preferencia del dispositivo de reducir el movimiento.

## Tecnologías del sitio

El portfolio está desarrollado con **HTML, CSS y JavaScript**, sin framework ni backend. La animación de scroll se dibuja en un elemento `canvas`. Los logos, imágenes, video, fotogramas y CV se encuentran dentro del proyecto; las tipografías se cargan desde Google Fonts.

## Estructura

```text
portfolio-nuevo/
├── index.html       # Contenido y estructura de la página
├── styles.css       # Estilos y adaptación a distintos tamaños de pantalla
├── script.js        # Menú, tecnologías y animación del scroll
├── assets/          # Video del hero, imágenes de proyectos y CV
├── frames/          # Fotogramas de la animación del fondo
├── tech-logos/      # Logos locales de tecnologías y redes
└── README.md
```

## Actualizar el contenido

- **Textos, proyectos, experiencia y contacto:** editar `index.html`.
- **Tecnologías:** editar `techGroups` y `localLogos` en `script.js`; guardar los logos nuevos en `tech-logos/`.
- **CV y video del hero:** reemplazar los archivos correspondientes dentro de `assets/`.
- **Animación del scroll:** los fotogramas están en `frames/`; si cambia su cantidad, actualizar `totalFotogramas` en `script.js`. La sincronización de la explosión se ajusta en la función `update`.

Desarrollado por **Jsoza**.
