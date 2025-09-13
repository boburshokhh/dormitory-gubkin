<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <!-- Индикатор загрузки дашборда -->
    <div v-if="dashboardLoading" class="flex items-center justify-center min-h-96">
      <div class="text-center">
        <div class="inline-flex items-center space-x-2">
          <svg class="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="text-lg text-gray-600">Загрузка дашборда...</span>
        </div>
      </div>
    </div>

    <!-- Основной контент -->
    <div v-else class="px-4 py-6 sm:px-0">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Левая колонка - Профиль, статус и быстрые действия -->
        <div class="lg:col-span-1 space-y-6">
          <!-- Объединенная карточка профиля и статуса -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-4">
              <!-- Заголовок с аватаром и информацией -->
              <div class="flex items-center space-x-3 mb-4">
                <!-- Аватар пользователя -->
                <div class="relative">
                  <Avatar
                    :src="userAvatar"
                    :username="authStore.userDisplayName"
                    size="lg"
                    :clickable="true"
                    :show-zoom-icon="true"
                    group="user-avatar"
                    :alt="`Фото профиля ${authStore.userDisplayName}`"
                    @error="handleAvatarError"
                  />
                  <!-- Индикатор онлайн статуса -->
                  <div
                    class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"
                  ></div>
                </div>

                <div class="flex-1 min-w-0">
                  <h3 class="text-sm font-medium text-gray-900 leading-tight break-words">
                    {{ getFullName() }}
                  </h3>
                  <p class="text-sm text-gray-500">{{ getRoleText(authStore.user?.role) }}</p>
                  <p class="text-sm text-gray-400 break-all">
                    {{ authStore.user?.email || authStore.user?.contact }}
                  </p>
                  <p class="text-xs text-gray-500">
                    username: {{ authStore.user?.username }}
                  </p>
                </div>
              </div>

              <!-- Прогресс заполнения профиля -->
              <div class="mb-4">
                <div class="flex justify-between items-center mb-1">
                  <span class="text-sm font-medium text-gray-700">Статус профиля</span>
                  <span class="text-sm text-gray-500"
                    >{{ profileStatus.completionPercentage || 0 }}%</span
                  >
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div
                    :class="[
                      profileStatus.isComplete ? 'bg-green-500' : 'bg-yellow-500',
                      'h-2 rounded-full transition-all duration-500 ease-out',
                    ]"
                    :style="{ width: `${profileStatus.completionPercentage || 0}%` }"
                  ></div>
                </div>
              </div>

              <!-- Информация о недостающих элементах -->
              <div v-if="!profileStatus.isComplete" class="mb-4">
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <div class="flex items-start space-x-2">
                    <svg
                      class="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0"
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
                    <div class="flex-1">
                      <p class="text-sm font-medium text-yellow-800 mb-1">
                        Необходимо завершить заполнение профиля
                      </p>
                      <div class="space-y-1">
                        <div
                          v-if="profileStatus.missingFields?.length > 0"
                          class="text-sm text-yellow-700"
                        >
                          <span class="font-medium">Не заполнены поля:</span>
                          <span class="ml-1">{{
                            profileStatus.missingFields
                              .map((field) => getFieldDisplayName(field))
                              .join(', ')
                          }}</span>
                        </div>
                        <div
                          v-if="profileStatus.missingFiles?.length > 0"
                          class="text-sm text-yellow-700"
                        >
                          <span class="font-medium">Не загружены документы:</span>
                          <span class="ml-1">{{
                            profileStatus.missingFiles
                              .map((fileType) => getFileTypeDisplayName(fileType))
                              .join(', ')
                          }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Сообщение об успехе -->
              <div v-else class="mb-4">
                <div class="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div class="flex items-center space-x-2">
                    <svg
                      class="w-4 h-4 text-green-600"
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
                    <p class="text-sm font-medium text-green-800">
                      Профиль полностью завершен! Можно подавать заявку.
                    </p>
                  </div>
                </div>
              </div>

              <!-- Кнопки действий -->
              <div class="space-y-2">
                <!-- Основная кнопка действия -->
                <router-link
                  to="/student/profile"
                  class="flex items-center justify-center w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-base font-medium"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  {{ getProfileButtonText() }}
                </router-link>

                <!-- Дополнительная кнопка для установки фото как аватара -->
                <button
                  v-if="userPhoto3x4 && !userAvatar"
                  @click="setPhotoAsAvatar"
                  class="flex items-center justify-center w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-base font-medium"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Установить фото как аватар
                </button>

                <!-- Быстрый переход к подаче заявления -->
                <button
                  @click="handleSubmitClick"
                  :disabled="isApplicationUnderReview || isApplicationApproved"
                  :class="[
                    'flex items-center justify-center w-full px-4 py-3 rounded-lg transition-colors duration-200 text-base font-medium',
                    isApplicationUnderReview || isApplicationApproved
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700',
                  ]"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  {{ getSubmitButtonText() }}
                </button>

                <!-- Подача заявки на переселение -->
                <button
                  @click="handleRelocationClick"
                  :disabled="!canSubmitRelocation"
                  :class="[
                    'flex items-center justify-center w-full px-4 py-3 rounded-lg transition-colors duration-200 text-base font-medium',
                    canSubmitRelocation
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-400 text-white cursor-not-allowed'
                  ]"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {{ getRelocationButtonText }}
                </button>
                
              </div>
            </div>
          </div>

          <!-- Настройки аккаунта -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200">
            <div class="p-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-6 flex items-center">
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
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Настройки аккаунта
              </h3>

              <div class="space-y-4">
                <!-- Изменение username -->
                <button
                  @click="showChangeUsernameModal = true"
                  class="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200 group w-full text-left"
                >
                  <div class="bg-blue-500 p-2 rounded-lg mr-4">
                    <svg
                      class="w-4 h-4 text-white"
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
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium text-gray-900 group-hover:text-blue-700 text-sm">
                      Изменить логин
                    </h4>
                    <p class="text-xs text-gray-600">Текущий: {{ authStore.user?.username }}</p>
                  </div>
                </button>

                <!-- Сброс пароля -->
                <button
                  @click="showResetPasswordModal = true"
                  class="flex items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors duration-200 group w-full text-left"
                >
                  <div class="bg-orange-500 p-2 rounded-lg mr-4">
                    <svg
                      class="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                      />
                    </svg>
                  </div>
                  <div class="flex-1">
                    <h4 class="font-medium text-gray-900 group-hover:text-orange-700 text-sm">
                      Сбросить пароль
                    </h4>
                    <p class="text-xs text-gray-600">Получить новый пароль на email</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Правая колонка - Карточки заявок -->
        <div class="lg:col-span-3 space-y-6">
          <!-- Заявки (объединенная секция) -->
          <div v-if="applications.length > 0 || relocations.length > 0">
            <h2 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Мои заявки
            </h2>
            
            <!-- Адаптивная сетка: на мобильных - одна колонка, на больших экранах - две колонки -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <!-- Заявки на размещение -->
              <ApplicationCard
                v-for="application in applications"
                :key="`app-${application.id}`"
                :application="application"
                :accommodation-info="getAccommodationInfo()"
              />
              
              <!-- Заявки на переселение -->
              <RelocationCard
                v-for="relocation in relocations"
                :key="`rel-${relocation.id}`"
                :relocation="relocation"
                :roommates="[]"
                :documents="[]"
                :current-accommodation="studentAccommodation"
                @download-document="downloadDocument"
              />
            </div>
          </div>

          <!-- Сообщение, если нет заявок -->
          <div v-if="applications.length === 0 && relocations.length === 0" class="text-center py-12">
            <div class="flex items-center justify-center mb-4">
              <svg class="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 class="text-lg font-medium text-gray-900 mb-2">Нет поданных заявлений</h3>
            <p class="text-gray-600 mb-6">Вы еще не подавали заявления на размещение или переселение</p>
            <div class="flex items-center justify-center gap-3">
              <router-link
                to="/student/profile"
                class="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                Профиль
              </router-link>
              <button
                @click="handleSubmitClick"
                :disabled="isApplicationUnderReview || isApplicationApproved"
                :class="[
                  'inline-flex items-center px-4 py-2 rounded-lg transition-colors duration-200 font-medium',
                  isApplicationUnderReview || isApplicationApproved
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700',
                ]"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Подать заявление
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Техническая поддержка -->
      <div
        class="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-200"
      >
        <div class="p-6">
          <h3 class="text-lg font-semibold text-blue-900 mb-4 flex items-center">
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
                d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z"
              />
            </svg>
            Техническая поддержка
          </h3>
          <p class="text-sm text-blue-700 mb-4">
            Если у вас есть вопросы или возникли технические ошибки, обращайтесь в службу поддержки:
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Телефон -->
            <div class="flex items-center p-3 bg-white rounded-lg border border-blue-200">
              <div class="bg-blue-500 p-2 rounded-lg mr-3">
                <svg
                  class="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-900">Телефон поддержки</p>
                <a
                  href="tel:+998992216916"
                  class="text-blue-600 hover:text-blue-800 font-semibold text-base"
                >
                  +998 99 221-69-16
                </a>
              </div>
            </div>

            <!-- Телеграм -->
            <div class="flex items-center p-3 bg-white rounded-lg border border-blue-200">
              <div class="bg-blue-500 p-2 rounded-lg mr-3">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
                  />
                </svg>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-900">Telegram поддержка</p>
                <a
                  href="https://t.me/me_bobur"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-blue-600 hover:text-blue-800 font-semibold text-base"
                >
                  @me_bobur
                </a>
              </div>
            </div>
          </div>

          <div class="mt-4 p-3 bg-blue-100 rounded-lg border border-blue-300">
            <div class="flex items-start space-x-2">
              <svg
                class="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p class="text-sm text-blue-800">
                <span class="font-medium">Обращайтесь в любое время!</span> Наша команда поддержки
                готова помочь решить любые технические вопросы и проблемы с сайтом.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>

    <!-- Модальное окно изменения username -->
    <ChangeUsernameModal
      :is-visible="showChangeUsernameModal"
      @close="showChangeUsernameModal = false"
      @success="handleUsernameChanged"
    />

    <!-- Модальное окно сброса пароля -->
    <ResetPasswordModal
      :is-visible="showResetPasswordModal"
      @close="showResetPasswordModal = false"
      @success="handlePasswordReset"
    />

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/modules/auth.js'
import { useStudentProfileStore } from '@/stores/modules/studentProfile.js'
import { useNotificationStore } from '@/stores/modules/notifications.js'
import { profileAPI } from '@/services/api.js'

