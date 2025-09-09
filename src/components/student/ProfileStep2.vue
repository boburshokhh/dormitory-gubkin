<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Паспортные данные и документы</h2>
      <p class="text-gray-600">Введите данные паспорта и выберите необходимые документы</p>
    </div>

    <!-- Паспортные данные -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <!-- Серия паспорта -->
      <div>
        <label for="passport_series" class="block text-sm font-medium text-gray-700 mb-2">
          Серия и номер паспорта *
        </label>
        <input
          id="passport_series"
          v-model="formData.passport_series"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.passport_series }"
          placeholder="Например: AB, AC, AA"
          maxlength="10"
          required
        />
        <p v-if="errors.passport_series" class="mt-1 text-sm text-red-600">
          {{ errors.passport_series }}
        </p>
      </div>

      <!-- ПИНФЛ -->
      <div>
        <label for="passport_pinfl" class="block text-sm font-medium text-gray-700 mb-2">
          ПИНФЛ (14 цифр) *
        </label>
        <input
          id="passport_pinfl"
          v-model="formData.passport_pinfl"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.passport_pinfl }"
          placeholder="12345678901234"
          maxlength="14"
          @input="formatPinfl"
          required
        />
        <p v-if="errors.passport_pinfl" class="mt-1 text-sm text-red-600">
          {{ errors.passport_pinfl }}
        </p>
      </div>
    </div>

    <!-- Выбор документов -->
    <div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Выбор документов</h3>

      <!-- Информация о лимитах -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div class="flex items-start">
          <i class="fas fa-info-circle text-blue-500 mt-0.5 mr-3"></i>
          <div>
            <h4 class="text-sm font-medium text-blue-900 mb-1">Ограничения загрузки файлов</h4>
            <ul class="text-sm text-blue-700 space-y-1">
              <li>
                • Максимум 3 файла: паспорт, фото 3x4 и документ социальной защиты (если применимо)
              </li>
              <li>• Для загрузки нового файла сначала удалите существующий</li>
              <li>• Поддерживаемые форматы: PDF, JPG, PNG до 5МБ</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Паспорт -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2"> Скан паспорта * </label>

        <!-- Показ загруженного файла -->
        <div v-if="uploadedFiles && uploadedFiles.passport" class="mb-3">
          <div class="border border-green-300 rounded-lg p-4 bg-green-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-green-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-green-900">
                    {{ uploadedFiles.passport.originalName || 'Файл паспорта' }}
                  </p>
                  <p class="text-xs text-green-600">
                    {{ formatFileSize(uploadedFiles.passport.fileSize || 0) }} • Загружен
                    {{ formatDate(uploadedFiles.passport.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  v-if="uploadedFiles.passport.id"
                  @click="downloadFile(uploadedFiles.passport.id)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                  title="Скачать"
                >
                  <i class="fas fa-download text-sm"></i>
                </button>
                <button
                  @click="removeUploadedFile('passport')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Удалить"
                >
                  <i class="fas fa-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Показ выбранного файла (новый) -->
        <div v-else-if="selectedFiles && selectedFiles.passport" class="mb-3">
          <div class="border border-blue-300 rounded-lg p-4 bg-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-blue-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-blue-900">{{ selectedFiles.passport.name }}</p>
                  <p class="text-xs text-blue-600">
                    {{ formatFileSize(selectedFiles.passport.size) }} • Готов к загрузке
                  </p>
                </div>
              </div>
              <button
                @click="removeFile('passport')"
                class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                title="Убрать"
              >
                <i class="fas fa-times text-sm"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Загрузчик файла -->
        <SimpleFileUpload
          v-if="
            (!uploadedFiles || !uploadedFiles.passport) &&
            (!selectedFiles || !selectedFiles.passport) &&
            canUploadMoreFiles()
          "
          accept=".pdf,image/*"
          :max-size="5 * 1024 * 1024"
          upload-title="Выбрать скан паспорта"
          accept-text="PDF, JPG, PNG до 5МБ"
          :disabled="!canUploadMoreFiles()"
          @file-selected="handleFileSelected('passport', $event)"
          @error="handleUploadError"
        />

        <!-- Сообщение о лимите файлов -->
        <div
          v-else-if="!canUploadMoreFiles()"
          class="border border-yellow-300 rounded-lg p-4 bg-yellow-50"
        >
          <div class="flex items-center">
            <i class="fas fa-exclamation-triangle text-yellow-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-yellow-900">Достигнут лимит файлов</p>
              <p class="text-xs text-yellow-700">
                Удалите один из существующих файлов для загрузки нового
              </p>
            </div>
          </div>
        </div>

        <p v-if="errors.passport_file" class="mt-1 text-sm text-red-600">
          {{ errors.passport_file }}
        </p>
      </div>

      <!-- Фото 3x4 -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2"> Фото 3x4 * </label>

        <!-- Показ загруженного фото -->
        <div v-if="uploadedFiles && uploadedFiles.photo" class="mb-3">
          <div class="border border-green-300 rounded-lg p-4 bg-green-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="w-12 h-12 rounded-lg overflow-hidden mr-3 border">
                  <img
                    v-if="uploadedFiles.photo.id"
                    :src="getUploadedFilePreviewUrl(uploadedFiles.photo.id)"
                    alt="Фото 3x4"
                    class="w-full h-full object-cover"
                  />
                  <div v-else class="w-full h-full bg-gray-200 flex items-center justify-center">
                    <i class="fas fa-image text-gray-400"></i>
                  </div>
                </div>
                <div>
                  <p class="text-sm font-medium text-green-900">
                    {{ uploadedFiles.photo.originalName || 'Фото 3x4' }}
                  </p>
                  <p class="text-xs text-green-600">
                    {{ formatFileSize(uploadedFiles.photo.fileSize || 0) }} • Загружено
                    {{ formatDate(uploadedFiles.photo.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  v-if="uploadedFiles.photo.id"
                  @click="downloadFile(uploadedFiles.photo.id)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                  title="Скачать"
                >
                  <i class="fas fa-download text-sm"></i>
                </button>
                <button
                  @click="removeUploadedFile('photo')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Удалить"
                >
                  <i class="fas fa-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Показ выбранного фото (новое) -->
        <div v-else-if="selectedFiles && selectedFiles.photo" class="mb-3">
          <div class="border border-blue-300 rounded-lg p-4 bg-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="w-12 h-12 rounded-lg overflow-hidden mr-3 border">
                  <img
                    :src="getFilePreviewUrl(selectedFiles.photo)"
                    alt="Фото 3x4"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p class="text-sm font-medium text-blue-900">{{ selectedFiles.photo.name }}</p>
                  <p class="text-xs text-blue-600">
                    {{ formatFileSize(selectedFiles.photo.size) }} • Готово к загрузке
                  </p>
                </div>
              </div>
              <button
                @click="removeFile('photo')"
                class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                title="Убрать"
              >
                <i class="fas fa-times text-sm"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Загрузчик фото -->
        <SimpleFileUpload
          v-if="
            (!uploadedFiles || !uploadedFiles.photo) &&
            (!selectedFiles || !selectedFiles.photo) &&
            canUploadMoreFiles()
          "
          accept="image/*"
          :max-size="5 * 1024 * 1024"
          upload-title="Выбрать фото 3x4"
          accept-text="JPG, PNG до 5МБ"
          :disabled="!canUploadMoreFiles()"
          @file-selected="handleFileSelected('photo', $event)"
          @error="handleUploadError"
        />

        <!-- Сообщение о лимите файлов -->
        <div
          v-else-if="!canUploadMoreFiles()"
          class="border border-yellow-300 rounded-lg p-4 bg-yellow-50"
        >
          <div class="flex items-center">
            <i class="fas fa-exclamation-triangle text-yellow-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-yellow-900">Достигнут лимит файлов</p>
              <p class="text-xs text-yellow-700">
                Удалите один из существующих файлов для загрузки нового
              </p>
            </div>
          </div>
        </div>

        <p v-if="errors.photo_file" class="mt-1 text-sm text-red-600">
          {{ errors.photo_file }}
        </p>
      </div>

      <!-- Социальная защита -->
      <div>
        <div class="flex items-center mb-4">
          <input
            id="social_protection_checkbox"
            v-model="formData.hasSocialProtection"
            type="checkbox"
            class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            @change="handleSocialProtectionChange"
          />
          <label for="social_protection_checkbox" class="ml-2 text-sm font-medium text-gray-700">
            Социальная защита
          </label>
        </div>

        <!-- Показ загруженного документа социальной защиты -->
        <div v-if="uploadedFiles && uploadedFiles.social_protection" class="mb-3">
          <div class="border border-green-300 rounded-lg p-4 bg-green-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-green-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-green-900">
                    {{
                      uploadedFiles.social_protection.originalName || 'Документ социальной защиты'
                    }}
                  </p>
                  <p class="text-xs text-green-600">
                    {{ formatFileSize(uploadedFiles.social_protection.fileSize || 0) }} • Загружен
                    {{ formatDate(uploadedFiles.social_protection.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex space-x-2">
                <button
                  v-if="uploadedFiles.social_protection.id"
                  @click="downloadFile(uploadedFiles.social_protection.id)"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                  title="Скачать"
                >
                  <i class="fas fa-download text-sm"></i>
                </button>
                <button
                  @click="removeUploadedFile('social_protection')"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                  title="Удалить"
                >
                  <i class="fas fa-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Показ выбранного документа (новый) -->
        <div v-else-if="selectedFiles && selectedFiles.social_protection" class="mb-3">
          <div class="border border-blue-300 rounded-lg p-4 bg-blue-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <i class="fas fa-file-pdf text-blue-500 text-2xl mr-3"></i>
                <div>
                  <p class="text-sm font-medium text-blue-900">
                    {{ selectedFiles.social_protection.name }}
                  </p>
                  <p class="text-xs text-blue-600">
                    {{ formatFileSize(selectedFiles.social_protection.size) }} • Готов к загрузке
                  </p>
                </div>
              </div>
              <button
                @click="removeFile('social_protection')"
                class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                title="Убрать"
              >
                <i class="fas fa-times text-sm"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Загрузчик документа социальной защиты -->
        <SimpleFileUpload
          v-if="
            formData.hasSocialProtection &&
            (!uploadedFiles || !uploadedFiles.social_protection) &&
            (!selectedFiles || !selectedFiles.social_protection) &&
            canUploadMoreFiles()
          "
          accept=".pdf,image/*"
          :max-size="5 * 1024 * 1024"
          upload-title="Выбрать документ социальной защиты"
          accept-text="PDF, JPG, PNG до 5МБ"
          :disabled="!canUploadMoreFiles()"
          @file-selected="handleFileSelected('social_protection', $event)"
          @error="handleUploadError"
        />

        <!-- Сообщение о необходимости загрузки документа -->
        <div
          v-else-if="
            formData.hasSocialProtection &&
            !uploadedFiles?.social_protection &&
            !selectedFiles?.social_protection
          "
          class="border border-orange-300 rounded-lg p-4 bg-orange-50"
        >
          <div class="flex items-center">
            <i class="fas fa-exclamation-circle text-orange-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-orange-900">Требуется документ</p>
              <p class="text-xs text-orange-700">
                Загрузите документ, подтверждающий статус семьи, инвалидность, неполноту родителей
                или низкий доход
              </p>
            </div>
          </div>
        </div>

        <!-- Сообщение о лимите файлов -->
        <div
          v-else-if="formData.hasSocialProtection && !canUploadMoreFiles()"
          class="border border-yellow-300 rounded-lg p-4 bg-yellow-50"
        >
          <div class="flex items-center">
            <i class="fas fa-exclamation-triangle text-yellow-500 mr-3"></i>
            <div>
              <p class="text-sm font-medium text-yellow-900">Достигнут лимит файлов</p>
              <p class="text-xs text-yellow-700">
                Удалите один из существующих файлов для загрузки нового
              </p>
            </div>
          </div>
        </div>

        <p v-if="errors.social_protection_file" class="mt-1 text-sm text-red-600">
          {{ errors.social_protection_file }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, watch, ref, onMounted } from 'vue'
import SimpleFileUpload from './SimpleFileUpload.vue'
import { normalizeFileUrl, generateFileUrl } from '@/utils/fileUtils'

export default {
  name: 'ProfileStep2',
  components: {
    SimpleFileUpload,
  },
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    errors: {
      type: Object,
      default: () => ({}),
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update', 'files-changed', 'uploaded-files-changed'],
  setup(props, { emit }) {
    // Реактивные данные формы
    const formData = reactive({
      passport_series: '',
      passport_pinfl: '',
      hasSocialProtection: false,
      ...props.data,
    })

    // Выбранные файлы
    const selectedFiles = ref({
      passport: null,
      photo: null,
      social_protection: null,
    })

    // Загруженные файлы (с сервера)
    const uploadedFiles = ref({
      passport: null,
      photo: null,
      social_protection: null,
    })

    // Состояние загрузки
    const isLoadingFiles = ref(false)

    // Форматирование ПИНФЛ (только цифры)
    const formatPinfl = (event) => {
      let value = event.target.value.replace(/\D/g, '')
      if (value.length > 14) {
        value = value.substring(0, 14)
      }
      formData.passport_pinfl = value
      event.target.value = value
    }

    // Загрузка файлов пользователя
    const loadUserFiles = async () => {
      try {
        isLoadingFiles.value = true

        // Импортируем API напрямую
        const apiModule = await import('@/services/api')
        const api = apiModule.api || apiModule.default?.api || apiModule.default

        if (!api) {
          throw new Error('API не найден')
        }

        // Загружаем все файлы (паспорт, фото и социальная защита)
        const filesResponse = await api.files.getFiles()
        if (filesResponse.success) {
          const files = filesResponse.data.files

          // Фильтруем файлы по типам
          const passportFile = files.find(
            (file) =>
              file.fileType === 'passport' ||
              (file.originalName && file.originalName.toLowerCase().includes('паспорт')) ||
              (file.originalName && file.originalName.toLowerCase().includes('passport')),
          )

          const photoFile = files.find(
            (file) =>
              file.fileType === 'photo_3x4' ||
              file.fileType === 'photo' ||
              (file.originalName && file.originalName.toLowerCase().includes('фото')) ||
              (file.originalName && file.originalName.toLowerCase().includes('photo')) ||
              (file.originalName && file.originalName.toLowerCase().includes('3x4')),
          )

          const socialProtectionFile = files.find((file) => file.fileType === 'social_protection')

          if (passportFile) {
            uploadedFiles.value.passport = passportFile
          }

          if (photoFile) {
            uploadedFiles.value.photo = photoFile
          }

          if (socialProtectionFile) {
            uploadedFiles.value.social_protection = socialProtectionFile
            formData.hasSocialProtection = true
          }
        }

        // Уведомляем родительский компонент о загруженных файлах
        emit('uploaded-files-changed', uploadedFiles.value)
      } catch (error) {
        console.error('Ошибка загрузки файлов:', error)
      } finally {
        isLoadingFiles.value = false
      }
    }

    // Удаление загруженного файла
    const removeUploadedFile = async (fileType) => {
      try {
        const file = uploadedFiles.value[fileType]
        if (!file) return

        // Запрашиваем подтверждение удаления
        const fileName = file.originalName || 'файл'
        const fileTypeName =
          fileType === 'passport'
            ? 'паспорта'
            : fileType === 'photo'
              ? 'фото 3x4'
              : 'документ социальной защиты'

        const isConfirmed = confirm(
          `Вы действительно хотите удалить файл "${fileName}" (${fileTypeName})?\n\nЭто действие нельзя отменить.`,
        )

        if (!isConfirmed) {
          return
        }

        const apiModule = await import('@/services/api')
        const api = apiModule.api || apiModule.default?.api || apiModule.default

        if (!api) {
          throw new Error('API не найден')
        }

        // Для всех типов файлов используем общий API
        await api.files.deleteFile(file.id)

        uploadedFiles.value[fileType] = null

        // Уведомляем родительский компонент
        emit('files-changed', {
          type: fileType,
          file: null,
          hasFiles: hasAnyFiles(),
        })

        // Уведомляем о изменении загруженных файлов
        emit('uploaded-files-changed', uploadedFiles.value)

        console.log(`Файл "${fileName}" успешно удален`)
      } catch (error) {
        console.error('Ошибка удаления файла:', error)
        alert('Ошибка при удалении файла. Попробуйте еще раз.')
      }
    }

    // Скачивание файла
    const downloadFile = async (fileId) => {
      try {
        // Находим файл в загруженных файлах
        const allFiles = [
          uploadedFiles.value.passport,
          uploadedFiles.value.photo,
          uploadedFiles.value.social_protection,
        ].filter(Boolean)
        const file = allFiles.find((f) => f.id === fileId)

        if (!file) {
          throw new Error('Файл не найден')
        }

        // Используем утилиту fileUtils для получения правильного URL
        let fileUrl
        if (file.url) {
          fileUrl = normalizeFileUrl(file.url)
        } else if (file.fileName) {
          fileUrl = generateFileUrl(file.fileName)
        } else {
          throw new Error('URL файла недоступен')
        }

        console.log('🔗 URL для скачивания:', fileUrl)

        // Скачиваем файл напрямую по URL
        const response = await fetch(fileUrl)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }

        const blob = await response.blob()

        // Создаем ссылку для скачивания
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = file.originalName || 'file'
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        document.body.appendChild(link)
        link.click()
        link.remove()
        window.URL.revokeObjectURL(url)

        console.log('✅ Файл успешно скачан')
      } catch (error) {
        console.error('Ошибка скачивания файла:', error)

        // Fallback: попробуем через API
        try {
          console.log('🔄 Пробуем скачать через API...')
          const apiModule = await import('@/services/api')
          const api = apiModule.api || apiModule.default?.api || apiModule.default

          if (!api) {
            throw new Error('API не найден')
          }

          const response = await api.get(`/files/${fileId}?download=true`, {
            responseType: 'blob',
          })

          // Создаем ссылку для скачивания
          const blob = new Blob([response.data], {
            type: file.mimeType || response.headers['content-type'] || 'application/octet-stream',
          })
          const url = window.URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url

          // Получаем имя файла
          let fileName = file.originalName || 'file'
          const contentDisposition = response.headers['content-disposition']
          if (contentDisposition) {
            const fileNameMatch = contentDisposition.match(/filename="(.+)"/)
            if (fileNameMatch) {
              fileName = decodeURIComponent(fileNameMatch[1])
            }
          }

          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          link.remove()
          window.URL.revokeObjectURL(url)

          console.log('✅ Файл успешно скачан через API')
        } catch (fallbackError) {
          console.error('Ошибка скачивания через API:', fallbackError)
          alert('Ошибка при скачивании файла. Попробуйте еще раз.')
        }
      }
    }

    // Обработчики выбора файлов
    const handleFileSelected = async (fileType, file) => {
      console.log(`Выбран файл ${fileType}:`, file)

      // Для всех типов файлов (включая социальную защиту) просто сохраняем в selectedFiles
      selectedFiles.value[fileType] = file

      // Уведомляем родительский компонент об изменении файлов
      emit('files-changed', {
        type: fileType,
        file: file,
        hasFiles: hasAnyFiles(),
      })
    }

    const removeFile = (fileType) => {
      const file = selectedFiles.value[fileType]
      if (!file) return

      // Запрашиваем подтверждение удаления
      const fileName = file.name || 'файл'
      const fileTypeName =
        fileType === 'passport'
          ? 'паспорта'
          : fileType === 'photo'
            ? 'фото 3x4'
            : 'документ социальной защиты'

      const isConfirmed = confirm(
        `Вы действительно хотите убрать файл "${fileName}" (${fileTypeName})?\n\nФайл еще не был загружен на сервер.`,
      )

      if (!isConfirmed) {
        return
      }

      selectedFiles.value[fileType] = null

      // Уведомляем родительский компонент об изменении файлов
      emit('files-changed', {
        type: fileType,
        file: null,
        hasFiles: hasAnyFiles(),
      })

      console.log(`Выбранный файл "${fileName}" убран`)
    }

    // Обработчик ошибок загрузки
    const handleUploadError = (errorMessage) => {
      console.error('Ошибка выбора файла:', errorMessage)
    }

    // Проверка наличия любых файлов (загруженных или выбранных)
    const hasAnyFiles = () => {
      return (
        uploadedFiles.value.passport ||
        uploadedFiles.value.photo ||
        uploadedFiles.value.social_protection ||
        selectedFiles.value.passport ||
        selectedFiles.value.photo ||
        selectedFiles.value.social_protection
      )
    }

    // Проверка наличия выбранных файлов
    const hasSelectedFiles = () => {
      return (
        selectedFiles.value.passport ||
        selectedFiles.value.photo ||
        selectedFiles.value.social_protection
      )
    }

    // Получение URL для предпросмотра файла
    const getFilePreviewUrl = (file) => {
      if (file && file instanceof File) {
        return URL.createObjectURL(file)
      }
      return ''
    }

    // Получение URL для предпросмотра загруженного файла
    const getUploadedFilePreviewUrl = (fileId) => {
      // Если у нас есть загруженные файлы, используем их URL
      const allFiles = [
        uploadedFiles.value.passport,
        uploadedFiles.value.photo,
        uploadedFiles.value.social_protection,
      ].filter(Boolean)
      const file = allFiles.find((f) => f.id === fileId)

      if (file && file.url) {
        // Нормализуем URL через утилиту fileUtils
        return normalizeFileUrl(file.url)
      }

      // Если у файла есть fileName, генерируем URL через утилиту
      if (file && file.fileName) {
        return generateFileUrl(file.fileName)
      }

      // Fallback на API endpoint (не рекомендуется)
      return `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/files/${fileId}`
    }

    // Форматирование размера файла
    const formatFileSize = (bytes) => {
      if (bytes === 0) return '0 Б'
      const k = 1024
      const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    // Форматирование даты
    const formatDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    // Watchers для обновления данных
    watch(
      () => props.data,
      (newData) => {
        Object.assign(formData, newData)
      },
      { deep: true, immediate: true },
    )

    // Инициализация при монтировании компонента
    onMounted(async () => {
      try {
        await loadUserFiles()
      } catch (error) {
        console.error('Ошибка инициализации компонента:', error)
      }
    })

    // Обработчик изменения чекбокса социальной защиты
    const handleSocialProtectionChange = (event) => {
      const hasSocialProtection = event.target.checked

      // Если отключили социальную защиту, очищаем выбранные файлы
      if (!hasSocialProtection) {
        selectedFiles.value.social_protection = null
      }

      console.log('Статус социальной защиты изменен:', hasSocialProtection)
    }

    // Watcher для эмита изменений данных формы
    watch(
      formData,
      (newData) => {
        // Добавляем информацию о файлах в данные
        const dataWithFiles = {
          ...newData,
          hasPassportFile: !!(uploadedFiles.value.passport || selectedFiles.value.passport),
          hasPhotoFile: !!(uploadedFiles.value.photo || selectedFiles.value.photo),
          hasSocialProtectionFile: !!(
            uploadedFiles.value.social_protection || selectedFiles.value.social_protection
          ),
        }

        emit('update', dataWithFiles)
      },
      { deep: true },
    )

    // Expose методы для родительского компонента
    const getSelectedFiles = () => selectedFiles.value
    const getUploadedFiles = () => uploadedFiles.value
    const clearFiles = () => {
      selectedFiles.value.passport = null
      selectedFiles.value.photo = null
      selectedFiles.value.social_protection = null
    }

    // Функция для проверки возможности загрузки нового файла
    const canUploadMoreFiles = () => {
      const passportCount = uploadedFiles.value.passport ? 1 : 0
      const photoCount = uploadedFiles.value.photo ? 1 : 0
      const socialProtectionCount = uploadedFiles.value.social_protection ? 1 : 0
      const selectedPassportCount = selectedFiles.value.passport ? 1 : 0
      const selectedPhotoCount = selectedFiles.value.photo ? 1 : 0
      const selectedSocialProtectionCount = selectedFiles.value.social_protection ? 1 : 0

      const totalFiles =
        passportCount +
        photoCount +
        socialProtectionCount +
        selectedPassportCount +
        selectedPhotoCount +
        selectedSocialProtectionCount

      return totalFiles < 3 // Максимум 3 файла: паспорт, фото, документ социальной защиты
    }

    return {
      formData,
      selectedFiles,
      uploadedFiles,
      isLoadingFiles,
      formatPinfl,
      handleFileSelected,
      removeFile,
      removeUploadedFile,
      downloadFile,
      handleUploadError,
      hasSelectedFiles,
      hasAnyFiles,
      getFilePreviewUrl,
      getUploadedFilePreviewUrl,
      formatFileSize,
      formatDate,
      getSelectedFiles,
      getUploadedFiles,
      clearFiles,
      canUploadMoreFiles,
      handleSocialProtectionChange,
    }
  },
}
</script>

<style scoped>
/* Кастомные стили для улучшения UX */
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

input:focus,
select:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Анимация для ошибок */
.border-red-500 {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translateX(-2px);
  }
  20%,
  40%,
  60%,
  80% {
    transform: translateX(2px);
  }
}
</style>
