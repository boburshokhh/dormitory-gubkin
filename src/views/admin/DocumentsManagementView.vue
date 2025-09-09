<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <!-- Заголовок -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Управление документами</h1>
        <p class="text-gray-600">
          Просмотр и управление всеми сгенерированными документами студентов
        </p>
      </div>

      <!-- Фильтры и поиск -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Поиск по ФИО -->
          <div>
            <label for="search" class="block text-sm font-medium text-gray-700 mb-2">
              Поиск по ФИО студента
            </label>
            <input
              id="search"
              v-model="searchQuery"
              type="text"
              placeholder="Введите ФИО студента..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              @input="filterDocuments"
            />
          </div>

          <!-- Фильтр по статусу -->
          <div>
            <label for="statusFilter" class="block text-sm font-medium text-gray-700 mb-2">
              Статус документа
            </label>
            <select
              id="statusFilter"
              v-model="statusFilter"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              @change="filterDocuments"
            >
              <option value="">Все статусы</option>
              <option value="valid">Действительный</option>
              <option value="expired">Истекший</option>
              <option value="revoked">Отозванный</option>
              <option value="pending">В ожидании</option>
            </select>
          </div>

          <!-- Фильтр по типу документа -->
          <div>
            <label for="typeFilter" class="block text-sm font-medium text-gray-700 mb-2">
              Тип документа
            </label>
            <select
              id="typeFilter"
              v-model="typeFilter"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              @change="filterDocuments"
            >
              <option value="">Все типы</option>
              <option value="dormitory_direction">Направление в общежитие</option>
              <option value="application_form">Форма заявки</option>
              <option value="medical_certificate">Медицинская справка</option>
              <option value="other">Другие</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Список документов -->
      <div v-if="isLoading" class="bg-white rounded-lg shadow-md p-6">
        <div class="space-y-4">
          <div v-for="i in 5" :key="i" class="animate-pulse flex items-center space-x-4">
            <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
            <div class="flex-1 space-y-2">
              <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              <div class="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="bg-white rounded-lg shadow-md">
        <!-- Подсказка о горизонтальной прокрутке -->
        <div class="px-4 py-2 bg-gray-50 border-b border-gray-200">
          <p class="text-xs text-gray-600 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
            Используйте горизонтальную прокрутку для просмотра всех колонок
          </p>
        </div>
        <div
          class="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
        >
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48"
                >
                  Студент
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-64"
                >
                  Документ
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32"
                >
                  Статус
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40"
                >
                  Дата
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24"
                >
                  Размер
                </th>
                <th
                  class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48 sticky right-0 bg-gray-50 z-10 shadow-[-2px_0_4px_rgba(0,0,0,0.1)]"
                >
                  Действия
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="document in filteredDocuments" :key="document.id" class="hover:bg-gray-50">
                <td class="px-4 py-3 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-8 w-8">
                      <div
                        class="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center"
                      >
                        <span class="text-xs font-medium text-blue-800">
                          {{ getInitials(document) }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-3 min-w-0 flex-1">
                      <div class="text-sm font-medium text-gray-900 truncate">
                        {{ document.last_name }} {{ document.first_name }}
                        {{ document.middle_name }}
                      </div>
                      <div class="text-xs text-gray-500 truncate">
                        ID: {{ document.student_id }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <div class="flex items-center">
                    <svg class="w-6 h-6 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <div class="min-w-0 flex-1">
                      <div class="text-sm font-medium text-gray-900 truncate">
                        {{ getDocumentTypeText(document.document_type) }}
                      </div>
                      <div class="text-xs text-gray-500 truncate">{{ document.file_name }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <span
                    class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                    :class="getStatusClass(document.status)"
                  >
                    {{ getStatusText(document.status) }}
                  </span>
                </td>
                <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {{ formatDate(document.created_at) }}
                </td>
                <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {{ formatFileSize(document.file_size) }}
                </td>
                <td
                  class="px-4 py-3 whitespace-nowrap text-sm font-medium sticky right-0 bg-white z-10 shadow-[-2px_0_4px_rgba(0,0,0,0.1)]"
                >
                  <div class="flex space-x-1">
                    <button
                      @click="downloadDocument(document)"
                      :disabled="downloadingDocuments.has(document.id)"
                      class="inline-flex items-center px-2 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Скачать документ"
                    >
                      <svg
                        v-if="downloadingDocuments.has(document.id)"
                        class="animate-spin w-4 h-4 mr-1"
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
                        />
                        <path
                          class="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <svg
                        v-else
                        class="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      {{ downloadingDocuments.has(document.id) ? '...' : 'Скачать' }}
                    </button>
                    <button
                      @click="previewDocument(document)"
                      class="inline-flex items-center px-2 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded transition-colors duration-200"
                      title="Предварительный просмотр"
                    >
                      <svg
                        class="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      Просмотр
                    </button>
                    <button
                      @click="viewDocument(document)"
                      class="inline-flex items-center px-2 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded transition-colors duration-200"
                      title="Открыть в новой вкладке"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </button>
                    <button
                      @click="deleteDocument(document.id)"
                      :disabled="deletingDocuments.has(document.id)"
                      class="inline-flex items-center px-2 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      :title="
                        deletingDocuments.has(document.id) ? 'Удаление...' : 'Удалить документ'
                      "
                    >
                      <svg
                        v-if="deletingDocuments.has(document.id)"
                        class="animate-spin w-4 h-4"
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
                        />
                        <path
                          class="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <svg
                        v-else
                        class="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Пустое состояние -->
        <div v-if="filteredDocuments.length === 0 && !isLoading" class="text-center py-12">
          <svg
            class="mx-auto h-12 w-12 text-gray-400 mb-4"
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
          <h3 class="text-lg font-medium text-gray-900 mb-2">Документы не найдены</h3>
          <p class="text-gray-500">
            {{
              searchQuery || statusFilter || typeFilter
                ? 'Попробуйте изменить критерии поиска'
                : 'Нет документов в системе'
            }}
          </p>
        </div>
      </div>

      <!-- Статистика -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <svg
                class="h-8 w-8 text-blue-600"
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
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Всего документов</dt>
                <dd class="text-lg font-medium text-gray-900">{{ documents.length }}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <svg
                class="h-8 w-8 text-green-600"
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
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Действительных</dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ validDocumentsCount }}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <svg
                class="h-8 w-8 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Истекших</dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ expiredDocumentsCount }}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <svg
                class="h-8 w-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                />
              </svg>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Общий размер</dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ formatFileSize(totalSize) }}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно для предварительного просмотра документа -->
    <div
      v-if="showPreviewModal"
      class="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <!-- Стеклянный фон с эффектом размытия -->
      <div
        class="fixed inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300"
        @click="closePreview"
      />

      <!-- Контент модального окна -->
      <div class="flex items-center justify-center min-h-screen p-4">
        <div
          class="relative bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-7xl h-[90vh] transition-all duration-300 transform border border-white/20"
        >
          <!-- Заголовок -->
          <div class="flex items-center justify-between p-6 border-b border-gray-200/50">
            <div>
              <h3 class="text-xl font-semibold text-gray-900">
                Предварительный просмотр документа
              </h3>
              <p class="text-sm text-gray-600 mt-1" v-if="selectedDocument">
                {{ selectedDocument.last_name }} {{ selectedDocument.first_name }}
                {{ selectedDocument.middle_name }} -
                {{ getDocumentTypeText(selectedDocument.document_type) }}
              </p>
            </div>
            <div class="flex items-center space-x-2">
              <button
                @click="downloadDocument(selectedDocument)"
                class="inline-flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                title="Скачать документ"
              >
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Скачать
              </button>
              <button
                @click="viewDocument(selectedDocument)"
                class="inline-flex items-center px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                title="Открыть в новой вкладке"
              >
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Новая вкладка
              </button>
              <button
                @click="closePreview"
                class="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          <!-- Просмотр документа -->
          <div class="flex-1 p-6 overflow-hidden" style="height: calc(90vh - 140px)">
            <div v-if="isLoadingPreview" class="flex items-center justify-center h-full">
              <div class="text-center">
                <div
                  class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
                ></div>
                <p class="text-gray-600">Загрузка документа...</p>
              </div>
            </div>
            <div v-else-if="previewError" class="flex items-center justify-center h-full">
              <div class="text-center">
                <svg
                  class="mx-auto h-12 w-12 text-red-400 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
                <h3 class="text-lg font-medium text-gray-900 mb-2">Ошибка загрузки</h3>
                <p class="text-gray-600 mb-4">{{ previewError }}</p>
                <button
                  @click="retryPreview"
                  class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  Попробовать снова
                </button>
              </div>
            </div>
            <div v-else class="h-full w-full relative">
              <iframe
                :src="documentPreviewUrl"
                class="w-full h-full border-0 rounded-lg"
                title="Предварительный просмотр документа"
                style="min-height: 500px"
                @load="isLoadingPreview = false"
              ></iframe>
              <div
                v-if="isLoadingPreview"
                class="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center"
              >
                <div class="text-center">
                  <div
                    class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"
                  ></div>
                  <p class="text-sm text-gray-600">Загрузка документа...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { documentsAPI } from '@/services/documentsService'

