<template>
  <v-dialog v-model="isOpen" max-width="500px" persistent>
    <v-card>
      <v-card-title class="text-h5 bg-primary text-white pa-6">
        Avaliar Restaurante
      </v-card-title>

      <v-card-text class="pa-6">
        <div class="mb-6">
          <label class="text-subtitle2 font-weight-bold mb-2 d-block">Sua Avaliação</label>
          <div class="d-flex justify-center">
            <v-rating
              v-model="rating"
              size="x-large"
              color="amber"
              hover
              :length="5"
            />
          </div>
          <p class="text-center text-body2 text-grey mt-2">
            {{ rating }} estrela{{ rating !== 1 ? 's' : '' }}
          </p>
        </div>

        <v-divider class="my-6" />

        <div class="mb-6">
          <label class="text-subtitle2 font-weight-bold mb-2 d-block">Comentário</label>
          <v-textarea
            v-model="comment"
            label="Deixe seu comentário (máximo 500 caracteres)"
            outlined
            dense
            rows="4"
            :counter="500"
            :rules="commentRules"
          />
        </div>

        <v-alert v-if="errorMessage" type="error" closable class="mb-4">
          {{ errorMessage }}
        </v-alert>
      </v-card-text>

      <v-card-actions class="pa-6">
        <v-spacer />
        <v-btn
          color="default"
          variant="outlined"
          @click="closeDialog"
          :disabled="isSubmitting"
        >
          Cancelar
        </v-btn>
        <v-btn
          color="primary"
          @click="submitRating"
          :loading="isSubmitting"
          :disabled="!rating || isSubmitting"
        >
          Enviar Avaliação
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import { authService } from '@/services/authService'

const props = defineProps({
  modelValue: Boolean,
  restaurantId: String,
})

const emit = defineEmits(['update:modelValue', 'close'])

const authStore = useAuthStore()
const appStore = useAppStore()

const rating = ref(0)
const comment = ref('')
const isSubmitting = ref(false)
const errorMessage = ref('')

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit('update:modelValue', value)
    if (!value) {
      resetForm()
    }
  },
})

const commentRules = [
  v => !v || v.length <= 500 || 'Comentário deve ter no máximo 500 caracteres',
]

const resetForm = () => {
  rating.value = 0
  comment.value = ''
  errorMessage.value = ''
}

const closeDialog = () => {
  isOpen.value = false
  emit('close')
}

const submitRating = async () => {
  if (!rating.value) {
    errorMessage.value = 'Selecione uma avaliação'
    return
  }

  isSubmitting.value = true
  errorMessage.value = ''

  try {
    // Buscar o ID do usuário antes de enviar a avaliação
    const userIdResponse = await authService.getUserId()
    const userId = userIdResponse.data

    const ratingData = {
      nota: rating.value,
      comentario: comment.value || 'Sem comentário',
      usuarioId: userId,
    }

    const success = await appStore.submitRating(props.restaurantId, ratingData)

    if (success) {
      closeDialog()
    } else {
      errorMessage.value = appStore.error || 'Erro ao enviar avaliação'
    }
  } catch (err) {
    errorMessage.value = err.message || 'Erro ao enviar avaliação'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.text-grey {
  color: #9e9e9e;
}
</style>
