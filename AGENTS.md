<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Stack

- Next.js 16.2.6, React 19.2.4, TypeScript 5
- Tailwind CSS v4 — `@import "tailwindcss"`, `@theme inline`, sem `tailwind.config.js`
- `motion/react` v12 (not `framer-motion`)
- `@dnd-kit/core` + `@dnd-kit/sortable` para drag-and-drop
- shadcn/ui via `@base-ui/react` — componentes em `src/components/ui/`
- `lucide-react` para ícones

## Convenções

- Páginas são server components finos — só `export const metadata` + importa componente client
- Componentes client ficam em `src/components/<feature>/`
- Animações: `motion.div` com `initial/animate/exit`, `AnimatePresence` para mount/unmount
- Tailwind v4: usar classes canônicas (não arbitrary values quando classe canônica existe)

## O que NÃO fazer

- Não usar `framer-motion` — pacote é `motion`, import é `motion/react`
- Não criar `tailwind.config.js` — configuração fica em `globals.css` via `@theme`
- Não usar `useState(loadOrder)` para inicializar estado com localStorage — causa hydration mismatch. Usar `useState(defaultValue)` + `useEffect` para ler localStorage
