# Devott · Sitio institucional

Sitio de Devott, socio de crecimiento para negocios y empresas de Mendoza. Páginas: `/` (inicio corto), `/servicios`, `/como-trabajamos`, `/casos`, `/nosotros`, `/paginas-web` (catálogos con pedidos por WhatsApp), `/redes` (servicio de Bianca), `/diagnostico` y legales. Sistema visual: ver la primera sección de [design.md](design.md). Tema claro y oscuro, y todo el contenido separado del código.

## Stack: Astro

- **Astro 7**, sitio 100 % estático. El HTML se genera al compilar. El JavaScript que llega al navegador es mínimo: menú del celular, tema claro/oscuro, carrusel, acordeón, animaciones de entrada y analítica.
- **CSS plano con variables** (`src/styles/global.css`), con los tokens del `design.md`. No hay framework de estilos.
- **Imágenes** con `astro:assets`: AVIF/WebP en varios tamaños y carga diferida, generadas al compilar.
- **Fuentes** autoalojadas con Fontsource (`font-display: swap`): Cormorant Garamond, DM Sans e IBM Plex Mono, los reemplazos que indica el `design.md`.
- **Vercel Analytics** sin cookies, con un evento `whatsapp_click` por cada botón de WhatsApp (propiedad `origen`).

Por qué Astro y no Vite + React como en las landings de clientes: este sitio es casi todo contenido, no una app con carrito. Astro no manda React al navegador, así que el sitio carga más rápido (Lighthouse móvil: 99 Performance, 100 Accesibilidad, 100 SEO). Además los componentes son HTML con un poco de lógica, fáciles de mantener para una sola persona.

## Correrlo

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/ para probar la versión final
```

Node 22.22 o superior (ver `.node-version`).

## Deploy en Vercel

1. Importar el repo en Vercel. Detecta Astro solo y no hace falta configurar nada más.
2. En *Settings → Environment Variables*, definir `SITE_URL` con el dominio final sin barra (ej. `https://devott.com.ar`). Se usa para la URL canónica, el sitemap, el robots.txt y la imagen de vista previa.
3. En la pestaña *Analytics*, activar Web Analytics. Los eventos personalizados (`whatsapp_click`, `demo_click`) requieren un plan que los incluya.

## Editar contenido

No hace falta tocar componentes. Todo está en estos archivos:

| Qué | Dónde |
|---|---|
| WhatsApp, correo, mensajes precargados, link del formulario, títulos de SEO | `src/config/site.ts` |
| Textos del inicio (hero, identificación, franja, títulos de sección, cierre). `*palabra*` = palabra destacada del título | `src/data/home.ts` |
| Página /como-trabajamos (problema, pilares, pasos) | `src/data/como-trabajamos.ts` |
| Método de cinco etapas | `src/data/metodo.ts` |
| Servicios (inicio y /servicios, con el ancla y el resumen de cada grupo) | `src/data/servicios.ts` |
| Casos (solo se muestran los `publicado: true`) | `src/data/casos.ts` |
| Ejemplos (demos con etiqueta "Ejemplo") | `src/data/ejemplos.ts` |
| Profesionales aliados (solo con `consentimiento: true`) | `src/data/profesionales.ts` |
| Preguntas de /como-trabajamos (solo las `publicar: true`) | `src/data/faq-home.ts` |
| Página del diagnóstico | `src/data/diagnostico.ts` |
| Textos de /paginas-web (hero, problema, planes, proceso…) | `src/data/paginas-web.ts` |
| Preguntas de /paginas-web | `src/data/faq.ts` |
| Trabajos y carrusel de /paginas-web (y capturas de Ejemplos) | `src/data/proyectos.ts` |
| Modelos de la librería (se muestran dentro de Trabajos, con "Modelo disponible") | `src/data/modelos.ts` |
| Redes y contenido | `src/data/redes.ts` |
| Equipo, textos y foto de /nosotros, video y testimonios | `src/data/equipo.ts` |

### Interruptores

- `site.diagnosticoSinCosto` (`site.ts`): en `true`, /diagnostico dice que es sin costo.
- Pregunta "¿Trabajan fuera de Mendoza?" (`faq-home.ts`): completar `respuesta` y poner `publicar: true`.
- Servicio "Personas y talento" y bloque de aliados: aparecen solos cuando `profesionales.ts` tiene alguien con `consentimiento: true`.
- Anclas viejas del inicio (`#planes`, `#redes`, `#servicios`, `#casos`, `#preguntas`…): se redirigen a sus páginas en `src/layouts/Base.astro` (`redirecciones`).

### Analítica

Eventos `whatsapp_click` (con `origen` y a veces `detalle`) y `diagnostico_click` (`origen`: hero, identificacion, servicios, cierre, header, menu-mobile, formulario). Van a Vercel Analytics siempre y a GA4 solo con las cookies aceptadas (`src/scripts/main.ts`).

