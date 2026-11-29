---
name: seo
description: Skill para optimizar y mantener el SEO técnico y de contenido de Vynko
---

# SEO Skill · Vynko

Esta skill te guía para auditar, optimizar y monitorizar el SEO del proyecto. Cubre SEO técnico, on-page, contenido y Core Web Vitals.

## Cuándo usar esta skill

- Crear o editar landings SEO (`/control-de-stock`, `/software-gestion-argentina`, etc.)
- Auditar indexación y rastreo (sitemap, robots.txt, canonicals)
- Optimizar metadata, structured data y Core Web Vitals
- Revisar Search Console y enviar URLs a IndexNow
- Añadir nuevas páginas públicas o cambiar estructura de URLs

---

## 1. Checklist SEO Técnico (antes de deploy)

Ejecuta esta verificación cada vez que toques rutas públicas, `robots.ts`, `sitemap.ts` o layouts:

### Rastreo e indexación
- [ ] `sitemap.xml` incluye todas las URLs públicas indexables (15 URLs actuales)
- [ ] `robots.txt` permite `/` y landings; bloquea solo rutas privadas (`/dashboard/*`, `/api/*`, `/auth/*`)
- [ ] Cada landing tiene `canonical` correcto (sin trailing slash, HTTPS, `vynko.dev`)
- [ ] No hay `X-Robots-Tag: noindex` accidental en producción
- [ ] Páginas intencionalmente `noindex`: `/login`, `/auth/signup`, `/accept-invite`, `/no-access`, `/maintenance`

### Structured Data (JSON-LD)
- [ ] Layout raíz emite **una sola vez**: `Organization`, `WebSite`, `SoftwareApplication` (con `@id` estables)
- [ ] Cada landing emite: `FAQPage` + `BreadcrumbList` (referencian `@id` del SoftwareApplication, no lo duplican)
- [ ] `priceFrom` en `SoftwareApplication` sale de `getEffectivePrice(PLANS.starter.id)` — nunca hardcodeado
- [ ] Sin `aggregateRating` ni reseñas inventadas (Google penaliza)
- [ ] `serializeJsonLd` escapa `<` → `<` para no romper `<script>`

### Metadata por landing
- [ ] `buildSeoMetadata(content)` devuelve: `title`, `description`, `keywords`, `alternates.canonical`, `robots: {index: true, follow: true}`, `openGraph`, `twitter`
- [ ] `title` **sin** sufijo `| Vynko` (lo agrega el layout raíz)
- [ ] `description` ≤ 158 caracteres para no truncar en SERP
- [ ] `keywords` array relevante (no keyword stuffing)
- [ ] `openGraph.type: 'website'`, `locale: 'es_AR'`

### Rendimiento (Core Web Vitals)
- [ ] Landings públicas: `force-dynamic` **solo si** hay datos de usuario; si no, permitir cache CDN
- [ ] `Cache-Control: public, max-age=0, must-revalidate` en landings estáticas (no `private, no-store`)
- [ ] Imágenes con `next/image`, `width`/`height` explícitos, `priority` en above-the-fold
- [ ] Fuentes: `next/font` con `display: swap` y `preload`

---

## 2. Crear/editar una landing SEO

### Paso 1: Registra la ruta en `public-routes.ts`
```ts
// src/lib/marketing/public-routes.ts
export const SEO_LANDING_PAGES = [
  { slug: 'control-de-stock', label: 'Control de stock' },
  { slug: 'software-gestion-argentina', label: 'Software gestión Argentina' },
  // ... añade tu nueva landing aquí
] as const;
```

### Paso 2: Crea el contenido tipado en `seo-landing.ts`
Usa los tipos `SeoLandingContent`, `SeoProblem`, `SeoFeature`, `SeoFaq`, `SeoStep`, `SeoComparisonRow`, `SeoRelatedLink`.

**Reglas de contenido:**
- `metaTitle`: 50–60 chars, keyword principal al inicio
- `metaDescription`: ≤158 chars, incluye CTA suave ("Prueba gratis", "Ver demo")
- `h1`: coincide con intención de búsqueda, ≤70 chars
- `problems[]`: 3–5 dolores reales del comercio (no genéricos)
- `howTo[]`: guía paso a paso **única** por landing (responde "cómo hacer X")
- `comparison[]`: tabla vs. Excel/planilla, 5–7 filas
- `faq[]`: 4–6 preguntas reales de Search Console / "People also ask"
- `related[]`: 2–3 landings relacionadas (enlaza por `slug`, no por href)

### Paso 3: Crea la página en `src/app/<slug>/page.tsx`
```tsx
import { Metadata } from 'next';
import { SEO_PAGES, buildSeoMetadata, buildSeoJsonLd, type SeoLandingContent } from '@/lib/marketing/seo-landing';
import { LandingTemplate } from '@/components/landing/LandingTemplate';

export const metadata: Metadata = buildSeoMetadata(CONTENT);

export default function Page() {
  const jsonLd = buildSeoJsonLd(CONTENT);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <LandingTemplate content={CONTENT} />
    </>
  );
}
```

### Paso 4: Verifica en local
```bash
npm run dev
# Abre http://localhost:3000/<slug>
# View Source → busca <title>, <meta name="description>, <link rel="canonical>, <script type="application/ld+json">
# Lighthouse → Performance, SEO, Accessibility > 90
```

