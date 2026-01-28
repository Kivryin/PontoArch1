# Guia Completo: Colocar PontoArq no GitHub (Passo a Passo)

## 📋 O que você precisa

1. **Conta GitHub** (gratuita em https://github.com)
2. **Git instalado** no seu computador
3. **Arquivo ZIP do PontoArq** ou acesso ao projeto

---

## 🔧 Passo 1: Instalar Git (Se não tiver)

### Windows:
1. Acesse https://git-scm.com/download/win
2. Baixe o instalador
3. Execute e clique "Next" até terminar
4. Abra "Git Bash" (novo programa)

### Mac:
```bash
# Abra Terminal e execute:
brew install git
```

### Linux:
```bash
# Ubuntu/Debian
sudo apt-get install git

# Fedora
sudo dnf install git
```

### Verificar instalação:
```bash
git --version
# Deve mostrar algo como: git version 2.40.0
```

---

## 📝 Passo 2: Configurar Git com Seus Dados

Abra **Git Bash** (Windows) ou **Terminal** (Mac/Linux) e execute:

```bash
git config --global user.name "Seu Nome Completo"
git config --global user.email "seu-email@gmail.com"
```

**Exemplo:**
```bash
git config --global user.name "Athlas Assis"
git config --global user.email "athlasassiss@gmail.com"
```

Verificar configuração:
```bash
git config --list
```

---

## 🌐 Passo 3: Criar Repositório no GitHub

### 3.1: Acessar GitHub
1. Vá para https://github.com
2. Clique em "Sign up" (se não tiver conta)
3. Crie conta com email e senha
4. Confirme email

### 3.2: Criar Novo Repositório
1. Clique no **+** (canto superior direito)
2. Selecione "New repository"
3. Preencha:
   - **Repository name**: `pontoarq`
   - **Description**: `Plataforma de Gestão de Obras de Arquitetura`
   - **Visibility**: `Public` (para usar com Vercel)
   - **Initialize with**: Deixe em branco
4. Clique "Create repository"

### 3.3: Copiar URL do Repositório
Você verá uma página com:
```
https://github.com/seu-usuario/pontoarq.git
```

**Copie essa URL** - você vai usar em breve.

---

## 📂 Passo 4: Preparar Pasta do Projeto

### 4.1: Navegar até a Pasta do Projeto

**Windows (Git Bash):**
```bash
cd C:/Users/seu-usuario/Downloads/pontoarq
# ou onde você salvou o projeto
```

**Mac/Linux:**
```bash
cd ~/Downloads/pontoarq
# ou onde você salvou o projeto
```

### 4.2: Verificar Conteúdo
```bash
ls -la
# Deve mostrar: package.json, client/, server/, drizzle/, etc.
```

---

## 🚀 Passo 5: Inicializar Git Localmente

Na pasta do projeto, execute:

```bash
git init
```

Você verá:
```
Initialized empty Git repository in /caminho/do/projeto/.git
```

---

## 📦 Passo 6: Adicionar Arquivos

```bash
git add .
```

Isso adiciona **todos** os arquivos do projeto ao Git.

### Verificar o que foi adicionado:
```bash
git status
```

Você verá uma lista de arquivos em verde (prontos para commit).

---

## 💾 Passo 7: Fazer Primeiro Commit

```bash
git commit -m "Initial commit: PontoArq v1.0"
```

Você verá algo como:
```
[main (root-commit) abc1234] Initial commit: PontoArq v1.0
 150 files changed, 50000 insertions(+)
```

---

## 🔗 Passo 8: Conectar com GitHub

Copie a URL do repositório que você criou (Passo 3.3) e execute:

```bash
git remote add origin https://github.com/seu-usuario/pontoarq.git
```

**Substitua `seu-usuario` pelo seu usuário GitHub real.**

### Verificar conexão:
```bash
git remote -v
```

Deve mostrar:
```
origin  https://github.com/seu-usuario/pontoarq.git (fetch)
origin  https://github.com/seu-usuario/pontoarq.git (push)
```

---

## 📤 Passo 9: Fazer Push (Enviar para GitHub)

```bash
git branch -M main
git push -u origin main
```

### Se pedir autenticação:

**Opção A: Token de Acesso Pessoal (Recomendado)**

1. Em GitHub, vá para **Settings** → **Developer settings** → **Personal access tokens**
2. Clique "Generate new token"
3. Nome: `git-push-token`
4. Selecione: `repo` (todas as permissões)
5. Clique "Generate token"
6. **Copie o token** (você não verá novamente)
7. Quando Git pedir senha, cole o token

**Opção B: GitHub CLI (Mais Fácil)**

```bash
# Instalar GitHub CLI
# Windows: https://cli.github.com
# Mac: brew install gh
# Linux: https://github.com/cli/cli/releases

# Depois fazer login
gh auth login
# Escolha: GitHub.com → HTTPS → Y (autenticar) → browser

# Fazer push
git push -u origin main
```

---

## ✅ Verificar se Funcionou

1. Vá para https://github.com/seu-usuario/pontoarq
2. Você deve ver todos os arquivos do projeto
3. Clique em "commits" - deve mostrar seu commit

---

## 🔄 Próximas Vezes (Fazer Mudanças)

Sempre que fizer mudanças no projeto:

```bash
# 1. Ver o que mudou
git status

# 2. Adicionar mudanças
git add .

# 3. Fazer commit
git commit -m "Descrição da mudança"

# 4. Enviar para GitHub
git push
```

---

## 🆘 Erros Comuns

### Erro: "fatal: not a git repository"
**Solução:** Você não está na pasta certa. Execute:
```bash
cd /caminho/correto/pontoarq
git init
```

### Erro: "Permission denied (publickey)"
**Solução:** Use token de acesso pessoal (Opção A do Passo 9)

### Erro: "remote origin already exists"
**Solução:** Remova e adicione novamente:
```bash
git remote remove origin
git remote add origin https://github.com/seu-usuario/pontoarq.git
```

### Erro: "fatal: 'origin' does not appear to be a 'git' repository"
**Solução:** Verifique a URL:
```bash
git remote -v
# Se estiver errada, remova e adicione novamente
```

---

## 📝 Exemplo Completo (Passo a Passo)

```bash
# 1. Abrir Git Bash/Terminal
# 2. Navegar para pasta
cd C:/Users/athlas/Downloads/pontoarq

# 3. Configurar Git (primeira vez)
git config --global user.name "Athlas Assis"
git config --global user.email "athlasassiss@gmail.com"

# 4. Inicializar
git init

# 5. Adicionar arquivos
git add .

# 6. Primeiro commit
git commit -m "Initial commit: PontoArq v1.0"

# 7. Conectar com GitHub
git remote add origin https://github.com/athlasassis/pontoarq.git

# 8. Enviar
git branch -M main
git push -u origin main

# 9. Quando pedir autenticação, use token ou GitHub CLI
```

---

## 🎯 Próximo Passo: Vercel

Depois que seu repositório estiver no GitHub:

1. Vá para https://vercel.com
2. Clique "Sign Up"
3. Escolha "GitHub"
4. Autorize Vercel
5. Clique "Import Project"
6. Selecione `pontoarq`
7. Clique "Import"
8. Configure variáveis de ambiente
9. Clique "Deploy"

**Pronto! Seu projeto estará rodando em Vercel em 2-3 minutos.**

---

## 📞 Ajuda

Se tiver dúvidas:
- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/book/pt-BR/v2
- Stack Overflow: https://stackoverflow.com/questions/tagged/git

---

**Última atualização**: Janeiro 2026
**Nível**: Iniciante
**Tempo**: 10 minutos
