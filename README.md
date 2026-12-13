# Producciones YL — sitio web + panel de administración

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Supabase (BD, Storage, Auth) · Vercel.

## Qué incluye
- **Sitio público bilingüe** (ES sin prefijo, EN bajo `/en`) con hero en carrusel, 6 categorías, páginas por categoría y por servicio (URLs propias), portafolio con filtros, cotizador multi-servicio (sin compra) con guardado en BD y continuación por WhatsApp.
- **SEO**: metadatos por página, Open Graph, `hreflang`, `sitemap.xml`, `robots.txt`, JSON-LD.
- **Panel `/admin`** (separado y protegido): categorías, servicios (activar, ordenar, destacar), proyectos y filtros, hero/textos/traducciones ES-EN, subida de fotos y videos, contacto y redes, colores y tipografías, SEO, cotizaciones (estado + CSV), **borrador → vista previa → publicar**.
- Accesibilidad (foco visible, ARIA, `prefers-reduced-motion`) y rendimiento (SSG/ISR, `next/image`, lazy loading, partículas en canvas 2D sin dependencias).

## Puesta en marcha
```bash
npm install
cp .env.example .env.local   # completa las variables
npm run dev
```
Sin variables de Supabase el sitio funciona con el contenido inicial (`lib/seed.ts`); el panel y el guardado de cotizaciones requieren Supabase.

### 1. Supabase
1. Crea un proyecto y ejecuta `supabase/migrations/0001_init.sql` (tablas `site_content` y `quotes`, bucket público `media`; RLS activado sin políticas públicas).
2. En *Authentication → Users* crea al administrador (correo + contraseña).
3. Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (solo servidor) y `ADMIN_EMAILS` (correos autorizados, separados por coma).

### 2. Vercel
Importa el repositorio, agrega las mismas variables más `NEXT_PUBLIC_SITE_URL=https://produccionesyl.com` y despliega.

### 3. Primer uso
Entra a `/admin`, completa **Ajustes** (WhatsApp, correo, redes, logotipo), sube medios reales y pulsa **Publicar**.

## Seguridad
- `/admin` y `/api/admin/*` exigen sesión de Supabase **y** correo en `ADMIN_EMAILS` (middleware + verificación en cada endpoint).
- La service role key nunca llega al navegador; las subidas usan URLs firmadas de corta duración.
- `/api/quote` valida con zod, tiene honeypot y límite por IP (en memoria por instancia; para tráfico alto añade un rate-limit persistente).

## Pendientes conocidos / decisiones
- **Imágenes temporales**: las fotos de categorías y hero son recortes del mockup (`public/placeholders/`). Reemplázalas desde el panel por fotos y videos reales.
- **Logotipo**: se muestra el nombre en texto hasta subir el logotipo original (Ajustes → Marca).
- **WhatsApp**: sin número configurado, los botones abren WhatsApp sin destinatario. Define el número en Ajustes.
- **Contenido**: descripciones, características y requerimientos de los servicios son textos genéricos editables; no hay clientes, proyectos, testimonios ni precios inventados. Proyectos empieza vacío.
- **Three.js** no se incluyó: no aportaba valor frente a su costo de rendimiento.
- El panel no está probado contra un Supabase real en este entorno (sin credenciales); verifica login, guardado, subida y publicación tras configurar.
