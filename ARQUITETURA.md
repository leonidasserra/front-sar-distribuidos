# 🏗️ Arquitetura do Sistema - Diagrama

## Fluxo da Aplicação

```
┌─────────────────────────────────────────────────────────────────┐
│                    NAVEGADOR (Lado do Cliente)                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Vue.js 3 SPA    │
                    └─────────┬─────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
    ┌───▼────┐          ┌────▼────┐          ┌───▼───┐
    │ Router │          │ Components   │    │Stores│
    │ Pages  │          │& Views       │    │ Pinia│
    └───┬────┘          └────┬────┘          └───┬───┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │  Axios Instance   │
                    │ (API Service)     │
                    └─────────┬─────────┘
                              │
        ┌─────────────────────────────────────────┐
        │        Interceptors de Requisição        │
        │  ✓ Adiciona JWT Token no Header         │
        │  ✓ Trata Erros 401 (Unauthorized)       │
        └─────────────────────┬───────────────────┘
                              │
                    ┌─────────▼──────────┐
                    │  API Gateway       │
                    │ localhost:8480     │
                    └─────────┬──────────┘
                              │
        ┌─────────────────────┼──────────────────┐
        │                     │                  │
    ┌───▼───────┐      ┌─────▼──────┐    ┌───▼──────┐
    │  Auth     │      │ Restaurant │    │ Aval     │
    │  Service  │      │  Service   │    │ Service  │
    │  (8081)   │      │  (8082)    │    │  (8082)  │
    └───────────┘      └────────────┘    └──────────┘
```

## Estrutura de Diretórios Detalhada

```
front-sar-distribuidos/
│
├── 📄 package.json              ← Dependências do projeto
├── 📄 vite.config.mjs          ← Config Vite
├── 📄 jsconfig.json            ← Aliases (@ para src/)
├── 📄 eslint.config.js         ← Linting
├── 📄 index.html               ← HTML principal
│
├── 📋 README.md                ← Guia rápido
├── 📋 IMPLEMENTACAO.md         ← Documentação completa
├── 📋 CHECKLIST.md             ← Checklist de funcionalidades
├── 📋 ARQUITETURA.md           ← Este arquivo
│
├── 📁 public/                  ← Assets estáticos
│
├── 📁 src/
│   │
│   ├── App.vue                 ← Componente raiz com v-main
│   ├── main.js                 ← Entrada da aplicação
│   │
│   ├── 📁 assets/              ← Imagens, fonts, etc
│   │
│   ├── 📁 components/          ← Componentes reutilizáveis
│   │   └── RatingDialog.vue    ← Modal de avaliação ✨ NOVO
│   │
│   ├── 📁 layouts/             ← Layouts de página
│   │   └── default.vue
│   │
│   ├── 📁 pages/               ← Rotas/Views
│   │   ├── index.vue
│   │   ├── Login.vue           ✨ NOVO
│   │   ├── Register.vue        ✨ NOVO
│   │   ├── Home.vue            ✨ NOVO
│   │   └── RestaurantDetail.vue ✨ NOVO
│   │
│   ├── 📁 plugins/             ← Plugins Vue
│   │   ├── index.js            ← Registra plugins
│   │   └── vuetify.js          ← Config Vuetify
│   │
│   ├── 📁 router/              ← Vue Router
│   │   └── index.js            ✨ REESCRITO
│   │
│   ├── 📁 services/            ✨ NOVO DIRETÓRIO
│   │   ├── api.js              ← Axios com interceptors
│   │   ├── authService.js      ← Endpoints Auth
│   │   └── restaurantService.js ← Endpoints Restaurantes
│   │
│   ├── 📁 stores/              ← Pinia State Management
│   │   ├── index.js            ← Export padrão
│   │   ├── auth.js             ✨ NOVO - Login/Registro
│   │   └── app.js              ✨ REESCRITO - Global
│   │
│   └── 📁 styles/              ← Estilos globais
│       └── settings.scss
│
├── .env.example                ← Vars de ambiente (exemplo)
├── .env.local                  ← Vars de ambiente (desenvolvimento)
└── .gitignore                  ← Arquivos ignorados pelo Git
```