import ApplicationStatusCard from '@/components/student/ApplicationStatusCard.vue'
import ApplicationCard from '@/components/student/ApplicationCard.vue'
import RelocationCard from '@/components/student/RelocationCard.vue'
import ChangeUsernameModal from '@/components/student/ChangeUsernameModal.vue'
import ResetPasswordModal from '@/components/student/ResetPasswordModal.vue'
import { getFieldDisplayName, getFileTypeDisplayName } from '@/utils/profileUtils'
import Avatar from '@/components/common/Avatar.vue'
import { getAvatarFromUser } from '@/utils/fileUtils'

const router = useRouter()
const authStore = useAuthStore()
const profileStore = useStudentProfileStore()
const notificationStore = useNotificationStore()

const profileLoading = ref(true)
const dashboardLoading = ref(true)
const applicationStatusCard = ref(null)
const showChangeUsernameModal = ref(false)
const showResetPasswordModal = ref(false)
const userFiles = ref([])

// Данные для карточек
const applications = ref([])
const relocations = ref([])
const studentAccommodation = ref(null)

// Модальные окна

// Переменные для модального окна заявки больше не нужны

// Вычисляемые свойства для аватара
const userAvatar = computed(() => {
  return getAvatarFromUser(authStore.user, userFiles.value)
})

