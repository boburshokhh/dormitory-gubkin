<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-3 sm:py-6 px-2 sm:px-6 lg:px-8">
      <!-- Заголовок -->
      <div class="bg-white shadow rounded-lg mb-4 sm:mb-8">
        <div class="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
          <h1 class="text-lg sm:text-2xl font-bold text-gray-900 flex items-center">
            <svg
              class="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mr-2 sm:mr-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            Управление структурой общежитий
          </h1>
          <p class="text-xs sm:text-sm text-gray-600 mt-1">
            Добавляйте и настраивайте этажи, блоки и комнаты в общежитиях. Управляйте назначением
            студентов на койки.
          </p>
        </div>
      </div>

      <!-- Информационное сообщение -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-8">
        <div class="flex items-start">
          <svg
            class="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 mr-2 sm:mr-3 mt-0.5 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clip-rule="evenodd"
            />
          </svg>
          <div class="flex-1 min-w-0">
            <p class="text-xs sm:text-sm text-blue-800">
              <strong>Информация:</strong> Этот раздел предназначен только для управления структурой
              общежитий (этажи, блоки, комнаты). Для назначения студентов на койки используйте
              раздел
              <router-link to="/admin/rooms" class="underline hover:text-blue-900 font-medium">
                "Распределение студентов по комнатам" </router-link
              >. Экспорт комнат включает полную информацию о жильцах, статусе комнат и занятости.
            </p>
          </div>
        </div>
      </div>

      <!-- Уведомления -->
      <div
        v-if="showNotification"
        class="mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg"
        :class="
          notification.type === 'success'
            ? 'bg-green-50 border border-green-200'
            : 'bg-red-50 border border-red-200'
        "
      >
        <div class="flex items-center">
          <svg
            v-if="notification.type === 'success'"
            class="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
          </svg>
          <svg
            v-else
            class="w-4 h-4 sm:w-5 sm:h-5 text-red-400 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <span
            class="text-xs sm:text-sm"
            :class="notification.type === 'success' ? 'text-green-800' : 'text-red-800'"
          >
            {{ notification.message }}
          </span>
          <button
            @click="hideNotification"
            class="ml-auto"
            :class="
              notification.type === 'success'
                ? 'text-green-400 hover:text-green-600'
                : 'text-red-400 hover:text-red-600'
            "
          >
            <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Ошибка -->
      <div
        v-if="structureStore.error"
        class="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6"
      >
        <div class="flex items-center">
          <svg
            class="w-4 h-4 sm:w-5 sm:h-5 text-red-400 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <span class="text-xs sm:text-sm text-red-800">{{ structureStore.error }}</span>
          <button
            @click="structureStore.clearError()"
            class="ml-auto text-red-400 hover:text-red-600"
          >
            <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Выбор общежития -->
      <div class="bg-white shadow rounded-lg mb-4 sm:mb-8">
        <div class="px-3 sm:px-6 py-3 sm:py-6">
          <h2 class="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
            Выбор общежития
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
            <div
              v-for="dormitory in structureStore.dormitories"
              :key="dormitory.id"
              class="border rounded-lg p-3 sm:p-4 cursor-pointer transition-all duration-200"
              :class="
                structureStore.selectedDormitory?.id === dormitory.id
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300'
              "
              @click="selectDormitory(dormitory.id)"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1 min-w-0">
                  <h3 class="font-semibold text-gray-900 text-sm sm:text-base truncate">
                    {{ dormitory.name }}
                  </h3>
                  <p class="text-xs sm:text-sm text-gray-600 mt-1 truncate">
                    {{ dormitory.address }}
                  </p>
                  <div
                    class="mt-2 sm:mt-3 flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm"
                  >
                    <span
                      class="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded bg-blue-100 text-blue-800"
                    >
                      Тип {{ dormitory.type }}
                    </span>
                    <span class="text-gray-500 truncate">
                      {{ dormitory.type === 1 ? 'Этаж → Комнаты' : 'Этаж → Блоки → Комнаты' }}
                    </span>
                  </div>
                </div>
                <div
                  v-if="structureStore.selectedDormitory?.id === dormitory.id"
                  class="text-blue-500 flex-shrink-0"
                >
                  <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
              </div>

              <!-- Статистика -->
              <div
                v-if="getStats(dormitory.id)"
                class="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-gray-200"
              >
                <div class="grid grid-cols-3 gap-2 sm:gap-3 text-center text-xs sm:text-sm">
                  <div>
                    <div class="font-semibold text-gray-900">
                      {{ getStats(dormitory.id).totalFloors }}
                    </div>
                    <div class="text-gray-500">Этажей</div>
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">
                      {{ getStats(dormitory.id).totalRooms }}
                    </div>
                    <div class="text-gray-500">Комнат</div>
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">
                      {{ getStats(dormitory.id).totalBeds }}
                    </div>
                    <div class="text-gray-500">Мест</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Управление структурой -->
      <div v-if="structureStore.selectedDormitory" class="space-y-4 sm:space-y-8">
        <!-- Экспорт -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-3 sm:px-6 py-3 sm:py-4">
            <div
              class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0"
            >
              <div class="flex-1 min-w-0">
                <h2 class="text-base sm:text-lg font-semibold text-gray-900">Экспорт</h2>
                <p class="text-xs sm:text-sm text-gray-500 mt-1">
                  Скачать список комнат с информацией о жильцах и сводную информацию. Excel файл
                  содержит 3 листа: Комнаты, Жильцы и Статистика.
                </p>
              </div>
              <div class="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button
                  @click="downloadStructurePdf()"
                  class="px-3 py-1.5 sm:px-4 sm:py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors duration-200 text-xs sm:text-sm"
                >
                  Скачать PDF
                </button>
                <div class="flex flex-wrap gap-1 sm:gap-2">
                  <button
                    @click="downloadRoomsList('xlsx')"
                    class="px-2 py-1.5 sm:px-4 sm:py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200 text-xs sm:text-sm"
                  >
                    Excel
                  </button>
                  <button
                    @click="downloadRoomsList('csv')"
                    class="px-2 py-1.5 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 text-xs sm:text-sm"
                  >
                    CSV
                  </button>
                  <button
                    @click="downloadRoomsList('json')"
                    class="px-2 py-1.5 sm:px-4 sm:py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-200 text-xs sm:text-sm"
                  >
                    JSON
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Добавление этажа -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-3 sm:px-6 py-3 sm:py-6">
            <h2 class="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
              Добавить этаж
            </h2>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
              <div class="flex-1">
                <input
                  v-model.number="newFloorNumber"
                  type="number"
                  min="1"
                  :max="structureStore.selectedDormitory.maxFloors"
                  placeholder="Номер этажа"
                  class="w-full border border-gray-300 rounded-md px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                />
              </div>
              <button
                @click="addFloor"
                :disabled="!newFloorNumber"
                class="px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 text-xs sm:text-sm"
              >
                Добавить этаж
              </button>
            </div>
            <p class="text-xs sm:text-sm text-gray-500 mt-2">
              Максимальное количество этажей: {{ structureStore.selectedDormitory.maxFloors }}
            </p>
          </div>
        </div>

        <!-- Отображение этажей -->
        <div
          v-for="floor in structureStore.getFloors"
          :key="floor.id"
          class="bg-white shadow rounded-lg"
        >
          <div class="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
            <div class="flex items-center justify-between">
              <h3 class="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
                <svg
                  class="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                Этаж {{ floor.number }}
              </h3>
              <button
                @click="removeFloor(floor.number)"
                class="text-red-600 hover:text-red-800 p-1 rounded"
                title="Удалить этаж"
              >
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"
                    clip-rule="evenodd"
                  />
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 12.586 7.707 11.293a1 1 0 00-1.414 1.414L8.586 14l2.121-2.121a1 1 0 00-1.414-1.414L9 11.414l-1.293-1.293z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div class="px-3 sm:px-6 py-3 sm:py-6">
            <!-- DPS 1: Добавление комнат -->
            <div v-if="structureStore.selectedDormitory.type === 1">
              <div class="mb-3 sm:mb-4">
                <h4 class="font-medium text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                  Добавить комнату
                </h4>
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
                  <input
                    v-model="newRoomNumbers[floor.number]"
                    type="text"
                    placeholder="Напр.: 9, 10, 49а, 49б, 101"
                    class="flex-1 border border-gray-300 rounded-md px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  />
                  <button
                    @click="addRoom(floor.number)"
                    :disabled="!newRoomNumbers[floor.number]"
                    class="px-3 py-1.5 sm:px-4 sm:py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 text-xs sm:text-sm"
                  >
                    Добавить комнату
                  </button>
                </div>
                <p class="text-xs sm:text-sm text-gray-500 mt-1">Разрешены любые номера комнат</p>
              </div>

              <!-- Список комнат -->
              <div v-if="floor.rooms && floor.rooms.length > 0" class="space-y-3">
                <h5 class="font-medium text-gray-700 text-sm sm:text-base">Комнаты на этаже:</h5>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div
                    v-for="room in floor.rooms"
                    :key="room.id"
                    class="border rounded-lg p-3 sm:p-4 transition-colors duration-200"
                    :class="
                      room.isReserved
                        ? 'border-amber-400 bg-amber-50'
                        : 'border-gray-200 hover:border-gray-300'
                    "
                  >
                    <div class="flex items-center justify-between mb-2">
                      <span
                        class="font-semibold text-gray-900 flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
                      >
                        <span class="truncate">Комната {{ room.number }}</span>
                        <span
                          v-if="room.isReserved"
                          class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 flex-shrink-0"
                          title="Комната в резерве"
                          >Резерв</span
                        >
                        <span
                          v-if="room.isFemale"
                          class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800 flex-shrink-0"
                          title="Женская комната"
                          >Для девушек</span
                        >
                      </span>
                      <button
                        @click="removeRoom(floor.number, room.number)"
                        class="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                        title="Удалить комнату"
                      >
                        <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fill-rule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clip-rule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                    <div class="space-y-1">
                      <div
                        v-for="bed in room.beds"
                        :key="bed.id"
                        class="flex items-center justify-between text-xs sm:text-sm p-2 sm:p-3 rounded"
                        :class="
                          room.isReserved
                            ? 'bg-amber-50 text-amber-900 border border-amber-200 opacity-70'
                            : bed.isOccupied
                              ? 'bg-red-50 text-red-800 border border-red-200'
                              : 'bg-green-50 text-green-800 border border-green-200'
                        "
                      >
                        <div class="flex-1 min-w-0">
                          <div class="flex items-center justify-between">
                            <span class="font-medium truncate">Койка {{ bed.number }}</span>
                            <span
                              class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0"
                              :class="
                                room.isReserved
                                  ? 'bg-amber-100 text-amber-800'
                                  : bed.isOccupied
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-green-100 text-green-800'
                              "
                            >
                              {{
                                room.isReserved ? 'Резерв' : bed.isOccupied ? 'Занята' : 'Свободна'
                              }}
                            </span>
                          </div>
                          <div
                            v-if="!room.isReserved && bed.student"
                            class="mt-1 text-xs text-gray-600"
                          >
                            <p class="font-medium truncate">
                              {{ bed.student.lastName }} {{ bed.student.firstName }}
                            </p>
                            <p class="truncate">
                              {{ bed.student.groupName }} | Курс {{ bed.student.course }}
                            </p>
                            <p v-if="bed.assignedAt" class="text-xs">
                              Назначен: {{ formatDate(bed.assignedAt) }}
                            </p>
                          </div>
                          <div v-else-if="!room.isReserved" class="mt-1 text-xs text-gray-500">
                            Свободная койка
                          </div>
                          <div v-else class="mt-1 text-xs text-amber-700">
                            Комната в резерве — назначение недоступно
                          </div>
                        </div>
                      </div>
                      <div class="mt-2 sm:mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                        <button
                          @click="confirmToggleReserveRoom(room)"
                          class="px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm rounded-md"
                          :class="
                            room.isReserved
                              ? 'bg-gray-600 text-white hover:bg-gray-700'
                              : 'bg-amber-600 text-white hover:bg-amber-700'
                          "
                        >
                          {{ room.isReserved ? 'Снять с резерва' : 'В резерв' }}
                        </button>
                        <button
                          @click="confirmToggleFemaleRoom(room)"
                          class="px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm rounded-md"
                          :class="
                            room.isFemale
                              ? 'bg-gray-600 text-white hover:bg-gray-700'
                              : 'bg-pink-600 text-white hover:bg-pink-700'
                          "
                        >
                          {{ room.isFemale ? 'Сделать общую' : 'Для девушек' }}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="text-gray-500 text-center py-6 sm:py-8 text-sm">
                На этом этаже пока нет комнат
              </div>
            </div>

            <!-- DPS 2: Добавление блоков -->
            <div v-else>
              <div class="mb-3 sm:mb-4">
                <h4 class="font-medium text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                  Добавить блок
                </h4>
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
                  <input
                    v-model.number="newBlockNumbers[floor.number]"
                    type="number"
                    :min="floor.number * 100 + 1"
                    :max="floor.number * 100 + 99"
                    :placeholder="`${floor.number}01`"
                    class="flex-1 border border-gray-300 rounded-md px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  />
                  <select
                    v-model.number="newBlockRoomCounts[floor.number]"
                    class="border border-gray-300 rounded-md px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                  >
                    <option value="">Выберите</option>
                    <option value="1">1 комната</option>
                    <option value="2">2 комнаты</option>
                    <option value="3">3 комнаты</option>
                  </select>
                  <button
                    @click="addBlock(floor.number)"
                    :disabled="!newBlockNumbers[floor.number] || !newBlockRoomCounts[floor.number]"
                    class="px-3 py-1.5 sm:px-4 sm:py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 text-xs sm:text-sm"
                  >
                    Добавить блок
                  </button>
                </div>
                <p class="text-xs sm:text-sm text-gray-500 mt-1">
                  Номер блока должен начинаться с {{ floor.number }} (например:
                  {{ floor.number }}01, {{ floor.number }}03)
                </p>
              </div>

              <!-- Список блоков -->
              <div v-if="floor.blocks && floor.blocks.length > 0" class="space-y-3 sm:space-y-4">
                <h5 class="font-medium text-gray-700 text-sm sm:text-base">Блоки на этаже:</h5>
                <div class="space-y-4 sm:space-y-6">
                  <div
                    v-for="block in floor.blocks"
                    :key="block.id"
                    class="border border-purple-200 rounded-lg p-3 sm:p-4 bg-purple-50"
                  >
                    <div class="flex items-center justify-between mb-3 sm:mb-4">
                      <span class="font-semibold text-purple-900 text-base sm:text-lg"
                        >Блок {{ block.number }}</span
                      >
                      <button
                        @click="removeBlock(floor.number, block.number)"
                        class="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                        title="Удалить блок"
                      >
                        <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fill-rule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clip-rule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                      <div
                        v-for="room in block.rooms"
                        :key="room.id"
                        class="border rounded-lg p-2 sm:p-3"
                        :class="
                          room.isReserved
                            ? 'border-amber-400 bg-amber-50'
                            : 'border-gray-200 bg-white'
                        "
                      >
                        <div
                          class="font-medium text-gray-900 mb-2 flex items-center gap-1 sm:gap-2"
                        >
                          <span class="text-sm sm:text-base truncate"
                            >Комната {{ room.number }}</span
                          >
                          <span
                            v-if="room.isReserved"
                            class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 flex-shrink-0"
                            >Резерв</span
                          >
                          <span
                            v-if="room.isFemale"
                            class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800 flex-shrink-0"
                            >Для девушек</span
                          >
                        </div>
                        <div class="space-y-1">
                          <div
                            v-for="bed in room.beds"
                            :key="bed.id"
                            class="flex items-center justify-between text-xs sm:text-sm p-2 sm:p-3 rounded"
                            :class="
                              room.isReserved
                                ? 'bg-amber-50 text-amber-900 border border-amber-200 opacity-70'
                                : bed.isOccupied
                                  ? 'bg-red-50 text-red-800 border border-red-200'
                                  : 'bg-green-50 text-green-800 border border-green-200'
                            "
                          >
                            <div class="flex-1 min-w-0">
                              <div class="flex items-center justify-between">
                                <span class="font-medium truncate">Койка {{ bed.number }}</span>
                                <span
                                  class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0"
                                  :class="
                                    room.isReserved
                                      ? 'bg-amber-100 text-amber-800'
                                      : bed.isOccupied
                                        ? 'bg-red-100 text-red-800'
                                        : 'bg-green-100 text-green-800'
                                  "
                                >
                                  {{
                                    room.isReserved
                                      ? 'Резерв'
                                      : bed.isOccupied
                                        ? 'Занята'
                                        : 'Свободна'
                                  }}
                                </span>
                              </div>
                              <div
                                v-if="!room.isReserved && bed.student"
                                class="mt-1 text-xs text-gray-600"
                              >
                                <p class="font-medium truncate">
                                  {{ bed.student.lastName }} {{ bed.student.firstName }}
                                </p>
                                <p class="truncate">
                                  {{ bed.student.groupName }} | Курс {{ bed.student.course }}
                                </p>
                                <p v-if="bed.assignedAt" class="text-xs">
                                  Назначен: {{ formatDate(bed.assignedAt) }}
                                </p>
                              </div>
                              <div v-else-if="!room.isReserved" class="mt-1 text-xs text-gray-500">
                                Свободная койка
                              </div>
                              <div v-else class="mt-1 text-xs text-amber-700">
                                Комната в резерве — назначение недоступно
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="mt-2 sm:mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                          <button
                            @click="confirmToggleReserveRoom(room)"
                            class="px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm rounded-md"
                            :class="
                              room.isReserved
                                ? 'bg-gray-600 text-white hover:bg-gray-700'
                                : 'bg-amber-600 text-white hover:bg-amber-700'
                            "
                          >
                            {{ room.isReserved ? 'Снять с резерва' : 'В резерв' }}
                          </button>
                          <button
                            @click="confirmToggleFemaleRoom(room)"
                            class="px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm rounded-md"
                            :class="
                              room.isFemale
                                ? 'bg-gray-600 text-white hover:bg-gray-700'
                                : 'bg-pink-600 text-white hover:bg-pink-700'
                            "
                          >
                            {{ room.isFemale ? 'Сделать общую' : 'Для девушек' }}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="text-gray-500 text-center py-6 sm:py-8 text-sm">
                На этом этаже пока нет блоков
              </div>
            </div>
          </div>
        </div>

        <!-- Пустое состояние -->
        <div v-if="structureStore.getFloors.length === 0" class="bg-white shadow rounded-lg">
          <div class="px-3 sm:px-6 py-8 sm:py-12 text-center">
            <svg
              class="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3 sm:mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <h3 class="text-base sm:text-lg font-medium text-gray-900 mb-2">Нет этажей</h3>
            <p class="text-sm text-gray-600">
              Добавьте первый этаж, чтобы начать настройку структуры общежития
            </p>
          </div>
        </div>
      </div>

      <!-- Пустое состояние - общежитие не выбрано -->
      <div v-else class="bg-white shadow rounded-lg">
        <div class="px-3 sm:px-6 py-8 sm:py-12 text-center">
          <svg
            class="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3 sm:mb-4"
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
          <h3 class="text-base sm:text-lg font-medium text-gray-900 mb-2">Выберите общежитие</h3>
          <p class="text-sm text-gray-600">
            Выберите общежитие выше, чтобы начать управление его структурой
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useStructureStore } from '@/stores/modules/structure.js'

