# 🎨 Guia de Customização - Sistema de Avaliação de Restaurantes

## 🎯 Como Customizar o Projeto

### 1. Alterar Cores do Tema

Edite `src/plugins/vuetify.js`:

```javascript
// Antes
defaults: {
  color: 'primary'
}

// Depois - customize as cores
theme: {
  themes: {
    light: {
      colors: {
        primary: '#1976D2',        // Azul
        secondary: '#26A69A',      // Teal
        accent: '#82B1FF',
        error: '#FF5252',
        warning: '#FFC107',
        info: '#2196F3',
        success: '#4CAF50'
      }
    },
    dark: {
      colors: {
        primary: '#42A5F5',
        secondary: '#26C6DA',
        // ... outras cores
      }
    }
  }
}
```

### 2. Alterar Logotipo/Título

#### No Header do Home.vue
```vue
<v-card-title class="text-h4 bg-primary text-white pa-6">
  Avaliação de Restaurantes  <!-- Altere aqui -->
</v-card-title>
```

#### No Título das Páginas de Login/Register
```vue
<v-card-title class="text-center text-h4 bg-primary text-white pa-6">
  Avaliação de Restaurantes  <!-- Altere aqui -->
</v-card-title>
```

#### No Meta Title (Browser)
Edite `index.html`:
```html
<title>Avaliação de Restaurantes</title>  <!-- Altere aqui -->
```

### 3. Alterar URL da API

#### Opção 1: Variável de Ambiente
Edite `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:8480
# Mude para:
VITE_API_BASE_URL=https://api.seu-dominio.com
```

#### Opção 2: Direto no Arquivo
Edite `src/services/api.js`:
```javascript
const api = axios.create({
  baseURL: 'https://api.seu-dominio.com',  // Altere aqui
  timeout: 10000,
})
```

### 4. Adicionar Novo Endpoint

#### 1. Criar método no Service
Edite `src/services/restaurantService.js`:
```javascript
export const restaurantService = {
  // ... métodos existentes

  // NOVO
  searchRestaurants(query) {
    return api.get(`/restaurantes/search?q=${query}`)
  }
}
```

#### 2. Usar em um Componente
```vue
<script setup>
import { restaurantService } from '@/services/restaurantService'

const search = async (query) => {
  const response = await restaurantService.searchRestaurants(query)
  console.log(response.data)
}
</script>
```

### 5. Adicionar Nova Página/Rota

#### 1. Criar arquivo Vue em `src/pages/`
```vue
<!-- src/pages/MyProfile.vue -->
<template>
  <v-container>
    <h1>Meu Perfil</h1>
  </v-container>
</template>

<script setup>
// componentes e lógica
</script>
```

#### 2. Adicionar rota em `src/router/index.js`
```javascript
const routes = [
  // ... rotas existentes
  {
    path: '/perfil',
    name: 'MyProfile',
    component: () => import('@/pages/MyProfile.vue'),
    meta: { requiresAuth: true }
  }
]
```

#### 3. Adicionar link no menu
```vue
<v-btn to="/perfil">Meu Perfil</v-btn>
```

### 6. Adicionar Novo Componente

#### 1. Criar arquivo em `src/components/`
```vue
<!-- src/components/RestaurantCard.vue -->
<template>
  <v-card>
    <v-card-title>{{ restaurant.nome }}</v-card-title>
    <v-card-text>
      <p>{{ restaurant.endereco }}</p>
    </v-card-text>
  </v-card>
</template>

<script setup>
defineProps({
  restaurant: {
    type: Object,
    required: true
  }
})
</script>
```

#### 2. Usar no componente
```vue
<script setup>
import RestaurantCard from '@/components/RestaurantCard.vue'
</script>

<template>
  <RestaurantCard v-for="r in restaurants" :key="r.id" :restaurant="r" />
</template>
```

### 7. Customizar Validações de Formulário

Edite as regras em `src/pages/Login.vue`:
```javascript
const emailRules = [
  v => !!v || 'Email é obrigatório',
  v => /.+@.+\..+/.test(v) || 'Email deve ser válido',
  // NOVO
  v => !v.includes('+') || 'Email não pode conter +'
]

const passwordRules = [
  v => !!v || 'Senha é obrigatória',
  v => v.length >= 3 || 'Senha deve ter no mínimo 3 caracteres',
  // NOVO
  v => /[A-Z]/.test(v) || 'Deve conter letra maiúscula',
  v => /[0-9]/.test(v) || 'Deve conter número'
]
```

### 8. Alterar Timeout das Requisições

Edite `src/services/api.js`:
```javascript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,  // Mude para 20000 (20 segundos)
})
```

### 9. Adicionar Filtro/Busca

#### 1. Adicionar ref para busca
```vue
<script setup>
const searchQuery = ref('')

const filteredRestaurants = computed(() => {
  if (!searchQuery.value) return appStore.restaurants
  return appStore.restaurants.filter(r =>
    r.nome.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    r.tipoCozinha.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
</script>
```

