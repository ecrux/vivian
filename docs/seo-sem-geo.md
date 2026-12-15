# SEO, SEM y GEO · Vivian Baquero, Concejo de Villavicencio 2027

Qué está hecho en el código y qué falta hacer fuera de él para posicionar la landing rápido.

## Ya implementado en la landing

**SEO (Google, Bing)**
- Título y descripción pensados para las búsquedas «Vivian Baquero», «Concejo de Villavicencio 2027» y «candidatos Concejo Villavicencio».
- URL canónica, `robots` con vista previa de imagen grande y etiquetas geográficas (Villavicencio, Meta: `CO-MET`).
- Datos estructurados JSON-LD: `WebSite`, `WebPage`, `Person` (la candidata, con su ciudad y sus temas) y `FAQPage`.
- `sitemap.xml` con imágenes y `robots.txt`, generados al compilar.
- El contenido completo (propuestas, compromisos y preguntas) está en el HTML inicial, no solo en JavaScript.
- Imagen para compartir de 1200×630 (`public/img/og-vivian.jpg`) para WhatsApp, Facebook y X.
- Un solo `h1` (el nombre), secciones con `h2`/`h3` y textos alternativos en todas las fotos.

**GEO (ChatGPT, Gemini, Perplexity, Claude)**
- Sección «Preguntas frecuentes» con respuestas cortas y factuales, que es el formato que los asistentes citan.
- `llms.txt`: resumen en Markdown de quién es, qué propone y cómo trabajará.
- `robots.txt` permite explícitamente a GPTBot, OAI-SearchBot, Google-Extended, PerplexityBot, ClaudeBot y Applebot.
- El HTML inicial ya trae el contenido; estos rastreadores no ejecutan JavaScript.

**SEM (Google Ads, Meta Ads)**
- Google Tag Manager, GA4, etiqueta de Google Ads y píxel de Meta: cada uno se activa con su variable en `.env`.
- Conversión `generate_lead` (GA4/Tag Manager), conversión de Ads y evento `Lead` de Meta al enviar el formulario.
- Eventos de clic: `cta_sumate`, `contact_whatsapp` y `social_click`.
- Los parámetros `utm_*`, `gclid` y `fbclid` se guardan durante la visita y viajan con cada registro del formulario.

## Checklist de lanzamiento

1. **Dominio.** Comprar un dominio corto (ej. `vivianbaquero.co`), publicarlo con HTTPS y definir `VITE_SITE_URL`.
   Sin esa variable no se genera la URL canónica ni el sitemap.
2. **Google Search Console.** Verificar el dominio, enviar `https://DOMINIO/sitemap.xml` y pedir la indexación de la portada.
3. **Bing Webmaster Tools.** Importar desde Search Console y enviar el sitemap. Bing alimenta la búsqueda de ChatGPT y de Copilot.
4. **Redes con el mismo nombre.** Usar «Vivian Baquero» en todos los perfiles, con el enlace a la web en la biografía.
   Poner las URL reales en `SOCIALS` (`src/data/campaign.ts`): entran al JSON-LD como `sameAs`, lo que ayuda a Google
   y a los asistentes a saber que todo es de la misma persona.
5. **Enlaces locales.** Notas en medios del Meta (Llano 7 Días, emisoras y portales locales), juntas de acción
   comunal, organizaciones aliadas. Cada mención con enlace a la web pesa mucho en una búsqueda local.
6. **Medición.** Crear un contenedor de Tag Manager con GA4 y la conversión de Google Ads, y el píxel de Meta. Poner los ids en el hosting.
7. **Contenido vivo.** Cada propuesta nueva, agenda o rendición de cuentas en la web primero y luego en redes.
   Un sitio que cambia seguido se rastrea más seguido.

## SEM: estructura sugerida de campañas

**Antes de pautar:** la publicidad política tiene reglas propias.
- **Meta.** Exige autorizar al anunciante para «temas sociales, elecciones o política» y poner el descargo «Pagado por».
- **Google.** Revisar la política de anuncios electorales vigente para Colombia.
- **Ley colombiana.** La propaganda electoral pagada tiene plazos y topes fijados por la ley y el CNE, y los gastos se
  reportan en Cuentas Claras. Confirmar fechas y montos con la gerencia jurídica o contable de la campaña antes de
  activar la pauta.

**Google Ads (Búsqueda)**, segmentado a Villavicencio (radio sobre la ciudad):

| Grupo de anuncios | Palabras clave (concordancia de frase o exacta) |
| --- | --- |
| Marca | «vivian baquero», «vivian baquero concejo», «vivian baquero villavicencio» |
| Elección | «candidatos concejo villavicencio», «elecciones villavicencio 2027», «concejo de villavicencio» |
| Temas | «empleo jóvenes villavicencio», «seguridad barrios villavicencio», «bibliotecas villavicencio» |

Palabras clave negativas: `empleo concejo`, `convocatoria`, `salario concejal`, `trabajo en la alcaldía`.

Anuncio de ejemplo:
- Títulos: «Vivian Baquero al Concejo» · «Villavicencio que escucha y cumple» · «Conoce sus 4 propuestas»
- Descripción: «Empleo joven, barrios seguros, educación cerca de casa y un Concejo abierto. Súmate a la campaña.»

**Meta Ads (Instagram y Facebook):** objetivo «Clientes potenciales» o «Tráfico», optimizado al evento `Lead`, con
público en Villavicencio de 18 años en adelante. Formatos: reels con Vivian en los barrios y carruseles de una propuesta por tarjeta.

**UTM para cada pieza** (así el formulario dice de dónde viene cada voluntario):

```
https://DOMINIO/?utm_source=instagram&utm_medium=paid&utm_campaign=lanzamiento&utm_content=reel-empleo
https://DOMINIO/?utm_source=whatsapp&utm_medium=referral&utm_campaign=voz-a-voz
https://DOMINIO/?utm_source=volante&utm_medium=qr&utm_campaign=comuna-5
```

## Dónde se cambia cada cosa

- Textos SEO, preguntas frecuentes, propuestas y redes: `src/data/campaign.ts`.
- Etiquetas, JSON-LD, sitemap, robots y llms.txt: `build/seo.ts`.
- Medición y eventos: `src/lib/analytics.ts`.
- Variables (dominio, formulario, ids de medición): `.env.example`.