const userPhoto3x4 = computed(() => {
  return (
    userFiles.value?.find(
      (file) =>
        file.fileType === 'photo_3x4' && (file.status === 'active' || file.status === 'uploading'),
    ) || null
  )
})

// Проверка на активное заявление
const hasActiveApplication = computed(() => {
  return applicationStatusCard.value?.hasActiveApplication?.() || false
})

// Получение текущего заявления
const currentApplication = computed(() => {
  // Сначала пытаемся получить из applicationStatusCard
  if (applicationStatusCard.value?.currentApplication?.()) {
    return applicationStatusCard.value.currentApplication()
  }
  
  // Если не получается, берем из массива applications (самая последняя)
  if (applications.value && applications.value.length > 0) {
    return applications.value[0] // Самая последняя заявка
  }
  
  return null
})

// Статус последнего заявления
const lastApplicationStatus = computed(() => {
  return currentApplication.value?.status || null
})

// Проверка, что заявление одобрено
const isApplicationApproved = computed(() => {
  return lastApplicationStatus.value === 'approved'
})

// Проверка, что заявление на рассмотрении
const isApplicationUnderReview = computed(() => {
  return lastApplicationStatus.value === 'submitted'
})

// Проверка, что заявление отклонено
const isApplicationRejected = computed(() => {
  return lastApplicationStatus.value === 'rejected'
})

