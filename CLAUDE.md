@AGENTS.md

# DevLab

Coleção de ferramentas de desenvolvimento web. Sem backend, sem autenticação, tudo client-side.

## Ferramentas disponíveis

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/` | `src/app/page.tsx` | Home com cards reordenáveis via drag-and-drop |
| `/cpf-generator` | `src/components/cpf/CpfGenerator.tsx` | Gerador de CPFs válidos |
| `/cnpj-generator` | `src/components/cnpj/CnpjGenerator.tsx` | Gerador de CNPJs válidos |
| `/lorem-ipsum` | `src/components/lorem/LoremGenerator.tsx` | Gerador de Lorem Ipsum |
| `/json-formatter` | `src/components/json/JsonFormatter.tsx` | Formatador/validador de JSON |

## Adicionar nova ferramenta

1. Criar componente em `src/components/<nome>/`
2. Criar rota em `src/app/<nome>/page.tsx` (server component fino, só importa e exporta o componente)
3. Adicionar entrada no array `TOOLS` em `src/app/page.tsx`
4. Adicionar `navItem` em `src/components/sidebar/Sidebar.tsx`

A ordem dos cards é persistida via localStorage. `loadOrder()` em `page.tsx` detecta tools novas automaticamente e as appenda no final.

## Padrões do projeto

- Componentes de página: `"use client"`, animações com `motion/react`, ícones `lucide-react`
- Layout responsivo: sidebar fixa no desktop (`md:relative`), drawer com overlay no mobile
- Tailwind v4 — usar classes canônicas (ex: `max-h-150` não `max-h-[600px]`)
- Sem comentários de código salvo WHY não-óbvio
