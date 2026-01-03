# ⚡ Quick Install Guide

## 3 Passos Para Começar

### 1️⃣ Instalar Dependências
```bash
cd "c:\Users\leoni\OneDrive\Ambiente de Trabalho\front-sar-distribuidos"
npm install
npm install axios
```

**O que será instalado:**
- ✅ Vue.js 3
- ✅ Vue Router 4
- ✅ Vuetify 3
- ✅ Pinia
- ✅ Axios
- ✅ Vite (build tool)

**Tempo estimado:** 2-5 minutos

### 2️⃣ Verificar Configuração
```bash
# Abrir arquivo .env.local
# Verificar se contém:
VITE_API_BASE_URL=http://localhost:8480
```

### 3️⃣ Iniciar Aplicação
```bash
npm run dev
```

**Acesse:**
```
http://localhost:5173
```

---

## ✅ Pré-Requisitos

Antes de instalar, tenha:
- ✅ Node.js 16+ ([Download](https://nodejs.org/))
- ✅ npm ou yarn
- ✅ Backend rodando em `http://localhost:8480`
- ✅ Git (opcional)

### Verificar Versões
```bash
node --version    # Deve ser v16+
npm --version     # Deve ser v7+
```

---

## 📋 Checklist Pós-Instalação

- [ ] `npm install` executado sem erros
- [ ] `npm install axios` executado
- [ ] `.env.local` contém URL correta
- [ ] Backend rodando em localhost:8480
- [ ] `npm run dev` inicia sem erros
- [ ] Navegador abre em localhost:5173
- [ ] Página de login apareça

---

## 🔥 Primeiros Passos Após Iniciar

### 1. Acessar a Aplicação
```
http://localhost:5173
```

### 2. Teste de Login
Use credenciais válidas do seu backend ou registre um novo usuário:
```
Email: test@example.com
Senha: 123456
```

### 3. Explorar
- ✅ Visualizar restaurantes no Home
- ✅ Clicar em um restaurante para ver detalhes
- ✅ Clicar "Avaliar Restaurante" para testar modal
- ✅ Fazer logout

---

## 🐛 Se der erro durante instalação

### Erro: "npm: command not found"
```bash
# Install Node.js de novo
# https://nodejs.org/
```

### Erro: "Permission Denied"
```bash
# Windows - execute como Administrador
# Ou use: npm install --force
```

### Erro: "node_modules muito grande"
```bash
# Normal! Pode levar 100-200MB
# Certifique-se de ter espaço em disco
```

---

## 🚀 Comandos Úteis

```bash
# Iniciar dev server
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint/Fix código
npm run lint

# Limpar cache (se necessário)
rm -rf node_modules package-lock.json
npm install
```

---

## 📂 Arquivos Importantes

Após instalar, você terá:

```
node_modules/          ← Dependências (100-200MB)
dist/                  ← Build de produção (após npm run build)
src/                   ← Código-fonte

package.json           ← Configuração de dependências
package-lock.json      ← Lock de versões
.env.local             ← Variáveis de ambiente
```

---

## 🎯 Verificação Final

Abra DevTools (F12) e verifique:

### Console
```
Não deve ter erros de vermelho
Pode ter avisos amarelos (normal)
```

### Network
```
GET /restaurantes → 200 OK
Header: Authorization: Bearer ...
```

### Application → Local Storage
```
authToken: "eyJ..."
authUser: {"id": "...", "name": "..."}
```

---

## ✨ Você está pronto!

Se tudo funcionou:

1. ✅ Frontend instalado e rodando
2. ✅ Conectado ao Backend
3. ✅ Pronto para testar/desenvolver

### Próximo passo:
- Leia [INDEX.md](./INDEX.md) para documentação completa
- Leia [TESTES.md](./TESTES.md) para testar funcionalidades
- Leia [CUSTOMIZACAO.md](./CUSTOMIZACAO.md) para customizar

---

## 💡 Dicas Rápidas

### Não consegue conectar na API?
```bash
# Verifique se backend está rodando
# Abra o DevTools → Network tab
# Veja status da requisição GET /restaurantes
```

### Token inválido?
```javascript
// No console do navegador:
localStorage.removeItem('authToken')
localStorage.removeItem('authUser')
// Depois faça login novamente
```

### Porta 5173 já em uso?
```bash
# Vite usa 5173, 5174, 5175... automaticamente
# Ou mude em vite.config.mjs
```

---

## 📞 Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| npm: command not found | Instale Node.js novamente |
| node_modules não instala | Tente: `npm install --legacy-peer-deps` |
| Porta em uso | Feche outras abas/aplicações |
| Backend não conecta | Verifique se está rodando em :8480 |
| Token inválido | Limpe localStorage e faça login |
| Componentes não carregam | Feche e abra a página novamente |

---

**Aproveite! 🎉**

Para documentação completa: [INDEX.md](./INDEX.md)
