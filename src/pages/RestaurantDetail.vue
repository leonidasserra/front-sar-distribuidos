<template>
  <v-container class="py-8">
    <!-- Back Button -->
    <v-row class="mb-6">
      <v-col>
        <v-btn
          color="primary"
          variant="text"
          prepend-icon="mdi-arrow-left"
          @click="goBack"
        >
          Voltar
        </v-btn>
      </v-col>
    </v-row>

    <!-- Loading -->
    <v-row v-if="isLoading" class="d-flex justify-center align-center" style="min-height: 400px">
      <v-progress-circular indeterminate color="primary" size="80" />
    </v-row>

    <!-- Restaurant Details -->
    <v-row v-else-if="restaurant">
      <!-- Main Info -->
      <v-col cols="12" md="8">
        <v-card elevation="4">
          <v-card-title class="text-h4 bg-primary text-white pa-6">
            {{ restaurant.nome }}
          </v-card-title>

          <v-card-text class="pa-6">
            <!-- Type of Cuisine -->
            <v-row class="mb-4">
              <v-col cols="12" sm="6">
                <div class="text-subtitle2 font-weight-bold mb-2">Tipo de Cozinha</div>
                <v-chip color="info" text-color="white" size="large">
                  {{ restaurant.tipoCozinha }}
                </v-chip>
              </v-col>

              <!-- Rating -->
              <v-col cols="12" sm="6">
                <div class="text-subtitle2 font-weight-bold mb-2">Avaliação Média</div>
                <div class="d-flex align-center">
                  <v-rating
                    :model-value="restaurant.mediaAvaliacoes || 0"
                    readonly
                    color="amber"
                    size="large"
                  />
                  <span class="ml-3 text-h6">
                    {{ restaurant.mediaAvaliacoes ? `${restaurant.mediaAvaliacoes.toFixed(1)}/5` : 'Sem avaliações' }}
                  </span>
                </div>
              </v-col>
            </v-row>

            <v-divider class="my-4" />

            <!-- Address -->
            <div class="mb-6">
              <div class="text-subtitle2 font-weight-bold mb-2">Endereço</div>
              <p class="text-body1">
                <v-icon class="mr-2">mdi-map-marker</v-icon>
                {{ restaurant.endereco }}
              </p>
            </div>

            <v-divider class="my-4" />

            <!-- Action Button -->
            <div class="mt-6">
              <v-btn
                color="primary"
                size="large"
                prepend-icon="mdi-star"
                @click="openRatingDialog"
              >
                Avaliar Restaurante
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Sidebar -->
      <v-col cols="12" md="4">
        <v-card elevation="2">
          <v-card-title class="text-subtitle1 bg-secondary text-white">
            Informações Adicionais
          </v-card-title>

          <v-card-text class="pa-6">
            <div class="mb-4">
              <v-icon color="primary" size="large" class="mr-2">mdi-information</v-icon>
              <span class="text-body2 text-grey">
                Clique em "Avaliar Restaurante" para deixar sua avaliação e comentário.
              </span>
            </div>

            <v-divider class="my-4" />

            <div>
              <v-icon color="success" size="large" class="mr-2">mdi-check-circle</v-icon>
              <span class="text-body2 text-grey">
                Suas avaliações ajudam outros usuários a encontrar os melhores restaurantes!
              </span>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Error State -->
    <v-row v-else class="d-flex justify-center align-center" style="min-height: 400px">
      <v-col cols="12" class="text-center">
        <v-icon size="120" color="error">mdi-alert-circle</v-icon>
        <h2 class="mt-4 text-error">Restaurante não encontrado</h2>
        <v-btn color="primary" variant="outlined" class="mt-4" @click="goBack">
          Voltar para Home
        </v-btn>
      </v-col>
    </v-row>

    <!-- Rating Dialog -->
    <RatingDialog
      v-model="showRatingDialog"
      :restaurant-id="restaurantId"
      @close="showRatingDialog = false"
    />
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'
import RatingDialog from '@/components/RatingDialog.vue'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const authStore = useAuthStore()

const restaurantId = ref(route.params.id)
const restaurant = ref(null)
const isLoading = ref(false)
const showRatingDialog = ref(false)

onMounted(async () => {
  isLoading.value = true
  try {
    restaurant.value = await appStore.getRestaurantById(restaurantId.value)
  } catch (err) {
    console.error('Erro ao carregar restaurante:', err)
  } finally {
    isLoading.value = false
  }
})

const goBack = () => {
  router.push('/')
}

const openRatingDialog = () => {
  showRatingDialog.value = true
}
</script>

<style scoped>
.text-grey {
  color: #9e9e9e;
}
</style>