const structureStore = useStructureStore()

// Реактивные переменные для форм
const newFloorNumber = ref('')
const newRoomNumbers = ref({})
const newBlockNumbers = ref({})
const newBlockRoomCounts = ref({})

// Уведомления
const showNotification = ref(false)
const notification = ref({ type: 'success', message: '' })

// Функции
const selectDormitory = async (dormitoryId) => {
  try {
    await structureStore.selectDormitory(dormitoryId)

    // Загружаем полную структуру общежития для корректного отображения статистики
    if (structureStore.selectedDormitory) {
      await structureStore.loadDormitoryStructure(dormitoryId)
    }

    // Очищаем формы при смене общежития
    newFloorNumber.value = ''
    newRoomNumbers.value = {}
    newBlockNumbers.value = {}
    newBlockRoomCounts.value = {}
  } catch (error) {
    console.error('Ошибка при выборе общежития:', error)
    structureStore.error = 'Не удалось загрузить данные общежития'
  }
}

const addFloor = async () => {
  if (!structureStore.selectedDormitory) return

  const success = await structureStore.addFloor(
    structureStore.selectedDormitory.id,
    newFloorNumber.value,
  )

  if (success) {
    newFloorNumber.value = ''
  }
}

const addRoom = async (floorNumber) => {
  const roomNumber = newRoomNumbers.value[floorNumber]
  if (!roomNumber || !structureStore.selectedDormitory) return

  // Находим этаж по номеру
  const floor = structureStore.getFloorByNumber(floorNumber)
  if (!floor) return

  // Валидация
  const validationError = structureStore.validateRoomNumber(floorNumber, roomNumber)
  if (validationError) {
    structureStore.error = validationError
    return
  }

  const success = await structureStore.addRoomToFloor(floor.id, roomNumber)
  if (success) {
    newRoomNumbers.value[floorNumber] = ''
  }
}