## Fluxo de Dados - Authentication

```
┌──────────────────────────────────────────────────────────────┐
│                   LOGIN FLOW                                  │
└──────────────────────────────────────────────────────────────┘

1. Usuário preenche formulário em Login.vue
   └─ email: "user@email.com"
   └─ password: "123"

2. Clica "Entrar"
   │
   ├─► Validação do formulário (v-form)
   │   └─ Email válido?
   │   └─ Senha >= 3 caracteres?
   │
   └─► Se válido → chama authStore.login(email, password)

3. authStore.login() action
   │
   └─► POST /auth/login (Axios interceptor adiciona headers)
       └─ Body: { username: email, password }
       │
       ├─ ✓ Sucesso: Recebe token JWT
       │   │
       │   ├─► Salva token em: token ref
       │   ├─► Salva token em: localStorage
       │   │
       │   ├─► GET /users/me (inclui Bearer token)
       │   │   └─ Recebe dados do usuário
       │   │
       │   ├─► Salva user em: user ref
       │   ├─► Salva user em: localStorage
       │   │
       │   └─► Router.push('/') → Home.vue
       │
       └─ ✗ Erro: Exibe mensagem de erro em v-alert

4. Home.vue carregado
   │
   └─► Fetch restaurantes via GET /restaurantes
       (Axios interceptor adiciona Bearer token automaticamente)
```

## Fluxo de Dados - Avaliação de Restaurante

```
┌──────────────────────────────────────────────────────────────┐
│            RESTAURANT RATING FLOW                             │
└──────────────────────────────────────────────────────────────┘

1. Usuário em RestaurantDetail.vue clica "Avaliar"
   └─► showRatingDialog = true

2. RatingDialog.vue abre (v-dialog)
   │
   ├─ v-rating editável (1-5)
   ├─ v-textarea para comentário (até 500 chars)
   └─ Botão "Enviar Avaliação"

3. Usuário preenche dados
   │
   └─► rating = 5
   └─► comment = "Excelente comida!"

4. Clica "Enviar Avaliação"
   │
   ├─► Validação: rating selecionado?
   │   └─ Se não → Exibe erro
   │
   └─► appStore.submitRating(restaurantId, ratingData)

5. submitRating() action
   │
   ├─► POST /restaurantes/{id}/avaliacoes
   │   └─ Body: {
   │       nota: 5,
   │       comentario: "Excelente comida!",
   │       usuarioId: "uuid-do-usuario"
   │     }
   │   (Axios interceptor adiciona Bearer token)
   │
   ├─ ✓ Sucesso:
   │   │
   │   ├─► showSnackbar("Avaliação enviada!", "success")
   │   ├─► await fetchRestaurants() → atualiza lista
   │   └─► closeDialog() → fecha modal
   │
   └─ ✗ Erro:
       │
       ├─► errorMessage = mensagem de erro
       └─► showSnackbar("Erro ao enviar", "error")

6. Snackbar global em App.vue exibe mensagem
   └─► Auto-fecha após 4 segundos
```

## Fluxo de Dados - Lista de Restaurantes

```
┌──────────────────────────────────────────────────────────────┐
│        HOME PAGE / RESTAURANT LIST FLOW                       │
└──────────────────────────────────────────────────────────────┘

1. Home.vue carregado
   │
   └─► onMounted hook
       │
       └─► appStore.fetchRestaurants()

2. fetchRestaurants() action
   │
   ├─► isLoading = true
   │
   └─► GET /restaurantes
       (Com Bearer token via Axios interceptor)

3. Dados recebidos
   │
   └─► restaurants = [ {...}, {...}, {...} ]
       └─ Cada restaurante:
          ├─ id: "uuid"
          ├─ nome: "Restaurante A"
          ├─ endereco: "Rua X, 123"
          ├─ tipoCozinha: "Italiana"
          └─ mediaAvaliacoes: 4.5

4. Home.vue renderiza cards
   │
   ├─► v-row com v-col responsivo (12/sm:6/md:4/lg:3)
   │
   └─► Para cada restaurante:
       │
       ├─► v-card com:
       │   ├─ titulo: nome
       │   ├─ v-chip: tipo de cozinha
       │   ├─ v-icon + endereco
       │   ├─ v-rating readonly: mediaAvaliacoes
       │   └─ v-btn "Detalhes"
       │
       └─► @click: goToRestaurant(id)
           └─► router.push(`/restaurante/${id}`)

5. Usuario clica em um card
   │
   └─► Navega para /restaurante/{id}
       │
       └─► RestaurantDetail.vue carregado
           │
           └─► Exibe detalhes do restaurante
```

