# 🧪 Guia de Testes - Sistema de Avaliação de Restaurantes

## 📋 Checklist de Testes Manuais

### 1️⃣ Testes de Autenticação

#### Login
- [ ] Acessar `/login`
- [ ] Deixar campos em branco → deve exibir validação
- [ ] Entrar com email inválido → deve exibir erro de validação
- [ ] Entrar com senha < 3 caracteres → deve exibir erro de validação
- [ ] Entrar com credenciais corretas → redireciona para Home
- [ ] Token é armazenado em localStorage
- [ ] Usuário logado aparece no header

#### Registro
- [ ] Acessar `/register`
- [ ] Deixar campos em branco → deve exibir validação
- [ ] Senhas diferentes → deve exibir erro
- [ ] Email inválido → deve exibir erro de validação
- [ ] Registrar novo usuário com dados válidos → redireciona para login
- [ ] Tentar registrar com email duplicado → exibe erro

#### Logout
- [ ] Clicar botão "Sair" em Home → redireciona para login
- [ ] localStorage limpo (authToken e authUser removidos)
- [ ] Tentar acessar Home sem token → redireciona para login

### 2️⃣ Testes de Restaurantes

#### Listagem (Home)
- [ ] Home carrega automaticamente lista de restaurantes
- [ ] Cada restaurante exibe: Nome, Cozinha, Endereço
- [ ] Avaliação média exibida com estrelas (v-rating readonly)
- [ ] Cards são responsivos (teste em diferentes tamanhos)
- [ ] Clicar em card → navega para detalhes
- [ ] Loading spinner exibido durante carregamento
- [ ] Se nenhum restaurante encontrado → exibe mensagem "vazio"

#### Detalhes (RestaurantDetail)
- [ ] Acessar `/restaurante/{id}` exibe detalhes completos
- [ ] Mostrar nome em grande
- [ ] Mostrar tipo de cozinha em chip
- [ ] Mostrar avaliação média com estrelas
- [ ] Mostrar endereço com ícone
- [ ] Botão "Voltar" retorna para Home
- [ ] Botão "Avaliar Restaurante" abre modal

### 3️⃣ Testes de Avaliações

#### Modal de Avaliação
- [ ] Clicar "Avaliar Restaurante" → abre v-dialog
- [ ] Modal exibe título "Avaliar Restaurante"
- [ ] V-rating permite selecionar 1-5 estrelas
- [ ] Texto abaixo rating mostra número de estrelas selecionadas
- [ ] v-textarea para comentário (máx 500 caracteres)
- [ ] Contador de caracteres funciona
- [ ] Botão "Cancelar" fecha modal sem enviar

#### Envio de Avaliação
- [ ] Tentar enviar sem selecionar rating → exibe erro
- [ ] Comentário com > 500 caracteres → exibe erro de validação
- [ ] Enviar avaliação válida → exibe snackbar verde "Sucesso"
- [ ] Modal fecha após envio bem-sucedido
- [ ] Lista de restaurantes atualiza automaticamente
- [ ] Avaliação média do restaurante é recalculada

### 4️⃣ Testes de Notificações

#### Snackbar
- [ ] Sucesso ao fazer login → snackbar verde (se implementado)
- [ ] Sucesso ao enviar avaliação → snackbar verde
- [ ] Erro de conexão → snackbar vermelho
- [ ] Snackbar fecha automaticamente após 4 segundos
- [ ] Botão X no snackbar funciona

#### Alertas
- [ ] Erro de login exibido em v-alert vermelho
- [ ] Erro de registro exibido em v-alert vermelho
- [ ] v-alert pode ser fechado

### 5️⃣ Testes de API Integration

#### Headers de Autenticação
- [ ] Token JWT adicionado em todas as requisições (verificar DevTools)
- [ ] GET /restaurantes inclui Authorization header
- [ ] POST /restaurantes/{id}/avaliacoes inclui Authorization header
- [ ] GET /users/me inclui Authorization header

#### Tratamento de Erros HTTP
- [ ] Erro 401 (Unauthorized) → logout automático + redireciona para login
- [ ] Erro 500 (Server Error) → snackbar com mensagem de erro
- [ ] Erro de conexão → snackbar com mensagem de erro
- [ ] Timeout (10s) → exibe timeout error

### 6️⃣ Testes de Responsividade

#### Mobile (< 600px)
- [ ] Cards em 1 coluna
- [ ] Buttons ocupam full width
- [ ] Texto legível em small screens
- [ ] Modal centralizadas

#### Tablet (600px - 960px)
- [ ] Cards em 2 colunas
- [ ] Formulários bem distribuídos

#### Desktop (> 960px)
- [ ] Cards em 3-4 colunas
- [ ] Layout otimizado
- [ ] Sidebar visível em detalhe do restaurante

### 7️⃣ Testes de Navegação

#### Rotas
- [ ] `/login` → carrega Login.vue
- [ ] `/register` → carrega Register.vue
- [ ] `/` → carrega Home.vue (protegida)
- [ ] `/restaurante/:id` → carrega RestaurantDetail.vue (protegida)
- [ ] Rota inexistente → redireciona para Home

