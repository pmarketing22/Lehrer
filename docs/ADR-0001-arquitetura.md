# ADR-0001: Arquitetura Monorepo e Tech Stack

## Status
Aceito

## Contexto
Precisamos construir um MVP robusto para o marketplace Lehrer, com frontend moderno, backend escalável e banco de dados relacional. O time precisa de produtividade e tipagem forte.

## Decisão
Adotamos a seguinte stack:
- **Monorepo**: Para facilitar o compartilhamento de tipos e gestão de dependências.
- **Frontend**: Next.js 14 (App Router) pela performance, SEO e DX. Tailwind CSS para estilização rápida.
- **Backend**: NestJS pela arquitetura modular, injeção de dependência e suporte nativo a TypeScript.
- **Database**: PostgreSQL com Prisma ORM pela segurança de tipos e facilidade de migrações.
- **Infra**: Docker para padronização do ambiente de desenvolvimento.

## Consequências
- **Positivas**: Código fortemente tipado em todo o stack, fácil manutenção, ambiente de dev reprodutível.
- **Negativas**: Curva de aprendizado inicial do NestJS e Next.js App Router para quem não conhece.
