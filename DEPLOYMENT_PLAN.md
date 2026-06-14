# Plan de Despliegue - Mundial 2026 en Vercel

## Situación Actual

- **Frontend**: Vite + TypeScript + Tailwind CSS (SPA)
- **Backend**: Express + TypeScript (API REST)
- **Datos**: football-data.org API (requiere API key)

## Opciones de Despliegue

### Opción 1: Arquitectura Actual - Split Deployment ⚠️

**Frontend en Vercel + Backend en Railway/Render**

```
┌─────────────────┐      ┌─────────────────┐
│   Vercel        │      │   Railway       │
│   Frontend      │─────▶│   Backend       │
│   (Vite SPA)    │      │   (Express)     │
└─────────────────┘      └─────────────────┘
         │                        │
         └────────────────────────┘
                  API calls
```

**Pros:**
- ✅ No requiere cambios en el código
- ✅ Cada servicio escala independientemente
- ✅ Backend puede tener estado (cache en memoria)

**Contras:**
- ❌ Dos servicios que mantener y monitorear
- ❌ Backend en Railway cuesta ~$5/mes (o free tier limitado)
- ❌ CORS configuration necesaria
- ❌ Dos dominios diferentes o proxy complejo

**Costo:** Free tier de Vercel + ~$5/mes Railway

---

### Opción 2: Migrar a Next.js (RECOMENDADO) ✅

**Todo en Vercel con API Routes**

```
┌─────────────────────────────────────┐
│           Vercel                    │
│  ┌─────────────┐  ┌─────────────┐  │
│  │   Pages     │  │   API       │  │
│  │   (React)   │  │   Routes    │  │
│  │             │  │             │  │
│  │  /matches   │  │  /api/      │  │
│  │  /bracket   │  │    matches  │  │
│  │  /simulator │  │    standings│  │
│  └─────────────┘  └─────────────┘  │
│                                      │
│  Serverless Functions (Node.js)     │
└─────────────────────────────────────┘
```

**Pros:**
- ✅ Un solo despliegue en Vercel
- ✅ Free tier generoso (100GB bandwidth, 100k requests/day)
- ✅ API Routes nativas (reemplazan Express)
- ✅ SSR/SSG opcional para mejor SEO
- ✅ Dominio único (*.vercel.app)
- ✅ Deploy automático desde Git

**Contras:**
- ❌ Requiere migración de Vite a Next.js
- ❌ Cache en memoria no persiste entre invocations (usar Redis o Vercel KV)
- ❌ Serverless cold starts (~100-500ms)

**Costo:** Free (suficiente para este proyecto)

---

### Opción 3: Vercel Edge Functions + Static Frontend

**Frontend estático + Edge Functions para API**

```
┌─────────────────────────────────────┐
│           Vercel                    │
│                                      │
│  ┌─────────────┐  ┌─────────────┐  │
│  │   Static    │  │   Edge      │  │
│  │   Files     │  │   Functions │  │
│  │             │  │             │  │
│  │  index.html │  │  /api/*     │  │
│  │  assets/    │  │  (Edge)     │  │
│  └─────────────┘  └─────────────┘  │
│                                      │
│  CDN Global + Edge Network          │
└─────────────────────────────────────┘
```

**Pros:**
- ✅ Ultra rápido (Edge locations globales)
- ✅ Free tier generoso
- ✅ Sin cold starts

**Contras:**
- ❌ Edge Functions tienen limitaciones (no Node.js completo)
- ❌ Cache más complejo
- ❌ Requiere reescribir el backend para Edge runtime

**Costo:** Free

---

## Recomendación: Opción 2 - Migrar a Next.js

### ¿Por qué Next.js?

1. **Simplicidad operativa**: Un solo repo, un solo deploy, un solo dominio
2. **Costo cero**: Vercel free tier es más que suficiente
3. **Ecosistema maduro**: Next.js + Vercel es la combinación estándar
4. **API Routes**: Reemplazan Express sin dolor
5. **Escalabilidad automática**: Serverless escala a 0 cuando no hay tráfico

### Plan de Migración

#### Fase 1: Preparación (1-2 horas)

- [ ] Crear rama `feat/nextjs-migration`
- [ ] Instalar Next.js y dependencias
- [ ] Configurar TypeScript para Next.js

#### Fase 2: Migrar Frontend (2-3 horas)

- [ ] Mover `src/pages/*` a `app/(pages)/*`
- [ ] Convertir componentes a React Server Components donde sea posible
- [ ] Migrar estilos CSS/Tailwind
- [ ] Actualizar imports y rutas

#### Fase 3: Migrar Backend (1-2 horas)

