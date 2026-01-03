# 📊 Guia Visual Rápido

## Estrutura da Aplicação em 1 Página

```
                           ┌─────────────────────────────┐
                           │    NAVEGADOR DO USUÁRIO     │
                           └──────────────┬──────────────┘
                                          │
                        ┌─────────────────▼──────────────────┐
                        │    Vue.js 3 SPA                   │
                        │  (Single Page Application)        │
                        └─────────────────┬──────────────────┘
                                          │
                ┌─────────────────────────┼──────────────────────────┐
                │                         │                          │
        ┌───────▼────────┐         ┌─────▼─────┐         ┌─────────▼────┐
        │ ROUTER (Vue)   │         │ PINIA      │         │  COMPONENTS  │
        ├────────────────┤         │ (State)    │         ├──────────────┤
        │ /login         │         ├────────────┤         │ Login        │
        │ /register      │         │ authStore  │         │ Register     │
        │ /              │         │  - token   │         │ Home         │
        │ /restaurante/:id          │  - user    │         │ RatingDialog │
        └────────┬────────┘         │ appStore   │         │ ...          │
                 │                  │  - list    │         └──────┬───────┘
                 │                  │  - notify  │                │
                 │                  └─────┬──────┘                │
                 │                        │                      │
                 └────────────────────────┼──────────────────────┘
                                          │
                        ┌─────────────────▼──────────────────┐
                        │  AXIOS HTTP CLIENT                │
                        │  (Com Interceptors)               │
                        │ • Adiciona JWT Token              │
                        │ • Trata Erro 401                  │
                        └─────────────────┬──────────────────┘
                                          │
                                ┌─────────▼──────────┐
                                │ API GATEWAY        │
                                │ localhost:8480     │
                                └─────────┬──────────┘
                                          │
                    ┌─────────────────────┼──────────────────┐
                    │                     │                  │
            ┌───────▼────────┐   ┌────────▼────────┐   ┌────▼─────────┐
            │ AUTH SERVICE   │   │ RESTAURANT      │   │ AVAL SERVICE │
            │ (Porta 8081)   │   │ SERVICE         │   │ (Porta 8082) │
            │                │   │ (Porta 8082)    │   │              │
            └────────────────┘   └─────────────────┘   └──────────────┘
```

---

## Fluxo de Login em 5 Passos

```
1️⃣  USUÁRIO ACESSA /login
       │
       └─► Vê formulário com Email + Senha

2️⃣  PREENCHE E SUBMETE
       │
       └─► Validação local (email válido, senha >= 3)

3️⃣  ENVIA PARA API
       │
       └─► POST /auth/login
           Header: { Content-Type: application/json }
           Body: { username: "email@", password: "123" }

4️⃣  RECEBE TOKEN
       │
       ├─► Salva em: state.token
       ├─► Salva em: localStorage ('authToken')
       └─► Busca dados do usuário: GET /users/me

5️⃣  REDIRECIONADO PARA HOME
       │
       └─► Agora autenticado! ✅
           Todas as requisições incluem:
           Header: { Authorization: "Bearer eyJ..." }
```

---

## Estados da Aplicação

```
┌─────────────────────────────────────────────────────────────┐
│  NÃO AUTENTICADO                                             │
├─────────────────────────────────────────────────────────────┤
│  • token = null                                              │
│  • user = null                                               │
│  • Acesso APENAS em: /login, /register                       │
│  • Tentar acessar / → redireciona para /login                │
└─────────────────────────────────────────────────────────────┘

                            ↓↑ (login/logout)

┌─────────────────────────────────────────────────────────────┐
│  AUTENTICADO                                                 │
├─────────────────────────────────────────────────────────────┤
│  • token = "eyJ..."                                          │
│  • user = { id, name, username, role }                       │
│  • Acesso EM: /, /restaurante/:id                            │
│  • Tentar acessar /login → redireciona para /                │
│  • Token enviado em TODAS requisições                        │
└─────────────────────────────────────────────────────────────┘
```

---

## Componentes-Chave (O que faz o quê)

