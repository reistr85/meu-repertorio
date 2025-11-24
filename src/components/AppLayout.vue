<template>
  <div class="app-layout">
    <AppHeader @new-music="$emit('new-music')" />
    <main class="main-content">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'

defineEmits<{
  'new-music': []
}>()
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  background-color: #f3f4f6;
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

@media (max-width: 640px) {
  .main-content {
    padding: 1rem;
  }
}
</style>