const addBlock = async (floorNumber) => {
  const blockNumber = newBlockNumbers.value[floorNumber]
  const roomCount = newBlockRoomCounts.value[floorNumber]

  if (!blockNumber || !roomCount || !structureStore.selectedDormitory) return

  // Находим этаж по номеру
  const floor = structureStore.getFloorByNumber(floorNumber)
  if (!floor) return

  // Валидация
  let validationError = structureStore.validateBlockNumber(floorNumber, blockNumber)
  if (validationError) {
    structureStore.error = validationError
    return
  }

  validationError = structureStore.validateRoomCount(roomCount)
  if (validationError) {
    structureStore.error = validationError
    return
  }

  const success = await structureStore.addBlockToFloor(floor.id, blockNumber, roomCount)
  if (success) {
    newBlockNumbers.value[floorNumber] = ''
    newBlockRoomCounts.value[floorNumber] = ''
  }
}

const removeFloor = async (floorNumber) => {
  if (
    !confirm(
      `Вы уверены, что хотите удалить этаж ${floorNumber}? Все комнаты и блоки на этом этаже будут удалены.`,
    )
  ) {
    return
  }

  const floor = structureStore.getFloorByNumber(floorNumber)
  if (!floor) return

  await structureStore.removeFloor(floor.id, floorNumber)
}

