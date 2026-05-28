# MercantilLitigio VE - Seguimiento de Procesos Mercantiles

## Stack
- Next.js 14+ (App Router) + TypeScript (strict)
- Tailwind CSS (glassmorphism)
- Neon PostgreSQL + Drizzle ORM
- Payload CMS (colecciones de litigación)
- Testing: Jest + React Testing Library + Playwright

## Estructura
- `skill_mercantil_corporativo.jsonc` — guía principal de la IA
- `components/atoms/`, `molecules/`, `organisms/`, `templates/` — atomic design
- `lib/legal-rules/` — demanda mercantil, plazos procesales, vía ejecutiva
- `lib/calendar/` — feriados judiciales VE y días hábiles
- `lib/rag/leyes/` — CCo y CPC (supletorio mercantil)
- `lib/db/` — esquemas Drizzle para litigación
- `collections/` — DemandasMercantiles, Audiencias, Documentos, Alertas
- `app/` — dashboard, demandas, calendario, plazos, alertas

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
- PascalCase para componentes (DemandaForm.tsx)
- camelCase para funciones (calcularPlazoMercantil)
- kebab-case para archivos de reglas (plazos-procesales-mercantiles.ts)
- Fechas con date-fns + timezone America/Caracas
- Consultas DB solo con Drizzle ORM
- Demandas mercantiles usan CPC como supletorio (Art. 8 CCo)
- Plazos procesales en lib/legal-rules/plazos-procesales-mercantiles.ts

## Leyes incluidas (RAG)
- Código de Comercio de Venezuela (1919)
- Código de Procedimiento Civil (1986, supletorio mercantil)
