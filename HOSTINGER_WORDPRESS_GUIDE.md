# Guia Completo: Integrar PontoArq em Hostinger + WordPress

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Requisitos](#requisitos)
3. [Passo 1: Preparar o Servidor Hostinger](#passo-1-preparar-o-servidor-hostinger)
4. [Passo 2: Configurar Subdomínio](#passo-2-configurar-subdomínio)
5. [Passo 3: Instalar PontoArq no Servidor](#passo-3-instalar-pontoarq-no-servidor)
6. [Passo 4: Configurar Banco de Dados](#passo-4-configurar-banco-de-dados)
7. [Passo 5: Configurar Variáveis de Ambiente](#passo-5-configurar-variáveis-de-ambiente)
8. [Passo 6: Iniciar a Aplicação](#passo-6-iniciar-a-aplicação)
9. [Passo 7: Integrar com WordPress](#passo-7-integrar-com-wordpress)
10. [Passo 8: Configurar SSL/HTTPS](#passo-8-configurar-ssltls)
11. [Troubleshooting](#troubleshooting)

---

## 🎯 Visão Geral

PontoArq é uma aplicação Node.js/React que será hospedada em um subdomínio (ex: `pontoarq.seusite.com`) separado do seu WordPress. Isso permite que ambas as aplicações funcionem independentemente.

**Arquitetura:**
```
seusite.com (WordPress)
└── pontoarq.seusite.com (PontoArq - Node.js)
```

---

## 🔧 Requisitos

Antes de começar, certifique-se de que você tem:

1. **Conta Hostinger** com acesso SSH
2. **Domínio principal** (ex: `seusite.com`)
3. **WordPress instalado** no domínio principal
4. **Arquivo ZIP do PontoArq** ou acesso ao repositório Git
5. **Terminal/SSH client** para conectar ao servidor

---

## Passo 1: Preparar o Servidor Hostinger

### 1.1: Acessar o Painel Hostinger

1. Acesse: https://www.hostinger.com.br/
2. Faça login na sua conta
3. Clique em "Meu Painel" ou "Dashboard"
4. Selecione seu site/domínio

### 1.2: Ativar SSH (se não estiver ativado)

1. No painel Hostinger, vá para **Conta** → **SSH**
2. Clique em "Ativar SSH"
3. Defina uma senha segura
4. Anote as informações:
   - **Host**: `seu-servidor.hostinger.com`
   - **Usuário**: `seu-usuario`
   - **Porta**: `22` (padrão)

### 1.3: Conectar via SSH

**Windows (usando PuTTY ou PowerShell):**
```bash
ssh seu-usuario@seu-servidor.hostinger.com
# Digite a senha quando solicitado
```

**Mac/Linux:**
```bash
ssh seu-usuario@seu-servidor.hostinger.com
```

### 1.4: Verificar Versão do Node.js

```bash
node --version
npm --version
```

Se Node.js não estiver instalado, peça ao suporte Hostinger para instalar a versão 18+ ou use o gerenciador de aplicações do painel.

---

## Passo 2: Configurar Subdomínio

### 2.1: Criar Subdomínio no Painel Hostinger

1. No painel Hostinger, vá para **Domínios** → **Gerenciar Subdomínios**
2. Clique em "Criar Subdomínio"
3. Preencha:
   - **Nome**: `pontoarq`
   - **Domínio**: `seusite.com`
   - **Pasta Pública**: `/home/seu-usuario/pontoarq/dist/client`
4. Clique em "Criar"

### 2.2: Verificar DNS

1. Aguarde 5-10 minutos para propagação
2. Teste: `ping pontoarq.seusite.com`
3. Você deve receber resposta do servidor

---

## Passo 3: Instalar PontoArq no Servidor

### 3.1: Conectar ao Servidor via SSH

```bash
ssh seu-usuario@seu-servidor.hostinger.com
```

### 3.2: Criar Pasta para PontoArq

```bash
# Navegar para home
cd ~

# Criar pasta
mkdir -p pontoarq
cd pontoarq
```

### 3.3: Baixar PontoArq

**Opção A: Usando Git (recomendado)**

```bash
git clone https://seu-repositorio/pontoarq.git .
```

**Opção B: Usando arquivo ZIP**

```bash
# Fazer upload do arquivo ZIP via SFTP ou painel Hostinger
# Depois descompactar:
unzip pontoarq.zip
rm pontoarq.zip
```

### 3.4: Instalar Dependências

```bash
# Instalar pnpm (gerenciador de pacotes)
npm install -g pnpm

# Instalar dependências do projeto
pnpm install
```

Isso pode levar 5-10 minutos. Aguarde até ver "Done".

---

## Passo 4: Configurar Banco de Dados

### 4.1: Criar Banco de Dados no Hostinger

1. No painel Hostinger, vá para **Banco de Dados** → **MySQL**
2. Clique em "Criar Novo Banco de Dados"
3. Preencha:
   - **Nome do Banco**: `pontoarq_db`
   - **Usuário**: `pontoarq_user`
   - **Senha**: Gere uma senha segura
4. Clique em "Criar"

### 4.2: Anotar Informações do Banco

Você receberá:
- **Host**: `localhost` ou `seu-servidor.com`
- **Usuário**: `pontoarq_user`
- **Senha**: A senha que você definiu
- **Banco**: `pontoarq_db`

---

## Passo 5: Configurar Variáveis de Ambiente

### 5.1: Criar Arquivo .env.local

No servidor, dentro da pasta `/home/seu-usuario/pontoarq`:

```bash
nano .env.local
```

### 5.2: Copiar Conteúdo

Cole o seguinte conteúdo (substituindo os valores):

```
# Banco de Dados
DATABASE_URL="mysql://pontoarq_user:sua_senha_segura@localhost:3306/pontoarq_db"

# OAuth (Manus)
VITE_APP_ID="seu_app_id_aqui"
OAUTH_SERVER_URL="https://api.manus.im"
VITE_OAUTH_PORTAL_URL="https://manus.im/login"

# JWT
JWT_SECRET="gere_uma_chave_segura_com_32_caracteres_aqui"

# Informações do Proprietário
OWNER_OPEN_ID="seu_open_id_aqui"
OWNER_NAME="Seu Nome"

# APIs Internas
BUILT_IN_FORGE_API_URL="https://api.manus.im"
BUILT_IN_FORGE_API_KEY="sua_chave_api_aqui"

# Frontend
VITE_FRONTEND_FORGE_API_URL="https://api.manus.im"
VITE_FRONTEND_FORGE_API_KEY="sua_chave_frontend_aqui"
VITE_ANALYTICS_ENDPOINT="https://analytics.manus.im"
VITE_ANALYTICS_WEBSITE_ID="seu_website_id"

# Aplicação
VITE_APP_TITLE="PontoArq - Gestão de Obras"
VITE_APP_LOGO="/logo.png"

# Porta (importante para Hostinger)
PORT=3000
NODE_ENV=production
```

### 5.3: Salvar Arquivo

1. Pressione `Ctrl + X`
2. Pressione `Y` (sim)
3. Pressione `Enter`

### 5.4: Gerar JWT_SECRET Seguro

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copie o resultado e substitua em `JWT_SECRET`.

---

## Passo 6: Iniciar a Aplicação

### 6.1: Aplicar Migrações do Banco

```bash
cd /home/seu-usuario/pontoarq
pnpm db:push
```

Isso criará todas as tabelas necessárias.

### 6.2: Build para Produção

```bash
pnpm build
```

Isso pode levar 2-5 minutos.

### 6.3: Instalar PM2 (Gerenciador de Processos)

```bash
npm install -g pm2
```

### 6.4: Iniciar com PM2

```bash
cd /home/seu-usuario/pontoarq
pm2 start "pnpm start" --name pontoarq
```

### 6.5: Salvar Configuração PM2

```bash
pm2 save
pm2 startup
```

Siga as instruções exibidas no terminal.

### 6.6: Verificar Status

```bash
pm2 status
pm2 logs pontoarq
```

Você deve ver: `Server running on http://localhost:3000/`

---

## Passo 7: Integrar com WordPress

### 7.1: Criar Página no WordPress

1. No painel WordPress, vá para **Páginas** → **Adicionar Nova**
2. Crie uma página chamada "PontoArq"
3. Adicione o seguinte código HTML:

```html
<iframe 
  src="https://pontoarq.seusite.com" 
  style="width:100%; height:100vh; border:none;"
  title="PontoArq - Gestão de Obras"
></iframe>
```

4. Publique a página

### 7.2: Adicionar Link no Menu WordPress

1. Vá para **Aparência** → **Menus**
2. Crie ou edite um menu
3. Adicione um item de menu apontando para a página PontoArq
4. Salve

### 7.3: Alternativa: Usar Plugin de Integração

Se preferir uma integração mais profunda, instale um plugin como:
- **Iframe Integration**
- **Embed Any Document**

---

## Passo 8: Configurar SSL/HTTPS

### 8.1: Ativar SSL no Hostinger

1. No painel Hostinger, vá para **Segurança** → **SSL**
2. Clique em "Ativar SSL Grátis"
3. Aguarde a ativação (pode levar alguns minutos)

### 8.2: Forçar HTTPS

No arquivo `/home/seu-usuario/pontoarq/server/_core/index.ts`, adicione:

```typescript
// Redirecionar HTTP para HTTPS
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    res.redirect(`https://${req.header('host')}${req.url}`);
  } else {
    next();
  }
});
```

Depois faça rebuild:
```bash
pnpm build
pm2 restart pontoarq
```

---

## Troubleshooting

### Erro: "Connection refused" ao conectar ao banco

**Solução:**
1. Verifique se o banco foi criado: `mysql -u pontoarq_user -p`
2. Verifique `DATABASE_URL` em `.env.local`
3. Teste a conexão: `mysql -h localhost -u pontoarq_user -p pontoarq_db`

### Erro: "Port 3000 already in use"

**Solução:**
```bash
# Encontrar processo usando porta 3000
lsof -i :3000

# Matar processo
kill -9 <PID>

# Ou usar porta diferente
PORT=3001 pnpm start
```

### Aplicação não carrega no navegador

**Solução:**
1. Verifique se PM2 está rodando: `pm2 status`
2. Verifique logs: `pm2 logs pontoarq`
3. Verifique se o subdomínio está apontando corretamente
4. Aguarde 10-15 minutos para propagação DNS

### Erro de permissão ao conectar via SSH

**Solução:**
1. Verifique se SSH está ativado no painel Hostinger
2. Verifique usuário e host corretos
3. Tente novamente com a senha correta
4. Contate suporte Hostinger

### Banco de dados não está sincronizado

**Solução:**
```bash
cd /home/seu-usuario/pontoarq
pnpm db:push
```

### Aplicação lenta ou travando

**Solução:**
1. Verifique uso de CPU: `top`
2. Verifique logs: `pm2 logs pontoarq`
3. Aumente recursos (RAM, CPU) no painel Hostinger
4. Ative cache de banco de dados

---

## 📊 Monitorar Aplicação

### Ver Status

```bash
pm2 status
```

### Ver Logs em Tempo Real

```bash
pm2 logs pontoarq
```

### Reiniciar Aplicação

```bash
pm2 restart pontoarq
```

### Parar Aplicação

```bash
pm2 stop pontoarq
```

### Remover de PM2

```bash
pm2 delete pontoarq
```

---

## 🔄 Atualizar PontoArq

### Passo 1: Atualizar Código

```bash
cd /home/seu-usuario/pontoarq
git pull origin main
# ou descompacte o novo ZIP
```

### Passo 2: Instalar Dependências

```bash
pnpm install
```

### Passo 3: Aplicar Migrações (se houver)

```bash
pnpm db:push
```

### Passo 4: Build

```bash
pnpm build
```

### Passo 5: Reiniciar

```bash
pm2 restart pontoarq
```

---

## 📱 Acessar PontoArq

Após completar todos os passos:

1. **URL Direta**: `https://pontoarq.seusite.com`
2. **Via WordPress**: Clique no link adicionado ao menu
3. **Fazer Login**: Use as credenciais de usuário criadas

---

## 🆘 Suporte

Se encontrar problemas:

1. Verifique os logs: `pm2 logs pontoarq`
2. Verifique erros de TypeScript: `cd /home/seu-usuario/pontoarq && pnpm check`
3. Teste a conexão do banco: `mysql -u pontoarq_user -p`
4. Contate suporte Hostinger para problemas de servidor
5. Consulte documentação: `https://seu-repo/docs`

---

## ✅ Checklist Final

Antes de considerar pronto:

- [ ] Subdomínio criado e apontando corretamente
- [ ] Banco de dados criado e acessível
- [ ] Arquivo `.env.local` configurado
- [ ] Dependências instaladas (`pnpm install`)
- [ ] Migrações aplicadas (`pnpm db:push`)
- [ ] Build compilado sem erros (`pnpm build`)
- [ ] Aplicação rodando com PM2 (`pm2 status`)
- [ ] SSL/HTTPS ativado
- [ ] Página criada no WordPress
- [ ] Link adicionado ao menu WordPress
- [ ] Acesso funcionando em `https://pontoarq.seusite.com`

---

**Última atualização**: Janeiro 2026
**Versão**: 1.0.0
**Compatível com**: Hostinger, WordPress 6.0+, Node.js 18+
