# Guia: Conectar Subdomínio Hostinger ao Vercel

## 🎯 Objetivo

Você quer que seu PontoArq (rodando em Vercel) funcione em:
- **pontoarq.seusite.com** (em vez de projeto.vercel.app)

---

## 📋 Pré-requisitos

✅ Projeto rodando em Vercel (você já tem)
✅ Domínio principal em Hostinger (seusite.com)
✅ Acesso ao painel Hostinger
✅ Acesso ao painel Vercel

---

## 🔧 Passo 1: Copiar URL do Vercel

1. Vá para https://vercel.com/dashboard
2. Clique no seu projeto `pontoarq`
3. Vá para **Settings** → **Domains**
4. Você verá algo como: `pontoarq-abc123.vercel.app`
5. **Copie essa URL** (você vai usar em breve)

---

## 🌐 Passo 2: Acessar Painel Hostinger

1. Vá para https://hpanel.hostinger.com
2. Faça login com seu email/senha
3. Selecione seu domínio (seusite.com)
4. Clique em **Gerenciador de DNS** ou **DNS Zone**

---

## 📝 Passo 3: Adicionar Registro CNAME

No gerenciador de DNS do Hostinger:

### 3.1: Criar novo registro
1. Clique em **Adicionar Registro** ou **Add Record**
2. Preencha:
   - **Tipo**: `CNAME`
   - **Nome**: `pontoarq` (sem o .seusite.com)
   - **Valor**: `pontoarq-abc123.vercel.app` (copie do Passo 1)
   - **TTL**: `3600` (padrão)

### 3.2: Salvar
Clique em **Salvar** ou **Save**

**Exemplo completo:**
```
Tipo: CNAME
Nome: pontoarq
Valor: pontoarq-abc123.vercel.app
TTL: 3600
```

---

## ✅ Passo 4: Adicionar Domínio no Vercel

1. Volte para https://vercel.com/dashboard
2. Clique no projeto `pontoarq`
3. Vá para **Settings** → **Domains**
4. Clique **Add Domain**
5. Digite: `pontoarq.seusite.com`
6. Clique **Add**

Vercel vai verificar automaticamente se o DNS está correto.

---

## ⏳ Passo 5: Aguardar Propagação DNS

**Tempo de espera:** 5 minutos a 48 horas (geralmente 15-30 minutos)

### Verificar se funcionou:
```bash
# No seu computador, abra Terminal/Git Bash e execute:
nslookup pontoarq.seusite.com

# Deve mostrar algo como:
# Name:    pontoarq.seusite.com
# Address: 76.76.19.89 (IP do Vercel)
```

---

## 🔒 Passo 6: Ativar SSL (HTTPS)

1. No Vercel, vá para **Settings** → **Domains**
2. Clique no domínio `pontoarq.seusite.com`
3. Ative **Automatic SSL/TLS**
4. Aguarde 5-10 minutos

Seu site agora terá **HTTPS automático** ✅

---

## 🧪 Testar

1. Abra seu navegador
2. Digite: `https://pontoarq.seusite.com`
3. Você deve ver seu PontoArq rodando! 🎉

---

## 🆘 Troubleshooting

### Problema: "This domain is not available"

**Solução:**
1. Verifique se o CNAME foi adicionado corretamente em Hostinger
2. Aguarde 30 minutos para propagação DNS
3. Limpe cache do navegador (Ctrl+Shift+Del)
4. Teste em navegador privado

### Problema: "ERR_NAME_NOT_RESOLVED"

**Solução:**
1. Verifique o nome do subdomínio (deve ser `pontoarq`, não `pontoarq.seusite.com`)
2. Verifique se o valor do CNAME está correto
3. Aguarde propagação DNS

### Problema: "SSL Certificate Error"

**Solução:**
1. Aguarde 10 minutos para SSL ser gerado
2. Tente acessar em modo privado
3. Limpe cache do navegador

### Problema: "404 Not Found"

**Solução:**
1. Verifique se o projeto está realmente rodando em Vercel
2. Vá para `pontoarq.vercel.app` - funciona?
3. Se sim, o problema é DNS. Aguarde propagação.

---

## 📊 Verificar Propagação DNS

Use https://www.whatsmydns.net:

1. Acesse o site
2. Digite: `pontoarq.seusite.com`
3. Escolha tipo: `CNAME`
4. Clique **Search**
5. Você verá em quais servidores DNS já propagou

---

## 🔄 Próximas Etapas

### Integrar com WordPress

Se quiser mostrar PontoArq dentro do WordPress:

**Opção 1: Iframe (Mais Fácil)**
```html
<iframe 
  src="https://pontoarq.seusite.com" 
  style="width:100%; height:100vh; border:none;"
  title="PontoArq"
  allow="geolocation"
></iframe>
```

**Opção 2: Link Direto**
```html
<a href="https://pontoarq.seusite.com" class="btn">
  Acessar PontoArq
</a>
```

---

## 📋 Checklist Final

- [ ] Copiei URL do Vercel
- [ ] Acessei painel Hostinger
- [ ] Criei registro CNAME com nome `pontoarq`
- [ ] Adicionei domínio no Vercel
- [ ] Aguardei propagação DNS (15-30 min)
- [ ] Testei em `pontoarq.seusite.com`
- [ ] Ativei SSL/HTTPS
- [ ] Integrei com WordPress (opcional)

---

## 💡 Dicas Extras

### Criar múltiplos subdomínios

Se quiser `app.seusite.com`, `api.seusite.com`, etc:

1. Crie novo projeto no Vercel
2. Adicione novo registro CNAME em Hostinger
3. Aponte para novo projeto Vercel

### Usar domínio raiz

Se quiser `seusite.com` (sem `pontoarq.`):

1. Em Hostinger, crie registro `A` (não CNAME)
2. Valor: IP do Vercel (Vercel fornece)
3. Mais complexo - recomendo usar subdomínio

### Monitorar performance

1. Vercel Dashboard: veja analytics
2. Hostinger: monitore uso de banda
3. Google Analytics: adicione ao seu site

---

## 🎉 Pronto!

Seu PontoArq agora está acessível em:
```
https://pontoarq.seusite.com
```

**Próximos passos:**
1. Compartilhar link com clientes
2. Integrar com WordPress
3. Configurar notificações
4. Adicionar mais funcionalidades

---

## 📞 Suporte

- **Vercel**: https://vercel.com/docs/concepts/deployments/custom-domain
- **Hostinger**: Contate suporte via painel
- **DNS Propagation**: https://www.whatsmydns.net

---

**Última atualização**: Janeiro 2026
**Tempo**: 10 minutos
**Dificuldade**: Fácil ⭐