const removeRoom = async (floorNumber, roomNumber) => {
  if (!confirm(`Вы уверены, что хотите удалить комнату ${roomNumber}?`)) {
    return
  }

  const floor = structureStore.getFloorByNumber(floorNumber)
  if (!floor) return

  const room = floor.rooms?.find((r) => r.number === roomNumber)
  if (!room) return

  await structureStore.removeRoom(room.id)
}

const removeBlock = async (floorNumber, blockNumber) => {
  if (
    !confirm(
      `Вы уверены, что хотите удалить блок ${blockNumber}? Все комнаты в этом блоке будут удалены.`,
    )
  ) {
    return
  }

  const floor = structureStore.getFloorByNumber(floorNumber)
  if (!floor) return

  const block = floor.blocks?.find((b) => b.number === blockNumber)
  if (!block) return

  await structureStore.removeBlock(block.id)
}

const getStats = (dormitoryId) => {
  const dormitory = structureStore.dormitories.find((d) => d.id === dormitoryId)
  if (!dormitory || !dormitory.floors) {
    return structureStore.getDormitoryStats(dormitoryId)
  }

  // Используем улучшенную функцию подсчета статистики
  const summary = computeDormitorySummary(dormitory)
  return {
    totalFloors: summary.totalFloors,
    totalRooms: summary.totalRooms,
    totalBeds: summary.totalBeds,
  }
}