### Agregar un proyecto

1. Sacar dos capturas: celular (390 × 844) y escritorio (1440 × 900). Guardarlas en `src/assets/proyectos/` como `nombre-mobile.png` y `nombre-desktop.png`.
2. En `src/data/proyectos.ts`, importarlas arriba y copiar un bloque de la lista:

```ts
import nuevoMobile from '../assets/proyectos/nuevo-mobile.png';
import nuevoDesktop from '../assets/proyectos/nuevo-desktop.png';

{
  nombre: 'Nombre del negocio',
  rubro: 'Rubro · Detalle',
  estado: 'publicado',        // 'publicado' | 'modelo' | 'en-desarrollo'
  necesidad: 'Qué necesitaba el negocio.',
  solucion: 'Qué hicimos.',
  funciones: ['Carrito', 'Pedido por WhatsApp'],
  demo: 'https://…',          // null si todavía no hay link
  capturas: { mobile: nuevoMobile, desktop: nuevoDesktop },
  enTrabajos: true,
},
```

El orden de la lista es el orden en el carrusel y en Trabajos. Si `demo` es `null`, la tarjeta muestra "Pedí la demo" y abre WhatsApp.

### Cambiar la foto del equipo

La foto de Nosotros es `src/assets/phototeam.jpeg`. Para cambiarla, reemplazar ese archivo (también sirve `.jpg`, `.png`, `.webp` o `.avif`, vertical) y volver a compilar. Sin foto, aparece un recuadro "Próximamente". La descripción (`alt`) y el pie están en `fotoEquipo`, y la presentación de cada uno (área, nombre y bio) en `equipo`, los dos en `src/data/equipo.ts`.

### Activar testimonios

Cuando haya testimonios reales, cargarlos en `testimonios.items` (`src/data/equipo.ts`) y poner `activo: true`. La sección aparece sola.

### Sumar el video de presentación

En `src/data/equipo.ts`, cambiar `videoPresentacion` por `{ url: 'https://www.youtube-nocookie.com/embed/ID', titulo: '…' }`.

## SEO

- **Datos estructurados** (`src/layouts/Base.astro`): empresa (servicio profesional en Mendoza, con equipo y contacto), sitio, página, planes como servicios (sin precios) y preguntas frecuentes. Se arman solos desde `src/data/`, así que al editar el contenido se actualizan.
- **Título y descripción:** `site.title` y `site.description` en `src/config/site.ts`. El título de la portada incluye "Páginas web para emprendedores en Mendoza".
- **Sitemap y robots:** `/sitemap-index.xml` y `/robots.txt`, con el dominio de `SITE_URL`.
- **Preguntas frecuentes:** las respuestas cerradas siguen en el HTML (`hidden="until-found"`): Google las lee y la búsqueda del navegador las abre.
- **Encabezados de seguridad y caché** en `vercel.json`.

### Google Search Console

1. Entrar a https://search.google.com/search-console y agregar una propiedad de tipo **Prefijo de URL** (no "Dominio": esa pide tocar DNS y no se puede con una dirección `.vercel.app`). Escribir la dirección exacta del sitio, ej. `https://devott.vercel.app`.
2. Elegir **Etiqueta HTML**, copiar solo el valor de `content="…"` y pegarlo en `googleVerification` (`src/config/site.ts`), o cargarlo en Vercel como `PUBLIC_GOOGLE_SITE_VERIFICATION`. Publicar y tocar **Verificar**.
3. En **Sitemaps**, enviar `sitemap-index.xml`.
4. Al pasar al dominio propio, agregarlo como propiedad nueva. Con el dominio sí se puede usar el tipo **Dominio** y el registro TXT, en el panel del lugar donde se compró.
5. Crear el perfil de **Google Business** de Devott en Mendoza con el mismo nombre, teléfono y link. Es lo que más ayuda a aparecer en búsquedas locales.

## Estructura

```
src/
  config/site.ts        contacto y mensajes de WhatsApp
  data/                 contenido editable
  assets/proyectos/     capturas de los trabajos
  components/           una sección por archivo
  components/v2/        sistema visual de planos (títulos, hojas, plano del método…)
  lib/                  schema.org, títulos con palabra destacada, servicios visibles
  layouts/Base.astro    <head>, SEO, Open Graph, schema.org
  scripts/main.ts       analítica y animaciones
  styles/global.css     tokens y estilos base
  pages/                una página por archivo (index = inicio)
  pages/robots.txt.ts   robots.txt con la URL del sitio
public/                 favicon, apple-touch-icon, og.png
```

## Pendientes

Ver [TODO.md](TODO.md).
