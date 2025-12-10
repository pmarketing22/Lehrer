# 📋 Requisitos de Software - Lehrer

## ✅ Programas Necessários

### 1. **Node.js** (v18 ou superior)
- **Download:** https://nodejs.org/
- **Versão recomendada:** LTS (Long Term Support)
- **Verificar instalação:**
  ```bash
  node --version
  # Deve mostrar: v18.x.x ou superior
  
  npm --version
  # Deve mostrar: 9.x.x ou superior
  ```

### 2. **Docker Desktop**
- **Download:** https://www.docker.com/products/docker-desktop/
- **Uso:** Roda o PostgreSQL em container
- **Verificar instalação:**
  ```bash
  docker --version
  # Deve mostrar: Docker version 24.x.x ou superior
  
  docker-compose --version
  # Deve mostrar: Docker Compose version vX.X.X
  ```
- ⚠️ **IMPORTANTE:** Docker Desktop deve estar ABERTO e RODANDO antes de iniciar os containers

### 3. **Git** (Opcional, mas recomendado)
- **Download:** https://git-scm.com/
- **Uso:** Controle de versão
- **Verificar instalação:**
  ```bash
  git --version
  ```

---

## 🔧 Instalações Adicionais (Opcionais)

### 4. **Visual Studio Code** (Editor recomendado)
- **Download:** https://code.visualstudio.com/
- **Extensões recomendadas:**
  - ESLint
  - Prettier
  - Prisma
  - TypeScript and JavaScript Language Features

### 5. **Postman** (Para testar API - Opcional)
- **Download:** https://www.postman.com/downloads/
- **Alternativa:** Use o Swagger em http://localhost:2301/api/docs

---

## 📦 Dependências do Projeto (Instaladas via NPM)

Estas são **instaladas automaticamente** pelo npm:

```bash
npm install
```

Principais dependências:
- **Backend:**
  - NestJS (Framework)
  - Prisma (ORM)
  - PostgreSQL (Banco de dados)
  - JWT (Autenticação)
  
- **Frontend:**
  - Next.js (Framework React)
  - Tailwind CSS (Estilos)
  - Framer Motion (Animações)
  - Axios (HTTP Client)

---

## ✅ Checklist de Instalação

Execute na ordem:

### Passo 1: Instalar Node.js
- [ ] Baixar de https://nodejs.org/
- [ ] Instalar e reiniciar terminal
- [ ] Verificar: `node --version`

### Passo 2: Instalar Docker Desktop
- [ ] Baixar de https://www.docker.com/products/docker-desktop/
- [ ] Instalar e abrir o Docker Desktop
- [ ] Verificar: `docker --version`

### Passo 3: Instalar Dependências do Projeto
```bash
# Na raiz do projeto
cd C:\Lehrer
npm install

# Instalar dependências da API
cd apps/api
npm install

# Instalar dependências do Frontend
cd ../web
npm install
```

### Passo 4: Configurar Banco de Dados
```bash
# Na raiz do projeto
docker-compose up -d
```

### Passo 5: Executar Migrações e Seed
```bash
# Na raiz do projeto
npx prisma migrate deploy
npm run seed
```

---

## 🎯 Versões Testadas e Funcionais

| Software | Versão Mínima | Versão Testada |
|----------|---------------|----------------|
| Node.js | 18.0.0 | 20.x.x |
| npm | 9.0.0 | 10.x.x |
| Docker | 20.0.0 | 24.x.x |
| PostgreSQL (via Docker) | 14.0 | 16.0 |

---

## 🆘 Problemas Comuns

### "npm not found"
**Solução:** Node.js não foi instalado corretamente
- Reinstale o Node.js
- Reinicie o terminal

### "docker command not found"
**Solução:** Docker Desktop não está no PATH
- Reinstale o Docker Desktop
- Reinicie o computador

### "Cannot connect to Docker daemon"
**Solução:** Docker Desktop não está rodando
- Abra o Docker Desktop
- Aguarde ele inicializar completamente

### "Port 5432 already in use"
**Solução:** Já existe um PostgreSQL rodando
```bash
# Pare o PostgreSQL local (Windows)
net stop postgresql-x64-XX
```

---

## 🚀 Após Instalar Tudo

Execute este comando para verificar se está tudo ok:

```bash
cd C:\Lehrer
./start.bat
```

Depois siga as instruções no **STARTUP.md** para iniciar o sistema completo!

---

## 💾 Requisitos de Sistema

**Mínimo:**
- RAM: 4 GB
- Espaço em Disco: 2 GB livre
- Sistema Operacional: Windows 10/11

**Recomendado:**
- RAM: 8 GB ou mais
- Espaço em Disco: 5 GB livre
- SSD para melhor performance
