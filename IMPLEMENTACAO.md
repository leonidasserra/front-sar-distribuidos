# Sistema de Avaliação de Restaurantes - Frontend

## Descrição

Frontend Vue.js 3 para um sistema de avaliação de restaurantes com arquitetura de microsserviços.

## Stack Tecnológico

- **Framework**: Vue.js 3 (Composition API com `<script setup>`)
- **UI Library**: Vuetify 3 (Material Design)
- **HTTP Client**: Axios
- **State Management**: Pinia
- **Routing**: Vue Router
- **Build Tool**: Vite

## Configuração e Instalação

### Pré-requisitos

- Node.js 16+ 
- npm ou yarn

### Instalação de Dependências

```bash
npm install
# ou
yarn install
```

### Variáveis de Ambiente

A aplicação está configurada para usar o API Gateway em `http://localhost:8480`.

Se precisar alterar a URL da API, edite `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:8480', // Alterar aqui
  timeout: 10000,
})
```

## Estrutura do Projeto

```
src/
├── pages/                 # Rotas/Views principais
│   ├── Login.vue         # Tela de login
│   ├── Register.vue      # Tela de cadastro
│   ├── Home.vue          # Dashboard com lista de restaurantes
│   └── RestaurantDetail.vue # Detalhes do restaurante
├── components/           # Componentes reutilizáveis
│   └── RatingDialog.vue  # Modal de avaliação
├── services/             # Serviços HTTP
│   ├── api.js           # Configuração Axios com interceptors
│   ├── authService.js   # Endpoints de autenticação
│   └── restaurantService.js # Endpoints de restaurantes
├── stores/              # Pinia stores
│   ├── auth.js         # State de autenticação
│   └── app.js          # State global da aplicação
├── router/              # Configuração do Vue Router
│   └── index.js        # Rotas e guards
└── plugins/            # Configuração de plugins
    └── vuetify.js      # Configuração Vuetify
```

## Funcionalidades

### 1. Autenticação
- Login com email e senha
- Registro de novo usuário
- Persistência de token em localStorage
- Guard de rotas para proteger páginas autenticadas

### 2. Listagem de Restaurantes
- Visualizar todos os restaurantes em cards
- Exibir: Nome, Tipo de Cozinha, Endereço, Avaliação Média
- Design responsivo

### 3. Detalhes do Restaurante
- Ver informações completas do restaurante
- Visualizar avaliação média com estrelas
- Botão para avaliar o restaurante

### 4. Avaliação
- Modal de avaliação com:
  - Rating (1-5 estrelas)
  - Campo de comentário (até 500 caracteres)
- Validação de dados
- Feedback visual de sucesso/erro

### 5. Notificações
- Snackbar global para mensagens
- Tratamento de erros de API
- Mensagens de sucesso após ações

## Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint do código
npm run lint
```

## Endpoints da API

### Autenticação
- `POST /auth/login` - Login
- `POST /auth/register` - Registrar novo usuário
- `GET /users/me` - Dados do usuário logado

### Restaurantes
- `GET /restaurantes` - Listar todos
- `GET /restaurantes/{id}` - Detalhes de um restaurante
- `POST /restaurantes` - Criar novo
- `POST /restaurantes/{id}/avaliacoes` - Avaliar um restaurante
- `GET /avaliacoes/user/{userId}` - Minhas avaliações

## Fluxo de Autenticação

1. Usuário acessa `/login` ou `/register`
2. Após login, token é armazenado em `localStorage`
3. Axios interceptor adiciona token automaticamente em requisições
4. Se token expirar (erro 401), usuário é redirecionado para login
5. Logout remove token e redireciona para login

## Tratamento de Erros

- Erros de API são exibidos em modais/alerts
- Snackbar global mostra mensagens de sucesso/erro
- Validação de formulários antes de envio

## Componentes Principais

### Login.vue
Formulário de autenticação com validação de email e senha.

### Register.vue
Formulário de registro com validação de dados e confirmação de senha.

### Home.vue
Dashboard com grid responsivo de cards dos restaurantes. Inclui logout no header.

### RestaurantDetail.vue
Página de detalhes com informações completas e modal de avaliação.

### RatingDialog.vue
Modal reutilizável para avaliação com rating e comentário.

## Stores Pinia

### useAuthStore
- `token` - Token JWT armazenado
- `user` - Dados do usuário logado
- `isAuthenticated` - Booleano indicando se usuário está logado
- `login()` - Método para fazer login
- `register()` - Método para registrar
- `logout()` - Método para fazer logout

### useAppStore
- `restaurants` - Lista de restaurantes
- `snackbar` - Objeto com state do snackbar
- `fetchRestaurants()` - Carregar restaurantes
- `getRestaurantById()` - Detalhes de um restaurante
- `submitRating()` - Enviar avaliação
- `showSnackbar()` - Mostrar notificação

## Desenvolvimento

### Adicionar Nova Rota

1. Criar arquivo em `src/pages/`
2. Adicionar rota em `src/router/index.js`

### Adicionar Novo Serviço

1. Criar arquivo em `src/services/`
2. Exportar métodos que usam `api`

### Adicionar Novo Componente

1. Criar arquivo em `src/components/`
2. Importar e usar em views conforme necessário

## Troubleshooting

### Conexão com Backend
Certifique-se que o API Gateway está rodando em `http://localhost:8480`

### CORS Issues
Se receber erros de CORS, verifique se o backend está configurado para aceitar requisições do frontend.

### Token Inválido
Se receber erro 401, faça logout e login novamente para obter um novo token.

## Deploy

Para fazer build para produção:

```bash
npm run build
```

A pasta `dist/` conterá os arquivos prontos para deploy.

## Suporte

Para dúvidas ou issues, consulte a documentação do:
- [Vue.js 3](https://vuejs.org/)
- [Vuetify 3](https://vuetifyjs.com/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
