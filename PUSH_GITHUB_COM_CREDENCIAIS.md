# Como Fazer Push para GitHub com Suas Credenciais

## 🔧 O Problema

Você recebeu erro:
```
fatal: invalid credentials Unable to locate credentials
```

Isso significa que o Git não conseguiu autenticar com GitHub.

---

## ✅ Solução: 3 Opções

### OPÇÃO 1: Usar GitHub CLI (Recomendado - Mais Fácil)

#### Passo 1: Instalar GitHub CLI

**Windows:**
1. Vá para https://cli.github.com
2. Baixe o instalador
3. Execute e clique "Next" até terminar
4. Reinicie seu computador

**Mac:**
```bash
brew install gh
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install gh

# Fedora
sudo dnf install gh
```

#### Passo 2: Fazer Login

Abra Git Bash/Terminal e execute:
```bash
gh auth login
```

Escolha:
- `GitHub.com` (pressione Enter)
- `HTTPS` (pressione Enter)
- `Y` (para autenticar via navegador)
- Seu navegador vai abrir, clique "Authorize"

#### Passo 3: Fazer Push

```bash
cd /caminho/do/pontoarq
git push --set-upstream origin main
```

**Pronto!** ✅

---

### OPÇÃO 2: Usar Token de Acesso Pessoal

#### Passo 1: Criar Token no GitHub

1. Vá para https://github.com/settings/tokens
2. Clique "Generate new token"
3. Nome: `git-push-pontoarq`
4. Selecione: `repo` (todas as permissões)
5. Clique "Generate token"
6. **Copie o token** (você não verá novamente!)

#### Passo 2: Configurar Git

```bash
git config --global credential.helper store
```

#### Passo 3: Fazer Push

```bash
cd /caminho/do/pontoarq
git push --set-upstream origin main
```

Quando pedir autenticação:
- **Username**: seu usuário GitHub
- **Password**: Cole o token (não sua senha!)

**Pronto!** ✅

---

### OPÇÃO 3: Usar SSH (Mais Seguro, Mas Complexo)

#### Passo 1: Gerar Chave SSH

```bash
ssh-keygen -t ed25519 -C "seu-email@gmail.com"
```

Pressione Enter 3 vezes (sem digitar nada).

#### Passo 2: Copiar Chave Pública

**Windows (Git Bash):**
```bash
cat ~/.ssh/id_ed25519.pub
```

**Mac/Linux:**
```bash
cat ~/.ssh/id_ed25519.pub
```

Copie toda a saída (começa com `ssh-ed25519`).

#### Passo 3: Adicionar em GitHub

1. Vá para https://github.com/settings/keys
2. Clique "New SSH key"
3. Cole a chave que você copiou
4. Clique "Add SSH key"

#### Passo 4: Mudar URL do Repositório

```bash
cd /caminho/do/pontoarq
git remote remove origin
git remote add origin git@github.com:seu-usuario/pontoarq.git
```

#### Passo 5: Fazer Push

```bash
git push --set-upstream origin main
```

**Pronto!** ✅

---

## 🎯 Qual Opção Escolher?

| Opção | Facilidade | Segurança | Recomendação |
|-------|-----------|----------|--------------|
| **GitHub CLI** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅ Melhor |
| **Token** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ✅ Bom |
| **SSH** | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⚠️ Complexo |

**Recomendação:** Use GitHub CLI (Opção 1)

---

## 📋 Passo a Passo Rápido (GitHub CLI)

```bash
# 1. Instalar GitHub CLI (veja instruções acima)

# 2. Fazer login
gh auth login
# Escolha: GitHub.com → HTTPS → Y

# 3. Fazer push
cd /caminho/do/pontoarq
git push --set-upstream origin main

# 4. Pronto!
```

---

## ✅ Verificar se Funcionou

1. Vá para https://github.com/seu-usuario/pontoarq
2. Você deve ver o arquivo `vercel.json` atualizado
3. Clique em "Commits" - deve mostrar seu novo commit

---

## 🔄 Próximo Passo: Vercel

Depois de fazer push:

1. Vá para https://vercel.com/dashboard
2. Seu projeto deve estar atualizando automaticamente
3. Aguarde 3-5 minutos
4. Clique no link do projeto
5. Você deve ver o layout do PontoArq!

---

## 🆘 Erros Comuns

### Erro: "fatal: not a git repository"
```bash
cd /caminho/correto/pontoarq
```

### Erro: "Permission denied (publickey)" (SSH)
- Verifique se adicionou a chave SSH em GitHub
- Teste com: `ssh -T git@github.com`

### Erro: "Could not read Username"
- Use GitHub CLI em vez de token
- Ou configure: `git config --global credential.helper store`

---

## 💡 Dica

Depois que configurar uma vez, os próximos pushes serão automáticos:

```bash
# Próximas vezes, apenas:
git add .
git commit -m "Descrição"
git push
```

---

**Última atualização**: Janeiro 2026
**Tempo**: 5 minutos
**Dificuldade**: Fácil ⭐
