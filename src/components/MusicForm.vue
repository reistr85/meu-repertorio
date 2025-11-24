<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="handleCancel">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">{{ isEditMode ? 'Edit Music' : 'New Music' }}</h2>
        <button class="btn-close" @click="handleCancel">&times;</button>
      </div>

      <form class="music-form" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="titulo" class="form-label">Title *</label>
          <input
            id="titulo"
            v-model="formData.titulo"
            type="text"
            class="form-input"
            :class="{ 'input-error': errors.titulo }"
            placeholder="Enter music title"
          />
          <span v-if="errors.titulo" class="error-message">{{ errors.titulo }}</span>
        </div>

        <div class="form-group">
          <label for="cantorBanda" class="form-label">Artist/Band *</label>
          <input
            id="cantorBanda"
            v-model="formData.cantorBanda"
            type="text"
            class="form-input"
            :class="{ 'input-error': errors.cantorBanda }"
            placeholder="Enter artist or band name"
          />
          <span v-if="errors.cantorBanda" class="error-message">{{ errors.cantorBanda }}</span>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="tom" class="form-label">Tone *</label>
            <input
              id="tom"
              v-model="formData.tom"
              type="text"
              class="form-input"
              :class="{ 'input-error': errors.tom }"
              placeholder="e.g., C, Dm, Bb"
            />
            <span v-if="errors.tom" class="error-message">{{ errors.tom }}</span>
          </div>

          <div class="form-group">
            <label for="genero" class="form-label">Genre *</label>
            <input
              id="genero"
              v-model="formData.genero"
              type="text"
              class="form-input"
              :class="{ 'input-error': errors.genero }"
              placeholder="e.g., Rock, Pop"
            />
            <span v-if="errors.genero" class="error-message">{{ errors.genero }}</span>
          </div>
        </div>

        <div class="form-group">
          <label for="keywords" class="form-label">Keywords</label>
          <div class="keywords-input-group">
            <input
              id="keywords"
              v-model="currentKeyword"
              type="text"
              class="form-input"
              placeholder="Add a keyword and press Enter"
              @keyup.enter="addKeyword"
            />
            <button type="button" class="btn-add-keyword" @click="addKeyword">Add</button>
          </div>
          <div v-if="formData.palavrasChave.length > 0" class="keywords-list">
            <span
              v-for="keyword in formData.palavrasChave"
              :key="keyword"
              class="keyword-tag"
            >
              {{ keyword }}
              <button
                type="button"
                class="keyword-remove"
                @click="removeKeyword(keyword)"
              >
                &times;
              </button>
            </span>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-secondary" @click="handleCancel">Cancel</button>
          <button type="submit" class="btn-primary" :disabled="!isValid">
            {{ isEditMode ? 'Update' : 'Create' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useMusicForm } from '../composables/useMusicForm'
import type { Music } from '../types/music'

const props = defineProps<{
  isOpen: boolean
  music?: Music | null
}>()

const emit = defineEmits<{
  submit: [formData: ReturnType<typeof useMusicForm>['formData']['value']]
  cancel: []
}>()

const {
  formData,
  currentKeyword,
  errors,
  isValid,
  addKeyword,
  removeKeyword,
  validate,
  reset,
  populateFromMusic,
} = useMusicForm()

const isEditMode = computed(() => !!props.music)

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      if (props.music) {
        populateFromMusic(props.music)
      } else {
        reset()
      }
    }
  }
)

watch(
  () => props.music,
  (music) => {
    if (music && props.isOpen) {
      populateFromMusic(music)
    }
  }
)

const handleSubmit = () => {
  if (validate()) {
    emit('submit', formData.value)
    reset()
  }
}

const handleCancel = () => {
  reset()
  emit('cancel')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: white;
  border-radius: 0.5rem;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  color: #1f2937;
}

.btn-close {
  background: none;
  border: none;
  font-size: 2rem;
  color: #6b7280;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.25rem;
  transition: background 0.2s;
}

.btn-close:hover {
  background: #f3f4f6;
}

.music-form {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
}

.form-input {
  width: 100%;
  padding: 0.625rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.input-error {
  border-color: #ef4444;
}

.error-message {
  display: block;
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.keywords-input-group {
  display: flex;
  gap: 0.5rem;
}

.keywords-input-group .form-input {
  flex: 1;
}

.btn-add-keyword {
  padding: 0.625rem 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-add-keyword:hover {
  background: #5568d3;
}

.keywords-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.keyword-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #e0e7ff;
  color: #4338ca;
  padding: 0.375rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}

.keyword-remove {
  background: none;
  border: none;
  color: #4338ca;
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.125rem;
  transition: background 0.2s;
}

.keyword-remove:hover {
  background: rgba(67, 56, 202, 0.2);
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background: #f9fafb;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) {
  background: #5568d3;
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .btn-secondary,
  .btn-primary {
    width: 100%;
  }
}
</style>

