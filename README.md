# Lehrer — Encontre seu instrutor de autoescola

O Lehrer é um marketplace onde alunos encontram instrutores autônomos credenciados pelo Detran para aulas práticas das categorias A e B.

> 🚀 **Status**: Pronto para Lançamento (Lei 14.xxx Compliance)
> ✅ **Pagamentos**: Gateway Agnostic (Pronto para Stripe/Pagar.me)

## 🏗️ Arquitetura

O projeto é um monorepo organizado da seguinte forma:

```
/lehrer
  apps/
    web/        → Next.js 14 + Tailwind + TS (Frontend)
    api/        → NestJS + Prisma + Swagger (Backend)
  prisma/       → Schema do banco de dados e seeds
  docs/         → Documentação de arquitetura e decisões
  docker-compose.yml
```

## 🚀 Como Rodar

### Pré-requisitos
- Docker e Docker Compose
- Node.js 18+ (para desenvolvimento local fora do Docker)

### Passo a Passo

1. Clone o repositório
2. Configure as variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
3. Suba os containers:
   ```bash
   docker-compose up -d
   ```
4. O sistema estará acessível em:
   - **Frontend**: http://localhost:3001
   - **API**: http://localhost:3000
   - **Swagger**: http://localhost:3000/api/docs

## 🧪 Como Testar

Para rodar os testes unitários e de integração do backend:

```bash
# Dentro do container da API ou localmente na pasta apps/api
npm run test
```

## 🛠️ Comandos Úteis

- `docker-compose logs -f`: Ver logs em tempo real
- `docker-compose restart api`: Reiniciar API
- `npx prisma studio`: Visualizar banco de dados (se rodar local)

## 🤝 Como Contribuir

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 🗺️ Roadmap

- [x] MVP Completo
- [ ] Integração real com Abacate Pay
- [ ] Validação real de documentos via OCR
- [ ] Chat em tempo real