```
┌──────────────────┐
│  App.vue         │ ← Raiz da aplicação
│                  │   • v-main (router-view)
│                  │   • v-snackbar (notificações)
└────────┬─────────┘
         │
    ┌────▼─────────────────────────────────┐
    │                                       │
┌───▼────────────┐  ┌────────────────┐  ┌─▼───────────────┐
│  Login.vue     │  │ Register.vue   │  │ Home.vue        │
│                │  │                │  │                 │
│ • email input  │  │ • name input   │  │ • v-card grid  │
│ • password     │  │ • email input  │  │ • Restaurantes │
│ • validação    │  │ • password     │  │ • onClick card │
│ • chama auth   │  │ • validação    │  │ • Logout btn   │
└────────────────┘  │ • chama auth   │  └─────────────────┘
                    └────────────────┘           │
                                                 │
                                            ┌────▼────────────────┐
                                            │ RestaurantDetail.vue│
                                            │                     │
                                            │ • Detalhes          │
                                            │ • Rating stars      │
                                            │ • Botão Avaliar     │
                                            │ └─ Abre RatingDialog│
                                            └──────────────────────┘
                                                    │
                                            ┌───────▼────────────┐
                                            │ RatingDialog.vue   │
                                            │                    │
                                            │ • v-rating (edit)  │
                                            │ • v-textarea       │
                                            │ • Enviar btn       │
                                            │ • Fecha após envio │
                                            └────────────────────┘
```

---

## Estados de Carregamento

```
ANTES DE CARREGAR
┌─────────────────┐
│ ⏳ Spinner       │
│ Carregando...   │
└─────────────────┘

DEPOIS DE CARREGAR (SEM ERROS)
┌─────────────────────────┐
│ [Card 1] [Card 2]       │
│ [Card 3] [Card 4]       │
│ ...                     │
└─────────────────────────┘

COM ERRO
┌──────────────────────────┐
│ ⚠️  Erro ao carregar     │
│                          │
│ Nenhum restaurante      │
│ encontrado              │
└──────────────────────────┘
```

---

## Fluxo de Avaliação

```
┌─ CARD do Restaurante ─┐
│                       │
│ ┌─────────────────┐   │
│ │ Nome do local   │   │
│ │ ⭐⭐⭐⭐⭐ 4.5    │   │
│ │ [Detalhes btn]  │   │
│ └─────────────────┘   │
└───────────┬───────────┘
            │
            └──► RestaurantDetail page
                │
                ├─► Mostrar detalhes
                │
                └──► [Avaliar Restaurante btn]
                     │
                     └──► RatingDialog abre
                          │
                          ├─ Selecionar estrelas
                          ├─ Digitar comentário
                          └─ [Enviar] btn
                             │
                             └──► POST /restaurantes/{id}/avaliacoes
                                  │
                                  ✅ Sucesso!
                                  │
                                  ├─ Snackbar verde
                                  ├─ Modal fecha
                                  └─ Restaurantes recarregam
```

---

## Armazenamento de Dados

```
┌─────────────────────────────────────┐
│  LOCALSTORAGE (Persistente)          │
├─────────────────────────────────────┤
│ authToken: "eyJhbGci..."             │
│ authUser: {                          │
│   "id": "uuid",                      │
│   "name": "João Silva",              │
│   "username": "joao@email.com",      │
│   "role": "USER"                     │
│ }                                    │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  PINIA STORE (Sessão)                │
├─────────────────────────────────────┤
│ authStore.token                      │
│ authStore.user                       │
│ authStore.isAuthenticated            │
│                                      │
│ appStore.restaurants                 │
│ appStore.snackbar                    │
│ appStore.isLoading                   │
└─────────────────────────────────────┘
```

---

## Validação de Formulário

```
┌─ Email -────────────────────┐
│ user@email.com               │
│ ✓ Obrigatório                │
│ ✓ Deve conter @              │
│ ✓ Deve conter domínio (.com) │
└──────────────────────────────┘

┌─ Senha -────────────────────┐
│ ••••••                       │
│ ✓ Obrigatória                │
│ ✓ Mínimo 3 caracteres        │
└──────────────────────────────┘

┌─ Avaliação ─────────────────┐
│ ⭐⭐⭐⭐⭐                      │
│ ✓ Obrigatória (1-5)          │
└──────────────────────────────┘

┌─ Comentário ────────────────┐
│ "Excelente comida!"          │
│ Chars: 19/500                │
│ ✓ Máximo 500 caracteres      │
└──────────────────────────────┘
```

---

## Ciclo de Vida da Autenticação

