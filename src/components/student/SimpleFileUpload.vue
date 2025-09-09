<template>
  <div class="file-upload">
    <!-- Область загрузки -->
    <div
      class="upload-area"
      @click="selectFile"
      @drop="handleDrop"
      @dragover.prevent
      @dragenter.prevent
      :class="{ 'opacity-50 cursor-not-allowed': disabled }"
    >
      <div class="upload-content">
        <i class="fas fa-cloud-upload-alt text-blue-500 text-3xl mb-3"></i>
        <h3 class="text-lg font-medium text-gray-700 mb-2">{{ uploadTitle }}</h3>
        <p class="text-gray-500 text-sm">{{ acceptText }}</p>
        <p v-if="!disabled" class="text-gray-400 text-xs mt-2">Нажмите или перетащите файл сюда</p>
        <p v-else class="text-red-400 text-xs mt-2">Достигнут лимит файлов</p>
      </div>
    </div>

    <!-- Скрытый input -->
    <input
      ref="fileInput"
      type="file"
      :accept="accept"
      style="display: none"
      @change="handleFileSelect"
      :disabled="disabled"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  modelValue: {
    type: File,
    default: null,
  },
  accept: {
    type: String,
    default: 'image/*,application/pdf',
  },
  maxSize: {
    type: Number,
    default: 5 * 1024 * 1024, // 5MB
  },
  uploadTitle: {
    type: String,
    default: 'Выбрать файл',
  },
  acceptText: {
    type: String,
    default: 'Поддерживаемые форматы',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

// Emits
const emit = defineEmits(['update:modelValue', 'file-selected', 'error'])

// Состояние
const fileInput = ref(null)

// Методы
const selectFile = () => {
  if (props.disabled) {
    emit(
      'error',
      'Достигнут лимит файлов. Удалите один из существующих файлов для загрузки нового.',
    )
    return
  }
  fileInput.value?.click()
}

const handleFileSelect = (event) => {
  if (props.disabled) {
    emit(
      'error',
      'Достигнут лимит файлов. Удалите один из существующих файлов для загрузки нового.',
    )
    return
  }

  const file = event.target.files[0]
  if (file) {
    processFile(file)
  }
}

const handleDrop = (event) => {
  if (props.disabled) {
    event.preventDefault()
    emit(
      'error',
      'Достигнут лимит файлов. Удалите один из существующих файлов для загрузки нового.',
    )
    return
  }

  event.preventDefault()
  const files = event.dataTransfer.files
  if (files.length > 0) {
    processFile(files[0])
  }
}

const processFile = (file) => {
  // Проверка на лимит файлов
  if (props.disabled) {
    emit(
      'error',
      'Достигнут лимит файлов. Удалите один из существующих файлов для загрузки нового.',
    )
    return
  }

  // Валидация размера
  if (file.size > props.maxSize) {
    emit('error', `Файл слишком большой. Максимум: ${Math.round(props.maxSize / 1024 / 1024)}МБ`)
    return
  }

  // Валидация типа
  const allowedTypes = props.accept.split(',').map((t) => t.trim())
  const isValidType = allowedTypes.some((type) => {
    if (type === '*') return true
    if (type.endsWith('/*')) {
      return file.type.startsWith(type.replace('/*', ''))
    }
    return file.type === type || file.name.toLowerCase().endsWith(type.replace('.', ''))
  })

  if (!isValidType) {
    emit('error', 'Неподдерживаемый тип файла')
    return
  }

  // Файл прошел валидацию
  emit('file-selected', file)
  emit('update:modelValue', file)
}
</script>

<style scoped>
.file-upload {
  width: 100%;
}

.upload-area {
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background: #f9fafb;
  min-height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-area:hover:not(.opacity-50) {
  border-color: #3b82f6;
  background: #f0f9ff;
}

.upload-area:active:not(.opacity-50) {
  transform: scale(0.98);
}

.upload-area.opacity-50 {
  border-color: #fbbf24;
  background: #fef3c7;
}

.upload-content {
  pointer-events: none;
}
</style>
