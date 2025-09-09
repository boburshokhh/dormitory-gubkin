<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <div class="p-3 sm:p-4 lg:p-6">
      <!-- Заголовок -->
      <div class="flex items-center justify-between mb-3 sm:mb-4">
        <h2 class="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 flex items-center">
          <svg
            class="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-blue-600"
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
          <span class="hidden xs:inline">Статус заявлений</span>
          <span class="xs:hidden">Заявки</span>
        </h2>
        <button
          @click="refreshApplications"
          class="flex items-center px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <svg
            class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          <span class="hidden sm:inline">Обновить</span>
          <span class="sm:hidden">🔄</span>
        </button>
      </div>

      <!-- Загрузка -->
      <div v-if="loading" class="flex items-center justify-center py-8">
        <div class="flex items-center space-x-2">
          <svg
            class="animate-spin h-5 w-5 text-blue-600"
            xmlns="http://www.w3.org/2000/svg"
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
          <span class="text-base text-gray-600">Загрузка заявлений...</span>
        </div>
      </div>

      <!-- Нет заявлений -->
      <div v-else-if="!applications.length" class="text-center py-8">
        <div class="flex items-center justify-center mb-3">
          <svg
            class="w-12 h-12 text-gray-300"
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
        <h3 class="text-lg font-medium text-gray-900 mb-2">Нет поданных заявлений</h3>
        <p class="text-base text-gray-600 mb-4">Вы еще не подавали заявление на общежитие</p>
        <div class="max-w-2xl mx-auto mb-6">
          <div class="bg-blue-50 border border-blue-200 text-blue-800 rounded-lg p-4 text-base">
            У вас пока нет поданных заявлений. Чтобы подать заявление, убедитесь, что профиль
            заполнен.
          </div>
        </div>
        <div class="flex items-center justify-center gap-3">
          <router-link
            to="/profile"
            class="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-base font-medium"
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
            @click="handleSubmitApplication"
            class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-base font-medium"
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

      <!-- Заявления существуют -->
      <div v-else class="space-y-4">
        <!-- Статус выбранного заявления -->
        <div
          class="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl border-2"
          :class="getStatusBorderClass(selectedApplication.status)"
        >
          <div class="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-0">
            <div
              :class="[
                getStatusIconClass(selectedApplication.status),
                'flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full',
              ]"
            >
              <svg
                class="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  v-if="selectedApplication.status === 'submitted'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
                <path
                  v-else-if="selectedApplication.status === 'approved'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
                <path
                  v-else-if="selectedApplication.status === 'rejected'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 class="text-base sm:text-lg font-semibold text-gray-900">
                {{ getStatusText(selectedApplication.status) }}
              </h3>
              <p class="text-sm sm:text-base text-gray-600">
                {{ getStatusDescription(selectedApplication.status) }}
              </p>
            </div>
          </div>
          <span
            class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium self-start sm:self-auto"
            :class="getStatusClass(selectedApplication.status)"
          >
            {{ getStatusLabel(selectedApplication.status) }}
          </span>
        </div>

        <!-- Информация о выбранном заявлении -->
        <div class="bg-gray-50 rounded-xl p-3 sm:p-4">
          <h4 class="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
            Детали заявления
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div class="space-y-2 sm:space-y-3">
              <div>
                <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                  >Общежитие</label
                >
                <p class="text-sm sm:text-base text-gray-900 font-medium">
                  {{ selectedApplication.dormitory?.name || 'Не указано' }}
                </p>
              </div>
              <div>
                <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                  >Дата подачи</label
                >
                <p class="text-sm sm:text-base text-gray-900">
                  {{ formatDate(selectedApplication.submissionDate) }}
                </p>
              </div>
              <div>
                <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                  >Учебный год</label
                >
                <p class="text-sm sm:text-base text-gray-900">
                  {{ selectedApplication.academicYear }}
                </p>
              </div>
            </div>
            <div class="space-y-2 sm:space-y-3">
              <div>
                <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                  >Семестр</label
                >
                <p class="text-sm sm:text-base text-gray-900">{{ selectedApplication.semester }}</p>
              </div>
              <div v-if="selectedApplication.preferredRoomType">
                <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                  >Предпочтения по комнате</label
                >
                <p class="text-sm sm:text-base text-gray-900">
                  {{ getRoomTypeLabel(selectedApplication.preferredRoomType) }}
                </p>
              </div>
              <div v-if="selectedApplication.reviewDate">
                <label class="block text-xs font-medium text-gray-700 mb-1"
                  >Дата рассмотрения</label
                >
                <p class="text-sm sm:text-base text-gray-900">
                  {{ formatDate(selectedApplication.reviewDate) }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Заметки -->
        <div
          v-if="selectedApplication.notes"
          class="bg-blue-50 border border-blue-200 rounded-xl p-4"
        >
          <h4 class="text-base font-medium text-blue-900 mb-2 flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            Дополнительные заметки
          </h4>
          <p class="text-base text-blue-800">{{ selectedApplication.notes }}</p>
        </div>

        <!-- Причина отклонения -->
        <div
          v-if="selectedApplication.status === 'rejected' && selectedApplication.rejectionReason"
          class="bg-red-50 border border-red-200 rounded-xl p-4"
        >
          <h4 class="text-base font-medium text-red-900 mb-2 flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
            Причина отклонения
          </h4>
          <p class="text-base text-red-800">{{ selectedApplication.rejectionReason }}</p>
        </div>

        <!-- Список всех заявлений -->
        <div class="border-t border-gray-200 pt-3 sm:pt-4">
          <h4 class="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
            Все заявления
          </h4>
          <div class="space-y-2 sm:space-y-3">
            <div
              v-for="(application, index) in applications"
              :key="application.id"
              @click="selectApplication(application)"
              class="flex items-center justify-between p-3 sm:p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md"
              :class="[
                selectedApplication.id === application.id
                  ? 'border-blue-300 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300',
              ]"
            >
              <div class="flex items-center space-x-2 sm:space-x-3">
                <div
                  :class="[
                    getStatusIconClass(application.status),
                    'flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full',
                  ]"
                >
                  <svg
                    class="w-3 h-3 sm:w-4 sm:h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      v-if="application.status === 'submitted'"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                    <path
                      v-else-if="application.status === 'approved'"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                    <path
                      v-else-if="application.status === 'rejected'"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h5 class="text-sm sm:text-base font-medium text-gray-900">
                    Заявление {{ applications.length - index }}
                  </h5>
                  <p class="text-xs sm:text-sm text-gray-600">
                    {{ formatDate(application.submissionDate) }}
                  </p>
                </div>
              </div>
              <div class="flex items-center space-x-2 sm:space-x-3">
                <span
                  class="px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium"
                  :class="getStatusClass(application.status)"
                >
                  {{ getStatusLabel(application.status) }}
                </span>
                <svg
                  v-if="selectedApplication.id === application.id"
                  class="w-3 h-3 sm:w-4 sm:h-4 text-blue-600"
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
            </div>
          </div>
        </div>

        <!-- Сообщение о том, что комната не назначена -->
        <div
          v-if="selectedApplication.status === 'approved' && !hasActiveAccommodation"
          class="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
        >
          <h4 class="text-lg font-semibold text-yellow-900 mb-3 flex items-center">
            <svg
              class="w-5 h-5 mr-2 text-yellow-600"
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
            Комната не назначена
          </h4>

          <!-- Загрузка информации о размещении -->
          <div v-if="accommodationLoading" class="flex items-center space-x-2 mb-3">
            <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
            <span class="text-sm text-yellow-700">Проверка размещения...</span>
          </div>

          <div v-else class="text-center py-4">
            <svg
              class="mx-auto h-10 w-10 text-yellow-500 mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
              />
            </svg>
            <p class="text-yellow-800 text-sm font-medium mb-2">
              Ваша заявка одобрена, но комната пока не назначена
            </p>
            <p class="text-yellow-700 text-xs">
              Администрация назначит вам комнату в ближайшее время. После назначения здесь появится
              документ "Направление на размещение в ДПС".
            </p>
          </div>
        </div>

        <!-- Информация о размещении -->
        <div
          v-if="selectedApplication.status === 'approved' && hasActiveAccommodation"
          class="bg-blue-50 border border-blue-200 rounded-xl p-3 sm:p-4 mb-4"
        >
          <!-- Мобильная версия (до 640px) -->
          <div class="block sm:hidden">
            <div class="flex items-center justify-between mb-3">
              <h4 class="text-sm sm:text-base font-semibold text-blue-900 flex items-center">
                <svg
                  class="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
                  />
                </svg>
                Ваше размещение
              </h4>
              <button
                @click="showAccommodationModal = true"
                class="px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Подробнее
              </button>
            </div>

            <div v-if="studentAccommodation" class="space-y-3">
              <div class="bg-white/60 rounded-lg p-2 sm:p-3 border border-blue-200">
                <div class="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
                  <div>
                    <span class="text-blue-700 font-medium text-xs">Общежитие:</span>
                    <p class="text-blue-900 font-semibold text-sm">
                      {{ getAccommodationInfo().dormitory }}
                    </p>
                  </div>
                  <div>
                    <span class="text-blue-700 font-medium text-xs">Комната:</span>
                    <p class="text-blue-900 font-semibold text-sm">
                      {{ getAccommodationInfo().room }}
                    </p>
                  </div>
                  <div>
                    <span class="text-blue-700 font-medium text-xs">Этаж:</span>
                    <p class="text-blue-900 font-semibold text-sm">
                      {{ getAccommodationInfo().floor }}
                    </p>
                  </div>
                  <div>
                    <span class="text-blue-700 font-medium text-xs">Койка:</span>
                    <p class="text-blue-900 font-semibold text-sm">
                      №{{ getAccommodationInfo().bed }}
                    </p>
                  </div>
                </div>
                <div class="mt-2 pt-2 border-t border-blue-200">
                  <span class="text-xs text-blue-600">
                    {{ getBedLocationText(getAccommodationInfo().bed) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Планшетная версия (640px - 1024px) -->
          <div class="hidden sm:block lg:hidden">
            <div class="flex items-center justify-between mb-3">
              <h4 class="text-base font-semibold text-blue-900 flex items-center">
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
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
                  />
                </svg>
                Ваше размещение
              </h4>
              <button
                @click="showAccommodationModal = true"
                class="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Подробнее
              </button>
            </div>

            <div v-if="studentAccommodation" class="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span class="text-blue-700 font-medium text-sm">Общежитие:</span>
                <p class="text-blue-900 text-sm">{{ getAccommodationInfo().dormitory }}</p>
              </div>
              <div>
                <span class="text-blue-700 font-medium text-sm">Комната:</span>
                <p class="text-blue-900 text-sm">{{ getAccommodationInfo().room }}</p>
              </div>
              <div>
                <span class="text-blue-700 font-medium text-sm">Этаж:</span>
                <p class="text-blue-900 text-sm">{{ getAccommodationInfo().floor }}</p>
              </div>
              <div>
                <span class="text-blue-700 font-medium text-sm">Койка:</span>
                <p class="text-blue-900 text-sm">
                  №{{ getAccommodationInfo().bed }}
                  <span class="text-xs text-blue-600 ml-1">
                    ({{ getBedLocationText(getAccommodationInfo().bed) }})
                  </span>
                </p>
              </div>
            </div>
          </div>

          <!-- Десктопная версия (1024px+) -->
          <div class="hidden lg:block">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-lg font-semibold text-blue-900 flex items-center">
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
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
                  />
                </svg>
                Ваше размещение
              </h4>
              <button
                @click="showAccommodationModal = true"
                class="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Подробнее
              </button>
            </div>

            <div v-if="studentAccommodation" class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-blue-700 font-medium">Общежитие:</span>
                <p class="text-blue-900">{{ getAccommodationInfo().dormitory }}</p>
              </div>
              <div>
                <span class="text-blue-700 font-medium">Комната:</span>
                <p class="text-blue-900">{{ getAccommodationInfo().room }}</p>
              </div>
              <div>
                <span class="text-blue-700 font-medium">Этаж:</span>
                <p class="text-blue-900">{{ getAccommodationInfo().floor }}</p>
              </div>
              <div>
                <span class="text-blue-700 font-medium">Койка:</span>
                <p class="text-blue-900">
                  №{{ getAccommodationInfo().bed }}
                  <span class="text-xs text-blue-600 ml-1">
                    ({{ getBedLocationText(getAccommodationInfo().bed) }})
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Важное объявление о документах -->
        <div
          v-if="
            selectedApplication.status === 'approved' &&
            hasActiveAccommodation &&
            studentDocuments.length > 0
          "
          class="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-3 sm:p-4 mb-4"
        >
          <!-- Мобильная версия (до 640px) -->
          <div class="block sm:hidden">
            <div class="flex items-start space-x-2 sm:space-x-3 mb-3">
              <div class="flex-shrink-0">
                <svg
                  class="w-5 h-5 sm:w-6 sm:h-6 text-orange-600"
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
              </div>
              <div class="flex-1">
                <h4 class="text-sm sm:text-base font-semibold text-orange-900 mb-2">
                  Важная информация
                </h4>
                <p class="text-xs sm:text-sm text-orange-800 font-medium mb-3">
                  При заселении обязательно имейте документ
                  <strong>"Направление на размещение в ДПС"</strong>.
                </p>
              </div>
            </div>

            <div class="bg-white/80 rounded-lg p-2 sm:p-3 border border-orange-200">
              <p class="text-xs sm:text-sm font-semibold text-orange-900 mb-2">
                Что нужно сделать:
              </p>
              <div class="space-y-1 sm:space-y-2 text-xs sm:text-sm text-orange-800">
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >1</span
                  >
                  <span>Скачайте документ</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >2</span
                  >
                  <span>Распечатайте на А4</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >3</span
                  >
                  <span>Покажите в ресепшене</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-red-200 text-red-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >!</span
                  >
                  <span class="font-semibold">Без документа заселение невозможно!</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Планшетная версия (640px - 1024px) -->
          <div class="hidden sm:block lg:hidden">
            <div class="flex items-start space-x-3 mb-3">
              <div class="flex-shrink-0">
                <svg
                  class="w-6 h-6 text-orange-600"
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
              </div>
              <div class="flex-1">
                <h4 class="text-base font-semibold text-orange-900 mb-2">
                  ⚠️ Важная информация о заселении
                </h4>
                <p class="text-sm text-orange-800 font-medium mb-3">
                  При заселении в общежитие обязательно имейте с собой документ
                  <strong>"Направление на размещение в ДПС"</strong>.
                </p>
              </div>
            </div>

            <div class="bg-white/80 rounded-lg p-3 border border-orange-200">
              <p class="text-sm font-semibold text-orange-900 mb-2">Что нужно сделать:</p>
              <div class="space-y-2 text-sm text-orange-800">
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-5 h-5 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >1</span
                  >
                  <span>Скачайте документ, используя кнопку ниже</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-5 h-5 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >2</span
                  >
                  <span>Распечатайте документ на листе формата А4</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-5 h-5 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >3</span
                  >
                  <span>Предъявите распечатанный документ в ресепшене общежития</span>
                </div>
                <div class="flex items-start space-x-2">
                  <span
                    class="flex-shrink-0 w-5 h-5 bg-red-200 text-red-800 rounded-full flex items-center justify-center text-xs font-bold"
                    >!</span
                  >
                  <span class="font-semibold">Без документа заселение невозможно!</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Десктопная версия (1024px+) -->
          <div class="hidden lg:flex items-start space-x-3">
            <div class="flex-shrink-0">
              <svg
                class="w-6 h-6 text-orange-600"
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
            </div>
            <div class="flex-1">
              <h4 class="text-lg font-semibold text-orange-900 mb-2">
                ⚠️ Важная информация о заселении
              </h4>
              <div class="text-orange-800 space-y-2">
                <p class="font-medium">
                  При заселении в общежитие обязательно имейте с собой документ
                  <strong>"Направление на размещение в ДПС"</strong>.
                </p>
                <div class="bg-white/60 rounded-lg p-3 border border-orange-200">
                  <p class="text-sm">
                    <strong>Что нужно сделать:</strong>
                  </p>
                  <ol class="text-sm mt-1 space-y-1 ml-4 list-decimal">
                    <li>Скачайте документ, используя кнопку ниже</li>
                    <li>Распечатайте документ на листе формата А4</li>
                    <li>Предъявите распечатанный документ в ресепшене общежития</li>
                    <li>Без документа заселение невозможно!</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Мои документы - только если заявка одобрена И есть активное размещение -->
        <div
          v-if="selectedApplication.status === 'approved' && hasActiveAccommodation"
          class="bg-purple-50 border border-purple-200 rounded-xl p-3 sm:p-4"
        >
          <h4
            class="text-base sm:text-lg font-semibold text-purple-900 mb-3 sm:mb-4 flex items-center"
          >
            <svg
              class="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-600"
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
            Документы для заселения
          </h4>

          <!-- Загрузка документов -->
          <div v-if="documentsLoading" class="flex items-center justify-center py-4">
            <div class="flex items-center space-x-2">
              <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
              <span class="text-sm text-purple-700">Загрузка документов...</span>
            </div>
          </div>

          <!-- Список документов -->
          <div v-else-if="studentDocuments.length > 0" class="space-y-3">
            <div
              v-for="document in studentDocuments"
              :key="document.id"
              class="bg-white rounded-lg border border-purple-200 shadow-sm overflow-hidden"
            >
              <!-- Мобильная версия (до 640px) -->
              <div class="block sm:hidden">
                <div class="p-3 sm:p-4">
                  <div class="flex items-start space-x-2 sm:space-x-3 mb-3">
                    <div class="flex-shrink-0">
                      <svg
                        class="w-5 h-5 sm:w-6 sm:h-6 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                    <div class="flex-1 min-w-0">
                      <h5 class="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                        Направление на размещение в ДПС
                      </h5>
                      <p class="text-xs sm:text-sm text-purple-600 mb-1">
                        {{ new Date(document.generated_at).toLocaleDateString('ru-RU') }}
                      </p>
                      <p class="text-xs text-gray-500">
                        {{ (document.file_size / 1024).toFixed(1) }} KB
                      </p>
                    </div>
                  </div>

                  <!-- Кнопки действий для мобильных -->
                  <div class="flex space-x-2">
                    <button
                      @click="viewDocument(document)"
                      class="flex-1 flex items-center justify-center px-3 py-2.5 sm:px-4 sm:py-3 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors duration-200 font-medium text-sm"
                    >
                      <svg
                        class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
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
                      <span class="hidden xs:inline">Просмотр</span>
                      <span class="xs:hidden">👁️</span>
                    </button>
                    <button
                      @click="downloadDocument(document)"
                      class="flex-1 flex items-center justify-center px-3 py-2.5 sm:px-4 sm:py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 font-medium text-sm"
                    >
                      <svg
                        class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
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
                      <span class="hidden xs:inline">Скачать</span>
                      <span class="xs:hidden">⬇️</span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Планшетная версия (640px - 1024px) -->
              <div class="hidden sm:block lg:hidden">
                <div class="flex items-center justify-between p-3">
                  <div class="flex items-center space-x-3 flex-1">
                    <div class="flex-shrink-0">
                      <svg class="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fill-rule="evenodd"
                          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-gray-900 truncate">
                        Направление на размещение в ДПС
                      </p>
                      <p class="text-xs text-purple-600">
                        {{ new Date(document.generated_at).toLocaleDateString('ru-RU') }}
                      </p>
                      <p class="text-xs text-gray-500">
                        {{ (document.file_size / 1024).toFixed(1) }} KB
                      </p>
                    </div>
                  </div>
                  <div class="flex space-x-1">
                    <button
                      @click="viewDocument(document)"
                      class="p-2 text-purple-600 hover:text-purple-800 hover:bg-purple-100 rounded-lg transition-colors duration-200"
                      title="Просмотреть документ"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    </button>
                    <button
                      @click="downloadDocument(document)"
                      class="p-2 text-purple-600 hover:text-purple-800 hover:bg-purple-100 rounded-lg transition-colors duration-200"
                      title="Скачать документ"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Десктопная версия (1024px+) -->
              <div class="hidden lg:block">
                <div class="flex items-center justify-between p-4">
                  <div class="flex items-center space-x-4 flex-1">
                    <div class="flex-shrink-0">
                      <svg class="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fill-rule="evenodd"
                          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-base font-medium text-gray-900 truncate">
                        Направление на размещение в ДПС
                      </p>
                      <p class="text-sm text-purple-600">
                        {{ new Date(document.generated_at).toLocaleDateString('ru-RU') }}
                      </p>
                      <p class="text-xs text-gray-500">
                        {{ (document.file_size / 1024).toFixed(1) }} KB
                      </p>
                    </div>
                  </div>
                  <div class="flex space-x-2">
                    <button
                      @click="viewDocument(document)"
                      class="px-3 py-2 text-purple-600 hover:text-purple-800 hover:bg-purple-100 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                      title="Просмотреть документ"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                      <span class="text-sm">Просмотр</span>
                    </button>
                    <button
                      @click="downloadDocument(document)"
                      class="px-3 py-2 text-purple-600 hover:text-purple-800 hover:bg-purple-100 rounded-lg transition-colors duration-200 flex items-center space-x-1"
                      title="Скачать документ"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <span class="text-sm">Скачать</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Пустое состояние -->
          <div v-else class="text-center py-6">
            <svg
              class="mx-auto h-8 w-8 text-purple-400 mb-2"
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
            <h5 class="text-sm font-medium text-purple-900 mb-1">Документы не найдены</h5>
            <p class="text-xs text-purple-700">
              Документы появятся здесь после назначения вам комнаты администрацией
            </p>
          </div>
        </div>

        <!-- Действия -->
        <div class="flex justify-end pt-3 border-t border-gray-200">
          <div v-if="selectedApplication.status === 'rejected'" class="text-right">
            <div
              class="inline-flex items-center px-3 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm"
            >
              Подача заявлений временно закрыта. Попробуйте позже.
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно с подробной информацией о размещении -->
    <div
      v-if="showAccommodationModal"
      class="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <!-- Стеклянный фон с эффектом размытия -->
      <div
        class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
        @click="showAccommodationModal = false"
      />

      <!-- Контент модального окна -->
      <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
        <div
          class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-lg lg:max-w-xl transition-all duration-300 transform border border-white/20"
        >
          <!-- Заголовок -->
          <div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/50">
            <div class="flex items-center justify-between">
              <h3 class="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
                <svg
                  class="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
                  />
                </svg>
                <span class="hidden sm:inline">Информация о размещении</span>
                <span class="sm:hidden">Размещение</span>
              </h3>
              <button
                @click="showAccommodationModal = false"
                class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <svg
                  class="w-5 h-5 sm:w-6 sm:h-6"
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
              </button>
            </div>
          </div>

          <!-- Контент -->
          <div class="px-4 sm:px-6 py-4 sm:py-6">
            <div v-if="studentAccommodation" class="space-y-3 sm:space-y-4">
              <!-- Общая информация -->
              <div class="bg-blue-50/80 rounded-xl p-4 border border-blue-200/50">
                <h4 class="font-semibold text-blue-900 mb-3 flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5"
                    />
                  </svg>
                  Ваше размещение
                </h4>
                <div class="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span class="text-blue-700 font-medium">Общежитие:</span>
                    <p class="text-blue-900 font-semibold">
                      {{ getAccommodationInfo().dormitory }}
                    </p>
                  </div>
                  <div>
                    <span class="text-blue-700 font-medium">Этаж:</span>
                    <p class="text-blue-900 font-semibold">{{ getAccommodationInfo().floor }}</p>
                  </div>
                  <div>
                    <span class="text-blue-700 font-medium">Комната:</span>
                    <p class="text-blue-900 font-semibold">{{ getAccommodationInfo().room }}</p>
                  </div>
                  <div>
                    <span class="text-blue-700 font-medium">Койка:</span>
                    <p class="text-blue-900 font-semibold">
                      №{{ getAccommodationInfo().bed }}
                      <span class="text-sm text-blue-600 ml-2">
                        ({{ getBedLocationText(getAccommodationInfo().bed) }})
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <!-- Дата заселения -->
              <div class="bg-green-50/80 rounded-xl p-4 border border-green-200/50">
                <h4 class="font-semibold text-green-900 mb-2 flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Дата назначения
                </h4>
                <p class="text-sm text-green-800">
                  {{
                    studentAccommodation.assignedAt
                      ? new Date(studentAccommodation.assignedAt).toLocaleString('ru-RU')
                      : 'Не указана'
                  }}
                </p>
              </div>

              <!-- Схема расположения коек -->
              <div class="bg-blue-50/80 rounded-xl p-4 border border-blue-200/50">
                <h4 class="font-semibold text-blue-900 mb-3 flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5"
                    />
                  </svg>
                  Схема комнаты
                </h4>
                <div class="relative bg-white rounded-lg p-3 border border-blue-300">
                  <!-- Дверь -->
                  <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div class="w-8 h-1 bg-gray-400 rounded-sm"></div>
                    <div class="text-xs text-gray-600 text-center mt-1">ДВЕРЬ</div>
                  </div>

                  <!-- Койки -->
                  <div class="grid grid-cols-2 gap-6 mt-4">
                    <!-- Койка 2 (левая при входе) -->
                    <div class="relative">
                      <div
                        class="h-20 bg-gray-200 rounded-lg border-2 flex items-center justify-center"
                        :class="
                          getAccommodationInfo().bed === 2 || getAccommodationInfo().bed === '2'
                            ? 'border-blue-500 bg-blue-100'
                            : 'border-gray-300'
                        "
                      >
                        <span
                          class="text-sm font-medium"
                          :class="
                            getAccommodationInfo().bed === 2 || getAccommodationInfo().bed === '2'
                              ? 'text-blue-700'
                              : 'text-gray-600'
                          "
                        >
                          Койка 2
                        </span>
                        <div
                          v-if="
                            getAccommodationInfo().bed === 2 || getAccommodationInfo().bed === '2'
                          "
                          class="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"
                        >
                          <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            />
                          </svg>
                        </div>
                      </div>
                      <div class="text-xs text-gray-500 mt-2 text-center">Левая при входе</div>
                    </div>

                    <!-- Койка 1 (правая при входе) -->
                    <div class="relative">
                      <div
                        class="h-20 bg-gray-200 rounded-lg border-2 flex items-center justify-center"
                        :class="
                          getAccommodationInfo().bed === 1 || getAccommodationInfo().bed === '1'
                            ? 'border-blue-500 bg-blue-100'
                            : 'border-gray-300'
                        "
                      >
                        <span
                          class="text-sm font-medium"
                          :class="
                            getAccommodationInfo().bed === 1 || getAccommodationInfo().bed === '1'
                              ? 'text-blue-700'
                              : 'text-gray-600'
                          "
                        >
                          Койка 1
                        </span>
                        <div
                          v-if="
                            getAccommodationInfo().bed === 1 || getAccommodationInfo().bed === '1'
                          "
                          class="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"
                        >
                          <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            />
                          </svg>
                        </div>
                      </div>
                      <div class="text-xs text-gray-500 mt-2 text-center">Правая при входе</div>
                    </div>
                  </div>

                  <!-- Пояснение -->
                  <div class="mt-3 p-2 bg-blue-100 rounded text-xs text-blue-800">
                    <strong>Ваша койка выделена синим цветом</strong> и отмечена галочкой. В комнате
                    2 койки: левая и правая при входе.
                  </div>
                </div>
              </div>

              <!-- Статус размещения -->
              <div class="bg-gray-50/80 rounded-xl p-4 border border-gray-200/50">
                <h4 class="font-semibold text-gray-900 mb-2 flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Статус
                </h4>
                <span
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                >
                  <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Размещен
                </span>
              </div>
            </div>
          </div>

          <!-- Футер -->
          <div class="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200/50 flex justify-end">
            <button
              @click="showAccommodationModal = false"
              class="px-3 py-2 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-sm sm:text-base"
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useNotificationStore } from '@/stores/modules/notifications'
import { useStudentProfileStore } from '@/stores/modules/studentProfile'
import { useAuthStore } from '@/stores/modules/auth'
import { applicationsAPI, profileAPI } from '@/services/api'
import { documentsAPI } from '@/services/documentsService'

const router = useRouter()
const notificationStore = useNotificationStore()
const profileStore = useStudentProfileStore()
const authStore = useAuthStore()

// Состояние
const loading = ref(false)
const applications = ref([])
const selectedApplication = ref(null)

// Документы студента
const studentDocuments = ref([])
const documentsLoading = ref(false)

// Информация о размещении студента
const studentAccommodation = ref(null)
const accommodationLoading = ref(false)

// Модальное окно с информацией о размещении
const showAccommodationModal = ref(false)

// Методы
const isProfileComplete = computed(() => profileStore.isProfileComplete)
const handleSubmitApplication = async () => {
  try {
    await profileStore.fetchProfile()
    if (!profileStore.isProfileComplete) {
      notificationStore.showWarning(
        'Сначала завершите профиль, чтобы подать заявление.',
        'Профиль не завершён',
        { duration: 6000 },
      )
      router.push('/student/profile')
      return
    }
    router.push('/student/application')
  } catch (error) {
    notificationStore.showError('Не удалось проверить статус профиля', 'Ошибка')
  }
}

const loadApplications = async () => {
  try {
    loading.value = true

    const response = await applicationsAPI.getApplications({
      page: 1,
      limit: 50,
    })

    if (response.data.applications && response.data.applications.length > 0) {
      // Сортируем по дате подачи (самое последнее сверху)
      applications.value = response.data.applications.sort(
        (a, b) => new Date(b.submissionDate) - new Date(a.submissionDate),
      )

      // По умолчанию выбираем самое последнее заявление
      selectedApplication.value = applications.value[0]
    }
  } catch (error) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось загрузить информацию о заявлениях',
    })
  } finally {
    loading.value = false
  }
}

