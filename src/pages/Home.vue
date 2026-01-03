<template>
  <v-container class="py-8">
    <!-- AdminSidebar (só aparece para admins) -->
    <AdminSidebar v-if="authStore.isAdmin" />

    <!-- AppBar com Logout -->
    <v-row class="mb-8">
      <v-col>
        <v-card elevation="2">
          <v-card-title class="bg-primary text-white d-flex justify-space-between align-center">
            <span>Avaliação de Restaurantes</span>
            <v-btn
              size="small"
              color="white"
              variant="text"
              prepend-icon="mdi-logout"
              @click="handleLogout"
            >
              Sair
            </v-btn>
          </v-card-title>
        </v-card>
      </v-col>
    </v-row>

    <!-- Loading State -->
    <v-row v-if="appStore.isLoading" class="d-flex justify-center align-center" style="min-height: 400px">
      <v-progress-circular indeterminate color="primary" size="80" />
    </v-row>

    <!-- Restaurants Grid -->
    <v-row v-else-if="appStore.restaurants.length > 0" class="pb-6">
      <v-col
        v-for="restaurant in appStore.restaurants"
        :key="restaurant.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card
          class="h-100 d-flex flex-column cursor-pointer hover-lift"
          @click="goToRestaurant(restaurant.id)"
        >
          <v-card-title class="text-body1 font-weight-bold pb-2">
            {{ restaurant.nome }}
          </v-card-title>

          <v-card-text class="flex-grow-1">
            <div class="mb-3">
              <v-chip size="small" variant="outlined" color="info">
                {{ restaurant.tipoCozinha }}
              </v-chip>
            </div>

            <p class="text-caption text-grey mb-3">
              <v-icon size="small" class="mr-1">mdi-map-marker</v-icon>
              {{ restaurant.endereco }}
            </p>

            <div class="d-flex align-center justify-space-between">
              <span class="text-body2 font-weight-bold">
                Avaliação Média
              </span>
              <v-rating
                :model-value="restaurant.mediaAvaliacoes || 0"
                readonly
                size="small"
                color="amber"
                class="ml-2"
              />
            </div>

            <p class="text-body2 text-center mt-2">
              {{ restaurant.mediaAvaliacoes ? `${restaurant.mediaAvaliacoes.toFixed(1)}/5` : 'Sem avaliações' }}
            </p>
          </v-card-text>

          <v-card-actions>
            <v-btn
              block
              color="primary"
              variant="outlined"
              size="small"
              @click.stop="goToRestaurant(restaurant.id)"
            >
              Detalhes
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Empty State -->
    <v-row v-else class="d-flex justify-center align-center" style="min-height: 400px">
      <v-col cols="12" class="text-center">
        <v-icon size="120" color="grey-lighten-1">mdi-restaurant</v-icon>
        <h2 class="mt-4 text-grey">Nenhum restaurante encontrado</h2>
        <p class="text-grey mt-2">Tente novamente mais tarde</p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import AdminSidebar from '@/components/AdminSidebar.vue'

const router = useRouter()
const authStore = useAuthStore()
const appStore = useAppStore()

onMounted(async () => {
  await appStore.fetchRestaurants()
  await authStore.checkIfAdmin()
})

const goToRestaurant = (id) => {
  router.push(`/restaurante/${id}`)
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15) !important;
}

.min-height-100vh {
  min-height: 100vh;
}
</style>
