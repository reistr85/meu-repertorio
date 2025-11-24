<template>
  <AppLayout @new-music="handleNewMusic">
    <div class="music-manager">
      <div class="manager-content">
        <MusicFilters
          :filters="filters"
          :available-genres="availableGenres"
          :available-tones="availableTones"
          :has-active-filters="hasActiveFilters"
          @update:filters="filters = $event"
          @clear-filters="clearFilters"
        />

        <div class="content-main">
          <MusicList
            :musics="filteredMusics"
            :loading="loading"
            :has-active-filters="hasActiveFilters"
            @new-music="handleNewMusic"
            @view="handleView"
            @edit="handleEdit"
            @delete="handleDelete"
          />
        </div>
      </div>
    </div>

    <!-- Music Form Modal -->
    <MusicForm
      :is-open="isFormOpen"
      :music="selectedMusic"
      @submit="handleFormSubmit"
      @cancel="handleFormCancel"
    />

    <!-- Music Details Modal -->
    <MusicDetails
      :is-open="isDetailsOpen"
      :music="selectedMusic"
      @close="handleDetailsClose"
      @edit="handleEditFromDetails"
    />

    <!-- Delete Confirmation Modal -->
    <DeleteConfirmation
      :is-open="isDeleteOpen"
      :music-title="selectedMusic?.titulo || ''"
      @confirm="handleDeleteConfirm"
      @cancel="handleDeleteCancel"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMusicStore } from './stores/useMusicStore'
import { useFilters } from './composables/useFilters'
import type { Music, MusicFormData } from './types/music'
import AppLayout from './components/AppLayout.vue'
import MusicFilters from './components/MusicFilters.vue'
import MusicList from './components/MusicList.vue'
import MusicForm from './components/MusicForm.vue'
import MusicDetails from './components/MusicDetails.vue'
import DeleteConfirmation from './components/DeleteConfirmation.vue'

const musicStore = useMusicStore()

const { filters, filteredMusics, availableGenres, availableTones, clearFilters, hasActiveFilters } =
  useFilters(computed(() => musicStore.musics))

const loading = computed(() => musicStore.loading)

const isFormOpen = ref(false)
const isDetailsOpen = ref(false)
const isDeleteOpen = ref(false)
const selectedMusic = ref<Music | null>(null)
const musicToDeleteId = ref<string | null>(null)

const handleNewMusic = () => {
  selectedMusic.value = null
  isFormOpen.value = true
}

const handleView = (id: string) => {
  const music = musicStore.getMusicById(id)
  if (music) {
    selectedMusic.value = music
    isDetailsOpen.value = true
  }
}

const handleEdit = (id: string) => {
  const music = musicStore.getMusicById(id)
  if (music) {
    selectedMusic.value = music
    isFormOpen.value = true
  }
}

const handleEditFromDetails = () => {
  isDetailsOpen.value = false
  isFormOpen.value = true
}

const handleDelete = (id: string) => {
  musicToDeleteId.value = id
  const music = musicStore.getMusicById(id)
  if (music) {
    selectedMusic.value = music
    isDeleteOpen.value = true
  }
}

const handleFormSubmit = (formData: MusicFormData) => {
  if (selectedMusic.value) {
    musicStore.updateMusic(selectedMusic.value.id, formData)
  } else {
    musicStore.createMusic(formData)
  }
  isFormOpen.value = false
  selectedMusic.value = null
}

const handleFormCancel = () => {
  isFormOpen.value = false
  selectedMusic.value = null
}

const handleDetailsClose = () => {
  isDetailsOpen.value = false
  selectedMusic.value = null
}

const handleDeleteConfirm = () => {
  if (musicToDeleteId.value) {
    musicStore.deleteMusic(musicToDeleteId.value)
    musicToDeleteId.value = null
  }
  isDeleteOpen.value = false
  selectedMusic.value = null
}

const handleDeleteCancel = () => {
  isDeleteOpen.value = false
  musicToDeleteId.value = null
  selectedMusic.value = null
}
</script>

<style scoped>
.music-manager {
  width: 100%;
}

.manager-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
}

.content-main {
  min-width: 0;
}

@media (max-width: 1024px) {
  .manager-content {
    grid-template-columns: 1fr;
  }
}
</style>
