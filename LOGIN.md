# 🔐 Guia de Login - Lehrer

## ✅ Credenciais de Teste CONFIRMADAS

**Email:** test@lehrer.com  
**Senha:** test123  
**Role:** ADMIN

> ⚠️ **IMPORTANTE**: Essas credenciais foram criadas e testadas agora mesmo!

## ✅ Passos para Testar o Login

### 1. Certifique-se que a API está rodando

Em um terminal:
```bash
cd apps/api
npm run start:dev
```

A API deve estar em: **http://localhost:2301**

### 2. Certifique-se que o Frontend está rodando

Em outro terminal:
```bash
cd apps/web
npm run dev
```

O frontend deve estar em: **http://localhost:3000**

### 3. Acesse a página de login

Abra: **http://localhost:3000/login**

### 4. Faça login com as credenciais master

- Email: `admin@lehrer.com`
- Senha: `password123`

### 5. Você será redirecionado para:

`/admin` - Dashboard administrativo

## 🔍 Troubleshooting

### ❌ Erro: "Credenciais inválidas"

**Causa:** Banco de dados não foi populado ou API não está rodando

**Solução:**
```bash
# 1. Pare a API (Ctrl+C)

# 2. Execute o seed novamente
npm run seed

# 3. Reinicie a API
cd apps/api
npm run start:dev
```

### ❌ Erro: "Cannot connect to server"

**Causa:** API não está rodando ou está em porta diferente

**Solução:**
- Verifique se a API está rodando na porta **2301**
- Verifique os logs da API no terminal
- Tente acessar http://localhost:2301/api/docs (Swagger)

### ❌ Erro: "Network Error"

**Causa:** Frontend está tentando conectar na porta errada

**Solução:**
Verifique `apps/web/src/services/api.ts`:
```typescript
baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:2301'
```

## 📊 Outras Credenciais Disponíveis

O seed cria 15 instrutores e 20 alunos. Todos com senha: `password123`

Para ver os emails, conecte ao banco:
```bash
docker exec -it lehrer_postgres psql -U postgres -d lehrer
```

```sql
SELECT email, role FROM users;
```

## ✨ Status do Sistema

- [x] Banco sincronizado
- [x] Seed executado
- [x] Admin criado
- [x] 15 instrutores criados
- [x] 20 alunos criados
- [x] 50 aulas de teste criadas
