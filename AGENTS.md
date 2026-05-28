# MercantilCorp VE - Framework de Procesos Mercantiles Corporativos Venezolanos

## Stack
- Next.js 14+ (App Router) + TypeScript (strict)
- Tailwind CSS (estilo Mac/Apple glassmorphism)
- Neon PostgreSQL + Drizzle ORM
- Payload CMS (colecciones administrativas)
- Testing: Jest + React Testing Library + Playwright

## Estructura
- `skill_mercantil_corporativo.jsonc` — guía principal de la IA
- `components/atoms/`, `molecules/`, `organisms/`, `templates/` — atomic design
- `lib/legal-rules/` — plazos mercantiles, procesales, demanda, validador RIF
- `lib/calendar/` — feriados judiciales VE y días hábiles
- `lib/rag/leyes/` — leyes venezolanas en YAML (CCo, CPC, LMV, CC, LRN)
- `lib/db/` — esquemas Drizzle y conexión Neon
- `collections/` — colecciones Payload CMS
- `app/` — rutas de la aplicación

## Comandos
```bash
npm run dev          # Iniciar dev server
npm run build        # Build de producción
npm run typecheck    # Verificar tipos TS
npm run test         # Tests unitarios
npm run lint         # Linter
npm run db:push      # Push esquemas Drizzle a Neon
```

## Convenciones
- PascalCase para componentes (SociedadForm.tsx)
- camelCase para funciones (calcularPlazoMercantil)
- kebab-case para archivos de reglas (plazos-mercantiles.ts)
- Fechas con date-fns + timezone America/Caracas
- Consultas DB solo con Drizzle ORM
- Plazos calculados en lib/legal-rules/plazos-mercantiles.ts
- Demandas mercantiles usan CPC como supletorio (Art. 8 CCo)
- Plazos procesales en lib/legal-rules/plazos-procesales-mercantiles.ts

## Leyes incluidas (RAG)
- Código de Comercio de Venezuela (1919)
- Código de Procedimiento Civil (1986, supletorio mercantil)
- Ley de Mercado de Capitales (2015)
- Código Civil (supletorio)
- Ley de Registros y del Notariado (2014)