#### 2. Adicionar campo de busca na Home
```vue
<template>
  <v-text-field
    v-model="searchQuery"
    label="Buscar restaurante..."
    prepend-inner-icon="mdi-magnify"
    outlined
  />
  
  <v-row>
    <v-col
      v-for="restaurant in filteredRestaurants"
      :key="restaurant.id"
    >
      <!-- card do restaurante -->
    </v-col>
  </v-row>
</template>
```

### 10. Adicionar Dark Mode

#### 1. Adicionar função no App.vue
```vue
<script setup>
import { useTheme } from 'vuetify'

const theme = useTheme()

const toggleDarkMode = () => {
  theme.global.name.value = theme.global.name.value === 'light' ? 'dark' : 'light'
}
</script>
```

#### 2. Adicionar botão no header
```vue
<v-btn icon @click="toggleDarkMode">
  <v-icon>mdi-brightness-4</v-icon>
</v-btn>
```

### 11. Adicionar Paginação

#### 1. Adicionar estado
```javascript
const currentPage = ref(1)
const itemsPerPage = ref(12)
```

#### 2. Calcular items paginados
```javascript
const paginatedRestaurants = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return appStore.restaurants.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(appStore.restaurants.length / itemsPerPage.value)
})
```

#### 3. Adicionar componente de paginação
```vue
<v-pagination
  v-model="currentPage"
  :length="totalPages"
  @update:model-value="currentPage = $event"
/>
```

### 12. Adicionar Favoritos

#### 1. Criar nova store em `src/stores/favorites.js`
```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref(JSON.parse(localStorage.getItem('favorites')) || [])

  const toggleFavorite = (restaurantId) => {
    const index = favorites.value.indexOf(restaurantId)
    if (index === -1) {
      favorites.value.push(restaurantId)
    } else {
      favorites.value.splice(index, 1)
    }
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  const isFavorite = (restaurantId) => {
    return favorites.value.includes(restaurantId)
  }

  return { favorites, toggleFavorite, isFavorite }
})
```

#### 2. Usar no componente
```vue
<script setup>
import { useFavoritesStore } from '@/stores/favorites'

const favStore = useFavoritesStore()

const toggleFav = (id) => {
  favStore.toggleFavorite(id)
}
</script>

<template>
  <v-btn
    :icon="favStore.isFavorite(restaurant.id) ? 'mdi-heart' : 'mdi-heart-outline'"
    :color="favStore.isFavorite(restaurant.id) ? 'error' : 'default'"
    @click="toggleFav(restaurant.id)"
  />
</template>
```

### 13. Alterar Cores de Componentes

Edite qualquer componente Vuetify:
```vue
<!-- Antes -->
<v-btn color="primary">Botão</v-btn>

<!-- Depois -->
<v-btn color="success">Botão</v-btn>
<v-btn color="error">Botão</v-btn>
<v-btn color="warning">Botão</v-btn>
<v-btn color="info">Botão</v-btn>
```

### 14. Adicionar Breadcrumbs

```vue
<template>
  <v-breadcrumbs :items="breadcrumbItems">
    <template v-slot:divider>
      <v-icon>mdi-chevron-right</v-icon>
    </template>
  </v-breadcrumbs>
</template>

<script setup>
const breadcrumbItems = [
  { title: 'Home', href: '/' },
  { title: 'Restaurantes', href: '/' },
  { title: 'Detalhes', href: '#' }
]
</script>
```

### 15. Adicionar Footer

Crie `src/components/AppFooter.vue`:
```vue
<template>
  <v-footer class="bg-primary text-white">
    <v-container>
      <v-row>
        <v-col cols="12" class="text-center">
          <p>&copy; 2025 Sistema de Avaliação de Restaurantes</p>
          <p>Desenvolvido com Vue.js 3 + Vuetify 3</p>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>
```

Use no App.vue:
```vue
<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
    <AppFooter />
  </v-app>
</template>

<script setup>
import AppFooter from '@/components/AppFooter.vue'
</script>
```

---

## 🔄 Alterações Comuns Após Deploy

### Mudar URL da API para Produção
```env
VITE_API_BASE_URL=https://api.seu-dominio.com/api
```

### Desabilitar Console Logs
Crie `src/utils/logger.js`:
```javascript
export const log = (...args) => {
  if (import.meta.env.DEV) {
    console.log(...args)
  }
}
```

### Adicionar Analytics
```html
<!-- index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 📚 Recursos para Customização

- [Vuetify Theme Generator](https://vuetifyjs.com/en/getting-started/installation/)
- [Material Design Color Tool](https://material.io/resources/color/)
- [Icon Library - MDI](https://materialdesignicons.com/)
- [Vue.js Guide](https://vuejs.org/guide/)

---

**Guia de Customização - Dezembro 2025**
