# Sistema de Avaliação de Restaurantes - Frontend

Frontend moderno em Vue.js 3 para um sistema de avaliação de restaurantes consumindo APIs de microsserviços.

## 🚀 Quick Start

### 1. Instalar Dependências

```bash
npm install
# ou yarn install
```

### 2. Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### 3. Build para Produção

```bash
npm run build
```

## 📋 Requisitos Prévios

- Backend rodando em `http://localhost:8480` (API Gateway)
- Node.js 16+
- npm ou yarn

## 🏗️ Arquitetura

### Stack Tecnológico
- **Framework**: Vue.js 3 (Composition API)
- **UI**: Vuetify 3 (Material Design)
- **HTTP**: Axios com interceptors
- **State**: Pinia
- **Routing**: Vue Router
- **Build**: Vite

### Estrutura de Pastas
```
src/
├── pages/              # Rotas/Views principais
│   ├── Login.vue       # Autenticação
│   ├── Register.vue    # Registro de usuários
│   ├── Home.vue        # Dashboard
│   └── RestaurantDetail.vue  # Detalhes
├── components/         # Componentes reutilizáveis
├── services/           # HTTP Client (Axios)
├── stores/             # Pinia State Management
├── router/             # Vue Router Config
└── plugins/            # Plugins (Vuetify, Pinia)
```

## ✨ Funcionalidades Implementadas

### 🔐 Autenticação
- ✅ Login com email/senha
- ✅ Registro de novo usuário
- ✅ Persistência de token (localStorage)
- ✅ Guards de rotas
- ✅ Logout

### 🏪 Restaurantes
- ✅ Listar restaurantes com cards responsivos
- ✅ Visualizar detalhes completos
- ✅ Exibir avaliação média em estrelas
- ✅ Filtro por tipo de cozinha (via card)

### ⭐ Avaliações
- ✅ Modal de avaliação com rating (1-5)
- ✅ Campo de comentário (até 500 caracteres)
- ✅ Validação de dados
- ✅ Envio assíncrono

### 🔔 Notificações
- ✅ Snackbar global para feedback
- ✅ Tratamento de erros de API
- ✅ Mensagens de sucesso/erro

## 🔌 Endpoints Mapeados

### Auth Service (`/auth`)
```
POST   /auth/login          - Login
POST   /auth/register       - Registrar
GET    /users/me            - Dados do usuário
```

### Restaurant Service (`/restaurantes`, `/avaliacoes`)
```
GET    /restaurantes        - Listar todos
GET    /restaurantes/{id}   - Detalhes
POST   /restaurantes        - Criar
POST   /restaurantes/{id}/avaliacoes    - Avaliar
GET    /avaliacoes/user/{userId}       - Minhas avaliações
```

## 📦 Configuração Axios

O arquivo `src/services/api.js` configura:
- **baseURL**: `http://localhost:8480`
- **Interceptor de Requisição**: Adiciona token JWT automaticamente
- **Interceptor de Resposta**: Redireciona para login se token inválido

## 🛠️ Development

### Adicionar Nova View
1. Criar arquivo em `src/pages/`
2. Adicionar rota em `src/router/index.js`

### Adicionar Novo Serviço
1. Criar em `src/services/`
2. Usar `api` para requisições

### Adicionar Componente
1. Criar em `src/components/`
2. Importar em views conforme necessário

## 📚 Pinia Stores

### `useAuthStore`
```javascript
// Estado
token              // JWT token
user               // Dados do usuário
isAuthenticated    // Boolean
isLoading          // Flag de carregamento
error              // Mensagem de erro

// Actions
login(email, password)
register(name, email, password)
logout()
```

### `useAppStore`
```javascript
// Estado
restaurants        // Array de restaurantes
isLoading          // Flag de carregamento
snackbar           // Config do snackbar
error              // Mensagem de erro

// Actions
fetchRestaurants()
getRestaurantById(id)
submitRating(restaurantId, ratingData)
showSnackbar(message, color)
```

## 🎨 Design

- Material Design via Vuetify 3
- Cores primárias personalizáveis em `src/plugins/vuetify.js`
- Componentes responsivos (mobile-first)
- Dark mode ready

## ❓ Troubleshooting

| Problema | Solução |
|----------|---------|
| Backend não conecta | Verifique se API Gateway roda em `localhost:8480` |
| CORS error | Configure CORS no backend |
| Token inválido | Faça logout e login novamente |
| Componentes não carregam | Verifique imports com alias `@/` |

## 🚀 Deploy

1. Build: `npm run build`
2. Pasta `dist/` contém arquivos prontos
3. Deploy em servidor web (Nginx, Vercel, etc)
4. Atualize a baseURL se necessário

## 📖 Documentação Completa

Veja [IMPLEMENTACAO.md](./IMPLEMENTACAO.md) para documentação detalhada.

## 📚 Links Úteis

- [Vue.js 3 Docs](https://vuejs.org/)
- [Vuetify 3](https://vuetifyjs.com/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
- [Axios](https://axios-http.com/)

---

**Desenvolvido com ❤️ usando Vue.js 3 + Vuetify 3**

### Building for Production

To build your project for production, use:

```bash
yarn build
```

(Repeat for npm, pnpm, and bun with respective commands.)

Once the build process is completed, your application will be ready for deployment in a production environment.

## 💪 Support Vuetify Development

This project is built with [Vuetify](https://vuetifyjs.com/en/), a UI Library with a comprehensive collection of Vue components. Vuetify is an MIT licensed Open Source project that has been made possible due to the generous contributions by our [sponsors and backers](https://vuetifyjs.com/introduction/sponsors-and-backers/). If you are interested in supporting this project, please consider:

- [Requesting Enterprise Support](https://support.vuetifyjs.com/)
- [Sponsoring John on Github](https://github.com/users/johnleider/sponsorship)
- [Sponsoring Kael on Github](https://github.com/users/kaelwd/sponsorship)
- [Supporting the team on Open Collective](https://opencollective.com/vuetify)
- [Becoming a sponsor on Patreon](https://www.patreon.com/vuetify)
- [Becoming a subscriber on Tidelift](https://tidelift.com/subscription/npm/vuetify)
- [Making a one-time donation with Paypal](https://paypal.me/vuetify)

## 📑 License
[MIT](http://opensource.org/licenses/MIT)

Copyright (c) 2016-present Vuetify, LLC
