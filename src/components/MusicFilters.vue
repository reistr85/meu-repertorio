<template>
  <aside class="music-filters">
    <h2 class="filters-title">Filters</h2>

    <div class="filter-group">
      <label for="search-keyword" class="filter-label">Search Keyword</label>
      <input
        id="search-keyword"
        v-model="localFilters.searchKeyword"
        type="text"
        placeholder="Search by title or keywords..."
        class="filter-input"
        @input="updateFilters"
      />
    </div>

    <div class="filter-group">
      <label for="genero" class="filter-label">Genre</label>
      <select
        id="genero"
        v-model="localFilters.genero"
        class="filter-select"
        @change="updateFilters"
      >
        <option value="">All Genres</option>
        <option v-for="genre in availableGenres" :key="genre" :value="genre">
          {{ genre }}
        </option>
      </select>
    </div>

    <div class="filter-group">
      <label for="tom" class="filter-label">Tone</label>
      <select
        id="tom"
        v-model="localFilters.tom"
        class="filter-select"
        @change="updateFilters"
      >
        <option value="">All Tones</option>
        <option v-for="tone in availableTones" :key="tone" :value="tone">
          {{ tone }}
        </option>
      </select>
    </div>

    <div class="filter-group">
      <label for="cantor-banda" class="filter-label">Artist/Band</label>
      <input
        id="cantor-banda"
        v-model="localFilters.cantorBanda"
        type="text"
        placeholder="Filter by artist/band..."
        class="filter-input"
        @input="updateFilters"
      />
    </div>

    <button
      v-if="hasActiveFilters"
      class="btn-clear"
      @click="clearFilters"
    >
      Clear Filters
    </button>
  </aside>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { MusicFilters } from '../types/music'

const props = defineProps<{
  filters: MusicFilters
  availableGenres: string[]
  availableTones: string[]
  hasActiveFilters: boolean
}>()

const emit = defineEmits<{
  'update:filters': [filters: MusicFilters]
  'clear-filters': []
}>()

const localFilters = ref<MusicFilters>({ ...props.filters })

watch(
  () => props.filters,
  (newFilters) => {
    localFilters.value = { ...newFilters }
  },
  { deep: true }
)

const updateFilters = () => {
  emit('update:filters', { ...localFilters.value })
}

const clearFilters = () => {
  localFilters.value = {
    searchKeyword: '',
    genero: '',
    tom: '',
    cantorBanda: '',
  }
  emit('clear-filters')
}
</script>

<style scoped>
.music-filters {
  background: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.filters-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 1.5rem 0;
  color: #1f2937;
}

.filter-group {
  margin-bottom: 1.25rem;
}

.filter-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
}

.filter-input,
.filter-select {
  width: 100%;
  padding: 0.625rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: border-color 0.2s;
}

.filter-input:focus,
.filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn-clear {
  width: 100%;
  padding: 0.625rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-clear:hover {
  background: #dc2626;
}
</style>