// Реактивные данные
const searchQuery = ref('')
const statusFilter = ref('')
const typeFilter = ref('')
const documents = ref([])
const isLoading = ref(false)

// Состояние для предварительного просмотра
const showPreviewModal = ref(false)
const selectedDocument = ref(null)
const isLoadingPreview = ref(false)
const previewError = ref('')
const documentPreviewUrl = ref('')

// Состояние для кнопок действий
const downloadingDocuments = ref(new Set())
const deletingDocuments = ref(new Set())

// Фильтрация документов
const filteredDocuments = computed(() => {
  let filtered = documents.value

  // Фильтр по поиску (ФИО)
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter((doc) => {
      const fullName =
        `${doc.last_name || ''} ${doc.first_name || ''} ${doc.middle_name || ''}`.toLowerCase()
      return fullName.includes(query)
    })
  }

  // Фильтр по статусу
  if (statusFilter.value) {
    filtered = filtered.filter((doc) => doc.status === statusFilter.value)
  }

  // Фильтр по типу документа
  if (typeFilter.value) {
    filtered = filtered.filter((doc) => doc.document_type === typeFilter.value)
  }

  return filtered
})

// Статистика
const validDocumentsCount = computed(() => {
  return documents.value.filter((doc) => doc.status === 'valid').length
})

