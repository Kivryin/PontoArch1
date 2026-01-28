# Corrigir Vercel: Mostrando Código em Vez de Layout

## 🔧 Problema

Você está vendo código JavaScript em vez do layout do site no Vercel.

## ✅ Solução

Criei um arquivo `vercel.json` que configura corretamente como o Vercel deve servir sua aplicação.

### Passo 1: Fazer Push do Novo Arquivo

No seu computador, na pasta do projeto:

```bash
# Adicionar arquivo
git add vercel.json

# Commit
git commit -m "Add Vercel configuration"

# Push
git push
```

### Passo 2: Forçar Rebuild no Vercel

1. Vá para https://vercel.com/dashboard
2. Clique no projeto `pontoarq`
3. Vá para **Deployments**
4. Clique nos **3 pontos** do último deploy
5. Selecione **Redeploy**
6. Clique **Redeploy** novamente

### Passo 3: Aguardar Build

O Vercel vai:
1. Fazer pull do código atualizado
2. Executar `pnpm build`
3. Fazer deploy automático

**Tempo**: 3-5 minutos

### Passo 4: Testar

1. Vá para seu projeto Vercel
2. Clique no link do projeto
3. Você deve ver o layout do PontoArq! 🎉

---

## 🆘 Se Ainda Não Funcionar

### Opção 1: Verificar Logs

1. Em Vercel, vá para **Deployments**
2. Clique no deploy mais recente
3. Vá para **Logs**
4. Procure por erros (vermelho)

### Opção 2: Limpar Cache

1. Em Vercel, vá para **Settings** → **Git**
2. Clique **Disconnect Git**
3. Reconecte o repositório
4. Faça novo deploy

### Opção 3: Verificar Variáveis de Ambiente

1. Em Vercel, vá para **Settings** → **Environment Variables**
2. Verifique se todas as variáveis estão preenchidas:
   - `DATABASE_URL`
   - `VITE_APP_ID`
   - `JWT_SECRET`
   - Etc.

---

## 📋 O que o vercel.json Faz

```json
{
  "buildCommand": "pnpm build",           // Comando para fazer build
  "outputDirectory": "dist",              // Onde está o código compilado
  "rewrites": [                           // Redirecionar URLs
    {
      "source": "/:path*",                // Qualquer URL
      "destination": "/index.html"        // Servir index.html (React Router)
    }
  ]
}
```

Isso diz ao Vercel:
1. Execute `pnpm build` para compilar
2. Procure arquivos em `dist/`
3. Para qualquer URL, sirva `index.html` (permite React Router funcionar)

---

## ✅ Checklist

- [ ] Criei arquivo `vercel.json`
- [ ] Fiz `git add vercel.json`
- [ ] Fiz `git commit`
- [ ] Fiz `git push`
- [ ] Cliquei em "Redeploy" no Vercel
- [ ] Aguardei 3-5 minutos
- [ ] Testei em meu projeto Vercel
- [ ] Vi o layout do PontoArq!

---

## 🎉 Pronto!

Seu site agora deve estar mostrando o layout correto no Vercel.

Se ainda tiver problemas, me avise qual é o erro que aparece nos Logs do Vercel.
