# Plano de Verificação Completa - Lehrer 🔍

Este documento rastreia a validação de cada módulo do sistema.

## 1. Módulos Core
| Feature | Status | Teste Realizado | Resultado |
| :--- | :--- | :--- | :--- |
| **Auth** (Login/Register) | ❓ Pending | | |
| **Geo-Search** (PostGIS) | ❓ Pending | | |
| **Booking** (Agendamento) | ❓ Pending | | |
| **Live Lesson** (GPS) | ❓ Pending | | |
| **Payments** (Asaas Split) | ❓ Pending | | |
| **Wallet** (Saque) | ❓ Pending | | |
| **CNH Validation** (QR) | ❓ Pending | | |

## 2. Testes de Execução
Para cada item abaixo, executaremos:
1.  Análise Estática (Lint/Types).
2.  Teste de Unidade/Integração (Simulado via script).
3.  Verificação Manual da Lógica.

---

### Verificação 1: Geolocalização
**Objetivo**: Confirmar se o raio de 10km funciona.
**Ação**: Criar script para inserir instrutores em coords diferentes e buscar.

### Verificação 2: Pagamentos e Split
**Objetivo**: Confirmar se o cálculo de percentual (80/20) está exato.
**Ação**: Rodar script chamando `calculateSplit`.

### Verificação 3: Fluxo de Aula (Start/Finish)
**Objetivo**: Confirmar se os status mudam corretamente.
**Ação**: Simular ciclo de vida da aula via API.
