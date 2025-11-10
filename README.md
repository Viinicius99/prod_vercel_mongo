# 🔐 Site de Login com MongoDB e Vercel

Sistema de autenticação completo com cadastro e login de usuários.

## 🚀 Como fazer deploy

### 1️⃣ Configurar MongoDB Atlas

1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie uma conta gratuita
3. Crie um novo cluster (free tier)
4. Clique em "Connect" → "Connect your application"
5. Copie a **connection string** (vai parecer com isso):
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/
   ```
6. Substitua `<password>` pela sua senha real
7. Adicione `/logindb` no final da URL

### 2️⃣ Preparar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Configure o arquivo `.env`:
   ```
   MONGODB_URI=sua_connection_string_aqui
   PORT=3000
   ```

3. Teste localmente:
   ```bash
   npm start
   ```
   Acesse: http://localhost:3000

### 3️⃣ Deploy na Vercel

1. Instale a CLI da Vercel (opcional):
   ```bash
   npm install -g vercel
   ```

2. **Opção A: Via CLI**
   ```bash
   vercel
   ```

3. **Opção B: Via site** (mais fácil)
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Importe seu repositório do GitHub
   - Adicione a variável de ambiente:
     - `MONGODB_URI` = sua connection string do MongoDB
   - Clique em "Deploy"

## 📁 Estrutura do projeto

```
prod/
├── public/           # Arquivos frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js         # Backend API
├── package.json      # Dependências
├── vercel.json       # Config Vercel
└── .env             # Variáveis de ambiente (não commitar!)
```

## 🔒 Segurança

- ✅ Senhas criptografadas com bcrypt
- ✅ Validações no backend
- ✅ CORS configurado
- ✅ Variáveis de ambiente protegidas

## 📝 Notas

- O arquivo `.env` NÃO deve ser enviado ao GitHub
- A Vercel vai pedir as variáveis de ambiente no deploy
- O plano gratuito do MongoDB Atlas é suficiente
