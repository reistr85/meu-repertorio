import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Music, MusicFormData } from '../types/music'
import { initialMusics } from '../data/musicas'

export const useMusicStore = defineStore('music', () => {
  const musics = ref<Music[]>([...initialMusics])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getMusicById = (id: string): Music | undefined => {
    return musics.value.find((m) => m.id === id)
  }

  const createMusic = (formData: MusicFormData): Music => {
    const newMusic: Music = {
      id: Date.now().toString(),
      ...formData,
      dataCriacao: new Date(),
      dataAtualizacao: new Date(),
    }
    musics.value.push(newMusic)
    return newMusic
  }

  const updateMusic = (id: string, formData: MusicFormData): Music | null => {
    const index = musics.value.findIndex((m) => m.id === id)
    if (index === -1) return null

    musics.value[index] = {
      ...musics.value[index],
      ...formData,
      dataAtualizacao: new Date(),
    }
    return musics.value[index]
  }

  const deleteMusic = (id: string): boolean => {
    const index = musics.value.findIndex((m) => m.id === id)
    if (index === -1) return false

    musics.value.splice(index, 1)
    return true
  }

  const totalCount = computed(() => musics.value.length)

  return {
    musics,
    loading,
    error,
    getMusicById,
    createMusic,
    updateMusic,
    deleteMusic,
    totalCount,
  }
})

