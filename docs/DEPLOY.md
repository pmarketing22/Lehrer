# Guia de Deploy - Lehrer App 🚀

Como você não tem as ferramentas de linha de comando (`vercel`, `railway`) configuradas localmente para automação total, siga este passo a passo para colocar o Lehrer no ar usando as interfaces web e GitHub.

## 1. Pré-requisitos
Certifique-se de que todo o código está commitado no GitHub.
```bash
git add .
git commit -m "Final Release Candidate"
git push origin main
```

---

## 2. Banco de Dados & API (Railway)
A Railway é a maneira mais fácil de subir o Backend e o Postgres.

1.  Acesse [railway.app](https://railway.app/) e faça login com GitHub.
2.  Clique em **"New Project"** -> **"Deploy from GitHub repo"**.
3.  Selecione o repositório do **Lehrer**.
4.  A Railway vai detectar o `railway.toml` e configurar, mas precisamos adicionar um serviço de **PostgreSQL** ao projeto:
    *   No painel do projeto, clique em **"New"** -> **"Database"** -> **"PostgreSQL"**.
5.  **Variáveis de Ambiente (Backend)**:
    *   Vá na aba **Settings** do serviço da **API** (não do banco).
    *   Adicione o seguinte:
        *   `DATABASE_URL`: (Copie da aba "Connect" do serviço PostgreSQL que você acabou de criar. Deve começar com `postgresql://...`)
        *   `JWT_SECRET`: Gere uma string aleatória (ex: `openssl rand -hex 32`).
        *   `ASAAS_API_KEY`: A chave de produção que você me passou (`$aact_prod...`).
        *   `ASAAS_API_URL`: `https://api.asaas.com/v3`
6.  O deploy deve acontecer automaticamente.
7.  **URL da API**: Copie a URL pública que a Railway gerar (ex: `https://lehrer-api-production.up.railway.app`).

---

## 3. Frontend (Vercel)
A Vercel é ideal para o Next.js.

1.  Acesse [vercel.com](https://vercel.com/) e faça login.
2.  Clique em **"Add New..."** -> **"Project"**.
3.  Importe o repositório do **Lehrer**.
4.  **Configuração de Build**:
    *   **Framework Preset**: Next.js
    *   **Root Directory**: `apps/web` (Isso é muito importante, pois é um monorepo).
5.  **Variáveis de Ambiente**:
    *   `NEXT_PUBLIC_API_URL`: Cole a URL da API da Railway (ex: `https://lehrer-api-production.up.railway.app`).
6.  Clique em **Deploy**.

---

## 4. Finalização
Acesse a URL gerada pela Vercel (ex: `https://lehrer-web.vercel.app`).
1.  Crie uma conta de Aluno.
2.  Tente buscar um instrutor.
3.  Pronto! Seu Uber de Aulas está no ar.

## Dúvidas Comuns
*   **Erro de Conexão com Banco**: Verifique se `DATABASE_URL` na Railway está correta.
*   **Erro de CORS**: Se o Frontend não conseguir falar com o Backend, adicione a variável `CORS_ORIGIN` na Railway com o valor da URL da Vercel.
