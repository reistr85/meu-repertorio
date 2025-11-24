<template>
  <div class="music-card">
    <div class="card-header">
      <h3 class="card-title">{{ music.titulo }}</h3>
      <span class="card-tone">{{ music.tom }}</span>
    </div>

    <div class="card-body">
      <p class="card-artist">
        <strong>Artist/Band:</strong> {{ music.cantorBanda }}
      </p>
      <p class="card-genre">
        <strong>Genre:</strong> {{ music.genero }}
      </p>

      <div v-if="music.palavrasChave.length > 0" class="card-keywords">
        <strong>Keywords:</strong>
        <div class="keywords-list">
          <span
            v-for="keyword in music.palavrasChave"
            :key="keyword"
            class="keyword-tag"
          >
            {{ keyword }}
          </span>
        </div>
      </div>
    </div>

    <div class="card-actions">
      <button class="btn-action btn-view" @click="$emit('view', music.id)">
        View
      </button>
      <button class="btn-action btn-edit" @click="$emit('edit', music.id)">
        Edit
      </button>
      <button class="btn-action btn-delete" @click="$emit('delete', music.id)">
        Delete
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Music } from '../types/music'

defineProps<{
  music: Music
}>()

defineEmits<{
  view: [id: string]
  edit: [id: string]
  delete: [id: string]
}>()
</script>

<style scoped>
.music-card {
  background: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.music-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  flex: 1;
}

.card-tone {
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.card-body {
  margin-bottom: 1rem;
}

.card-artist,
.card-genre {
  margin: 0.5rem 0;
  color: #4b5563;
  font-size: 0.875rem;
}

.card-keywords {
  margin-top: 1rem;
  font-size: 0.875rem;
}

.keywords-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.keyword-tag {
  background: #e0e7ff;
  color: #4338ca;
  padding: 0.25rem 0.625rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.btn-action {
  flex: 1;
  padding: 0.5rem;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-view {
  background: #dbeafe;
  color: #1e40af;
}

.btn-view:hover {
  background: #bfdbfe;
}

.btn-edit {
  background: #fef3c7;
  color: #92400e;
}

.btn-edit:hover {
  background: #fde68a;
}

.btn-delete {
  background: #fee2e2;
  color: #991b1b;
}

.btn-delete:hover {
  background: #fecaca;
}
</style>