// Проверка возможности подачи заявки на переселение
const canSubmitRelocation = computed(() => {
  // 1. Заявка на размещение должна быть одобрена
  if (!isApplicationApproved.value) {
    return false
  }
  
  // 2. У студента должно быть текущее размещение
  if (!studentAccommodation.value) {
    return false
  }
  
  // 3. Проверяем статус последней заявки на переселение
  const lastRelocation = relocations.value[0] // Самая последняя заявка
  if (lastRelocation) {
    // Если заявка на рассмотрении - нельзя подавать новую
    if (lastRelocation.status === 'submitted') {
      return false
    }
    // Если заявка одобрена - нельзя подавать новую
    if (lastRelocation.status === 'approved') {
      return false
    }
    // Если заявка отклонена - можно подавать новую
    if (lastRelocation.status === 'rejected') {
      return true
    }
    // Если заявка отозвана - можно подавать новую
    if (lastRelocation.status === 'cancelled') {
      return true
    }
  }
  
  // Если нет заявок на переселение - можно подавать
  return true
})

// Текст кнопки переселения
const getRelocationButtonText = computed(() => {
  if (!isApplicationApproved.value) {
    return 'Сначала подайте заявку на размещение'
  }
  
  if (!studentAccommodation.value) {
    return 'Размещение не назначено'
  }
  
  const lastRelocation = relocations.value[0]
  if (lastRelocation) {
    if (lastRelocation.status === 'submitted') {
      return 'Заявка на переселение на рассмотрении'
    }
    if (lastRelocation.status === 'approved') {
      return 'Заявка на переселение одобрена'
    }
    if (lastRelocation.status === 'rejected') {
      return 'Подать заявку на переселение'
    }
    if (lastRelocation.status === 'cancelled') {
      return 'Подать заявку на переселение'
    }
  }
  
  return 'Подать заявку на переселение'
})

// Данные профиля
const profileCompleted = computed(() => {
  return profileStore.isProfileComplete || false
})

// Дополнительная информация о статусе профиля
const profileStatus = computed(() => {
  return profileStore.profileStatus || {}
})

// Статус заявления
const applicationStatus = computed(() => {
  return currentApplication.value?.status || null
})

// Загрузка файлов пользователя
const loadUserFiles = async () => {
  try {
    const { filesAPI } = await import('@/services/api')
    const response = await filesAPI.getFiles()

    const files = response.data?.files || response.files || []

    userFiles.value = files.filter((file) => {
      const isValidStatus = file.status === 'active' || file.status === 'uploading'
      const isCorrectType = ['passport', 'photo_3x4'].includes(file.fileType)
      return isValidStatus && isCorrectType
    })

    profileStore.userFiles = userFiles.value
  } catch (error) {
    userFiles.value = []
    profileStore.userFiles = []
  }
}

// Установка фото как аватара
const setPhotoAsAvatar = async () => {
  if (!userPhoto3x4.value) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Фото 3x4 не найдено',
    })
    return
  }

  try {
    await profileAPI.setFileAsAvatar(userPhoto3x4.value.id)
    await authStore.loadUser()
    await loadUserFiles()

    notificationStore.addNotification({
      type: 'success',
      title: 'Успешно',
      message: 'Фото профиля успешно обновлено',
    })
  } catch (error) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось установить фото как аватар',
    })
  }
}

// Методы
const loadStudentProfile = async () => {
  try {
    profileLoading.value = true
    await profileStore.fetchProfile()
  } catch (error) {
    console.error('Ошибка загрузки профиля:', error)
  } finally {
    profileLoading.value = false
  }
}

// Обработчик успешного изменения username
const handleUsernameChanged = async (newUsername) => {
  await authStore.loadUser()
  notificationStore.addNotification({
    type: 'success',
    title: 'Успешно',
    message: `Логин успешно изменен на: ${newUsername}`,
  })
}

// Обработчик успешного сброса пароля
const handlePasswordReset = () => {
  notificationStore.addNotification({
    type: 'success',
    title: 'Успешно',
    message: 'Новый пароль отправлен на ваш email',
  })
}

// Обработчик ошибки загрузки аватара
const handleAvatarError = (event) => {
  console.error('Ошибка загрузки аватара:', event)
  notificationStore.addNotification({
    type: 'warning',
    title: 'Предупреждение',
    message: 'Не удалось загрузить фото профиля',
  })
}

