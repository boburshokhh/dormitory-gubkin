<template>
  <div class="file-manager">
    <!-- Информация о лимитах -->
    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <div class="flex items-start">
        <i class="fas fa-info-circle text-blue-500 mt-0.5 mr-3"></i>
        <div>
          <h4 class="text-sm font-medium text-blue-900 mb-1">Правила загрузки файлов</h4>
          <ul class="text-sm text-blue-700 space-y-1">
            <li>• Можно загрузить только один паспорт и одно фото 3x4</li>
            <li>• Для загрузки нового файла сначала удалите существующий того же типа</li>
            <li>• Поддерживаемые форматы: PDF, JPG, PNG до 5МБ</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Файл паспорта -->
      <div class="file-section">
        <label class="block text-sm font-medium text-gray-700 mb-3">
          <i class="fas fa-id-card mr-2 text-blue-600"></i>
          Паспорт
        </label>

        <!-- Загруженный файл с сервера -->
        <div v-if="uploadedFiles.passport" class="existing-file mb-3">
          <div class="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-red-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-gray-900">Паспорт (загружен)</p>
                  <p class="text-xs text-gray-500">
                    {{ formatDate(uploadedFiles.passport.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="viewFile(uploadedFiles.passport)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                  title="Просмотреть"
                >
                  <i class="fas fa-eye text-sm"></i>
                </button>
                <button
                  @click="downloadFile(uploadedFiles.passport)"
                  class="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-full transition-colors"
                  title="Скачать"
                >
                  <i class="fas fa-download text-sm"></i>
                </button>
                <button
                  @click="deleteFile('passport')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Удалить"
                >
                  <i class="fas fa-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Выбранный файл (еще не загружен) -->
        <div v-else-if="pendingFiles.passport" class="pending-file mb-3">
          <div class="border border-blue-300 rounded-lg p-4 bg-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-blue-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-blue-900">{{ pendingFiles.passport.name }}</p>
                  <p class="text-xs text-blue-600">
                    {{ formatFileSize(pendingFiles.passport.size) }} • Готов к загрузке
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="previewFile(pendingFiles.passport)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-full transition-colors"
                  title="Предпросмотр"
                >
                  <i class="fas fa-eye text-sm"></i>
                </button>
                <button
                  @click="removePendingFile('passport')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Убрать"
                >
                  <i class="fas fa-times text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Загрузка нового файла -->
        <SimpleFileUpload
          v-if="!uploadedFiles.passport && !pendingFiles.passport && !isUploadsDisabled"
          v-model="pendingFiles.passport"
          :accept="'application/pdf,.pdf,.jpg,.jpeg,.png'"
          :max-size="5 * 1024 * 1024"
          :upload-title="'Выбрать файл паспорта'"
          :accept-text="'PDF, JPG, PNG до 5МБ'"
          @file-selected="handleFileSelected('passport', $event)"
          @error="handleFileError"
        />

        <!-- Сообщение о существующем файле -->
        <div
          v-else-if="uploadedFiles.passport"
          class="border border-blue-300 rounded-lg p-4 bg-blue-50"
        >
          <div class="flex items-center">
            <i class="fas fa-info-circle text-blue-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-blue-900">Паспорт уже загружен</p>
              <p class="text-xs text-blue-700">
                Удалите существующий файл паспорта для загрузки нового
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Фото 3x4 -->
      <div class="file-section">
        <label class="block text-sm font-medium text-gray-700 mb-3">
          <i class="fas fa-user-circle mr-2 text-blue-600"></i>
          Фото 3x4
        </label>

        <!-- Загруженное фото с сервера -->
        <div v-if="uploadedFiles.photo" class="existing-file mb-3">
          <div class="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="w-12 h-12 rounded-lg overflow-hidden mr-3">
                  <img
                    :src="uploadedFiles.photo.url"
                    alt="Фото 3x4"
                    class="w-full h-full object-cover"
                    @error="handleImageError"
                  />
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">Фото 3x4</p>
                  <p class="text-xs text-gray-500">
                    {{ formatDate(uploadedFiles.photo.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="viewFile(uploadedFiles.photo)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                  title="Просмотреть"
                >
                  <i class="fas fa-eye text-sm"></i>
                </button>
                <button
                  @click="downloadFile(uploadedFiles.photo)"
                  class="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-full transition-colors"
                  title="Скачать"
                >
                  <i class="fas fa-download text-sm"></i>
                </button>
                <button
                  @click="deleteFile('photo')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Удалить"
                >
                  <i class="fas fa-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Выбранное фото (еще не загружено) -->
        <div v-else-if="pendingFiles.photo" class="pending-file mb-3">
          <div class="border border-blue-300 rounded-lg p-4 bg-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="w-12 h-12 rounded-lg overflow-hidden mr-3 border">
                  <img
                    :src="getFilePreviewUrl(pendingFiles.photo)"
                    alt="Фото 3x4"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p class="text-sm font-medium text-blue-900">{{ pendingFiles.photo.name }}</p>
                  <p class="text-xs text-blue-600">
                    {{ formatFileSize(pendingFiles.photo.size) }} • Готово к загрузке
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="previewFile(pendingFiles.photo)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-full transition-colors"
                  title="Предпросмотр"
                >
                  <i class="fas fa-eye text-sm"></i>
                </button>
                <button
                  @click="removePendingFile('photo')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Убрать"
                >
                  <i class="fas fa-times text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Загрузка нового фото -->
        <SimpleFileUpload
          v-if="!uploadedFiles.photo && !pendingFiles.photo && !isUploadsDisabled"
          v-model="pendingFiles.photo"
          :accept="'image/*,.jpg,.jpeg,.png'"
          :max-size="5 * 1024 * 1024"
          :upload-title="'Выбрать фото 3x4'"
          :accept-text="'JPG, PNG до 5МБ'"
          @file-selected="handleFileSelected('photo', $event)"
          @error="handleFileError"
        />

        <!-- Сообщение о существующем файле -->
        <div
          v-else-if="uploadedFiles.photo"
          class="border border-blue-300 rounded-lg p-4 bg-blue-50"
        >
          <div class="flex items-center">
            <i class="fas fa-info-circle text-blue-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-blue-900">Фото 3x4 уже загружено</p>
              <p class="text-xs text-blue-700">Удалите существующее фото для загрузки нового</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Документ социальной защиты -->
      <div class="file-section">
        <label class="block text-sm font-medium text-gray-700 mb-3">
          <i class="fas fa-file-contract mr-2 text-blue-600"></i>
          Документ социальной защиты
        </label>

        <!-- Загруженный файл с сервера -->
        <div v-if="uploadedFiles.social_protection" class="existing-file mb-3">
          <div class="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-red-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-gray-900">
                    Документ социальной защиты (загружен)
                  </p>
                  <p class="text-xs text-gray-500">
                    {{ formatDate(uploadedFiles.social_protection.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="viewFile(uploadedFiles.social_protection)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                  title="Просмотреть"
                >
                  <i class="fas fa-eye text-sm"></i>
                </button>
                <button
                  @click="downloadFile(uploadedFiles.social_protection)"
                  class="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-full transition-colors"
                  title="Скачать"
                >
                  <i class="fas fa-download text-sm"></i>
                </button>
                <button
                  @click="deleteFile('social_protection')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Удалить"
                >
                  <i class="fas fa-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Выбранный файл (еще не загружен) -->
        <div v-else-if="pendingFiles.social_protection" class="pending-file mb-3">
          <div class="border border-blue-300 rounded-lg p-4 bg-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-blue-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-blue-900">
                    {{ pendingFiles.social_protection.name }}
                  </p>
                  <p class="text-xs text-blue-600">
                    {{ formatFileSize(pendingFiles.social_protection.size) }} • Готов к загрузке
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  @click="previewFile(pendingFiles.social_protection)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-full transition-colors"
                  title="Предпросмотр"
                >
                  <i class="fas fa-eye text-sm"></i>
                </button>
                <button
                  @click="removePendingFile('social_protection')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Убрать"
                >
                  <i class="fas fa-times text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Загрузка нового файла -->
        <SimpleFileUpload
          v-if="
            !uploadedFiles.social_protection &&
            !pendingFiles.social_protection &&
            !isUploadsDisabled
          "
          v-model="pendingFiles.social_protection"
          :accept="'application/pdf,.pdf,.jpg,.jpeg,.png'"
          :max-size="5 * 1024 * 1024"
          :upload-title="'Выбрать документ социальной защиты'"
          :accept-text="'PDF, JPG, PNG до 5МБ'"
          @file-selected="handleFileSelected('social_protection', $event)"
          @error="handleFileError"
        />

        <!-- Сообщение о существующем файле -->
        <div
          v-else-if="uploadedFiles.social_protection"
          class="border border-blue-300 rounded-lg p-4 bg-blue-50"
        >
          <div class="flex items-center">
            <i class="fas fa-info-circle text-blue-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-blue-900">
                Документ социальной защиты уже загружен
              </p>
              <p class="text-xs text-blue-700">Удалите существующий документ для загрузки нового</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Кнопка загрузки файлов -->
    <div v-if="hasPendingFiles" class="mt-6">
      <div
        class="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
      >
        <div class="flex items-center">
          <i class="fas fa-exclamation-triangle text-yellow-500 mr-3"></i>
          <div>
            <p class="text-sm font-medium text-yellow-800">Файлы готовы к загрузке</p>
            <p class="text-xs text-yellow-600">
              Нажмите "Загрузить файлы" чтобы сохранить их на сервере
            </p>
          </div>
        </div>
        <button
          @click="uploadPendingFiles"
          :disabled="isUploading || isUploadsDisabled"
          class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <span v-if="isUploading">Загрузка...</span>
          <span v-else-if="isUploadsDisabled">Загрузка недоступна</span>
          <span v-else>Загрузить файлы</span>
        </button>
      </div>
    </div>

    <!-- Статус загрузки -->
    <div v-if="isUploading" class="mt-6">
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div class="flex items-center">
          <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-3"></div>
          <div>
            <p class="text-sm font-medium text-blue-800">Загрузка файлов...</p>
            <p class="text-xs text-blue-600">Пожалуйста, подождите</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Сообщения об ошибках -->
    <div v-if="errors.length > 0" class="mt-6">
      <div class="bg-red-50 border border-red-200 rounded-lg p-4">
        <div class="flex">
          <i class="fas fa-exclamation-triangle text-red-400 mr-3 mt-0.5"></i>
          <div>
            <h3 class="text-sm font-medium text-red-800 mb-2">Ошибки:</h3>
            <ul class="text-sm text-red-700 space-y-1">
              <li v-for="(error, index) in errors" :key="index">• {{ error }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно для просмотра файлов -->
    <FilePreviewModal :show="previewModal.show" :file="previewModal.file" @close="closePreview" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications'
import { filesAPI } from '@/services/api'
import SimpleFileUpload from '@/components/student/SimpleFileUpload.vue'
import FilePreviewModal from '@/components/common/FilePreviewModal.vue'
import { APPLICATIONS_SUBMISSION_DISABLED } from '@/config/featureFlags'
import { normalizeFileUrl, generateFileUrl } from '@/utils/fileUtils'

const notificationsStore = useNotificationStore()

// Emit
const emit = defineEmits(['filesUpdated'])

// Состояние
const uploadedFiles = reactive({
  passport: null,
  photo: null,
  social_protection: null,
})

const pendingFiles = reactive({
  passport: null,
  photo: null,
  social_protection: null,
})

const errors = ref([])
const isLoading = ref(true)
const isUploading = ref(false)

const previewModal = reactive({
  show: false,
  file: null,
})

// Computed
const hasPendingFiles = computed(() => {
  return pendingFiles.passport || pendingFiles.photo || pendingFiles.social_protection
})
const isUploadsDisabled = computed(() => APPLICATIONS_SUBMISSION_DISABLED)

// Методы
const loadUserFiles = async () => {
  try {
    isLoading.value = true
    errors.value = []

    // Загружаем файлы паспорта
    const passportFiles = await filesAPI.getFiles({ fileType: 'passport' })
    if (passportFiles.files && passportFiles.files.length > 0) {
      // Берем файлы со статусом 'active' или 'uploading' (но НЕ 'deleted')
      const validPassportFiles = passportFiles.files.filter((file) =>
        ['active', 'uploading'].includes(file.status),
      )
      if (validPassportFiles.length > 0) {
        uploadedFiles.passport = validPassportFiles[0]
      }
    }

    // Загружаем фото 3x4
    const photoFiles = await filesAPI.getFiles({ fileType: 'photo_3x4' })
    if (photoFiles.files && photoFiles.files.length > 0) {
      // Берем файлы со статусом 'active' или 'uploading' (но НЕ 'deleted')
      const validPhotoFiles = photoFiles.files.filter((file) =>
        ['active', 'uploading'].includes(file.status),
      )
      if (validPhotoFiles.length > 0) {
        uploadedFiles.photo = validPhotoFiles[0]
      }
    }

    // Загружаем документ социальной защиты
    const spFiles = await filesAPI.getFiles({ fileType: 'social_protection' })
    if (spFiles.files && spFiles.files.length > 0) {
      const validSpFiles = spFiles.files.filter((file) =>
        ['active', 'uploading'].includes(file.status),
      )
      if (validSpFiles.length > 0) {
        uploadedFiles.social_protection = validSpFiles[0]
      }
    }

    console.log('🔧 FileManager: Загруженные файлы:', {
      passport: uploadedFiles.passport
        ? `${uploadedFiles.passport.originalName} (${uploadedFiles.passport.status})`
        : 'НЕТ',
      photo: uploadedFiles.photo
        ? `${uploadedFiles.photo.originalName} (${uploadedFiles.photo.status})`
        : 'НЕТ',
      social_protection: uploadedFiles.social_protection
        ? `${uploadedFiles.social_protection.originalName} (${uploadedFiles.social_protection.status})`
        : 'НЕТ',
    })

    console.log('🔧 FileManager: Состояние uploadedFiles:', {
      passport: !!uploadedFiles.passport,
      photo: !!uploadedFiles.photo,
    })
  } catch (error) {
    console.error('Ошибка загрузки файлов:', error)
    errors.value.push('Не удалось загрузить существующие файлы')
  } finally {
    isLoading.value = false
  }
}

const handleFileSelected = (fileType, file) => {
  console.log(`Выбран файл ${fileType}:`, file)
  pendingFiles[fileType] = file

  // Уведомляем родительский компонент об изменении
  emit('filesUpdated', {
    type: fileType,
    file: file,
    pending: true,
  })
}

const handleFileError = (errorMessage) => {
  errors.value.push(errorMessage)
}

const removePendingFile = (fileType) => {
  pendingFiles[fileType] = null

  // Уведомляем родительский компонент об удалении
  emit('filesUpdated', {
    type: fileType,
    file: null,
    pending: true,
  })
}

const getFilePreviewUrl = (file) => {
  if (file && file instanceof File) {
    return URL.createObjectURL(file)
  }
  return ''
}

const previewFile = (file) => {
  if (file instanceof File) {
    previewModal.file = {
      originalName: file.name,
      fileSize: file.size,
      mimeType: file.type,
      publicUrl: URL.createObjectURL(file),
    }
  } else {
    previewModal.file = file
  }
  previewModal.show = true
}

const deleteFile = async (fileType) => {
  if (!uploadedFiles[fileType]) return

  const labels = {
    passport: 'файл паспорта',
    photo: 'фото 3x4',
    social_protection: 'документ социальной защиты',
  }
  const confirmDelete = confirm(`Вы уверены, что хотите удалить ${labels[fileType] || 'файл'}?`)

  if (!confirmDelete) return

  try {
    await filesAPI.deleteFile(uploadedFiles[fileType].id)

    // Очищаем состояние
    uploadedFiles[fileType] = null

    // Также очищаем pending файл, если он есть
    if (pendingFiles[fileType]) {
      pendingFiles[fileType] = null
    }

    notificationsStore.addNotification({
      type: 'success',
      title: 'Файл удален',
      message: `${labels[fileType] || 'Файл'} успешно удален`,
    })

    // Уведомляем родительский компонент об удалении
    emit('filesUpdated', {
      type: fileType,
      file: null,
      pending: false,
    })
  } catch (error) {
    console.error(`Ошибка удаления ${fileType}:`, error)
    notificationsStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: `Не удалось удалить ${fileType === 'passport' ? 'паспорт' : 'фото'}`,
    })
  }
}

const viewFile = (file) => {
  // Подготавливаем файл для просмотра с нормализованным URL
  const fileForPreview = {
    ...file,
    publicUrl: file.url
      ? normalizeFileUrl(file.url)
      : file.fileName
        ? generateFileUrl(file.fileName)
        : null,
  }

  previewModal.file = fileForPreview
  previewModal.show = true
}

const downloadFile = async (file) => {
  try {
    // Используем нормализованный URL для прямого скачивания
    let fileUrl
    if (file.url) {
      fileUrl = normalizeFileUrl(file.url)
    } else if (file.fileName) {
      fileUrl = generateFileUrl(file.fileName)
    } else {
      throw new Error('Не удалось получить URL файла')
    }

    console.log('🔗 URL для скачивания:', fileUrl)

    // Проверяем, что URL использует внешний домен
    if (!fileUrl.includes('files.dormitory.gubkin.uz') && !fileUrl.includes('45.138.159.79')) {
      throw new Error('URL не использует внешний домен')
    }

    const link = document.createElement('a')
    link.href = fileUrl
    link.download = file.originalName || 'file'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    console.log('✅ Файл успешно скачан через внешний домен')
  } catch (error) {
    console.error('Ошибка скачивания файла:', error)

    // Fallback: попробуем через временную ссылку
    try {
      console.log('🔄 Пробуем скачать через временную ссылку...')
      const tempLinkResponse = await filesAPI.generateTempLink(file.id, 1) // 1 час
      const tempLink = tempLinkResponse.data.tempLink

      // Скачиваем файл по временной ссылке
      const blob = await filesAPI.downloadFileByTempLink(tempLink.token)

      // Создаем ссылку для скачивания
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = file.originalName || 'file'
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      console.log('✅ Файл успешно скачан через временную ссылку')
    } catch (fallbackError) {
      console.error('Ошибка скачивания через временную ссылку:', fallbackError)
      notificationsStore.addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось скачать файл',
      })
    }
  }
}

const closePreview = () => {
  previewModal.show = false
}

// Метод для загрузки всех ожидающих файлов
const uploadPendingFiles = async () => {
  if (!hasPendingFiles.value) {
    return { success: true, uploadedFiles: [] }
  }

  try {
    isUploading.value = true
    errors.value = []
    const uploadResults = []

    // Загружаем паспорт
    if (pendingFiles.passport) {
      try {
        const formData = new FormData()
        formData.append('files', pendingFiles.passport)
        formData.append('fileType', 'passport')

        const result = await filesAPI.uploadFile(formData)

        if (result.success && result.data.uploaded.length > 0) {
          const uploadedFile = result.data.uploaded[0]
          uploadedFiles.passport = uploadedFile
          uploadResults.push({ type: 'passport', file: uploadedFile })
          pendingFiles.passport = null

          notificationsStore.addNotification({
            type: 'success',
            title: 'Паспорт загружен',
            message: 'Файл паспорта успешно загружен',
          })
        }
      } catch (error) {
        console.error('Ошибка загрузки паспорта:', error)
        errors.value.push('Ошибка загрузки паспорта')

        notificationsStore.addNotification({
          type: 'error',
          title: 'Ошибка',
          message: 'Не удалось загрузить паспорт',
        })
      }
    }

    // Загружаем фото
    if (pendingFiles.photo) {
      try {
        const formData = new FormData()
        formData.append('files', pendingFiles.photo)
        formData.append('fileType', 'photo_3x4')

        const result = await filesAPI.uploadFile(formData)

        if (result.success && result.data.uploaded.length > 0) {
          const uploadedFile = result.data.uploaded[0]
          uploadedFiles.photo = uploadedFile
          uploadResults.push({ type: 'photo', file: uploadedFile })
          pendingFiles.photo = null

          notificationsStore.addNotification({
            type: 'success',
            title: 'Фото загружено',
            message: 'Фото 3x4 успешно загружено',
          })
        }
      } catch (error) {
        console.error('Ошибка загрузки фото:', error)
        errors.value.push('Ошибка загрузки фото')

        notificationsStore.addNotification({
          type: 'error',
          title: 'Ошибка',
          message: 'Не удалось загрузить фото 3x4',
        })
      }
    }

    // Загружаем документ социальной защиты
    if (pendingFiles.social_protection) {
      try {
        const formData = new FormData()
        formData.append('files', pendingFiles.social_protection)
        formData.append('fileType', 'social_protection')

        const result = await filesAPI.uploadFile(formData)

        if (result.success && result.data.uploaded.length > 0) {
          const uploadedFile = result.data.uploaded[0]
          uploadedFiles.social_protection = uploadedFile
          uploadResults.push({ type: 'social_protection', file: uploadedFile })
          pendingFiles.social_protection = null

          notificationsStore.addNotification({
            type: 'success',
            title: 'Документ загружен',
            message: 'Документ социальной защиты успешно загружен',
          })
        }
      } catch (error) {
        console.error('Ошибка загрузки документа социальной защиты:', error)
        errors.value.push('Ошибка загрузки документа социальной защиты')

        notificationsStore.addNotification({
          type: 'error',
          title: 'Ошибка',
          message: 'Не удалось загрузить документ социальной защиты',
        })
      }
    }

    // Уведомляем родительский компонент об изменениях
    uploadResults.forEach((result) => {
      emit('filesUpdated', {
        type: result.type,
        file: result.file,
        pending: false,
      })
    })

    return {
      success: errors.value.length === 0,
      uploadedFiles: uploadResults,
      errors: errors.value,
    }
  } catch (error) {
    console.error('Общая ошибка загрузки файлов:', error)
    errors.value.push('Общая ошибка загрузки файлов')

    notificationsStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Общая ошибка загрузки файлов',
    })

    return { success: false, uploadedFiles: [], errors: errors.value }
  } finally {
    isUploading.value = false
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Б'
  const k = 1024
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const handleImageError = (event) => {
  // Скрываем изображение при ошибке загрузки
  event.target.style.display = 'none'
}

// Метод больше не используется, так как мы изменили логику на "один файл одного типа"
// const canUploadMoreFiles = () => {
//   const passportCount = uploadedFiles.passport ? 1 : 0
//   const photoCount = uploadedFiles.photo ? 1 : 0
//   return passportCount + photoCount < 2
// }

// Жизненный цикл
onMounted(() => {
  loadUserFiles()
})

// Экспортируем методы для использования в родительском компоненте
defineExpose({
  loadUserFiles,
  uploadPendingFiles,
  hasPendingFiles,
  uploadedFiles,
  pendingFiles,
})
</script>

<style scoped>
.file-section {
  min-height: 200px;
}

.existing-file {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.file-manager {
  width: 100%;
}
</style>