```
APP INICIA
    │
    └─► localStorage tem token?
        │
        ├─ SIM
        │  ├─► Restaura token
        │  ├─► Restaura user
        │  └─► isAuthenticated = true
        │
        └─ NÃO
           └─► isAuthenticated = false
               └─ Usuário vê /login

USUÁRIO FARÁ LOGIN
    │
    └─► authStore.login()
        │
        ├─ ✅ Sucesso
        │  ├─► token salvo
        │  ├─► user salvo
        │  ├─► localStorage atualizado
        │  └─► Redireciona para /
        │
        └─ ❌ Erro
           └─► Exibe mensagem de erro
               └─ Usuário tenta novamente

USANDO A APP
    │
    └─ Toda requisição HTTP tem token
       │
       ├─ ✅ Sucesso (2xx)
       │  └─► Continua normal
       │
       └─ ❌ Erro 401 (Sem autorização)
          ├─► Auto logout
          ├─► localStorage limpo
          ├─► isAuthenticated = false
          └─► Redireciona para /login

USUÁRIO FAZ LOGOUT
    │
    └─► authStore.logout()
        │
        ├─► token = null
        ├─► user = null
        ├─► localStorage limpo
        ├─► isAuthenticated = false
        └─► Redireciona para /login
```

---

## Cores e Temas

```
PRIMARY (Azul)
#1976D2
├─ Headers
├─ Botões principais
└─ Links

SECONDARY (Teal)
#26A69A
├─ Botões secundários
└─ Destaques

SUCCESS (Verde)
#4CAF50
├─ Snackbar de sucesso
└─ Status positivos

ERROR (Vermelho)
#FF5252
├─ Snackbar de erro
├─ Alertas
└─ Validações inválidas

WARNING (Amarelo)
#FFC107
├─ Avisos
└─ Atenção

INFO (Azul Claro)
#2196F3
├─ Informações
└─ Chips
```

---

## Responsividade em Uma Imagem

```
MOBILE (< 600px)          TABLET (600-960px)      DESKTOP (> 960px)
┌──────────────┐          ┌────────────────┐      ┌─────────────────────┐
│ ┌──────────┐ │          │ ┌──────┐┌──────┐│     │ ┌────┐┌────┐┌────┐ │
│ │  CARD 1  │ │          │ │CARD1 ││CARD2 ││     │ │C1  ││C2  ││C3  │ │
│ └──────────┘ │          │ └──────┘└──────┘│     │ ├────┤├────┤├────┤ │
│              │          │                 │     │ │C4  ││C5  ││C6  │ │
│ ┌──────────┐ │          │ ┌──────┐┌──────┐│     │ └────┘└────┘└────┘ │
│ │  CARD 2  │ │          │ │CARD3 ││CARD4 ││     │                     │
│ └──────────┘ │          │ └──────┘└──────┘│     │ ┌────┐┌────┐┌────┐ │
│              │          │                 │     │ │C7  ││C8  ││C9  │ │
│ ┌──────────┐ │          │ ┌──────┐┌──────┐│     │ └────┘└────┘└────┘ │
│ │  CARD 3  │ │          │ │CARD5 ││CARD6 ││     │                     │
│ └──────────┘ │          │ └──────┘└──────┘│     │ ┌────┐┌────┐┌────┐ │
│              │          │                 │     │ │C10 ││C11 ││C12 │ │
│    ...       │          │    ...          │     │ └────┘└────┘└────┘ │
└──────────────┘          └────────────────┘      └─────────────────────┘
  1 col (100%)               2 cols (50%)              4 cols (25%)
```

---

## Atalhos Úteis

```
TECLADO
├─ F12 ..................... DevTools
├─ F12 → Network ........... Ver requisições HTTP
├─ F12 → Storage → Local ... Ver localStorage
├─ Ctrl+F5 ................. Force refresh
└─ Ctrl+Shift+Delete ....... Limpar cache

URLS
├─ http://localhost:5173 ... Frontend
├─ http://localhost:8480 ... API Gateway
└─ http://localhost:8480/docs/swagger .. Documentação API (se houver)

COMANDOS
├─ npm run dev ............ Inicia dev server
├─ npm run build ......... Build para produção
├─ npm run preview ....... Preview do build
└─ npm run lint .......... Lint do código
```

---

## Tabela de Respostas HTTP

```
STATUS | SIGNIFICA              | O QUE FAZER
─────────────────────────────────────────────────────────
200    | OK (Sucesso)           | Continuar normalmente
201    | Created (Criado)       | Exibir sucesso
400    | Bad Request            | Validar dados novamente
401    | Unauthorized           | Auto-logout + redirecionar
403    | Forbidden              | Exibir erro de permissão
404    | Not Found              | Exibir "não encontrado"
500    | Server Error           | Exibir erro genérico
503    | Service Unavailable    | Backend offline
timeout| Sem resposta (10s)     | Exibir erro de conexão
```

---

**Criado em Dezembro 2025 - Guia Visual Rápido**