const selectApplication = (application) => {
  selectedApplication.value = application
}

const refreshApplications = async () => {
  loadApplications()
  // Сначала загружаем информацию о размещении, затем документы
  await loadStudentAccommodation()
  await loadStudentDocuments()
}

const getStatusClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'bg-yellow-100 text-yellow-800'
    case 'approved':
      return 'bg-green-100 text-green-800'
    case 'rejected':
      return 'bg-red-100 text-red-800'
    case 'draft':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusBorderClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'border-yellow-200 bg-yellow-50'
    case 'approved':
      return 'border-green-200 bg-green-50'
    case 'rejected':
      return 'border-red-200 bg-red-50'
    case 'draft':
      return 'border-gray-200 bg-gray-50'
    default:
      return 'border-gray-200 bg-gray-50'
  }
}

const getStatusIconClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'bg-yellow-100 text-yellow-600'
    case 'approved':
      return 'bg-green-100 text-green-600'
    case 'rejected':
      return 'bg-red-100 text-red-600'
    case 'draft':
      return 'bg-gray-100 text-gray-600'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

const getStatusLabel = (status) => {
  switch (status) {
    case 'submitted':
      return 'На рассмотрении'
    case 'approved':
      return 'Одобрено'
    case 'rejected':
      return 'Отклонено'
    case 'draft':
      return 'Черновик'
    default:
      return 'Неизвестно'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'submitted':
      return 'Заявление подано'
    case 'approved':
      return 'Заявление одобрено'
    case 'rejected':
      return 'Заявление отклонено'
    case 'draft':
      return 'Черновик заявления'
    default:
      return 'Статус неизвестен'
  }
}

