<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <div class="p-6">
      <!-- Заголовок -->
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-lg font-semibold text-gray-900 flex items-center">
          <svg
            class="w-5 h-5 mr-2 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          Статус профиля
        </h3>
        <div
          :class="[
            profileStatus.isComplete
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800',
            'px-3 py-1 rounded-full text-xs font-medium',
          ]"
        >
          {{ profileStatus.isComplete ? 'Заполнен' : 'Не заполнен' }}
        </div>
      </div>

      <!-- Прогресс-бар -->
      <div class="mb-6">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm font-medium text-gray-700">Заполнение профиля</span>
          <span class="text-sm text-gray-500">{{ profileStatus.completionPercentage }}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3">
          <div
            :class="[
              profileStatus.isComplete ? 'bg-green-500' : 'bg-yellow-500',
              'h-3 rounded-full transition-all duration-500 ease-out',
            ]"
            :style="{ width: `${profileStatus.completionPercentage}%` }"
          ></div>
        </div>
      </div>

      <!-- Детальная информация -->
      <div v-if="!profileStatus.isComplete" class="space-y-4">
        <!-- Отсутствующие поля -->
        <div v-if="profileStatus.missingFields?.length > 0">
          <h4 class="text-sm font-medium text-gray-900 mb-2 flex items-center">
            <svg
              class="w-4 h-4 mr-2 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
            Не заполнены поля ({{ profileStatus.missingFields.length }})
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div
              v-for="field in profileStatus.missingFields.slice(0, 6)"
              :key="field"
              class="flex items-center text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded-lg"
            >
              <svg
                class="w-3 h-3 mr-2 text-gray-400"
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
              {{ getFieldDisplayName(field) }}
            </div>
            <div
              v-if="profileStatus.missingFields.length > 6"
              class="flex items-center text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg"
            >
              <span>И еще {{ profileStatus.missingFields.length - 6 }} полей</span>
            </div>
          </div>
        </div>

        <!-- Отсутствующие файлы -->
        <div v-if="profileStatus.missingFiles?.length > 0">
          <h4 class="text-sm font-medium text-gray-900 mb-2 flex items-center">
            <svg
              class="w-4 h-4 mr-2 text-red-500"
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
            Не загружены документы ({{ profileStatus.missingFiles.length }})
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div
              v-for="fileType in profileStatus.missingFiles"
              :key="fileType"
              class="flex items-center text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded-lg"
            >
              <svg
                class="w-3 h-3 mr-2 text-gray-400"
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
              {{ getFileTypeDisplayName(fileType) }}
            </div>
          </div>
        </div>
      </div>

      <!-- Сообщение об успехе -->
      <div v-else class="text-center py-4">
        <div class="flex items-center justify-center mb-2">
          <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <p class="text-sm text-gray-600">Профиль полностью заполнен!</p>
        <p class="text-xs text-gray-500 mt-1">Профиль готов к использованию</p>
      </div>

      <!-- Кнопка действия -->
      <div class="mt-6">
        <router-link
          to="/profile"
          class="flex items-center justify-center w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          {{ profileStatus.isComplete ? 'Редактировать профиль' : 'Заполнить профиль' }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStudentProfileStore } from '@/stores/modules/studentProfile.js'
import { getFieldDisplayName, getFileTypeDisplayName } from '@/utils/profileUtils'

const profileStore = useStudentProfileStore()
const profileStatus = computed(() => profileStore.profileStatus)
</script>

<style scoped>
/* Минимальные отступы и компактность */
</style>
