<template>
  <div class="music-list">
    <div v-if="loading" class="loading-container">
      <LoadingSpinner message="Loading musics..." />
    </div>

    <div v-else-if="filteredMusics.length === 0" class="empty-state">
      <p class="empty-message">
        {{ hasActiveFilters ? 'No musics found with the current filters.' : 'No musics yet.' }}
      </p>
      <button v-if="!hasActiveFilters" class="btn-primary" @click="$emit('new-music')">
        Add Your First Music
      </button>
    </div>

    <div v-else class="musics-grid">
      <MusicCard
        v-for="music in filteredMusics"
        :key="music.id"
        :music="music"
        @view="$emit('view', $event)"
        @edit="$emit('edit', $event)"
        @delete="$emit('delete', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Music } from '../types/music'
import MusicCard from './MusicCard.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const props = defineProps<{
  musics: Music[]
  loading?: boolean
  hasActiveFilters?: boolean
}>()

const emit = defineEmits<{
  'new-music': []
  view: [id: string]
  edit: [id: string]
  delete: [id: string]
}>()

const filteredMusics = computed(() => props.musics)
</script>

<style scoped>
.music-list {
  width: 100%;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.empty-message {
  font-size: 1.125rem;
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.musics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

@media (max-width: 640px) {
  .musics-grid {
    grid-template-columns: 1fr;
  }
}

.btn-primary {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>

