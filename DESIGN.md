# Design

Sistema visual de la web de Manuela Fernández, abogada. Referencia: despachos de primer nivel de EE. UU., con el retrato de la abogada como protagonista. Todo vive en `css/styles.css`.

## Mundo

- **Papel blanco** para leer y **campos de tinta azul marino** en las zonas de peso: hero de inicio, cabeceras de páginas interiores, bloque de llamada a la acción y pie.
- **Dos acentos con funciones separadas.** Azul acero para lo interactivo (enlaces, foco). Dorado viejo como ornamento: filetes finos, comillas, numerales, viñetas, la placa del retrato y el *hover* sobre tinta. El dorado nunca va en cuerpo de texto, fondos grandes, degradados ni brillos.
- **Esquinas rectas y filetes de 1px.** La estructura se dibuja con líneas, no con tarjetas.

## Color (tokens en `:root`)

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0F1C2E` | Campos oscuros, títulos, botón principal |
| `--ink-2` | `#1A2B42` | Fondo del retrato, fila "¿Tu caso no aparece?" |
| `--ink-3` | `#091321` | Pie |
| `--on-ink-mid` | `#C3CEDB` | Texto secundario sobre tinta |
| `--on-ink-low` | `#93A4B8` | Etiquetas y migas de pan sobre tinta |
| `--paper` / `--stone` | `#FFFFFF` / `#F1F3F6` | Fondo / secciones alternas |
| `--text` / `--mid` / `--light` | `#1C2431` / `#485264` / `#5F6A7D` | Texto de cuerpo, secundario, terciario (AA sobre blanco y piedra) |
| `--line` | `#D7DCE3` | Filetes |
| `--accent` / `--accent-ink` | `#2A5A8A` / `#A9C1DB` | Acento interactivo sobre claro / sobre tinta |
| `--gold` / `--gold-deep` | `#C6A15B` / `#8A6A2E` | Ornamento sobre tinta (7:1) / sobre papel (5:1) |
| `--gold-line` | `rgba(198,161,91,.45)` | Filetes dorados sobre tinta |

Los nombres antiguos (`--clr-gold-light`, `--clr-mid`, `--clr-cream`…) siguen definidos como alias porque los usan estilos en línea del HTML. Los nuevos estilos deben usar los tokens nuevos.

## Tipografía

- **Libre Caslon Display** (`--ff-display`): titulares grandes (hero, títulos de sección y de página, nombres de área). Peso 400 siempre; `font-synthesis: none`.
- **Libre Caslon Text** (`--ff-serif`): subtítulos, citas, cursivas, preguntas frecuentes, nombre en el pie de foto.
- **Public Sans** (`--ff-sans`): cuerpo e interfaz. Navegación, botones y etiquetas en mayúsculas con tracking `.12–.2em`, mínimo `.72rem`.

Caslon es la letra de la tradición documental americana; Public Sans es la tipografía cívica de la administración de EE. UU.

## Componentes

- **Botones:** rectangulares, 50px de alto, mayúsculas. `.btn-primary` es tinta sobre claro y se invierte a blanco dentro de `.hero`, `.cta-banner`, `.page-hero` y `.sidebar-card--dark`.
- **`.link-arrow`:** enlace secundario subrayado con flecha.
- **Índice de áreas (`.areas-grid` / `.area-card`):** filas separadas por filetes con tres columnas (título en Caslon · descripción · "Ver más"). Al pasar el ratón la fila se rellena de tinta y el contenido se desplaza con `transform`. Los iconos y números de las tarjetas antiguas quedan ocultos.
- **Marca (balanza):** redibujo de la balanza del logotipo de MAFE Abogados, con trazo grueso para que se lea a 16 px. Dorado sobre tinta en `favicon.svg`, `favicon-32.png`, `icon-192.png`, `apple-touch-icon.png` (a sangre, iOS redondea) e `img/og-image.jpg`. En la web solo aparece pequeña junto al nombre (`.navbar__logo-mark` en `--gold-deep`, `.footer__logo-mark` en `--gold`), como SVG en línea con `currentColor`: la protagonista sigue siendo la abogada.
- **Retrato (`.portrait`):** `<figure>` con `img/manuela-fernandez.webp` (y versión `-sm`) y un pie de foto sobre una placa de tinta. Si falta la imagen, `onerror` la retira y queda un monograma "MF" sobre `--ink-2`.
- **Cita (`.pull-quote`), credenciales (`.bio-facts`, `.credentials`), proceso (`.process-step`)** se apoyan en filetes superiores de tinta, sin iconos.
- **Página de servicio:** cabecera de tinta, cuerpo de unos 70 caracteres por línea, listas con marcador cuadrado dorado, cita entre dos filetes y preguntas frecuentes con un "+" que gira.

## Movimiento

Hay un único momento firmado: en la carga del inicio, el retrato se descubre como un telón (`clip-path`) mientras el texto sube. El resto se limita a apariciones discretas al hacer scroll y a transiciones de color o `transform`. Todo se anula con `prefers-reduced-motion`.

## Reglas

- Nada de palabras resaltadas en color o cursiva dentro de los titulares: el titular se lee seguido.
- Nada de etiquetas pequeñas en mayúsculas encima de los títulos (se eliminaron `section-label` y `page-hero__badge`).
- Nada de tiras de cifras grandes ni rejillas de tarjetas iguales con icono.
- Ni testimonios ni cifras de resultados inventadas (ver PRODUCT.md).