const expiredDocumentsCount = computed(() => {
  return documents.value.filter((doc) => doc.status === 'expired').length
})

const totalSize = computed(() => {
  return documents.value.reduce((sum, doc) => sum + (parseInt(doc.file_size) || 0), 0)
})

// Методы
const loadDocuments = async () => {
  isLoading.value = true
  try {
    // Загружаем все документы с информацией о студентах
    const response = await documentsAPI.getAllDocuments()
    documents.value = response.documents || []
  } catch (error) {
    console.error('Ошибка загрузки документов:', error)
    documents.value = []
  } finally {
    isLoading.value = false
  }
}

const filterDocuments = () => {
  // Фильтрация выполняется через computed свойство filteredDocuments
}

const getInitials = (document) => {
  const first = document.first_name?.[0] || ''
  const last = document.last_name?.[0] || ''
  return (first + last).toUpperCase()
}

const getStatusText = (status) => {
  const statusTexts = {
    valid: 'Действительный',
    expired: 'Истекший',
    revoked: 'Отозванный',
    pending: 'В ожидании',
  }
  return statusTexts[status] || status
}

const getStatusClass = (status) => {
  const classes = {
    valid: 'bg-green-100 text-green-800',
    expired: 'bg-yellow-100 text-yellow-800',
    revoked: 'bg-red-100 text-red-800',
    pending: 'bg-blue-100 text-blue-800',
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getDocumentTypeText = (documentType) => {
  const types = {
    dormitory_direction: 'Направление в общежитие',
    application_form: 'Форма заявки',
    medical_certificate: 'Медицинская справка',
    other: 'Другой документ',
  }
  return types[documentType] || documentType
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Б'
  const k = 1024
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const downloadDocument = async (document) => {
  try {
    downloadingDocuments.value.add(document.id)

    const downloadUrl = `https://files.dormitory.gubkin.uz/upload/${document.file_path}`

    // Формируем имя файла с ФИО студента
    const studentName =
      `${document.last_name || ''} ${document.first_name || ''} ${document.middle_name || ''}`.trim()
    const documentType = getDocumentTypeText(document.document_type)
    const fileName = `${studentName} - ${documentType}.pdf`

    await documentsAPI.downloadDocument(downloadUrl, fileName)
  } catch (error) {
    console.error('Ошибка скачивания документа:', error)
    alert(`Ошибка при скачивании документа: ${error.message || 'Неизвестная ошибка'}`)
  } finally {
    downloadingDocuments.value.delete(document.id)
  }
}

// Предварительный просмотр документа в модальном окне
const previewDocument = async (document) => {
  try {
    selectedDocument.value = document
    showPreviewModal.value = true
    isLoadingPreview.value = true
    previewError.value = ''

    // Генерируем URL для предварительного просмотра
    const downloadUrl = `https://files.dormitory.gubkin.uz/upload/${document.file_path}`

    // Для PDF файлов используем встроенный просмотрщик браузера
    if (
      document.mime_type === 'application/pdf' ||
      document.file_name?.toLowerCase().endsWith('.pdf')
    ) {
      documentPreviewUrl.value = downloadUrl
    } else {
      throw new Error('Предварительный просмотр поддерживается только для PDF файлов')
    }

    isLoadingPreview.value = false
  } catch (error) {
    console.error('Ошибка предварительного просмотра:', error)
    previewError.value = error.message || 'Не удалось загрузить документ для просмотра'
    isLoadingPreview.value = false
  }
}

// Закрытие модального окна предварительного просмотра
const closePreview = () => {
  showPreviewModal.value = false
  selectedDocument.value = null
  documentPreviewUrl.value = ''
  previewError.value = ''
  isLoadingPreview.value = false
}

// Обработка клавиши Escape для закрытия модального окна
const handleKeydown = (event) => {
  if (event.key === 'Escape' && showPreviewModal.value) {
    closePreview()
  }
}

// Добавляем и удаляем обработчик событий клавиатуры
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

// Повторная попытка загрузки для предварительного просмотра
const retryPreview = () => {
  if (selectedDocument.value) {
    previewDocument(selectedDocument.value)
  }
}

const viewDocument = (document) => {
  const downloadUrl = `https://files.dormitory.gubkin.uz/upload/${document.file_path}`

  // Открываем документ в новой вкладке для просмотра
  const newWindow = window.open('', '_blank')
  if (newWindow) {
    newWindow.document.write(`
      <html>
        <head>
          <title>Просмотр документа - ${document.last_name} ${document.first_name}</title>
          <style>
            body { margin: 0; padding: 0; height: 100vh; }
            iframe { width: 100%; height: 100%; border: none; }
          </style>
        </head>
        <body>
          <iframe src="${downloadUrl}" type="application/pdf"></iframe>
        </body>
      </html>
    `)
    newWindow.document.close()
  } else {
    // Fallback: открываем в новой вкладке напрямую
    window.open(downloadUrl, '_blank')
  }
}

const deleteDocument = async (documentId) => {
  if (!confirm('Вы уверены, что хотите удалить этот документ?')) {
    return
  }

  try {
    deletingDocuments.value.add(documentId)

    await documentsAPI.deleteDocument(documentId)

    // Обновляем список документов
    await loadDocuments()

    alert('Документ успешно удален')
  } catch (error) {
    console.error('Ошибка удаления документа:', error)
    alert(`Ошибка при удалении документа: ${error.message || 'Неизвестная ошибка'}`)
  } finally {
    deletingDocuments.value.delete(documentId)
  }
}

// Инициализация
onMounted(() => {
  loadDocuments()
})
</script>
