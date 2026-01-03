<template>
  <v-container class="d-flex align-center justify-center min-height-100vh">
    <v-card class="w-100" max-width="500" elevation="8">
      <v-card-title class="text-center text-h4 bg-primary text-white pa-6">
        Criar Conta
      </v-card-title>

      <v-card-text class="pa-6">
        <v-form ref="form" @submit.prevent="handleRegister">
          <v-text-field
            v-model="name"
            label="Nome Completo"
            type="text"
            outlined
            dense
            required
            :rules="nameRules"
            prepend-inner-icon="mdi-account"
            class="mb-4"
          />

          <v-text-field
            v-model="email"
            label="Email"
            type="email"
            outlined
            dense
            required
            :rules="emailRules"
            prepend-inner-icon="mdi-email"
            class="mb-4"
          />

          <v-text-field
            v-model="password"
            label="Senha"
            type="password"
            outlined
            dense
            required
            :rules="passwordRules"
            prepend-inner-icon="mdi-lock"
            class="mb-4"
          />

          <v-text-field
            v-model="confirmPassword"
            label="Confirmar Senha"
            type="password"
            outlined
            dense
            required
            :rules="[
              v => !!v || 'Confirmação de senha é obrigatória',
              v => v === password || 'Senhas devem ser iguais',
            ]"
            prepend-inner-icon="mdi-lock-check"
            class="mb-6"
          />

          <v-alert v-if="authStore.error" type="error" closable class="mb-6">
            {{ authStore.error }}
          </v-alert>

          <v-btn
            block
            color="primary"
            size="large"
            type="submit"
            :loading="authStore.isLoading"
          >
            Registrar
          </v-btn>

          <v-divider class="my-6" />

          <p class="text-center text-subtitle2">Já tem uma conta?</p>

          <v-btn
            block
            color="secondary"
            variant="outlined"
            size="large"
            @click="$router.push('/login')"
          >
            Fazer Login
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const form = ref(null)

const nameRules = [
  v => !!v || 'Nome é obrigatório',
  v => v.length >= 3 || 'Nome deve ter no mínimo 3 caracteres',
]

const emailRules = [
  v => !!v || 'Email é obrigatório',
  v => /.+@.+\..+/.test(v) || 'Email deve ser válido',
]

const passwordRules = [
  v => !!v || 'Senha é obrigatória',
  v => v.length >= 3 || 'Senha deve ter no mínimo 3 caracteres',
]

const handleRegister = async () => {
  const { valid } = await form.value.validate()

  if (!valid) return

  const success = await authStore.register(name.value, email.value, password.value)

  if (success) {
    router.push('/login')
  }
}
</script>

<style scoped>
.min-height-100vh {
  min-height: 100vh;
}
</style>
