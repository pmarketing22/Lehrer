# 🚀 GUIA COMPLETO DE INICIALIZAÇÃO - Lehrer

## ⚠️ PROBLEMA IDENTIFICADO

O login está falhando porque **A API NÃO ESTÁ RODANDO**!

## ✅ SOLUÇÃO EM 3 PASSOS

### Passo 1: Iniciar o Banco de Dados (Docker)

```bash
docker-compose up -d
```

**Aguarde 10 segundos** para o PostgreSQL inicializar completamente.

### Passo 2: Iniciar a API (Backend)

Abra um **NOVO TERMINAL** e execute:

```bash
cd apps/api
npm run start:dev
```

**Você deve ver:**
```
[Nest] LOG [NestApplication] Nest application successfully started
Application is running on: http://localhost:2301
```

✅ **MANTENHA ESTE TERMINAL ABERTO**

### Passo 3: Iniciar o Frontend

Abra **OUTRO TERMINAL** e execute:

```bash
cd apps/web
npm run dev
```

**Você deve ver:**
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

## 🔐 Credenciais de Login

**Email:** test@lehrer.com  
**Senha:** test123

## ✅ Como Testar

1. Acesse: http://localhost:3000/login
2. Digite o email e senha acima
3. Você será redirecionado para `/admin`

## 🔍 Verificação Rápida

Execute este comando para testar se tudo está funcionando:

```bash
npx ts-node -r dotenv/config test-login.ts
```

Deve mostrar:
```
✅ API está online
✅ Login bem-sucedido!
```

## 🆘 Troubleshooting

### Erro: "Connection refused" ou "Network Error"

**Solução:** A API não está rodando
```bash
cd apps/api
npm run start:dev
```

### Erro: "Credenciais inválidas" (API rodando)

**Solução:** Recrie o usuário de teste
```bash
npx ts-node -r dotenv/config create-test-user.ts
```

### Erro: "Cannot find module"

**Solução:** Instale as dependências
```bash
npm install
cd apps/api && npm install
cd ../web && npm install
```

### Erro no Docker: "port 5432 already in use"

**Solução:** Pare qualquer PostgreSQL local
```bash
# Windows
net stop postgresql-x64-XX

# Ou mude a porta no docker-compose.yml
```

## 📋 Checklist de Inicialização

Certifique-se que todos estão ✅:

- [ ] Docker Desktop está rodando
- [ ] `docker-compose up -d` executado (PostgreSQL na porta 5432)
- [ ] API rodando (`cd apps/api && npm run start:dev` - porta 2301)
- [ ] Frontend rodando (`cd apps/web && npm run dev` - porta 3000)
- [ ] Usuário de teste criado (email: test@lehrer.com)

## 🎯 Ordem de Execução

1. **Docker** → Aguarde 10s
2. **API** → Aguarde ver "successfully started"
3. **Frontend** → Aguarde ver "ready started server"
4. **Login** → Acesse http://localhost:3000/login

---

## 🔧 Scripts Úteis

### Reiniciar tudo do zero

```bash
# Pare tudo
docker-compose down
# (Pressione Ctrl+C nos terminais da API e Frontend)

# Inicie novamente
docker-compose up -d
cd apps/api && npm run start:dev &  # Ou em novo terminal
cd apps/web && npm run dev          # Ou em novo terminal
```

### Verificar o que está rodando

```bash
# Verificar Docker
docker ps

# Verificar portas (Windows)
netstat -ano | findstr ":2301"  # API
netstat -ano | findstr ":3000"  # Frontend
netstat -ano | findstr ":5432"  # PostgreSQL
```

---

**🎉 Depois de seguir todos os passos, o login DEVE funcionar!**