const getRoleText = (role) => {
  const roleTexts = {
    student: 'Студент',
    admin: 'Администратор',
    super_admin: 'Супер-администратор',
  }
  return roleTexts[role] || ''
}

// Получение полного имени пользователя
const getFullName = () => {
  const user = authStore.user
  if (!user) return 'Неизвестный пользователь'

  const firstName = user.firstName || ''
  const lastName = user.lastName || ''
  const middleName = user.middleName || ''

  const fullName = [lastName, firstName, middleName].filter(Boolean).join(' ')
  return fullName || 'Студент'
}

// Определение текста кнопки профиля в зависимости от состояния
const getProfileButtonText = () => {
  if (!profileStatus.value.isComplete) {
    // Проверяем, есть ли вообще какие-то данные
    const hasAnyData =
      authStore.user?.first_name ||
      authStore.user?.last_name ||
      authStore.user?.email ||
      profileStatus.value.completionPercentage > 0

    return 'Заполнить профиль'
  } else {
    return 'Перезаполнить профиль'
  }
}

// Определение текста кнопки подачи заявления в зависимости от статуса
const getSubmitButtonText = () => {
  if (isApplicationUnderReview.value) {
    return 'Заявление на рассмотрении'
  } else if (isApplicationApproved.value) {
    return 'Заявление одобрено'
  } else {
    return 'Подать заявление'
  }
}

// Переход к подаче заявления
const handleSubmitClick = async () => {
  try {
    await profileStore.fetchProfile()
    if (!profileStatus.value.isComplete) {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Профиль не завершён',
        message: 'Сначала завершите профиль, чтобы подать заявление',
      })
      router.push('/student/profile')
      return
    }

    // Проверяем статус заявления перед переходом
    if (isApplicationUnderReview.value) {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Заявление на рассмотрении',
        message: 'У вас уже есть заявление на рассмотрении. Дождитесь решения администрации.',
      })
      return
    }

    if (isApplicationApproved.value) {
      notificationStore.addNotification({
        type: 'info',
        title: 'Заявление одобрено',
        message: 'Ваше заявление уже одобрено. Новая заявка не требуется.',
      })
      return
    }

    router.push('/student/application')
  } catch (error) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось проверить профиль',
    })
  }
}

// Обработчик клика по кнопке переселения
const handleRelocationClick = () => {
  if (!canSubmitRelocation.value) {
    // Показываем соответствующее сообщение в зависимости от причины
    if (!isApplicationApproved.value) {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Заявка на размещение не одобрена',
        message: 'Сначала дождитесь одобрения заявки на размещение',
      })
    } else if (!studentAccommodation.value) {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Размещение не назначено',
        message: 'Обратитесь к администрации для назначения размещения',
      })
    } else {
      const lastRelocation = relocations.value[0]
      if (lastRelocation) {
        if (lastRelocation.status === 'submitted') {
          notificationStore.addNotification({
            type: 'warning',
            title: 'Заявка на рассмотрении',
            message: 'У вас уже есть заявка на переселение на рассмотрении',
          })
        } else if (lastRelocation.status === 'approved') {
          notificationStore.addNotification({
            type: 'info',
            title: 'Заявка одобрена',
            message: 'Ваша заявка на переселение уже одобрена',
          })
        }
      }
    }
    return
  }

  // Переходим к подаче заявки на переселение
  router.push('/student/relocation')
}

// Загрузка заявок на размещение
const loadApplications = async () => {
  try {
    const { applicationsAPI } = await import('@/services/api')
    const response = await applicationsAPI.getApplications({
      page: 1,
      limit: 50,
    })

    if (response.data.applications && response.data.applications.length > 0) {
      applications.value = response.data.applications.sort(
        (a, b) => new Date(b.submissionDate) - new Date(a.submissionDate),
      )
    }
  } catch (error) {
    console.error('Ошибка загрузки заявок на размещение:', error)
  }
}

// Загрузка заявок на переселение
const loadRelocations = async () => {
  try {
    const { relocationsAPI } = await import('@/services/api')
    const response = await relocationsAPI.getMyRelocations()
    
    if (response.data && response.data.length > 0) {
      relocations.value = response.data.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at),
      )
    } else {
      relocations.value = []
    }
  } catch (error) {
    console.error('Ошибка загрузки заявок на переселение:', error)
    relocations.value = []
  }
}

// Загрузка информации о размещении
const loadStudentAccommodation = async () => {
  try {
    const result = await profileAPI.getAccommodation()
    studentAccommodation.value = result.accommodation
  } catch (error) {
    console.error('Ошибка загрузки информации о размещении:', error)
    studentAccommodation.value = null
  }
}