---

## 3. Auditoría rápida (comandos útiles)

```bash
# 1. Ver sitemap generado
curl -s http://localhost:3000/sitemap.xml | xmllint --format -

# 2. Ver robots.txt
curl -s http://localhost:3000/robots.txt

# 3. Test canonical + metadata en una landing
curl -s http://localhost:3000/control-de-stock | grep -E '(title|description|canonical|robots|json-ld)'

# 4. Validar JSON-LD con Schema.org validator (pega el HTML en https://validator.schema.org/)

# 5. Lighthouse CI (instala: npm i -g @lhci/cli)
lhci autorun --collect.url=http://localhost:3000/control-de-stock
```

---

## 4. Search Console & IndexNow

### Search Console (semanal)
1. **Cobertura**: revisa "Excluidas" → "No indexada" y "Descubierta sin indexar"
2. **Rendimiento**: queries con impressions > 100 y CTR < 2% → optimiza title/description
3. **Mejoras**: valida "Datos estructurados" (FAQ, Breadcrumb, SoftwareApplication)
4. **Inspección de URL**: prueba URLs nuevas → "Solicitar indexación"

### IndexNow (Bing, Yandex, Seznam — **no Google**)
```bash
# Envía URLs nuevas/actualizadas
node scripts/indexnow.mjs https://vynko.dev/control-de-stock https://vynko.dev/nueva-landing
```
> Google no usa IndexNow. Para Google: Search Console → Inspección → Solicitar indexación.

---

## 5. Keywords objetivo por landing (referencia)

| Landing | Keyword principal | Keywords secundarias |
|---------|-------------------|---------------------|
| `/` | software gestión stock Argentina | sistema gestión comercial, SaaS pymes |
| `/control-de-stock` | control de stock | control inventario, software stock |
| `/software-gestion-argentina` | software gestión Argentina | sistema gestión pyme Argentina |
| `/sistema-para-distribuidora` | sistema para distribuidora | ERP distribuidor, mayorista |
| `/sistema-para-kiosco` | sistema para kiosco | POS kiosco, gestión kiosco |
| `/ventas-y-caja` | punto de venta | POS, caja registradora |
| `/control-de-compras` | control de compras | gestión compras, proveedores |
| `/importar-productos-mercadolibre-tiendanube` | importar productos MercadoLibre | sincronizar Tiendanube |

> Actualiza esta tabla cuando añadas landings. Usa Search Console → "Rendimiento" → "Consultas" para descubrir keywords reales.

---

## 6. Errores comunes a evitar

| Error | Consecuencia | Solución |
|-------|-------------|----------|
| Duplicar `SoftwareApplication` en cada landing | HTML inflado, entidades contradictorias | Referencia por `@id` desde `buildSeoJsonLd` |
| `title` con `| Vynko` en metadata de landing | Título duplicado en pestaña y SERP | Quita el sufijo; layout raíz lo agrega |
| `force-dynamic` en landings estáticas | Sin cache CDN, TTFB alto | Quita `force-dynamic` o usa `revalidate` |
| `Cache-Control: private, no-store` en públicas | No cache en CDN ni browser | `public, max-age=0, must-revalidate` |
| Keywords genéricas ("software", "gestión") | No rankea por intención específica | Keywords long-tail por landing |
| FAQ genérico copiado en todas | Google no muestra rich snippet | FAQ único por landing, preguntas reales |

---

## 7. Workflow recomendado para nueva landing

1. **Investiga**: Search Console → "Consultas" + "People also ask" + competencia
2. **Registra**: añade slug a `SEO_LANDING_PAGES` en `public-routes.ts`
3. **Escribe**: crea `CONTENT` tipado en `seo-landing.ts` (o archivo dedicado si es grande)
4. **Implementa**: `page.tsx` con `metadata` + `jsonLd` + `LandingTemplate`
5. **Valida**: local + Lighthouse + Schema.org validator
6. **Deploy**: merge a main → Vercel preview → test en preview
7. **Indexa**: Search Console → Inspección → Solicitar indexación
8. **Monitoriza**: semana 1-2 → impressions, CTR, posición media

---

## 8. Archivos clave del proyecto

| Archivo | Qué controla |
|---------|-------------|
| `src/app/robots.ts` | `robots.txt` dinámico |
| `src/app/sitemap.ts` | `sitemap.xml` dinámico |
| `src/lib/marketing/public-routes.ts` | Fuente única: rutas públicas/privadas/noindex |
| `src/lib/marketing/seo-landing.ts` | Tipos, metadata, JSON-LD por landing |
| `src/lib/marketing/structured-data.ts` | JSON-LD global (Organization, WebSite, SoftwareApplication) |
| `src/lib/site-url.ts` | URL canónica (`SITE_URL`, `APP_URL`) |
| `src/components/landing/LandingTemplate.tsx` | UI compartida de landings |
| `scripts/indexnow.mjs` | Envío a IndexNow (Bing) |

---

## 9. Referencias externas

- [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Schema.org: SoftwareApplication](https://schema.org/SoftwareApplication)
- [Next.js Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Core Web Vitals](https://web.dev/vitals/)
- [IndexNow Protocol](https://www.indexnow.org/)