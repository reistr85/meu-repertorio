import { ref, computed, type Ref } from 'vue'
import type { MusicFormData, Music } from '../types/music'

export function useMusicForm() {
  const formData = ref<MusicFormData>({
    titulo: '',
    cantorBanda: '',
    tom: '',
    genero: '',
    palavrasChave: [],
  })

  const currentKeyword = ref('')

  const errors = ref<Partial<Record<keyof MusicFormData, string>>>({})

  const isValid = computed(() => {
    return (
      formData.value.titulo.trim() !== '' &&
      formData.value.cantorBanda.trim() !== '' &&
      formData.value.tom.trim() !== '' &&
      formData.value.genero.trim() !== ''
    )
  })

  const addKeyword = () => {
    const keyword = currentKeyword.value.trim()
    if (keyword && !formData.value.palavrasChave.includes(keyword)) {
      formData.value.palavrasChave.push(keyword)
      currentKeyword.value = ''
    }
  }

  const removeKeyword = (keyword: string) => {
    formData.value.palavrasChave = formData.value.palavrasChave.filter((k) => k !== keyword)
  }

  const validate = (): boolean => {
    errors.value = {}

    if (!formData.value.titulo.trim()) {
      errors.value.titulo = 'Título é obrigatório'
    }

    if (!formData.value.cantorBanda.trim()) {
      errors.value.cantorBanda = 'Cantor/Banda é obrigatório'
    }

    if (!formData.value.tom.trim()) {
      errors.value.tom = 'Tom é obrigatório'
    }

    if (!formData.value.genero.trim()) {
      errors.value.genero = 'Gênero é obrigatório'
    }

    return Object.keys(errors.value).length === 0
  }

  const reset = () => {
    formData.value = {
      titulo: '',
      cantorBanda: '',
      tom: '',
      genero: '',
      palavrasChave: [],
    }
    currentKeyword.value = ''
    errors.value = {}
  }

  const populateFromMusic = (music: Music) => {
    formData.value = {
      titulo: music.titulo,
      cantorBanda: music.cantorBanda,
      tom: music.tom,
      genero: music.genero,
      palavrasChave: [...music.palavrasChave],
    }
  }

  return {
    formData,
    currentKeyword,
    errors,
    isValid,
    addKeyword,
    removeKeyword,
    validate,
    reset,
    populateFromMusic,
  }
}

