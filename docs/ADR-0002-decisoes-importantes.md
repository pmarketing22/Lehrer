# ADR-0002: Decisões Importantes de Implementação

## Status
Aceito

## Decisões

### 1. Mock de Pagamentos
Utilizaremos um mock local para o Abacate Pay.
- **Motivo**: O MVP não precisa transacionar dinheiro real inicialmente, e a integração completa pode ser feita posteriormente.
- **Implementação**: Um serviço `AbacatePayService` que simula respostas de sucesso e webhooks.

### 2. Armazenamento de Arquivos
Utilizaremos um mock de S3 local ou armazenamento em disco.
- **Motivo**: Simplificar o setup local sem depender de credenciais AWS.

### 3. Autenticação
JWT (JSON Web Token) com Access Token e Refresh Token.
- **Motivo**: Padrão de mercado, stateless e seguro.

### 4. Validação de Credenciais
Mock do serviço do Detran.
- **Motivo**: Acesso a APIs governamentais é burocrático e complexo para um MVP.
