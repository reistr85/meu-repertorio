import { ref, computed, type Ref } from 'vue'
import type { MusicFilters, Music } from '../types/music'

export function useFilters(musics: Ref<Music[]>) {
  const filters = ref<MusicFilters>({
    searchKeyword: '',
    genero: '',
    tom: '',
    cantorBanda: '',
  })

  const availableGenres = computed(() => {
    const genres = new Set(musics.value.map((m) => m.genero))
    return Array.from(genres).sort()
  })

  const availableTones = computed(() => {
    const tones = new Set(musics.value.map((m) => m.tom))
    return Array.from(tones).sort()
  })

  const filteredMusics = computed(() => {
    return musics.value.filter((music) => {
      const matchesKeyword =
        filters.value.searchKeyword === '' ||
        music.palavrasChave.some((keyword) =>
          keyword.toLowerCase().includes(filters.value.searchKeyword.toLowerCase())
        ) ||
        music.titulo.toLowerCase().includes(filters.value.searchKeyword.toLowerCase())

      const matchesGenero =
        filters.value.genero === '' || music.genero === filters.value.genero

      const matchesTom = filters.value.tom === '' || music.tom === filters.value.tom

      const matchesCantorBanda =
        filters.value.cantorBanda === '' ||
        music.cantorBanda.toLowerCase().includes(filters.value.cantorBanda.toLowerCase())

      return matchesKeyword && matchesGenero && matchesTom && matchesCantorBanda
    })
  })

  const clearFilters = () => {
    filters.value = {
      searchKeyword: '',
      genero: '',
      tom: '',
      cantorBanda: '',
    }
  }

  const hasActiveFilters = computed(() => {
    return (
      filters.value.searchKeyword !== '' ||
      filters.value.genero !== '' ||
      filters.value.tom !== '' ||
      filters.value.cantorBanda !== ''
    )
  })

  return {
    filters,
    filteredMusics,
    availableGenres,
    availableTones,
    clearFilters,
    hasActiveFilters,
  }
}