## State Management (Pinia)

```
┌─────────────────────────────────────────────────────────────┐
│                 useAuthStore                                 │
├─────────────────────────────────────────────────────────────┤
│ STATE                                                        │
│  • token: String | null                                      │
│  • user: Object | null                                       │
│  • isLoading: Boolean                                        │
│  • error: String | null                                      │
│                                                              │
│ COMPUTED                                                     │
│  • isAuthenticated: Boolean (token && user)                  │
│                                                              │
│ ACTIONS                                                      │
│  • login(email, password): Promise<Boolean>                  │
│  • register(name, email, password): Promise<Boolean>         │
│  • logout(): void                                            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                 useAppStore                                  │
├─────────────────────────────────────────────────────────────┤
│ STATE                                                        │
│  • restaurants: Array<Object>                                │
│  • isLoading: Boolean                                        │
│  • error: String | null                                      │
│  • snackbar: { show, message, color }                        │
│                                                              │
│ ACTIONS                                                      │
│  • fetchRestaurants(): Promise<Boolean>                      │
│  • getRestaurantById(id): Promise<Object>                    │
│  • submitRating(id, data): Promise<Boolean>                  │
│  • showSnackbar(message, color): void                        │
└─────────────────────────────────────────────────────────────┘
```

## Interceptors Axios

```
┌──────────────────────────────────────────────────────────────┐
│           REQUEST INTERCEPTOR                                 │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Toda requisição passa por:                                  │
│  1. Verifica se authStore.token existe                        │
│  2. Se existe: adiciona header                               │
│     Authorization: "Bearer <token>"                           │
│  3. Passa requisição para API                                 │
│                                                               │
│  Exemplo:                                                     │
│  const token = "eyJhbGciOiJIUzI1NiIs..."                     │
│  GET /restaurantes                                            │
│  Headers: {                                                   │
│    Authorization: "Bearer eyJhbGciOiJIUzI1NiIs..."           │
│  }                                                            │
│                                                               │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│          RESPONSE INTERCEPTOR                                 │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Resposta de toda requisição passa por:                      │
│                                                               │
│  ✓ Status 2xx (Sucesso)                                      │
│    └─► Retorna response normalmente                          │
│                                                               │
│  ✗ Status 401 (Unauthorized)                                 │
│    ├─► authStore.logout()                                    │
│    │   ├─ Remove token                                       │
│    │   ├─ Remove user                                        │
│    │   └─ Limpa localStorage                                 │
│    │                                                          │
│    └─► window.location.href = '/login'                       │
│        └─ Redireciona para login                             │
│                                                               │
│  ✗ Outros erros (4xx, 5xx)                                   │
│    └─► Rejeita a promise com erro                            │
│        └─ Componente trata o erro                            │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## Guards de Rotas

```
┌──────────────────────────────────────────────────────────────┐
│            ROUTER BEFOREEACH GUARD                            │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Antes de navegar para qualquer rota:                        │
│                                                               │
│  1. Verifica: to.meta.requiresAuth?                          │
│                                                               │
│     ✓ SIM (rota protegida)                                   │
│     ├─► isAuthenticated?                                     │
│     │   ├─ SIM → Permite (next())                            │
│     │   └─ NÃO → Redireciona para /login (next('/login'))    │
│     │                                                         │
│     └─ Rotas protegidas:                                     │
│        ├─ Home (/)                                           │
│        └─ RestaurantDetail (/restaurante/:id)                │
│                                                              │
│     ✗ NÃO (rota pública)                                     │
│     └─► Permite (next())                                     │
│        └─ Rotas públicas:                                    │
│           ├─ Login (/login)                                  │
│           ├─ Register (/register)                            │
│           └─ 404 (/:pathMatch(.*)*) → redireciona /          │
│                                                               │
│  2. Verifica: isAuthenticated && (Login | Register)?         │
│                                                               │
│     ✓ SIM → Redireciona para Home (next('/'))                │
│     ✗ NÃO → Permite (next())                                 │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## Componentes Vuetify Utilizados