- [ ] Crear `app/api/matches/route.ts`
- [ ] Crear `app/api/matches/today/route.ts`
- [ ] Crear `app/api/matches/knockout/route.ts`
- [ ] Crear `app/api/standings/route.ts`
- [ ] Migrar lógica de `server/services/football-data.ts`
- [ ] Migrar `server/utils/team-mapping.ts`

#### Fase 4: Cache y Optimización (1 hora)

- [ ] Implementar cache con Vercel KV (Redis) o upstash
- [ ] Configurar ISR (Incremental Static Regeneration) para partidos
- [ ] Agregar revalidate de 60s para datos en vivo

#### Fase 5: Deploy (30 min)

- [ ] Configurar variables de entorno en Vercel
- [ ] Deploy a preview
- [ ] Testing en preview URL
- [ ] Merge a main → production deploy

#### Fase 6: Cleanup (30 min)

- [ ] Eliminar carpeta `server/`
- [ ] Eliminar scripts de backend en `package.json`
- [ ] Actualizar README
- [ ] Documentar nuevo flujo de desarrollo

### Estructura Final del Proyecto

```
mundial-2026/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home (redirect to /matches)
│   ├── matches/
│   │   └── page.tsx            # Matches page
│   ├── bracket/
│   │   └── page.tsx            # Bracket page
│   ├── simulator/
│   │   └── page.tsx            # Simulator page
│   └── api/
│       ├── matches/
│       │   ├── route.ts        # GET /api/matches
│       │   ├── today/
│       │   │   └── route.ts    # GET /api/matches/today
│       │   └── knockout/
│       │       └── route.ts    # GET /api/matches/knockout
│       └── standings/
│           └── route.ts        # GET /api/standings
├── components/                 # Shared components
├── lib/
│   ├── football-data.ts        # API client
│   └── team-mapping.ts         # Team → flag mapping
├── styles/
│   └── globals.css             # Tailwind + custom styles
├── public/
│   └── favicon.ico
├── .env.local                  # FOOTBALL_DATA_API_KEY
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Consideraciones Técnicas

#### Cache Strategy

```typescript
// app/api/matches/today/route.ts
import { NextResponse } from 'next/server';

export const revalidate = 60; // Revalidate every 60 seconds

export async function GET() {
  const matches = await fetchTodayMatches();
  return NextResponse.json({ matches });
}
```

Para cache distribuido (recomendado):
```typescript
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

async function getCachedMatches() {
  const cached = await redis.get('matches:today');
  if (cached) return cached;
  
  const matches = await fetchTodayMatches();
  await redis.set('matches:today', matches, { ex: 60 });
  return matches;
}
```

#### Environment Variables en Vercel

```bash
# .env.local (local development)
FOOTBALL_DATA_API_KEY=26fdbd0f8a83444d9aab006eddccddde

# Vercel Dashboard → Settings → Environment Variables
# Agregar FOOTBALL_DATA_API_KEY para Production, Preview, Development
```

#### Error Handling

```typescript
// lib/api-error.ts
export class APIError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
  }
}

// app/api/matches/route.ts
export async function GET() {
  try {
    const matches = await fetchMatches();
    return NextResponse.json({ matches });
  } catch (error) {
    console.error('Matches API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    );
  }
}
```

### Timeline Estimado

| Fase | Duración | Total acumulado |
|------|----------|-----------------|
| Preparación | 1-2h | 2h |
| Migrar Frontend | 2-3h | 5h |
| Migrar Backend | 1-2h | 7h |
| Cache & Optimización | 1h | 8h |
| Deploy & Testing | 1h | 9h |
| Cleanup | 30min | 9.5h |

**Total: ~10 horas de trabajo**

### Alternativa: Mantener Arquitectura Actual

Si preferís no migrar, el plan sería:

1. **Frontend en Vercel**:
   - Configurar proxy en `vercel.json`
   - Actualizar `vite.config.ts` para producción

2. **Backend en Railway**:
   - Crear `Dockerfile` o usar Nixpacks
   - Configurar variables de entorno
   - Deploy desde el mismo repo (monorepo)

3. **CORS**:
   - Configurar CORS en Express para aceptar requests de Vercel
   - Actualizar frontend para usar URL absoluta del backend

**Timeline: 2-3 horas** (pero con 2 servicios que mantener)

## Conclusión

**Recomiendo migrar a Next.js** porque:
- ✅ Costo cero (vs $5/mes en Railway)
- ✅ Un solo deploy (vs dos servicios)
- ✅ Mejor DX con Vercel
- ✅ Escalabilidad automática
- ✅ 10 horas de trabajo bien invertidas

**¿Procedemos con la migración a Next.js?**
