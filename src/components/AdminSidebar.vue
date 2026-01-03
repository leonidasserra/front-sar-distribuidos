<template>
  <v-navigation-drawer
    v-model="drawer"
    temporary
    location="right"
    width="450"
    class="admin-sidebar"
  >
    <v-card-title class="bg-amber-darken-2 text-white pa-4 d-flex align-center">
      <v-icon left>mdi-shield-admin</v-icon>
      Painel Admin
    </v-card-title>

    <v-divider />

    <v-card-text class="pa-6">
      <h3 class="mb-4 text-h6">Criar Novo Restaurante</h3>

      <v-form ref="form" @submit.prevent="handleCreateRestaurant">
        <v-text-field
          v-model="formData.nome"
          label="Nome do Restaurante"
          outlined
          dense
          required
          :rules="[v => !!v || 'Nome é obrigatório']"
          prepend-inner-icon="mdi-restaurant"
          class="mb-4"
        />

        <v-text-field
          v-model="formData.endereco"
          label="Endereço"
          outlined
          dense
          required
          :rules="[v => !!v || 'Endereço é obrigatório']"
          prepend-inner-icon="mdi-map-marker"
          class="mb-4"
        />

        <v-text-field
          v-model="formData.tipoCozinha"
          label="Tipo de Cozinha"
          outlined
          dense
          required
          :rules="[v => !!v || 'Tipo de cozinha é obrigatório']"
          prepend-inner-icon="mdi-chef-hat"
          class="mb-6"
        />

        <v-alert
          v-if="errorMessage"
          type="error"
          closable
          class="mb-4"
          @click:close="errorMessage = null"
        >
          {{ errorMessage }}
        </v-alert>

        <v-alert
          v-if="successMessage"
          type="success"
          closable
          class="mb-4"
          @click:close="successMessage = null"
        >
          {{ successMessage }}
        </v-alert>

        <v-btn
          block
          color="amber-darken-2"
          size="large"
          type="submit"
          :loading="isLoading"
          prepend-icon="mdi-plus"
        >
          Criar Restaurante
        </v-btn>
      </v-form>
    </v-card-text>

    <v-divider />

    <v-card-text class="pa-4">
      <v-btn
        block
        variant="outlined"
        color="grey"
        size="small"
        @click="drawer = false"
      >
        Fechar
      </v-btn>
    </v-card-text>
  </v-navigation-drawer>

  <!-- Botão Flutuante para Abrir Sidebar -->
  <v-fab
    icon="mdi-plus-circle"
    color="amber-darken-2"
    location="bottom-right"
    @click="drawer = true"
    class="admin-fab"
  />
</template>

<script setup>
import { ref } from 'vue'
import { restaurantService } from '@/services/restaurantService'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

const drawer = ref(false)
const form = ref(null)
const isLoading = ref(false)
const errorMessage = ref(null)
const successMessage = ref(null)

const formData = ref({
  nome: '',
  endereco: '',
  tipoCozinha: '',
})

const handleCreateRestaurant = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  isLoading.value = true
  errorMessage.value = null
  successMessage.value = null

  try {
    await restaurantService.createRestaurant({
      nome: formData.value.nome,
      endereco: formData.value.endereco,
      tipoCozinha: formData.value.tipoCozinha,
    })

    successMessage.value = 'Restaurante criado com sucesso!'
    
    // Limpar formulário
    formData.value = {
      nome: '',
      endereco: '',
      tipoCozinha: '',
    }
    form.value.reset()

    // Recarregar lista de restaurantes
    setTimeout(async () => {
      await appStore.fetchRestaurants()
      drawer.value = false
    }, 1500)
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Erro ao criar restaurante'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.admin-sidebar {
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.15);
}

.admin-fab {
  z-index: 100;
}
</style>
