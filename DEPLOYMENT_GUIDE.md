# Guia Completo de Deployment - PontoArq

## 📋 Índice
1. [Requisitos Pré-requisitos](#requisitos-pré-requisitos)
2. [Instalação Local](#instalação-local)
3. [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
4. [Variáveis de Ambiente](#variáveis-de-ambiente)
5. [Executar em Desenvolvimento](#executar-em-desenvolvimento)
6. [Build para Produção](#build-para-produção)
7. [Deploy em Servidor](#deploy-em-servidor)
8. [Troubleshooting](#troubleshooting)

---

## 🔧 Requisitos Pré-requisitos

Antes de começar, certifique-se de que você tem instalado:

- **Node.js** versão 18+ (recomendado 20+)
  - Verifique: `node --version`
  - Download: https://nodejs.org/

- **pnpm** (gerenciador de pacotes)
  - Instale globalmente: `npm install -g pnpm`
  - Verifique: `pnpm --version`

- **MySQL** ou **TiDB** (banco de dados)
  - Recomendado: MySQL 8.0+
  - Ou use um serviço em nuvem como PlanetScale (MySQL compatível)

- **Git** (controle de versão)
  - Download: https://git-scm.com/

---

## 📥 Instalação Local

### Passo 1: Clonar o Repositório

```bash
git clone https://seu-repositorio/pontoarq.git
cd pontoarq
```

### Passo 2: Instalar Dependências

```bash
pnpm install
```

Este comando irá:
- Instalar todas as dependências do projeto
- Configurar o ambiente de desenvolvimento
- Preparar os arquivos necessários

### Passo 3: Verificar Instalação

```bash
pnpm check
```

Isso verifica se há erros de TypeScript no projeto.

---

## 🗄️ Configuração do Banco de Dados

### Opção 1: MySQL Local

#### Instalação do MySQL (Windows)
1. Baixe o instalador em: https://dev.mysql.com/downloads/mysql/
2. Execute o instalador
3. Configure a porta (padrão: 3306)
4. Crie um usuário e senha

#### Instalação do MySQL (macOS)
```bash
brew install mysql
brew services start mysql
mysql_secure_installation
```

#### Instalação do MySQL (Linux)
```bash
sudo apt-get install mysql-server
sudo mysql_secure_installation
sudo systemctl start mysql
```

### Opção 2: PlanetScale (Recomendado para Produção)

1. Acesse: https://planetscale.com/
2. Crie uma conta gratuita
3. Crie um novo banco de dados
4. Copie a string de conexão
5. Use no arquivo `.env` (veja próxima seção)

### Criar Banco de Dados

```bash
# Conectar ao MySQL
mysql -u root -p

# Criar banco de dados
CREATE DATABASE pontoarq;
CREATE USER 'pontoarq_user'@'localhost' IDENTIFIED BY 'sua_senha_segura';
GRANT ALL PRIVILEGES ON pontoarq.* TO 'pontoarq_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 🔐 Variáveis de Ambiente

### Passo 1: Criar Arquivo `.env.local`

Na raiz do projeto, crie um arquivo chamado `.env.local`:

```bash
touch .env.local
```

### Passo 2: Adicionar Variáveis

Copie e cole o seguinte conteúdo no arquivo `.env.local`:

```
# Banco de Dados
DATABASE_URL="mysql://pontoarq_user:sua_senha_segura@localhost:3306/pontoarq"

# OAuth (Manus)
VITE_APP_ID="seu_app_id_aqui"
OAUTH_SERVER_URL="https://api.manus.im"
VITE_OAUTH_PORTAL_URL="https://manus.im/login"

# JWT
JWT_SECRET="sua_chave_secreta_muito_segura_aqui_min_32_caracteres"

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
```

### Passo 3: Configurar Variáveis

Para cada variável acima:

1. **DATABASE_URL**: Substitua pelos dados do seu banco MySQL
   - Formato: `mysql://usuario:senha@host:porta/banco`

2. **JWT_SECRET**: Gere uma chave segura
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **VITE_APP_ID**: Obtenha no painel do Manus (se usar OAuth)

4. As outras variáveis podem ser deixadas com valores padrão para desenvolvimento

---

## 🚀 Executar em Desenvolvimento

### Passo 1: Aplicar Migrações do Banco de Dados

```bash
pnpm db:push
```

Este comando:
- Cria todas as tabelas necessárias
- Configura relacionamentos
- Prepara o banco para uso

### Passo 2: Iniciar Servidor de Desenvolvimento

```bash
pnpm dev
```

Você verá algo como:
```
Server running on http://localhost:3000/
```

### Passo 3: Acessar a Aplicação

Abra seu navegador e acesse:
- **URL**: http://localhost:3000
- **Painel**: http://localhost:3000/dashboard (se autenticado)

### Passo 4: Parar o Servidor

Pressione `Ctrl + C` no terminal para parar o servidor.

---

## 🏗️ Build para Produção

### Passo 1: Criar Build Otimizado

```bash
pnpm build
```

Este comando:
- Compila o código TypeScript
- Otimiza o código JavaScript
- Prepara assets para produção
- Cria pasta `dist/` com os arquivos prontos

### Passo 2: Verificar Build

```bash
ls -la dist/
```

Você deve ver arquivos como:
- `index.js` (servidor)
- `client/` (frontend compilado)

### Passo 3: Testar Build Localmente

```bash
pnpm start
```

Acesse novamente em http://localhost:3000 para verificar se está funcionando.

---

## 🌐 Deploy em Servidor

### Opção 1: Deploy em Railway (Recomendado)

#### Passo 1: Criar Conta Railway
1. Acesse: https://railway.app/
2. Crie uma conta com GitHub
3. Conecte seu repositório

#### Passo 2: Configurar Projeto
1. Clique em "New Project"
2. Selecione "Deploy from GitHub"
3. Escolha o repositório `pontoarq`
4. Clique em "Deploy"

#### Passo 3: Configurar Variáveis de Ambiente
1. No painel Railway, vá para "Variables"
2. Adicione todas as variáveis do `.env.local`
3. Clique em "Deploy"

#### Passo 4: Configurar Banco de Dados
1. No Railway, clique em "New"
2. Selecione "MySQL"
3. Copie a `DATABASE_URL` fornecida
4. Atualize a variável `DATABASE_URL` no projeto

#### Passo 5: Acessar Aplicação
- Railway fornecerá uma URL pública
- Exemplo: `https://seu-app-railway.up.railway.app`

### Opção 2: Deploy em Vercel (Apenas Frontend)

Se quiser separar frontend e backend:

#### Frontend (Vercel)
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel
```

#### Backend (Railway, Heroku ou outro)
Siga as instruções da Opção 1 acima.

### Opção 3: Deploy Manual em VPS

#### Passo 1: Conectar ao Servidor
```bash
ssh usuario@seu-servidor.com
```

#### Passo 2: Instalar Dependências no Servidor
```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Passo 3: Clonar Repositório
```bash
cd /var/www
git clone https://seu-repositorio/pontoarq.git
cd pontoarq
pnpm install
```

#### Passo 4: Configurar Variáveis
```bash
nano .env.local
# Cole as variáveis de ambiente
```

#### Passo 5: Aplicar Migrações
```bash
pnpm db:push
```

#### Passo 6: Build
```bash
pnpm build
```

#### Passo 7: Usar PM2 para Manter Rodando
```bash
# Instalar PM2
npm install -g pm2

# Iniciar aplicação
pm2 start "pnpm start" --name pontoarq

# Salvar configuração
pm2 save

# Iniciar com o servidor
pm2 startup
```

#### Passo 8: Configurar Nginx (Reverse Proxy)
```bash
sudo nano /etc/nginx/sites-available/pontoarq
```

Adicione:
```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Ative o site:
```bash
sudo ln -s /etc/nginx/sites-available/pontoarq /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🧪 Executar Testes

```bash
# Rodar todos os testes
pnpm test

# Rodar testes em modo watch
pnpm test --watch

# Rodar teste específico
pnpm test server/bugs.test.ts
```

---

## 📊 Monitorar Aplicação

### Logs em Desenvolvimento
```bash
# Ver logs do servidor
pnpm dev

# Ver logs do banco de dados
tail -f ~/.mysql.log
```

### Logs em Produção (Railway)
1. Acesse o painel Railway
2. Clique em "Logs"
3. Veja os logs em tempo real

### Logs em Produção (VPS com PM2)
```bash
# Ver logs
pm2 logs pontoarq

# Ver status
pm2 status

# Reiniciar
pm2 restart pontoarq
```

---

## 🔄 Atualizar Aplicação

### Passo 1: Atualizar Código
```bash
git pull origin main
```

### Passo 2: Instalar Novas Dependências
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

### Passo 5: Reiniciar Servidor
```bash
# Em desenvolvimento
# Pressione Ctrl+C e execute pnpm dev novamente

# Em produção (PM2)
pm2 restart pontoarq

# Em produção (Railway)
# Faça push para o repositório, Railway faz deploy automaticamente
```

---

## 🐛 Troubleshooting

### Erro: "Database not available"
**Solução:**
1. Verifique se MySQL está rodando: `sudo systemctl status mysql`
2. Verifique `DATABASE_URL` em `.env.local`
3. Teste a conexão: `mysql -u usuario -p -h localhost`

### Erro: "Port 3000 already in use"
**Solução:**
```bash
# Encontrar processo usando porta 3000
lsof -i :3000

# Matar processo
kill -9 <PID>

# Ou usar porta diferente
PORT=3001 pnpm dev
```

### Erro: "Module not found"
**Solução:**
```bash
# Limpar cache e reinstalar
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "TypeScript compilation error"
**Solução:**
```bash
# Verificar erros
pnpm check

# Corrigir erros manualmente nos arquivos indicados
```

### Aplicação lenta em produção
**Solução:**
1. Verifique uso de CPU: `top` (VPS) ou painel Railway
2. Verifique logs de erro: `pm2 logs`
3. Aumente recursos (RAM, CPU) no servidor
4. Ative cache de banco de dados

### OAuth não funciona
**Solução:**
1. Verifique `VITE_APP_ID` está correto
2. Verifique `OAUTH_SERVER_URL` está acessível
3. Verifique callback URL está registrada no Manus
4. Limpe cookies do navegador

---

## 📱 Acessar em Subdomínio

### Passo 1: Registrar Domínio
- Registre um domínio em: GoDaddy, Namecheap, ou similar
- Exemplo: `pontoarq.seusite.com`

### Passo 2: Apontar DNS
1. Acesse o painel de DNS do seu registrador
2. Crie um registro `A` apontando para seu servidor:
   - **Nome**: `pontoarq`
   - **Tipo**: `A`
   - **Valor**: IP do seu servidor

### Passo 3: Configurar SSL (HTTPS)
```bash
# Instalar Certbot
sudo apt-get install certbot python3-certbot-nginx

# Gerar certificado
sudo certbot certonly --nginx -d pontoarq.seusite.com

# Atualizar Nginx para usar SSL
sudo nano /etc/nginx/sites-available/pontoarq
```

Adicione:
```nginx
server {
    listen 443 ssl http2;
    server_name pontoarq.seusite.com;

    ssl_certificate /etc/letsencrypt/live/pontoarq.seusite.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pontoarq.seusite.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Redirecionar HTTP para HTTPS
server {
    listen 80;
    server_name pontoarq.seusite.com;
    return 301 https://$server_name$request_uri;
}
```

### Passo 4: Reiniciar Nginx
```bash
sudo nginx -t
sudo systemctl restart nginx
```

### Passo 5: Acessar
Abra seu navegador e acesse: `https://pontoarq.seusite.com`

---

## ✅ Checklist de Deploy

Antes de colocar em produção, verifique:

- [ ] Todas as variáveis de ambiente configuradas
- [ ] Banco de dados criado e migrações aplicadas
- [ ] Build compilado sem erros
- [ ] Testes passando: `pnpm test`
- [ ] Aplicação testada localmente: `pnpm start`
- [ ] Domínio apontando para o servidor
- [ ] SSL/HTTPS configurado
- [ ] Backups do banco de dados configurados
- [ ] Monitoramento de logs ativado
- [ ] Plano de recuperação em caso de falha

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs: `pm2 logs pontoarq`
2. Verifique erros de TypeScript: `pnpm check`
3. Teste a conexão do banco: `mysql -u usuario -p`
4. Verifique variáveis de ambiente: `env | grep DATABASE_URL`
5. Consulte a documentação: https://seu-repo/docs

---

**Última atualização**: Janeiro 2026
**Versão**: 1.0.0