const hideNotification = () => {
  showNotification.value = false
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Жизненный цикл
onMounted(async () => {
  try {
    await structureStore.loadDormitories()

    // Если есть выбранное общежитие, загружаем его структуру
    if (structureStore.selectedDormitory) {
      await structureStore.loadDormitoryStructure(structureStore.selectedDormitory.id)
    }
  } catch (error) {
    console.error('Ошибка при загрузке данных:', error)
    structureStore.error = 'Не удалось загрузить данные общежитий'
  }
})

// Подтверждение и переключение резерва комнаты
const confirmToggleReserveRoom = async (room) => {
  const target = !room.isReserved
  const question = target
    ? `Вы действительно хотите перевести комнату ${room.number} в резерв?`
    : `Вы действительно хотите вывести комнату ${room.number} из резерва?`
  if (!confirm(question)) return

  const ok = await structureStore.toggleRoomReserve(room.id, target)
  if (ok) {
    showNotification.value = true
    notification.value = {
      type: 'success',
      message: target
        ? `Комната ${room.number} переведена в резерв`
        : `Комната ${room.number} выведена из резерва`,
    }
    setTimeout(() => (showNotification.value = false), 2000)
  }
}

// Подтверждение и переключение признака женской комнаты
const confirmToggleFemaleRoom = async (room) => {
  const target = !room.isFemale
  const question = target
    ? `Сделать комнату ${room.number} женской?`
    : `Сделать комнату ${room.number} общей?`
  if (!confirm(question)) return

  const ok = await structureStore.toggleRoomFemale(room.id, target)
  if (ok) {
    showNotification.value = true
    notification.value = {
      type: 'success',
      message: target
        ? `Комната ${room.number} отмечена как женская`
        : `Комната ${room.number} больше не женская`,
    }
    setTimeout(() => (showNotification.value = false), 2000)
  }
}

// =====================
// Экспорт в PDF (pdfmake)
// =====================
const loadScript = (src) =>
  new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = src
    s.onload = resolve
    s.onerror = reject
    document.head.appendChild(s)
  })

const ensurePdfMake = async () => {
  if (window.pdfMake?.createPdf) return
  // Загружаем pdfmake и шрифты Roboto (с поддержкой кириллицы)
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/pdfmake.min.js')
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/vfs_fonts.js')
}

