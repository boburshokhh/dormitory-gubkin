<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="max-w-4xl mx-auto py-12 px-4">
      <!-- Заголовок -->
      <div class="text-center mb-12">
        <div
          class="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6"
        >
          <svg
            class="w-10 h-10 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Верификация документа</h1>
        <p class="text-xl text-gray-600">Проверка подлинности документа ГУБКИН</p>
      </div>

      <!-- Результат верификации -->
      <div v-if="verificationResult" class="bg-white rounded-2xl shadow-xl p-8">
        <!-- Успешная верификация -->
        <div v-if="verificationResult.valid" class="text-center">
          <div
            class="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"
          >
            <svg
              class="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h2 class="text-2xl font-bold text-green-600 mb-4">✅ Документ подлинный</h2>

          <div class="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <h3 class="font-semibold text-green-800 mb-4">Информация о документе:</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div>
                <p class="text-sm text-green-600 font-medium">Студент:</p>
                <p class="font-semibold text-green-800">
                  {{ verificationResult.document.student.fullName }}
                </p>
              </div>
              <div>
                <p class="text-sm text-green-600 font-medium">Группа:</p>
                <p class="font-semibold text-green-800">
                  {{ verificationResult.document.student.group || 'Не указана' }}
                </p>
              </div>
              <div>
                <p class="text-sm text-green-600 font-medium">Факультет:</p>
                <p class="font-semibold text-green-800">
                  {{ verificationResult.document.student.faculty || 'Не указан' }}
                </p>
              </div>
              <div>
                <p class="text-sm text-green-600 font-medium">Дата создания:</p>
                <p class="font-semibold text-green-800">
                  {{ formatDate(verificationResult.document.generatedAt) }}
                </p>
              </div>
              <div>
                <p class="text-sm text-green-600 font-medium">Размер файла:</p>
                <p class="font-semibold text-green-800">
                  {{ formatFileSize(verificationResult.document.fileSize) }}
                </p>
              </div>
              <div>
                <p class="text-sm text-green-600 font-medium">Документ создал:</p>
                <p class="font-semibold text-green-800">
                  {{ verificationResult.document.generatedBy.fullName || 'Администратор' }}
                </p>
              </div>
            </div>

            <!-- ID документа для справки -->
            <div class="mt-4 p-3 bg-green-100 rounded-lg">
              <p class="text-xs text-green-600 font-medium">ID документа:</p>
              <p class="text-sm font-mono text-green-800 break-all">
                {{ verificationResult.documentId }}
              </p>
            </div>
          </div>

          <!-- Кнопка скачивания документа -->
          <div class="mb-6">
            <a
              :href="verificationResult.document.documentUrl"
              target="_blank"
              class="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Скачать документ
            </a>
          </div>
        </div>

        <!-- Ошибка верификации -->
        <div v-else class="text-center">
          <div
            class="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6"
          >
            <svg
              class="w-10 h-10 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>

          <h2 class="text-2xl font-bold text-red-600 mb-4">❌ {{ verificationResult.error }}</h2>

          <div class="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
            <p class="text-red-700 text-center">
              {{ verificationResult.message }}
            </p>
          </div>
        </div>

        <!-- Кнопка новой проверки -->
        <div class="text-center">
          <button
            @click="resetVerification"
            class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Проверить другой документ
          </button>
        </div>
      </div>

      <!-- Форма ввода ID документа -->
      <div v-else class="bg-white rounded-2xl shadow-xl p-8">
        <div class="text-center mb-8">
          <div
            class="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4"
          >
            <svg
              class="w-8 h-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Введите ID документа</h2>
          <p class="text-gray-600">Отсканируйте QR-код или введите ID документа вручную</p>
        </div>

        <form @submit.prevent="verifyDocument" class="space-y-6">
          <div>
            <label for="documentId" class="block text-sm font-medium text-gray-700 mb-2">
              ID документа
            </label>
            <input
              id="documentId"
              v-model="documentId"
              type="text"
              placeholder="Например: 3175c3d6-b547-487d-8f2e-6fca4f8484d7 или DOC-1755696532057-3175c3d6-b547-487d-8f2e-6fca4f8484d7"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              :class="{ 'border-red-500': error }"
              required
            />
            <p v-if="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <svg
              v-if="isLoading"
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {{ isLoading ? 'Проверка...' : 'Проверить документ' }}
          </button>
        </form>

        <!-- Инструкции -->
        <div class="mt-8 p-6 bg-gray-50 rounded-xl">
          <h3 class="font-semibold text-gray-900 mb-3">📱 Как проверить документ:</h3>
          <ol class="list-decimal list-inside space-y-2 text-sm text-gray-600">
            <li>Отсканируйте QR-код на документе камерой телефона</li>
            <li>Или введите ID документа вручную в поле выше (поддерживается оба формата)</li>
            <li>Нажмите кнопку "Проверить документ"</li>
            <li>Получите результат проверки подлинности</li>
          </ol>

          <div class="mt-4 p-3 bg-gray-100 rounded-lg">
            <h4 class="font-medium text-gray-800 mb-2">💡 Форматы ID документа:</h4>
            <ul class="text-xs text-gray-600 space-y-1">
              <li><strong>Новый формат:</strong> 3175c3d6-b547-487d-8f2e-6fca4f8484d7</li>
              <li>
                <strong>Старый формат:</strong>
                DOC-1755696532057-3175c3d6-b547-487d-8f2e-6fca4f8484d7
              </li>
            </ul>
          </div>

          <div class="mt-4 p-4 bg-blue-50 rounded-lg">
            <h4 class="font-medium text-blue-800 mb-2">🔒 Безопасность:</h4>
            <p class="text-sm text-blue-700">
              Все попытки верификации документов логируются в целях безопасности. Данная система
              позволяет убедиться в подлинности документов без необходимости регистрации.
            </p>
          </div>
        </div>
      </div>

      <!-- Информация о системе -->
      <div class="mt-8 text-center">
        <p class="text-sm text-gray-500">
          © 2025 Российский государственный университет нефти и газа (НИУ) имени И.М. Губкина
        </p>
        <p class="text-xs text-gray-400 mt-2">Система верификации документов | Версия 1.0</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const documentId = ref('')
