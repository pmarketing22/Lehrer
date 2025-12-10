# Arquitetura do Sistema Lehrer 🚗📱

Este documento descreve como o Frontend e o Backend se comunicam para realizar as principais funcionalidades do sistema.

## 🧱 Visão Geral

- **Frontend (Web/Mobile)**: Construído com **Next.js 14**, roda no navegador do usuário (aluno ou instrutor). É responsável por capturar ações (cliques, formulários, GPS) e exibir dados.
- **Backend (API)**: Construído com **NestJS**, roda no servidor. É o "cérebro" que processa regras de negócio, salva no banco de dados e fala com APIs externas (Pagamento, Validadores).
- **Banco de Dados**: **PostgreSQL** gerenciado pelo **Prisma ORM**.

---

## 🔄 Fluxos Principais

### 1. Busca e Agendamento ("Uber-like")
1.  **Front**: Aluno digita endereço e clica "Buscar". O navegador pede a geolocalização (`navigator.geolocation`).
2.  **API** (`GET /search/instructors`): Recebe latitude/longitude.
3.  **Back**: Usa o **PostGIS** para filtrar instrutores num raio de 10km (`ST_DWithin`).
4.  **Front**: Exibe lista de instrutores. Aluno escolhe um e clica "Agendar".
5.  **Front**: Abre Modal de Pagamento. Aluno insere cartão ou escolhe Pix.
6.  **Back** (`POST /bookings`): Cria o agendamento no banco.

### 2. Pagamento e Split (Asaas)
1.  **Back**: Quando um agendamento é confirmado, o Backend chama a API do **Asaas**.
    *   Cria uma cobrança no valor total (ex: R$ 100).
    *   Define o **Split** (divisão) na própria chamada:
        *   **Carteira do Instrutor**: 80% (R$ 80).
        *   **Carteira da Plataforma**: 20% (R$ 20).
2.  **Asaas**: Processa o pagamento e envia um **Webhook** para nossa API.
3.  **Back** (`POST /payments/webhook`): Recebe aviso de sucesso (`PAYMENT_RECEIVED`) e atualiza o status da aula para `CONFIRMED`.

### 3. Acompanhamento de Aula (GPS Real-time)
1.  **Front (Instrutor)**: Ao clicar em "Iniciar Aula", o app começa a enviar a posição GPS a cada 5 segundos.
2.  **API** (`POST /lessons/:id/ping`): Recebe a coordenada atual.
3.  **Front (Aluno)**: Faz "polling" (consulta periódica) ou recebe via WebSocket para ver o carrinho se movendo no mapa.

### 4. Validação de CNH (Segurança QR Code)
1.  **Front**: Usa a câmera do celular para ler o QR Code da CNH.
2.  **Front**: Captura a string bruta (ex: `CNH|123...`) e envia para a API.
3.  **Back** (`POST /instructors/me/cnh/verify-qr`):
    *   Decodifica a string.
    *   Verifica validade (Data de Expiração > Hoje) e Categoria (A ou B).
    *   Salva os dados criptografados/seguros no banco `InstructorCnh`.
4.  **Back**: Retorna "Sucesso" ou "Erro" para o Front exibir.

---

## 🛠 Tecnologias Chave

| Camada | Tecnologia | Função |
| :--- | :--- | :--- |
| **Frontend** | Next.js + Tailwind | Interface rápida e responsiva. |
| **Backend** | NestJS | Servidor robusto e modular. |
| **Banco** | PostgreSQL + Prisma | Armazenamento de dados relacionais. |
| **Pagamentos** | Asaas API | Processamento financeiro e split. |
| **Infra** | Docker | Padronização de ambiente (deploy). |
