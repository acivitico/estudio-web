@AGENTS.md

# Sitio del estudio de software

Sitio de la software boutique detrás de dCOA y TALG. Entidad legal: Civitico y Cía. Ltda. El estudio tiene identidad propia.

## Estado

- [x] 1. Estructura base: Next.js en Cloudflare Workers, español e inglés.
- [x] 2. Identidad visual provisoria: oscuro técnico (fondo #0C0E0D, texto #E8EAE6, gris #6B706C, acento lima #C8F031), Space Grotesk + JetBrains Mono. Colores en `globals.css`; logo zero9.studio en `components/Logo.tsx` (".studio" en gris, misma línea y tamaño legible; `withStudio={false}` deja solo zero9), favicon en `public/icon.svg` y `public/favicon.ico`.
- [x] 3. Menú, botones y portada.
- [x] 4. Secciones y textos (es/en): Servicios (con oferta para galerías), Trabajos (dCOA y Vernissage), Cómo trabajamos, Estudio, Contacto. Textos a perfilar.
- [x] 5. Publicación: sitio en https://zero9.studio (Cloudflare Workers) desde el 02/12/2026. Correo en Zoho Mail, plan gratuito, cuenta propia de zero9 (separada de las de civitico.uy y dcoa.art): buzón ac@zero9.studio con alias info@zero9.studio. MX, SPF y DKIM cargados en Cloudflare desde Zoho; DMARC (`_dmarc`, `p=none`) cargado a mano. No activar el reenvío de correo de Cloudflare: choca con los MX de Zoho.

## Decisiones

- Nombre: zero9 (zero9.studio). Nombre, dominio y datos generales viven solo en `src/config/site.ts`.
- Repositorio: `acivitico/estudio-web` (privado, nombre neutro).
- Stack: Next.js 16 + `@opennextjs/cloudflare` + wrangler + Tailwind 4. Sin ESLint por ahora (dependencias livianas).
- Idiomas sin librería: rutas `/es` y `/en`, textos en `src/i18n/dictionaries/*.json`. `src/proxy.ts` redirige `/` según el idioma del navegador (por defecto, español). Para sumar portugués: agregar `"pt"` en `src/i18n/config.ts` y crear `pt.json`.
- `cacheComponents` y `partialPrefetching` desactivados: colgaban el worker en Cloudflare y un sitio estático no los necesita.
- Sin caché R2 ni bindings extra en `wrangler.jsonc`.
- No se publican montos en el sitio.
- Oferta destacada: plataforma para galerías (en Servicios). Portada genérica.
- Servicios: consultoría con informe escrito (2 reuniones base, extras se cotizan), desarrollo a medida llave en mano con manual de uso y documentación técnica, mantenimiento con abono.
- Cada proyecto en su propio repositorio. Acá vive solo el sitio del estudio; las decisiones de cada producto se anotan en su repositorio.
- Trabajos: fichas de dCOA (dcoa.art y app.dcoa.art) y Vernissage, como producto (botones a vernissage.software, sitio del producto desde el 22/12/2026, y Plataforma a theartlabgalleries.com, que funciona sobre Vernissage; mismos nombres que dCOA). Sin montos.
- Contacto: WhatsApp Business +598 95 411 147 e info@zero9.studio (en `site.ts`).
- No se nombra a Wix ni WordPress: se habla de "sin plantillas ni constructores de sitios".
- Estudio: con nombre del fundador y enlace a LinkedIn (`site.founder` en `site.ts`) y trayectoria en Venezuela y Uruguay. Foco comercial: clientes de la región, por relaciones.
- Cursor titilante (guion bajo en lima, clase `cursor` en `globals.css`): es un sello de la identidad y se conserva aunque cambie el logo. Hoy va al final de la frase principal de la portada (es/en). Usarlo con moderación, en uno o dos lugares más como mucho (por ejemplo, un título de sección clave), para que no pierda efecto.
- Escudo de Civitico (`components/CiviticoMark.tsx`) solo en el pie, como entidad legal.
- Sitio de una sola página con secciones por ancla (`#services`, `#work`, `#process`, `#about`, `#contact`). Los ids están en `components/Header.tsx`.
- Menú de celular con `<details>` y un componente cliente mínimo que lo cierra al tocar un enlace.
- Advertencia anotada: lo oscuro y técnico puede sentirse menos cercano para pymes; reevaluar con los textos.

## Forma de trabajar

- Responder en español. Textos del sitio con tuteo neutro (tú), sin voseo.
- Sin emojis en interfaz, commits ni documentación.
- Mostrar cambios y pedir confirmación antes de cada commit y push. `git status` y archivos por nombre; nunca `git add -A`, `git add .` ni carpetas enteras.
- Revisión de secretos antes de cada commit. Credenciales solo en `.env.local` / `.dev.vars`, o como secretos de Cloudflare.
- Preguntar antes de instalar dependencias o cambiar la estructura. Evitar dependencias pesadas.
- Avanzar de a una sección y avisar cuando se puede ver en `localhost:3000` (también vista de celular).
- Respuestas cortas.

## Comandos

- `npm run dev`: desarrollo en `localhost:3000`.
- `npm run preview`: arma y prueba como en Cloudflare.
- `npm run deploy`: publica en Cloudflare.

## Pendientes conocidos

- Dominio: evaluar comprar cero9.studio para redirigir a zero9.studio.
- Correo: si el correo gana peso comercial, evaluar unificar los tres dominios (civitico.uy, dcoa.art, zero9.studio) en una cuenta paga de Zoho (Mail Lite, con IMAP).
- Después de publicar: asistente de IA (tech advisor) y WhatsApp con IA, siempre identificándose como asistente, sin dar precios ni plazos, derivando a Alfredo.
- Trabajos: sumar nuevos casos solo cuando haya más desarrollos terminados.
- Clave de API de Claude `zero9-whatsapp` (espacio de trabajo `zero9-whatsapp` en la Console, sin vencimiento, creada el 13/12/2026): renovarla una vez al año, antes del 13/12/2027, o enseguida si se sospecha una filtración. Crear la nueva, cargarla como secreto en el Worker del repositorio `zero9-whatsapp` y recién después desactivar la anterior.

- `npm audit` marca 3 avisos moderados (glob/minimatch) dentro de `@opennextjs/cloudflare`. Solo se usan al armar el sitio, no en el sitio publicado. Revisar cuando el adaptador se actualice.
