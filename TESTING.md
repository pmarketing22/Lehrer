# 🚀 Guia de Teste - Lehrer

## Passo 1: Configurar Variáveis de Ambiente

Copie o arquivo de exemplo e edite com suas credenciais:

```bash
copy .env.example .env
```

**Importante**: Edite o `.env` e configure:
- Se quiser testar **sem Auth0** (modo desenvolvimento), deixe as variáveis Auth0 como estão
- Se quiser testar **com Auth0**, crie uma conta em [auth0.com](https://auth0.com) e configure as credenciais

## Passo 2: Iniciar o Banco de Dados

```bash
docker-compose up -d postgres
```

Aguarde ~10 segundos para o banco inicializar.

## Passo 3: Rodar Migrações e Seed

```bash
npx prisma migrate deploy
npm run seed
```

Isso criará:
- 1 admin
- 15 instrutores
- 20 alunos
- 50 aulas simuladas

## Passo 4: Iniciar a API

```bash
cd apps/api
npm run start:dev
```

A API estará em: **http://localhost:3000**
Swagger em: **http://localhost:3000/api/docs**

## Passo 5: Iniciar o Frontend

Em outro terminal:

```bash
cd apps/web
npm run dev
```

O frontend estará em: **http://localhost:3001**

## 🧪 Como Testar

### Teste 1: Swagger (API)
1. Acesse http://localhost:3000/api/docs
2. Teste o endpoint `POST /auth/login` com:
   ```json
   {
     "email": "admin@lehrer.com",
     "password": "password123"
   }
   ```
3. Copie o `access_token` retornado
4. Clique em "Authorize" no Swagger e cole o token
5. Teste outros endpoints (ex: `GET /lessons`)

### Teste 2: Frontend (Sem Auth0)
1. Acesse http://localhost:3001
2. Navegue pelas páginas
3. **Nota**: Login com Auth0 só funcionará se você configurou as credenciais

### Teste 3: Criptografia
Conecte ao banco e veja que CPF está criptografado:

```bash
docker exec -it lehrer_postgres psql -U postgres -d lehrer
```

```sql
SELECT cpf FROM instructor_profiles LIMIT 1;
```

Você verá algo como: `abc123:def456:encrypted_data`

### Teste 4: Busca de Instrutores
No Swagger ou via curl:

```bash
curl "http://localhost:3000/search/instructors?uf=SP&vehicleType=B"
```

## 🔧 Comandos Úteis

```bash
# Ver logs do banco
docker-compose logs -f postgres

# Parar tudo
docker-compose down

# Resetar banco (cuidado!)
docker-compose down -v
docker-compose up -d postgres
npx prisma migrate deploy
npm run seed

# Ver dados no banco visualmente
npx prisma studio
```

## 📝 Credenciais de Teste

**Admin:**
- Email: `admin@lehrer.com`
- Senha: `password123`

**Outros usuários:** Veja no seed, todos têm senha `password123`

## ⚠️ Troubleshooting

**Erro "Can't reach database"**: O Postgres ainda não iniciou. Aguarde mais alguns segundos.

**Erro Auth0**: Se não configurou Auth0, o login não funcionará. Use o Swagger para testar a API diretamente.

**Porta em uso**: Mude as portas no `docker-compose.yml` ou `.env`