#### Guards de Rotas
- [ ] Sem token: acessar `/` → redireciona para `/login`
- [ ] Sem token: acessar `/restaurante/123` → redireciona para `/login`
- [ ] Com token: acessar `/login` → redireciona para `/`
- [ ] Com token: acessar `/register` → redireciona para `/`
- [ ] Com token válido: todas as rotas protegidas funcionam

### 8️⃣ Testes de Persistência

#### LocalStorage
- [ ] Após login, token persiste em localStorage
- [ ] Após login, usuário persiste em localStorage
- [ ] Atualizar página → continua logado
- [ ] Logout remove tudo de localStorage
- [ ] Senha NUNCA é armazenada no localStorage

#### Validação de Token
- [ ] Token armazenado é enviado em requisições
- [ ] Remover token de localStorage → próxima requisição faz logout
- [ ] Token expirado (401) → auto-logout

### 9️⃣ Testes de Validação de Formulários

#### Login
- [ ] Email obrigatório
- [ ] Email deve ser válido (regex)
- [ ] Senha obrigatória
- [ ] Senha mínimo 3 caracteres

#### Registro
- [ ] Nome obrigatório
- [ ] Nome mínimo 3 caracteres
- [ ] Email obrigatório
- [ ] Email deve ser válido
- [ ] Senha obrigatória
- [ ] Senha mínimo 3 caracteres
- [ ] Confirmação de senha obrigatória
- [ ] Senhas devem ser iguais

#### Avaliação
- [ ] Rating obrigatório
- [ ] Comentário máximo 500 caracteres

### 🔟 Testes de Performance

#### Carregamento Inicial
- [ ] Home carrega em < 3 segundos
- [ ] Detalhes do restaurante carregam rapidamente
- [ ] Modal abre sem delay

#### Lazy Loading
- [ ] Componentes carregam sob demanda
- [ ] Assets otimizados

---

## 🔧 Como Executar os Testes

### Preparação
1. Certifique-se que o backend está rodando em `http://localhost:8480`
2. Instale as dependências: `npm install`
3. Inicie o dev server: `npm run dev`
4. Abra o navegador em `http://localhost:5173`

### Teste com DevTools
1. Abra Console (F12)
2. Aba Network → veja requisições
3. Aba Storage → localStorage
4. Aba Application → verificar token

### Teste com Usuário Teste
```
Email: test@example.com
Senha: 123456

Ou registre um novo usuário na tela de registro
```

---

## 🐛 Debugging

### Verificar Token em localStorage
```javascript
// Console do navegador
console.log(localStorage.getItem('authToken'))
console.log(JSON.parse(localStorage.getItem('authUser')))
```

### Verificar Estado Pinia
```javascript
// Em qualquer componente Vue
import { useAuthStore } from '@/stores/auth'
const store = useAuthStore()
console.log('Token:', store.token)
console.log('User:', store.user)
console.log('Autenticado:', store.isAuthenticated)
```

### Monitorar Requisições
```
DevTools → Network tab
Filtre por "/restaurantes", "/auth", "/avaliacoes"
Verifique headers "Authorization: Bearer ..."
```

### Erros Comuns

#### ❌ "Cannot read property 'token' of undefined"
- **Causa**: Store não foi inicializada
- **Solução**: Verifique que Pinia está registrado em `plugins/index.js`

#### ❌ "401 Unauthorized"
- **Causa**: Token inválido ou expirado
- **Solução**: Faça logout e login novamente

#### ❌ CORS error
- **Causa**: Backend não configurou CORS
- **Solução**: Verifique configuração CORS no backend

#### ❌ "GET localhost:8480/restaurantes 404"
- **Causa**: Endpoint não existe no backend
- **Solução**: Verifique que backend está rodando e endpoints estão corretos

---

## ✅ Checklist Final

Antes de fazer deploy:

- [ ] Todos os testes manuais passaram
- [ ] Nenhum erro no console
- [ ] LocalStorage limpo entre testes
- [ ] Responsividade testada em mobile, tablet e desktop
- [ ] Validação de formulários funcionando
- [ ] Interceptors de Axios funcionando
- [ ] Guards de rotas funcionando
- [ ] Snackbars exibindo corretamente
- [ ] Build sem erros: `npm run build`
- [ ] Nenhuma console.error ou console.warn

---

## 🎬 Teste End-to-End Completo

1. **Iniciar Sessão**
   - Ir para `/login`
   - Fazer login com credenciais válidas
   - Verificar redirecionar para Home

2. **Explorar Restaurantes**
   - Visualizar lista de restaurantes
   - Clicar em um restaurante
   - Ver detalhes

3. **Avaliar**
   - Clicar "Avaliar Restaurante"
   - Preencer rating e comentário
   - Enviar avaliação
   - Verificar sucesso no snackbar
   - Voltar para lista
   - Verificar avaliação média atualizada

4. **Sair**
   - Clicar botão "Sair"
   - Verificar redirecionamento para login
   - Verificar localStorage limpo

---

**Testes criados em Dezembro/2025**