const computeDormitorySummary = (dormitory) => {
  let totalRooms = 0
  let totalBeds = 0
  let occupiedBeds = 0
  let reservedRooms = 0
  let femaleRooms = 0
  const floorStats = []

  for (const floor of dormitory.floors || []) {
    let floorRooms = 0
    let floorBeds = 0
    let floorOccupied = 0
    let floorReserved = 0

    if (floor.rooms) {
      for (const room of floor.rooms) {
        const beds = room.beds || []
        floorRooms += 1
        totalRooms += 1
        floorBeds += beds.length
        totalBeds += beds.length

        const roomOccupied = beds.filter((b) => b.isOccupied).length
        floorOccupied += roomOccupied
        occupiedBeds += roomOccupied

        if (room.isReserved) {
          floorReserved += 1
          reservedRooms += 1
        }

        if (room.isFemale) {
          femaleRooms += 1
        }
      }
    }

    if (floor.blocks) {
      for (const block of floor.blocks) {
        for (const room of block.rooms || []) {
          const beds = room.beds || []
          floorRooms += 1
          totalRooms += 1
          floorBeds += beds.length
          totalBeds += beds.length

          const roomOccupied = beds.filter((b) => b.isOccupied).length
          floorOccupied += roomOccupied
          occupiedBeds += roomOccupied

          if (room.isReserved) {
            floorReserved += 1
            reservedRooms += 1
          }

          if (room.isFemale) {
            femaleRooms += 1
          }
        }
      }
    }

    floorStats.push({
      number: floor.number,
      rooms: floorRooms,
      beds: floorBeds,
      occupied: floorOccupied,
      available: floorBeds - floorOccupied,
      reserved: floorReserved,
      occupancyRate: floorBeds > 0 ? Math.round((floorOccupied / floorBeds) * 100) : 0,
    })
  }

  const availableBeds = totalBeds - occupiedBeds
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0

  return {
    totalRooms,
    totalBeds,
    occupiedBeds,
    availableBeds,
    occupancyRate,
    reservedRooms,
    femaleRooms,
    floorStats,
    totalFloors: dormitory.floors?.length || 0,
  }
}

