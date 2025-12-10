# Guia de Execução Local - Lehrer 💻

Este guia explica como rodar o projeto inteiramente na sua máquina (Backend, Frontend e Banco de Dados).

## Opção 1: Modo Híbrido (Recomendado para Dev) 🛠️
Neste modo, rodamos o Banco via Docker e as Aplicações via Node.js (mais rápido para editar código).

### 1. Pré-requisitos
*   [Node.js 18+](https://nodejs.org/)
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/) (para o banco)

### 2. Subir o Banco de Dados
Abra o terminal na raiz do projeto (`c:\Lehrer`) e rode:
```bash
# Sobe apenas o PostgreSQL
docker-compose up -d postgres
```

### 3. Configurar Variáveis de Ambiente
*   **Backend**: Verifique se existe o arquivo `apps/api/.env`. Se não, crie com:
    ```env
    DATABASE_URL="postgresql://postgres:postgres@localhost:5432/lehrer?schema=public"
    JWT_SECRET="segredo_local_123"
    ASAAS_API_KEY="$aact_..." (Sua chave real ou mock)
    ASAAS_API_URL="https://api.asaas.com/v3"
    ```
*   **Frontend**: Crie o arquivo `apps/web/.env.local`:
    ```env
    NEXT_PUBLIC_API_URL="http://localhost:3000"
    ```

### 4. Instalar Dependências e Migrar Banco
Na raiz do projeto:
```bash
# Instala tudo
npm install

# Cria as tabelas no banco local (Postgres rodando no Docker)
npx prisma migrate dev --schema apps/api/prisma/schema.prisma --name init_local
```

### 5. Rodar as Aplicações
Recomendamos abrir 2 terminais:

**Terminal 1 (Backend - API):**
```bash
npm run start:dev -w apps/api
# A API rodará em http://localhost:3000
```

**Terminal 2 (Frontend - Web):**
```bash
npm run dev -w apps/web
# O Site rodará em http://localhost:3001
```

---

## Opção 2: Modo Full Docker 🐳
Roda tudo dentro de containers (Ideal para testar infra final).

1.  Certifique-se de que o Docker Desktop está rodando.
2.  Na raiz:
    ```bash
    docker-compose up --build
    ```
3.  Acesse:
    *   Web: `http://localhost:3001`
    *   API: `http://localhost:3000`

---

## Dúvidas Comuns
*   **Erro de Porta 5432**: Se você já tem um Postgres rodando na máquina, pare ele ou mude a porta no `docker-compose.yml`.
*   **Erro de Prisma**: Se o comando `migrate` falhar, confirme se o container `lehrer_postgres` está "Running" no Docker Desktop.