const verificationResult = ref(null)
const isLoading = ref(false)
const error = ref('')

// Проверяем, есть ли ID документа в URL
onMounted(() => {
  if (route.params.documentId) {
    documentId.value = route.params.documentId
    verifyDocument()
  }
})

// Функция для извлечения реального UUID документа из любого формата
const extractDocumentUUID = (input) => {
  const trimmed = input.trim()

  // Если это уже UUID формат
  const uuidPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i
  if (uuidPattern.test(trimmed)) {
    return trimmed
  }

  // Если это старый формат DOC-timestamp-uuid, извлекаем UUID
  const docPattern = /^DOC-\d+-([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i
  const match = trimmed.match(docPattern)
  if (match) {
    return match[1]
  }

  // Если ничего не подошло, возвращаем как есть (для обработки ошибки в API)
  return trimmed
}

const verifyDocument = async () => {
  if (!documentId.value.trim()) {
    error.value = 'Введите ID документа'
    return
  }

  isLoading.value = true
  error.value = ''

  try {
    // Извлекаем реальный UUID документа
    const realDocumentId = extractDocumentUUID(documentId.value)

    console.log('🔍 Исходный ID:', documentId.value.trim())
    console.log('🎯 Извлеченный UUID:', realDocumentId)

    // Определяем API URL в зависимости от среды
    const apiUrl =
      window.location.hostname === 'localhost'
        ? 'http://localhost:3000/api'
        : 'https://api.dormitory.gubkin.uz/api'
    // Добавляем timestamp для избежания кэширования
    const timestamp = Date.now()
    const url = `${apiUrl}/documents/verify/${encodeURIComponent(realDocumentId)}?_t=${timestamp}`

    console.log('🔍 Отправляем запрос на верификацию:', url)

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const result = await response.json()
    console.log('📋 Результат верификации:', result)

    if (response.ok) {
      verificationResult.value = result
    } else {
      verificationResult.value = {
        valid: false,
        error: result.error || 'Ошибка верификации',
        message: result.message || 'Не удалось проверить документ',
      }
    }
  } catch (err) {
    console.error('❌ Ошибка верификации:', err)
    verificationResult.value = {
      valid: false,
      error: 'Ошибка сети',
      message: 'Не удалось подключиться к серверу верификации',
    }
  } finally {
    isLoading.value = false
  }
}

const resetVerification = () => {
  verificationResult.value = null
  documentId.value = ''
  error.value = ''
}

const formatDate = (dateString) => {
  if (!dateString) return 'Не указана'

  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatFileSize = (bytes) => {
  if (!bytes) return 'Неизвестно'

  if (bytes < 1024) return bytes + ' байт'
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' КБ'
  return Math.round(bytes / (1024 * 1024)) + ' МБ'
}
</script>

<style scoped>
/* Дополнительные стили для анимации */
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
