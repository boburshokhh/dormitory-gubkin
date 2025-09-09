<template>
  <div class="file-preview">
    <!-- Изображения -->
    <div v-if="isImage" class="image-preview">
      <img
        :src="normalizedFileUrl"
        :alt="file.originalName"
        class="max-w-full max-h-96 object-contain rounded-lg shadow-lg"
        @error="handleImageError"
      />
    </div>

    <!-- PDF документы -->
    <div v-else-if="isPdf" class="pdf-preview">
      <iframe
        :src="normalizedFileUrl"
        class="w-full h-96 border rounded-lg"
        title="PDF Preview"
      ></iframe>
    </div>

    <!-- Текстовые файлы -->
    <div v-else-if="isText" class="text-preview">
      <div class="bg-gray-50 border rounded-lg p-4 max-h-96 overflow-auto">
        <pre class="text-sm text-gray-800 whitespace-pre-wrap">{{ textContent }}</pre>
      </div>
    </div>

    <!-- Неподдерживаемые типы файлов -->
    <div v-else class="unsupported-preview">
      <div class="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
            clip-rule="evenodd"
          />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Предварительный просмотр недоступен</h3>
        <p class="mt-1 text-sm text-gray-500">
          Файл типа "{{ file.mimeType }}" не поддерживается для предварительного просмотра
        </p>
        <div class="mt-4">
          <button
            @click="downloadFile"
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
            Скачать файл
          </button>
        </div>
      </div>
    </div>

    <!-- Информация о файле -->
    <div class="mt-4 bg-gray-50 rounded-lg p-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <span class="font-medium text-gray-700">Имя файла:</span>
          <span class="ml-2 text-gray-900">{{ file.originalName }}</span>
        </div>
        <div>
          <span class="font-medium text-gray-700">Размер:</span>
          <span class="ml-2 text-gray-900">{{ formatFileSize(file.fileSize) }}</span>
        </div>
        <div>
          <span class="font-medium text-gray-700">Тип:</span>
          <span class="ml-2 text-gray-900">{{ file.mimeType }}</span>
        </div>
        <div>
          <span class="font-medium text-gray-700">Загружен:</span>
          <span class="ml-2 text-gray-900">{{
            new Date(file.createdAt).toLocaleString('ru-RU')
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { normalizeFileUrl, generateFileUrl } from '@/utils/fileUtils'

const props = defineProps({
  file: {
    type: Object,
    required: true,
  },
})

const textContent = ref('')
const imageError = ref(false)

// Нормализуем URL файла
const normalizedFileUrl = computed(() => {
  if (props.file.publicUrl) {
    return normalizeFileUrl(props.file.publicUrl)
  } else if (props.file.url) {
    return normalizeFileUrl(props.file.url)
  } else if (props.file.fileName) {
    return generateFileUrl(props.file.fileName)
  }
  return null
})

// Определяем тип файла
const isImage = computed(() => {
  return props.file.mimeType?.startsWith('image/')
})

const isPdf = computed(() => {
  return props.file.mimeType === 'application/pdf'
})

const isText = computed(() => {
  const textTypes = [
    'text/plain',
    'text/html',
    'text/css',
    'text/javascript',
    'application/json',
    'application/xml',
  ]
  return textTypes.includes(props.file.mimeType)
})

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Б'
  const k = 1024
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const handleImageError = () => {
  imageError.value = true
}

const downloadFile = () => {
  if (normalizedFileUrl.value) {
    const link = document.createElement('a')
    link.href = normalizedFileUrl.value
    link.download = props.file.originalName
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

// Загружаем содержимое текстового файла
onMounted(async () => {
  if (isText.value && normalizedFileUrl.value) {
    try {
      const response = await fetch(normalizedFileUrl.value)
      if (response.ok) {
        textContent.value = await response.text()
      }
    } catch (error) {
      console.error('Ошибка загрузки текстового файла:', error)
      textContent.value = 'Ошибка загрузки файла'
    }
  }
})
</script>

<style scoped></style>