const buildContentForDormitory = (dormitory) => {
  const content = []
  const summary = computeDormitorySummary(dormitory)
  const currentDate = new Date().toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // Заголовок документа
  content.push({
    text: 'СТРУКТУРА ОБЩЕЖИТИЯ',
    style: 'title',
    alignment: 'center',
    margin: [0, 0, 0, 10],
  })

  // Информация о общежитии
  content.push({
    text: `${dormitory.name}`,
    style: 'header',
    alignment: 'center',
    margin: [0, 0, 0, 5],
  })

  if (dormitory.address) {
    content.push({
      text: `Адрес: ${dormitory.address}`,
      style: 'address',
      alignment: 'center',
      margin: [0, 0, 0, 15],
    })
  }

  // Дата составления отчета
  content.push({
    text: `Дата составления отчета: ${currentDate}`,
    style: 'date',
    alignment: 'right',
    margin: [0, 0, 0, 20],
  })

  // Общая статистика
  content.push({
    text: 'ОБЩАЯ СТАТИСТИКА',
    style: 'sectionHeader',
    margin: [0, 0, 0, 10],
  })

  const overviewTable = {
    table: {
      headerRows: 1,
      widths: ['*', 'auto', 'auto', 'auto', 'auto', 'auto'],
      body: [
        [
          { text: 'Показатель', style: 'tableHeader', fillColor: '#2563eb', color: 'white' },
          { text: 'Этажи', style: 'tableHeader', fillColor: '#2563eb', color: 'white' },
          { text: 'Комнаты', style: 'tableHeader', fillColor: '#2563eb', color: 'white' },
          { text: 'Места', style: 'tableHeader', fillColor: '#2563eb', color: 'white' },
          { text: 'Занято', style: 'tableHeader', fillColor: '#2563eb', color: 'white' },
          { text: 'Заполнено', style: 'tableHeader', fillColor: '#2563eb', color: 'white' },
        ],
        [
          { text: 'Всего', style: 'tableCell' },
          { text: String(summary.totalFloors), style: 'tableCell' },
          { text: String(summary.totalRooms), style: 'tableCell' },
          { text: String(summary.totalBeds), style: 'tableCell' },
          { text: String(summary.occupiedBeds), style: 'tableCell' },
          { text: `${summary.occupancyRate}%`, style: 'tableCell' },
        ],
      ],
    },
    layout: 'noBorders',
    margin: [0, 0, 0, 20],
  }
  content.push(overviewTable)

  // Дополнительная статистика
  const additionalStats = {
    table: {
      headerRows: 1,
      widths: ['*', '*', '*', '*'],
      body: [
        [
          { text: 'Комнаты в резерве', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
          { text: 'Женские комнаты', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
          { text: 'Общие комнаты', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
          { text: 'Свободные места', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
        ],
        [
          { text: String(summary.reservedRooms), style: 'tableCell' },
          { text: String(summary.femaleRooms || 0), style: 'tableCell' },
          {
            text: String((summary.totalRooms || 0) - (summary.femaleRooms || 0)),
            style: 'tableCell',
          },
          { text: String(summary.availableBeds), style: 'tableCell' },
        ],
      ],
    },
    layout: 'noBorders',
    margin: [0, 0, 0, 20],
  }
  content.push(additionalStats)
  // Статистика по этажам
  if (summary.floorStats.length > 0) {
    content.push({
      text: 'СТАТИСТИКА ПО ЭТАЖАМ',
      style: 'sectionHeader',
      margin: [0, 0, 0, 10],
    })

    const floorStatsBody = [
      [
        { text: 'Этаж', style: 'tableHeader', fillColor: '#059669', color: 'white' },
        { text: 'Комнат', style: 'tableHeader', fillColor: '#059669', color: 'white' },
        { text: 'Мест', style: 'tableHeader', fillColor: '#059669', color: 'white' },
        { text: 'Занято', style: 'tableHeader', fillColor: '#059669', color: 'white' },
        { text: 'Свободно', style: 'tableHeader', fillColor: '#059669', color: 'white' },
        { text: 'Резерв', style: 'tableHeader', fillColor: '#059669', color: 'white' },
        { text: 'Заполнено', style: 'tableHeader', fillColor: '#059669', color: 'white' },
      ],
    ]

    for (const floorStat of summary.floorStats) {
      floorStatsBody.push([
        { text: String(floorStat.number), style: 'tableCell' },
        { text: String(floorStat.rooms), style: 'tableCell' },
        { text: String(floorStat.beds), style: 'tableCell' },
        { text: String(floorStat.occupied), style: 'tableCell' },
        { text: String(floorStat.available), style: 'tableCell' },
        { text: String(floorStat.reserved), style: 'tableCell' },
        { text: `${floorStat.occupancyRate}%`, style: 'tableCell' },
      ])
    }

    content.push({
      table: {
        headerRows: 1,
        widths: ['auto', 'auto', 'auto', 'auto', 'auto', 'auto', 'auto'],
        body: floorStatsBody,
      },
      layout: 'noBorders',
      margin: [0, 0, 0, 25],
    })
  }

  // Детальная информация по этажам
  content.push({
    text: 'ДЕТАЛЬНАЯ ИНФОРМАЦИЯ ПО ЭТАЖАМ',
    style: 'sectionHeader',
    margin: [0, 0, 0, 15],
  })

  for (const floor of dormitory.floors || []) {
    content.push({
      text: `Этаж ${floor.number}`,
      style: 'floorHeader',
      margin: [0, 10, 0, 8],
    })

    if (floor.rooms) {
      // ДПС 1: комнаты на этаже
      const body = [
        [
          { text: 'Комната', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
          { text: 'Койки', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
          { text: 'Заняты', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
          { text: 'Свободны', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
          { text: 'Статус', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
          { text: 'Назначение', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
          { text: 'Жильцы', style: 'tableHeader', fillColor: '#7c3aed', color: 'white' },
        ],
      ]

      for (const room of floor.rooms) {
        const beds = room.beds || []
        const occ = beds.filter((b) => b.isOccupied).length
        const status = room.isReserved ? 'Резерв' : occ === beds.length ? 'Заполнена' : 'Доступна'

        // Информация о жильцах
        const residents = beds
          .filter((b) => b.student)
          .map((b) => `${b.student.lastName} ${b.student.firstName} (койка ${b.number})`)
          .join('; ')
        const residentsText = residents || 'Нет жильцов'
        body.push([
          { text: String(room.number), style: 'tableCell' },
          { text: String(beds.length), style: 'tableCell' },
          { text: String(occ), style: 'tableCell' },
          { text: String(beds.length - occ), style: 'tableCell' },
          { text: status, style: 'tableCell' },
          { text: room.isFemale ? 'Для девушек' : '—', style: 'tableCell' },
          { text: residentsText, style: 'tableCell', fontSize: 8 },
        ])
      }

      content.push({
        table: {
          headerRows: 1,
          widths: ['auto', 'auto', 'auto', 'auto', 'auto', 'auto', '*'],
          body,
        },
        layout: 'noBorders',
        margin: [0, 0, 0, 15],
      })
    }

    if (floor.blocks) {
      for (const block of floor.blocks) {
        content.push({
          text: `Блок ${block.number}`,
          style: 'blockHeader',
          margin: [0, 8, 0, 6],
        })

        const body = [
          [
            { text: 'Комната', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
            { text: 'Койки', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
            { text: 'Заняты', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
            { text: 'Свободны', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
            { text: 'Статус', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
            { text: 'Назначение', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
            { text: 'Жильцы', style: 'tableHeader', fillColor: '#dc2626', color: 'white' },
          ],
        ]

        for (const room of block.rooms || []) {
          const beds = room.beds || []
          const occ = beds.filter((b) => b.isOccupied).length
          const status = room.isReserved ? 'Резерв' : occ === beds.length ? 'Заполнена' : 'Доступна'

          // Информация о жильцах
          const residents = beds
            .filter((b) => b.student)
            .map((b) => `${b.student.lastName} ${b.student.firstName} (койка ${b.number})`)
            .join('; ')
          const residentsText = residents || 'Нет жильцов'
          body.push([
            { text: String(room.number), style: 'tableCell' },
            { text: String(beds.length), style: 'tableCell' },
            { text: String(occ), style: 'tableCell' },
            { text: String(beds.length - occ), style: 'tableCell' },
            { text: status, style: 'tableCell' },
            { text: room.isFemale ? 'Для девушек' : '—', style: 'tableCell' },
            { text: residentsText, style: 'tableCell', fontSize: 8 },
          ])
        }

        content.push({
          table: {
            headerRows: 1,
            widths: ['auto', 'auto', 'auto', 'auto', 'auto', 'auto', '*'],
            body,
          },
          layout: 'noBorders',
          margin: [0, 0, 0, 15],
        })
      }
    }
  }

  // Добавляем отдельный раздел с детальной информацией о жильцах
  content.push({
    pageBreak: 'before',
    text: 'ДЕТАЛЬНАЯ ИНФОРМАЦИЯ О ЖИЛЬЦАХ',
    style: 'sectionHeader',
    margin: [0, 0, 0, 15],
  })

  const allResidents = []

  // Собираем всех жильцов из всех комнат
  for (const floor of dormitory.floors || []) {
    if (floor.rooms) {
      for (const room of floor.rooms) {
        const beds = room.beds || []
        for (const bed of beds) {
          if (bed.student) {
            allResidents.push({
              roomNumber: room.number,
              floorNumber: floor.number,
              bedNumber: bed.number,
              studentName:
                `${bed.student.lastName} ${bed.student.firstName} ${bed.student.middleName || ''}`.trim(),
              studentId: bed.student.studentId || bed.student.student_id || 'Не указан',
              groupName: bed.student.groupName || 'Не указана',
              course: bed.student.course || 'Не указан',
              assignedAt: bed.assignedAt || bed.assigned_at || 'Не указана',
            })
          }
        }
      }
    }

    if (floor.blocks) {
      for (const block of floor.blocks) {
        for (const room of block.rooms || []) {
          const beds = room.beds || []
          for (const bed of beds) {
            if (bed.student) {
              allResidents.push({
                roomNumber: room.number,
                floorNumber: floor.number,
                bedNumber: bed.number,
                studentName:
                  `${bed.student.lastName} ${bed.student.firstName} ${bed.student.middleName || ''}`.trim(),
                studentId: bed.student.studentId || bed.student.student_id || 'Не указан',
                groupName: bed.student.groupName || 'Не указана',
                course: bed.student.course || 'Не указан',
                assignedAt: bed.assignedAt || bed.assigned_at || 'Не указана',
              })
            }
          }
        }
      }
    }
  }

  if (allResidents.length > 0) {
    const residentsTable = {
      table: {
        headerRows: 1,
        widths: ['auto', 'auto', 'auto', '*', 'auto', 'auto', 'auto', 'auto'],
        body: [
          [
            { text: 'Комната', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'Этаж', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'Койка', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'ФИО студента', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'Студенческий №', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'Группа', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'Курс', style: 'tableHeader', fillColor: '#059669', color: 'white' },
            { text: 'Дата назначения', style: 'tableHeader', fillColor: '#059669', color: 'white' },
          ],
          ...allResidents.map((resident) => [
            { text: String(resident.roomNumber), style: 'tableCell' },
            { text: String(resident.floorNumber), style: 'tableCell' },
            { text: String(resident.bedNumber), style: 'tableCell' },
            { text: resident.studentName, style: 'tableCell' },
            { text: String(resident.studentId), style: 'tableCell' },
            { text: String(resident.groupName), style: 'tableCell' },
            { text: String(resident.course), style: 'tableCell' },
            { text: String(resident.assignedAt), style: 'tableCell' },
          ]),
        ],
      },
      layout: 'noBorders',
      margin: [0, 0, 0, 20],
    }
    content.push(residentsTable)
  } else {
    content.push({
      text: 'Нет данных о жильцах',
      style: 'date',
      alignment: 'center',
      margin: [0, 20, 0, 20],
    })
  }

  return content
}

const downloadStructurePdf = async () => {
  const dorm = structureStore.selectedDormitory
  if (!dorm) return

  // Убедимся, что загружена полная структура
  if (!dorm.floors) {
    await structureStore.loadDormitoryStructure(dorm.id)
  }

  await ensurePdfMake()
  const content = buildContentForDormitory(structureStore.selectedDormitory)

  const docDefinition = {
    pageSize: 'A4',
    pageMargins: [40, 60, 40, 60],
    defaultStyle: {
      font: 'Roboto',
      fontSize: 10,
      lineHeight: 1.3,
    },
    styles: {
      title: {
        fontSize: 18,
        bold: true,
        color: '#1f2937',
      },
      header: {
        fontSize: 16,
        bold: true,
        color: '#374151',
      },
      address: {
        fontSize: 12,
        color: '#6b7280',
        italics: true,
      },
      date: {
        fontSize: 9,
        color: '#9ca3af',
      },
      sectionHeader: {
        fontSize: 14,
        bold: true,
        color: '#1f2937',
        margin: [0, 15, 0, 8],
      },
      floorHeader: {
        fontSize: 13,
        bold: true,
        color: '#4338ca',
      },
      blockHeader: {
        fontSize: 12,
        bold: true,
        color: '#7c2d12',
      },
      tableHeader: {
        bold: true,
        fontSize: 9,
        alignment: 'center',
      },
      tableCell: {
        fontSize: 9,
        alignment: 'center',
      },
    },
    content,
    footer: function (currentPage, pageCount) {
      return {
        text: `Страница ${currentPage} из ${pageCount}`,
        alignment: 'center',
        fontSize: 8,
        color: '#9ca3af',
        margin: [0, 10, 0, 0],
      }
    },
  }

  const fileName = `Структура_${dorm.name.replace(/[^\wА-Яа-яЁё\- ]+/g, '')}_${new Date().toISOString().slice(0, 10)}.pdf`
  window.pdfMake.createPdf(docDefinition).download(fileName)
}

// Экспорт списка комнат с информацией о жильцах
const downloadRoomsList = async (format = 'csv') => {
  if (!structureStore.selectedDormitory) {
    showNotification.value = true
    notification.value = {
      type: 'error',
      message: 'Сначала выберите общежитие',
    }
    setTimeout(() => (showNotification.value = false), 3000)
    return
  }

  try {
    const success = await structureStore.exportRoomsList(format)

    if (success) {
      showNotification.value = true
      notification.value = {
        type: 'success',
        message: `Список комнат успешно экспортирован в формате ${format.toUpperCase()}. ${
          format === 'xlsx'
            ? 'Файл содержит 3 листа: Комнаты, Жильцы и Статистика'
            : format === 'csv'
              ? 'Файл содержит детальную информацию о комнатах и жильцах'
              : 'Файл содержит полную информацию в JSON формате'
        }`,
      }
      setTimeout(() => (showNotification.value = false), 5000)
    }
  } catch (error) {
    console.error('Ошибка экспорта комнат:', error)
    showNotification.value = true
    notification.value = {
      type: 'error',
      message: 'Ошибка при экспорте списка комнат',
    }
    setTimeout(() => (showNotification.value = false), 3000)
  }
}
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>
