<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>

    <!-- Global Snackbar for notifications -->
    <v-snackbar
      v-model="appStore.snackbar.show"
      :color="appStore.snackbar.color"
      timeout="4000"
      bottom
      right
    >
      {{ appStore.snackbar.message }}
      <template #actions>
        <v-btn color="white" variant="text" @click="appStore.snackbar.show = false">
          X
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
</script>

<style>
body {
  background-color: #f5f5f5;
}
</style>