// Получение информации о размещении для карточки
const getAccommodationInfo = () => {
  if (!studentAccommodation.value) {
    return {
      dormitory: 'Не назначено',
      room: 'Не назначено',
      floor: 'Не назначено',
      bed: 'Не назначено',
    }
  }

  const accommodation = studentAccommodation.value

  // Определяем номер общежития
  let dormitoryName = 'ДПС'
  if (accommodation.dormitory?.type === 'type_1') {
    dormitoryName = 'ДПС 1'
  } else if (accommodation.dormitory?.type === 'type_2') {
    dormitoryName = 'ДПС 2'
  } else if (accommodation.dormitory?.name) {
    dormitoryName = accommodation.dormitory.name
  }

  // Определяем номер комнаты в зависимости от типа общежития
  let roomNumber = 'Не назначено'
  if (
    accommodation.dormitory?.type === 'type_2' &&
    accommodation.block?.number &&
    accommodation.room?.blockRoomNumber
  ) {
    // ДПС 2: формат "блок/комната" (например: 301/2)
    roomNumber = `${accommodation.block.number}/${accommodation.room.blockRoomNumber}`
  } else if (accommodation.room?.number) {
    // ДПС 1: просто номер комнаты
    roomNumber = accommodation.room.number
  }

  // Определяем номер койки
  let bedNumber = 'Не назначено'
  if (accommodation.bedNumber !== undefined && accommodation.bedNumber !== null) {
    bedNumber = accommodation.bedNumber
  } else if (accommodation.bed?.bedNumber !== undefined && accommodation.bed?.bedNumber !== null) {
    bedNumber = accommodation.bed.bedNumber
  } else if (accommodation.bed?.number !== undefined && accommodation.bed?.number !== null) {
    bedNumber = accommodation.bed.number
  } else if (accommodation.bed_number !== undefined && accommodation.bed_number !== null) {
    bedNumber = accommodation.bed_number
  }

  return {
    dormitory: dormitoryName,
    room: roomNumber,
    floor: accommodation.floor?.number ? `${accommodation.floor.number} этаж` : 'Не назначено',
    bed: bedNumber,
  }
}

// Получение соседей для заявки на переселение
const getRoommatesForRelocation = (relocation) => {
  // Если заявка одобрена и есть целевая комната, возвращаем соседей
  if (relocation.status === 'approved' && relocation.targetAccommodation?.roomId) {
    // Соседи будут загружены при открытии модального окна
    // Пока возвращаем пустой массив, так как загрузка происходит асинхронно
    return []
  }
  return []
}

// Получение документов для заявки на переселение
const getDocumentsForRelocation = (relocation) => {
  // Здесь можно добавить логику для получения документов
  // Пока возвращаем пустой массив
  return []
}

// Метод openApplicationDetails больше не нужен, так как используем роутинг


// Скачивание документа
const downloadDocument = async (document) => {
  try {
    // Здесь можно добавить логику для скачивания документа
    notificationStore.addNotification({
      type: 'info',
      title: 'Скачивание документа',
      message: 'Функция скачивания документов будет добавлена позже',
    })
  } catch (error) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось скачать документ',
    })
  }
}

// Загрузка данных при монтировании компонента
onMounted(async () => {
  try {
    dashboardLoading.value = true
    
    // Сначала убеждаемся, что пользователь загружен
    if (!authStore.user) {
      await authStore.loadUser()
    }
    
    // Проверяем, что пользователь аутентифицирован
    if (!authStore.isAuthenticated || !authStore.user) {
      console.warn('Пользователь не аутентифицирован, перенаправляем на страницу входа')
      router.push('/auth/login')
      return
    }
    
    // Затем загружаем остальные данные
    await Promise.all([
      loadStudentProfile(),
      loadUserFiles(),
      loadApplications(),
      loadRelocations(),
      loadStudentAccommodation(),
    ])
  } catch (error) {
    console.error('Ошибка загрузки данных дашборда:', error)
    
    // Если ошибка аутентификации, перенаправляем на страницу входа
    if (error.response?.status === 401 || error.message?.includes('Unauthorized')) {
      router.push('/auth/login')
      return
    }
    
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка загрузки',
      message: 'Не удалось загрузить данные дашборда',
    })
  } finally {
    dashboardLoading.value = false
  }
})
</script>
