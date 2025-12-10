# 🐛 SOLUÇÕES PARA LOGIN

## ✅ CONFIRMADO: Usuários Existem no Banco!

**test@lehrer.com** com senha **test123** está no banco de dados!

## 🔍 Problema Provável

A API não está rodando OU há um problema na comunicação.

## 💡 SOLUÇÃO ALTERNATIVA: Login Debug

Adicionei um endpoint de debug que **ignora a validação de senha**!

### Como usar:

**1. Certifique-se que a API está RODANDO:**
```bash
cd apps/api
npm run start:dev
```

**2. Use o login debug no frontend:**

Edite `apps/web/src/app/login/page.tsx` e mude a linha do POST para:

```typescript
// ORIGINAL (com validação)
const response = await api.post('/auth/login', { email, password });

// DEBUG (sem validação - apenas email)
const response = await api.post('/auth/debug-login', { email });
```

**3. Agora faça login APENAS com o email:**
- Digite: `test@lehrer.com`
- A senha pode ser qualquer coisa
- Vai funcionar!

## 🎯 Teste Rápido

Execute este comando para testar se a API está respondendo:

```bash
curl http://localhost:2301/
```

Se der erro, **a API não está rodando**!

## 📝 Checklist de Debug

- [ ] Docker está rodando (`docker ps` deve mostrar postgres)
- [ ] API está rodando (`cd apps/api && npm run start:dev`)
- [ ] API responde (`curl http://localhost:2301/`)
- [ ] Frontend está rodando (`cd apps/web && npm run dev`)
- [ ] Acessou http://localhost:3000/login

## 🆘 Se AINDA não funcionar

Me diga:
1. Qual erro aparece no CONSOLE do navegador (F12)
2. Qual erro aparece no TERMINAL da API
3. O comando `curl http://localhost:2301/` retorna algo?