```
LAYOUT
├── v-app              ← Componente raiz
├── v-main             ← Área principal
├── v-container        ← Container responsivo
├── v-row              ← Linha do grid
└── v-col              ← Coluna do grid

CARDS & SURFACE
├── v-card             ← Cartão de conteúdo
├── v-card-title       ← Título do card
├── v-card-text        ← Conteúdo do card
├── v-card-actions     ← Ações do card
└── v-divider          ← Separador

FORMS & INPUT
├── v-form             ← Validação de formulário
├── v-text-field       ← Campo de texto
├── v-textarea         ← Área de texto
├── v-rating           ← Classificação por estrelas
├── v-chip             ← Tag/Chip
└── v-checkbox         ← Checkbox

DIALOGS & OVERLAYS
├── v-dialog           ← Modal
├── v-snackbar         ← Notificação
├── v-alert            ← Alerta
└── v-progress-circular ← Loading spinner

BUTTONS
├── v-btn              ← Botão
├── v-btn-toggle       ← Grupo de botões
└── v-btn (com icon)   ← Botão com ícone

ICONS
├── v-icon             ← Ícone Material Design
└── (mdi-*)            ← Prefixo para ícones

DATA
├── v-rating           ← Classificação por estrelas
└── v-chip             ← Tags
```

## Endpoints de API Consumidos

```
BASE URL: http://localhost:8480

AUTH SERVICE (/auth)
├── POST /auth/login
│   ├─ Req: { username, password }
│   └─ Res: { token, ... }
│
├── POST /auth/register
│   ├─ Req: { name, username, password, role }
│   └─ Res: { success, ... }
│
└── GET /users/me
    ├─ Headers: Authorization: Bearer <token>
    └─ Res: { id, name, username, role }

RESTAURANT SERVICE (/restaurantes, /avaliacoes)
├── GET /restaurantes
│   ├─ Headers: Authorization: Bearer <token>
│   └─ Res: [ { id, nome, endereco, tipoCozinha, mediaAvaliacoes }, ... ]
│
├── GET /restaurantes/{id}
│   ├─ Headers: Authorization: Bearer <token>
│   └─ Res: { id, nome, endereco, tipoCozinha, mediaAvaliacoes }
│
├── POST /restaurantes
│   ├─ Headers: Authorization: Bearer <token>
│   ├─ Req: { nome, endereco, tipoCozinha }
│   └─ Res: { id, ... }
│
├── POST /restaurantes/{id}/avaliacoes
│   ├─ Headers: Authorization: Bearer <token>
│   ├─ Req: { nota, comentario, usuarioId }
│   └─ Res: { success, ... }
│
└── GET /avaliacoes/user/{userId}
    ├─ Headers: Authorization: Bearer <token>
    └─ Res: [ { id, nota, comentario, restauranteId, usuarioId }, ... ]
```

## Responsividade

```
BREAKPOINTS
├── xs: 0px    → Mobile
├── sm: 600px  → Tablet pequeno
├── md: 960px  → Tablet grande
├── lg: 1264px → Desktop
└── xl: 1904px → Desktop grande

EXEMPLO - Cards de Restaurantes
└── cols="12" sm="6" md="4" lg="3"
    ├─ Mobile (xs): 1 coluna (100%)
    ├─ Tablet (sm): 2 colunas (50%)
    ├─ Tablet grande (md): 3 colunas (33%)
    └─ Desktop (lg): 4 colunas (25%)
```

---

**Diagrama criado em Dezembro/2025**