const getStatusDescription = (status) => {
  switch (status) {
    case 'submitted':
      return 'Ваше заявление находится на рассмотрении у администрации'
    case 'approved':
      return 'Ваше заявление одобрено. Ожидайте назначения комнаты'
    case 'rejected':
      return 'Ваше заявление было отклонено администрацией'
    case 'draft':
      return 'Заявление сохранено как черновик'
    default:
      return 'Неизвестный статус заявления'
  }
}

const getRoomTypeLabel = (type) => {
  switch (type) {
    case 'single':
      return 'Одноместная'
    case 'double':
      return 'Двухместная'
    case 'triple':
      return 'Трехместная'
    default:
      return type
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Загрузка документов студента (только последний активный для текущего размещения)
const loadStudentDocuments = async () => {
  if (!authStore.user?.id) return

  documentsLoading.value = true
  try {
    const result = await documentsAPI.getStudentDocuments(authStore.user.id)

    if (hasActiveAccommodation.value && result.documents?.length > 0) {
      // Фильтруем только активные документы типа 'dormitory_direction'
      const activeDormitoryDocuments = result.documents.filter(
        (doc) => doc.is_active === true && doc.document_type === 'dormitory_direction',
      )

      if (activeDormitoryDocuments.length > 0) {
        // Берем только самый последний активный документ (по дате генерации)
        const latestDocument = activeDormitoryDocuments.sort(
          (a, b) => new Date(b.generated_at) - new Date(a.generated_at),
        )[0]

        studentDocuments.value = [latestDocument]
        console.log('Загружен последний активный документ:', latestDocument)
      } else {
        studentDocuments.value = []
        console.log('Нет активных документов для текущего размещения')
      }
    } else {
      studentDocuments.value = []
      console.log('Документы не загружены - нет активного размещения')
    }
  } catch (error) {
    console.error('Ошибка загрузки документов студента:', error)
    studentDocuments.value = []
  } finally {
    documentsLoading.value = false
  }
}

// Скачивание документа
const downloadDocument = async (document) => {
  try {
    await documentsAPI.downloadDocument(document.downloadUrl, document.file_name)
  } catch (error) {
    console.error('Ошибка скачивания документа:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось скачать документ',
    })
  }
}

// Просмотр документа в новой вкладке
const viewDocument = (document) => {
  window.open(document.downloadUrl, '_blank')
}

// Загрузка информации о размещении студента
const loadStudentAccommodation = async () => {
  if (!authStore.user?.id) return

  accommodationLoading.value = true
  try {
    const result = await profileAPI.getAccommodation()
    studentAccommodation.value = result.accommodation
    console.log('Загружена информация о размещении:', studentAccommodation.value)
  } catch (error) {
    console.error('Ошибка загрузки информации о размещении:', error)
    studentAccommodation.value = null
  } finally {
    accommodationLoading.value = false
  }
}

// Проверка, есть ли у студента активное размещение
const hasActiveAccommodation = computed(() => {
  return studentAccommodation.value && studentAccommodation.value.bedId
})

// Получение отформатированной информации о размещении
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

  // Определяем номер койки - проверяем разные возможные поля
  let bedNumber = 'Не назначено'
  if (accommodation.bedNumber !== undefined && accommodation.bedNumber !== null) {
    bedNumber = accommodation.bedNumber // Оставляем как число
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

// Получение текста расположения койки в комнате
const getBedLocationText = (bedNumber) => {
  if (!bedNumber || bedNumber === 'Не назначено') {
    return ''
  }

  // Преобразуем в число, если это строка
  const bedNum = typeof bedNumber === 'string' ? parseInt(bedNumber) : bedNumber

  switch (bedNum) {
    case 1:
      return 'правая сторона при входе'
    case 2:
      return 'левая сторона при входе'
    default:
      return `койка ${bedNum}`
  }
}

// Инициализация
onMounted(async () => {
  loadApplications()
  // Сначала загружаем информацию о размещении, затем документы
  await loadStudentAccommodation()
  await loadStudentDocuments()
})

// Экспортируем для использования в родительском компоненте
defineExpose({
  refreshApplications,
  hasActiveApplication: () =>
    applications.value.length > 0 && applications.value[0].status !== 'rejected',
  currentApplication: () => selectedApplication.value,
})
</script>
