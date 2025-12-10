# Guia de Deploy - Hostinger VPS (Docker) ☁️

Este guia ensina a colocar o Lehrer no ar usando uma VPS (Servidor Virtual Privado) da Hostinger.

## 1. Acessando a VPS
Após comprar a VPS (recomendado Ubuntu 22.04 ou 24.04), acesse via terminal (PowerShell ou CMD):
```bash
ssh root@<IP_DA_SUA_VPS>
# Digite a senha quando pedir
```

## 2. Instalação Básica (Docker & Git)
Rode os comandos abaixo no terminal da VPS para instalar o Docker:
```bash
# Atualiza o sistema
apt update && apt upgrade -y

# Instala Git e Curl
apt install git curl -y

# Instala Docker Automático
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Verifica se funcionou
docker --version
docker compose version
```

## 3. Baixando o Projeto
```bash
# Clone o repositório (Use HTTPS ou configure chave SSH se for privado)
git clone https://github.com/SEU_USUARIO/lehrer-app.git

# Entre na pasta
cd lehrer-app
```

## 4. Configuração (.env)
Precisamos criar o arquivo de variáveis de ambiente.
```bash
# Cria e abre o arquivo .env
nano .env
```
Cole o seguinte conteúdo (Ajuste com seus dados reais):
```env
# Banco de Dados
DB_USER=postgres
DB_PASSWORD=minha_senha_secreta_db
DB_NAME=lehrer

# API Backend
JWT_SECRET=gere_uma_chave_segura_aqui_123
ASAAS_API_KEY=$aact_....(Sua chave Asaas)
ASAAS_API_URL=https://api.asaas.com/v3
PORT=3000

# Frontend Web
# IMPORTANTE: Coloque o IP da VPS ou seu Domínio aqui
NEXT_PUBLIC_API_URL=http://<IP_DA_SUA_VPS>:3000
```
*   Aperte `Ctrl+O` e `Enter` para Salvar.
*   Aperte `Ctrl+X` para Sair.

## 5. Colocando no Ar 🚀
Agora é só rodar com o Docker Compose. Ele vai construir a API e o Site e ligar o Banco.
```bash
docker compose up -d --build
```
*   O processo demora uns minutos na primeira vez (baixa imagens, compila o Next.js).

## 6. Acessando
*   **Web (App)**: `http://<IP_DA_SUA_VPS>:3001`
*   **API**: `http://<IP_DA_SUA_VPS>:3000`

---

## 7. Configuração Avançada (Recomendado: Domínio e HTTPS)
Para não acessar via IP e Porta (feio e inseguro), recomenda-se usar **Nginx e Certbot**.
*   Aponte seu domínio (ex: `lehrer.com.br`) para o IP da VPS.
*   Instale o Nginx (`apt install nginx`).
*   Configure Proxy Reverso para jogar `lehrer.com.br` -> `localhost:3001` e `api.lehrer.com.br` -> `localhost:3000`.
