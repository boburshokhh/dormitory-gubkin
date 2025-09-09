<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-3 sm:py-6 px-2 sm:px-6 lg:px-8">
      <!-- Заголовок -->
      <div class="bg-white shadow rounded-lg mb-4 sm:mb-8">
        <div class="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
          <h1 class="text-lg sm:text-2xl font-bold text-gray-900 flex items-center">
            <svg
              class="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-2 sm:mr-3"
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
            Распределение студентов по комнатам
          </h1>
          <p class="text-xs sm:text-sm text-gray-600 mt-1">
            Назначайте одобренных студентов на койки в общежитиях
          </p>
        </div>
      </div>

      <!-- Фильтры комнат -->
      <div class="bg-white shadow rounded-lg mb-4 sm:mb-8">
        <div class="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
          <h2 class="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
            Фильтры комнат
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <!-- Фильтр по типу комнаты -->
            <div class="flex flex-col">
              <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >Тип комнаты</label
              >
              <select
                v-model="roomFilter"
                class="w-full border rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
              >
                <option value="">Все комнаты</option>
                <option value="empty">Пустые комнаты</option>
                <option value="available">Свободные койки</option>
                <option value="female">Женские комнаты</option>
                <option value="reserved">Резервные комнаты</option>
                <option value="occupied">Занятые комнаты</option>
              </select>
            </div>

            <!-- Фильтр по этажу -->
            <div class="flex flex-col">
              <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Этаж</label>
              <select
                v-model="floorFilter"
                class="w-full border rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
              >
                <option value="">Все этажи</option>
                <option v-for="floor in availableFloors" :key="floor" :value="floor">
                  {{ floor }} этаж
                </option>
              </select>
            </div>

            <!-- Фильтр по количеству свободных мест -->
            <div class="flex flex-col">
              <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >Свободных мест</label
              >
              <select
                v-model="availableBedsFilter"
                class="w-full border rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
              >
                <option value="">Любое количество</option>
                <option value="1">1 место</option>
                <option value="2">2 места</option>
                <option value="3">3 места</option>
                <option value="4">4 места</option>
              </select>
            </div>

            <!-- Кнопки экспорта -->
            <div class="flex flex-col justify-end">
              <div class="flex gap-2">
                <button
                  @click="exportToExcel"
                  class="flex-1 px-2 py-1.5 sm:px-3 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs sm:text-sm flex items-center justify-center"
                  title="Экспорт отфильтрованных комнат в Excel"
                >
                  <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Excel
                </button>
                <button
                  @click="exportToPdf"
                  class="flex-1 px-2 py-1.5 sm:px-3 sm:py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-xs sm:text-sm flex items-center justify-center"
                  title="Экспорт отфильтрованных комнат в PDF"
                >
                  <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Индикатор активных фильтров и статистика -->
      <div
        v-if="
          roomFilter ||
          floorFilter ||
          availableBedsFilter ||
          (structureStore.selectedDormitory && filteredFloors.length > 0)
        "
        class="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6"
      >
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
          <div class="flex flex-wrap gap-1 sm:gap-2">
            <span
              v-if="roomFilter || floorFilter || availableBedsFilter"
              class="text-xs sm:text-sm text-blue-800 font-medium"
              >Активные фильтры:</span
            >
            <span v-else class="text-xs sm:text-sm text-blue-800 font-medium">Статистика:</span>
            <span
              v-if="roomFilter"
              class="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              {{ getFilterText(roomFilter) }}
            </span>
            <span
              v-if="floorFilter"
              class="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
            >
              {{ floorFilter }} этаж
            </span>
            <span
              v-if="availableBedsFilter"
              class="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
            >
              {{ availableBedsFilter }} свободных мест
            </span>
            <span
              class="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
            >
              Найдено: {{ getTotalRoomsCount() }} комнат
            </span>
          </div>
          <button
            v-if="roomFilter || floorFilter || availableBedsFilter"
            @click="resetFilters"
            class="px-2 py-1 sm:px-3 sm:py-1 text-xs sm:text-sm text-blue-600 hover:text-blue-800 underline self-start sm:self-auto"
            title="Сбросить все фильтры"
          >
            Сбросить фильтры
          </button>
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
                  ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                  : 'border-gray-200 hover:border-gray-300'
              "
              @click="selectDormitory(dormitory.id)"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="font-semibold text-gray-900 text-sm sm:text-base">
                    {{ dormitory.name }}
                  </h3>
                  <p class="text-xs sm:text-sm text-gray-600 mt-1">{{ dormitory.address }}</p>
                  <div
                    class="mt-2 sm:mt-3 flex items-center space-x-2 sm:space-x-4 text-xs sm:text-sm"
                  >
                    <span
                      class="inline-flex items-center px-1.5 py-0.5 sm:px-2 sm:py-1 rounded bg-green-100 text-green-800"
                    >
                      Тип {{ dormitory.type }}
                    </span>
                  </div>
                </div>
                <div
                  v-if="structureStore.selectedDormitory?.id === dormitory.id"
                  class="text-green-500"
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
                <div class="grid grid-cols-4 gap-2 sm:gap-3 text-center text-xs sm:text-sm">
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
                  <div>
                    <div class="font-semibold text-green-600">
                      {{ getStats(dormitory.id).occupiedBeds }}
                    </div>
                    <div class="text-gray-500">Занято</div>
                  </div>
                  <div>
                    <div class="font-semibold text-blue-600">
                      {{ getStats(dormitory.id).availableBeds }}
                    </div>
                    <div class="text-gray-500">Свободно</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Отображение комнат -->
      <div v-if="structureStore.selectedDormitory" class="space-y-4 sm:space-y-8">
        <!-- Этажи -->
        <div v-for="floor in filteredFloors" :key="floor.id" class="bg-white shadow rounded-lg">
          <div class="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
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
          </div>

          <div class="px-3 sm:px-6 py-3 sm:py-6">
            <!-- ДПС 1: Комнаты напрямую -->
            <div v-if="structureStore.selectedDormitory.type === 1">
              <div v-if="floor.rooms && floor.rooms.length > 0" class="space-y-3 sm:space-y-4">
                <h5 class="font-medium text-gray-700 text-sm sm:text-base">Комнаты на этаже:</h5>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div
                    v-for="room in floor.rooms"
                    :key="room.id"
                    class="border rounded-lg p-3 sm:p-4 hover:border-gray-300 transition-colors duration-200"
                    :class="getRoomBorderClass(room)"
                  >
                    <div class="flex items-center justify-between mb-2 sm:mb-3">
                      <div class="flex items-center gap-1 sm:gap-2">
                        <span class="font-semibold text-gray-900 text-sm sm:text-base"
                          >Комната {{ room.number }}</span
                        >
                        <span
                          v-if="room.isReserved"
                          class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
                          title="Комната в резерве"
                        >
                          <svg
                            class="w-2 h-2 sm:w-3 sm:h-3 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fill-rule="evenodd"
                              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                              clip-rule="evenodd"
                            />
                          </svg>
                          Резерв
                        </span>
                        <span
                          v-if="room.isFemale"
                          class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800"
                          title="Женская комната"
                        >
                          <svg
                            class="w-2 h-2 sm:w-3 sm:h-3 mr-1"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              d="M10 2a6 6 0 100 12 6 6 0 000-12zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z"
                            />
                            <path d="M7 17h6a1 1 0 110 2H7a1 1 0 110-2z" />
                          </svg>
                          Для девушек
                        </span>
                      </div>
                      <span class="text-xs sm:text-sm text-gray-500">
                        {{ room.occupiedBeds }}/{{ room.bedCount }} занято
                      </span>
                    </div>
                    <div class="space-y-1 sm:space-y-2">
                      <div
                        v-for="bed in room.beds"
                        :key="bed.id"
                        class="flex items-center justify-between text-xs sm:text-sm p-2 sm:p-3 rounded cursor-pointer hover:bg-gray-50 transition-colors"
                        :class="
                          bed.isOccupied
                            ? 'bg-red-50 text-red-800 border border-red-200'
                            : 'bg-green-50 text-green-800 border border-green-200'
                        "
                        @click="openBedModal(bed, `Комната ${room.number}`, room)"
                      >
                        <div class="flex-1 min-w-0">
                          <div class="flex items-center justify-between">
                            <span class="font-medium truncate">Койка {{ bed.number }}</span>
                            <span
                              class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0"
                              :class="
                                bed.isOccupied
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-green-100 text-green-800'
                              "
                            >
                              {{ bed.isOccupied ? 'Занята' : 'Свободна' }}
                            </span>
                          </div>
                          <div v-if="bed.student" class="mt-1 text-xs text-gray-600">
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
                          <div v-else class="mt-1 text-xs text-gray-500">
                            Нажмите для назначения студента
                          </div>
                        </div>
                        <svg
                          class="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 ml-1 sm:ml-2 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M9 5l7 7-7 7"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="text-gray-500 text-center py-6 sm:py-8 text-sm">
                На этом этаже пока нет комнат
              </div>
            </div>

            <!-- ДПС 2: Блоки -->
            <div v-else>
              <div v-if="floor.blocks && floor.blocks.length > 0" class="space-y-4 sm:space-y-6">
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
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                      <div
                        v-for="room in block.rooms"
                        :key="room.id"
                        class="border rounded-lg p-2 sm:p-3 bg-white"
                        :class="getRoomBorderClass(room)"
                      >
                        <div
                          class="font-medium text-gray-900 mb-2 flex items-center justify-between"
                        >
                          <div class="flex items-center gap-1 sm:gap-2">
                            <span class="text-sm sm:text-base"
                              >Комната {{ room.blockRoomNumber || room.number }}</span
                            >
                            <span
                              v-if="room.isReserved"
                              class="inline-flex items-center px-1 py-0.5 sm:px-1.5 sm:py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
                              title="Комната в резерве"
                            >
                              <svg
                                class="w-2 h-2 sm:w-3 sm:h-3 mr-1"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fill-rule="evenodd"
                                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                  clip-rule="evenodd"
                                />
                              </svg>
                              Резерв
                            </span>
                            <span
                              v-if="room.isFemale"
                              class="inline-flex items-center px-1 py-0.5 sm:px-1.5 sm:py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800"
                              title="Женская комната"
                            >
                              <svg
                                class="w-2 h-2 sm:w-3 sm:h-3 mr-1"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  d="M10 2a6 6 0 100 12 6 6 0 000-12zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z"
                                />
                                <path d="M7 17h6a1 1 0 110 2H7a1 1 0 110-2z" />
                              </svg>
                              Для девушек
                            </span>
                          </div>
                          <span class="text-xs sm:text-sm text-gray-500">
                            {{ room.occupiedBeds }}/{{ room.bedCount }}
                          </span>
                        </div>
                        <div class="space-y-1 sm:space-y-2">
                          <div
                            v-for="bed in room.beds"
                            :key="bed.id"
                            class="flex items-center justify-between text-xs sm:text-sm p-2 sm:p-3 rounded cursor-pointer hover:bg-gray-50 transition-colors"
                            :class="
                              bed.isOccupied
                                ? 'bg-red-50 text-red-800 border border-red-200'
                                : 'bg-green-50 text-green-800 border border-green-200'
                            "
                            @click="
                              openBedModal(
                                bed,
                                `Блок ${block.number}, Комната ${room.blockRoomNumber || room.number}`,
                                room,
                              )
                            "
                          >
                            <div class="flex-1 min-w-0">
                              <div class="flex items-center justify-between">
                                <span class="font-medium truncate">Койка {{ bed.number }}</span>
                                <span
                                  class="inline-flex items-center px-1 py-0.5 sm:px-2 sm:py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0"
                                  :class="
                                    bed.isOccupied
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-green-100 text-green-800'
                                  "
                                >
                                  {{ bed.isOccupied ? 'Занята' : 'Свободна' }}
                                </span>
                              </div>
                              <div v-if="bed.student" class="mt-1 text-xs text-gray-600">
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
                              <div v-else class="mt-1 text-xs text-gray-500">
                                Нажмите для назначения студента
                              </div>
                            </div>
                            <svg
                              class="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 ml-1 sm:ml-2 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M9 5l7 7-7 7"
                              ></path>
                            </svg>
                          </div>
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
        <div v-if="filteredFloors.length === 0" class="bg-white shadow rounded-lg">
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
            <h3 class="text-base sm:text-lg font-medium text-gray-900 mb-2">Комнаты не найдены</h3>
            <p class="text-sm text-gray-600">
              {{
                roomFilter || floorFilter || availableBedsFilter
                  ? 'Попробуйте изменить параметры фильтрации'
                  : 'В этом общежитии пока нет этажей с комнатами'
              }}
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
            Выберите общежитие выше, чтобы начать распределение студентов по комнатам
          </p>
        </div>
      </div>
    </div>

    <!-- Модальное окно управления койками для одобренных студентов -->
    <BedManagementModal
      :show="showBedModal"
      :bed="selectedBed"
      :room-info="selectedRoomInfo"
      :room="selectedRoom"
      :approved-only="true"
      @close="closeBedModal"
      @success="handleBedSuccess"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useStructureStore } from '@/stores/modules/structure.js'
import BedManagementModal from '@/components/admin/BedManagementModal.vue'
import * as XLSX from 'xlsx'

const structureStore = useStructureStore()

// Управление койками
const showBedModal = ref(false)
const selectedBed = ref(null)
const selectedRoomInfo = ref('')
const selectedRoom = ref(null)

// Уведомления
const showNotification = ref(false)
const notification = ref({ type: 'success', message: '' })

// Фильтры
const roomFilter = ref('')
const floorFilter = ref('')
const availableBedsFilter = ref('')

// Computed свойства для фильтрации
const availableFloors = computed(() => {
  if (!structureStore.selectedDormitory) return []
  const floors = new Set()
  structureStore.getFloors.forEach((floor) => {
    floors.add(floor.number)
  })
  return Array.from(floors).sort((a, b) => a - b)
})

const filteredFloors = computed(() => {
  if (!structureStore.selectedDormitory) return []

  return structureStore.getFloors
    .map((floor) => {
      // Фильтруем комнаты на этаже
      let filteredRooms = []

      if (structureStore.selectedDormitory.type === 1) {
        // ДПС 1: комнаты напрямую
        filteredRooms = (floor.rooms || []).filter((room) => {
          return filterRoom(room, floor.number)
        })
      } else {
        // ДПС 2: блоки
        filteredRooms = (floor.blocks || [])
          .map((block) => ({
            ...block,
            rooms: (block.rooms || []).filter((room) => {
              return filterRoom(room, floor.number)
            }),
          }))
          .filter((block) => block.rooms.length > 0)
      }

      return {
        ...floor,
        rooms: filteredRooms,
        blocks: filteredRooms,
      }
    })
    .filter((floor) => {
      if (structureStore.selectedDormitory.type === 1) {
        return floor.rooms && floor.rooms.length > 0
      } else {
        return floor.blocks && floor.blocks.length > 0
      }
    })
})

// Функция фильтрации комнаты
const filterRoom = (room, floorNumber) => {
  // Фильтр по этажу
  if (floorFilter.value && floorNumber !== parseInt(floorFilter.value)) {
    return false
  }

  // Фильтр по количеству свободных мест
  if (availableBedsFilter.value) {
    const availableBeds = room.beds.filter((bed) => !bed.isOccupied).length
    if (availableBeds !== parseInt(availableBedsFilter.value)) {
      return false
    }
  }

  // Фильтр по типу комнаты
  switch (roomFilter.value) {
    case 'empty':
      return room.occupiedBeds === 0
    case 'available':
      return room.occupiedBeds < room.bedCount
    case 'female':
      return room.isFemale
    case 'reserved':
      return room.isReserved
    case 'occupied':
      return room.occupiedBeds === room.bedCount
    default:
      return true
  }
}

// Функции экспорта
const exportToExcel = async () => {
  try {
    // Проверяем, что общежитие выбрано
    if (!structureStore.selectedDormitory) {
      showNotification.value = true
      notification.value = {
        type: 'error',
        message: 'Сначала выберите общежитие',
      }
      setTimeout(() => hideNotification(), 3000)
      return
    }

    // Получаем полную информацию о студентах с проживанием
    const { structureAPI } = await import('@/services/api')
    const studentsWithDetails = await structureAPI.getStudentsWithDetails({
      dormitory_id: structureStore.selectedDormitory.id,
    })

    const roomsData = []

    // Проверяем, что есть данные для экспорта
    if (studentsWithDetails.length === 0) {
      showNotification.value = true
      notification.value = {
        type: 'error',
        message:
          'Нет данных для экспорта. В выбранном общежитии нет студентов с назначенными койками.',
      }
      setTimeout(() => hideNotification(), 3000)
      return
    }

    // Функция для фильтрации студентов при экспорте
    const shouldIncludeStudent = (student) => {
      // Фильтр по этажу
      if (floorFilter.value && student.floor.number !== parseInt(floorFilter.value)) {
        return false
      }

      // Фильтр по типу комнаты
      switch (roomFilter.value) {
        case 'empty':
          return false // Пустые комнаты не имеют студентов
        case 'available':
          return false // Свободные койки не имеют студентов
        case 'female':
          return student.gender === 'female'
        case 'reserved':
          return false // Резервные комнаты не должны иметь студентов
        case 'occupied':
          return true // Занятые комнаты имеют студентов
        default:
          return true
      }
    }

    // Создаем данные для экспорта
    studentsWithDetails.forEach((student) => {
      if (shouldIncludeStudent(student)) {
        const roomDisplayNumber = student.block
          ? `${student.block.number}-${student.room.blockRoomNumber || student.room.number}`
          : student.room.number

        roomsData.push({
          Общежитие: student.dormitory.name,
          Этаж: student.floor.number,
          Блок: student.block?.number || '—',
          Комната: roomDisplayNumber,
          Койка: student.bed.number,
          Статус: 'Занята',
          'ФИО студента': student.fullName,
          'Студенческий билет': student.studentId,
          PINFL: student.passportPinfl || '—',
          'Номер телефона': student.phone || '—',
          'Телефон родителей': student.parentPhone || '—',
          'Дата рождения': student.birthDate ? formatDateOnly(student.birthDate) : '—',
          Пол: student.gender === 'female' ? 'Женский' : 'Мужской',
          Регион: student.region || '—',
          Адрес: student.address || '—',
          Email: student.email || '—',
          Группа: student.groupName || '—',
          Факультет: student.faculty || '—',
          Специальность: student.speciality || '—',
          Курс: student.course || '—',
          'Дата назначения': student.bed.assignedAt ? formatDate(student.bed.assignedAt) : '—',
        })
      }
    })

    // Добавляем информацию о свободных койках, если нужно
    if (!roomFilter.value || roomFilter.value === 'available' || roomFilter.value === 'empty') {
      filteredFloors.value.forEach((floor) => {
        if (structureStore.selectedDormitory.type === 1) {
          // ДПС 1: комнаты напрямую
          floor.rooms.forEach((room) => {
            room.beds.forEach((bed) => {
              if (!bed.isOccupied) {
                const shouldInclude =
                  (!roomFilter.value || roomFilter.value === 'available') &&
                  (!floorFilter.value || floor.number === parseInt(floorFilter.value)) &&
                  (!availableBedsFilter.value ||
                    room.beds.filter((b) => !b.isOccupied).length ===
                      parseInt(availableBedsFilter.value))

                if (shouldInclude) {
                  roomsData.push({
                    Общежитие: structureStore.selectedDormitory.name,
                    Этаж: floor.number,
                    Блок: '—',
                    Комната: room.number,
                    Койка: bed.number,
                    Статус: 'Свободна',
                    'ФИО студента': '—',
                    'Студенческий билет': '—',
                    PINFL: '—',
                    'Номер телефона': '—',
                    'Телефон родителей': '—',
                    'Дата рождения': '—',
                    Пол: '—',
                    Регион: '—',
                    Адрес: '—',
                    Email: '—',
                    Группа: '—',
                    Факультет: '—',
                    Специальность: '—',
                    Курс: '—',
                    'Дата назначения': '—',
                  })
                }
              }
            })
          })
        } else {
          // ДПС 2: блоки
          floor.blocks.forEach((block) => {
            block.rooms.forEach((room) => {
              room.beds.forEach((bed) => {
                if (!bed.isOccupied) {
                  const shouldInclude =
                    (!roomFilter.value || roomFilter.value === 'available') &&
                    (!floorFilter.value || floor.number === parseInt(floorFilter.value)) &&
                    (!availableBedsFilter.value ||
                      room.beds.filter((b) => !b.isOccupied).length ===
                        parseInt(availableBedsFilter.value))

                  if (shouldInclude) {
                    roomsData.push({
                      Общежитие: structureStore.selectedDormitory.name,
                      Этаж: floor.number,
                      Блок: block.number,
                      Комната: room.blockRoomNumber || room.number,
                      Койка: bed.number,
                      Статус: 'Свободна',
                      'ФИО студента': '—',
                      'Студенческий билет': '—',
                      PINFL: '—',
                      'Номер телефона': '—',
                      'Телефон родителей': '—',
                      'Дата рождения': '—',
                      Пол: '—',
                      Регион: '—',
                      Адрес: '—',
                      Email: '—',
                      Группа: '—',
                      Факультет: '—',
                      Специальность: '—',
                      Курс: '—',
                      'Дата назначения': '—',
                    })
                  }
                }
              })
            })
          })
        }
      })
    }

    // Создаем рабочую книгу
    const workbook = XLSX.utils.book_new()
    const worksheet = XLSX.utils.json_to_sheet(roomsData)

    // Настраиваем ширину колонок
    const columnWidths = [
      { wch: 20 }, // Общежитие
      { wch: 10 }, // Этаж
      { wch: 10 }, // Блок
      { wch: 15 }, // Комната
      { wch: 10 }, // Койка
      { wch: 12 }, // Статус
      { wch: 30 }, // ФИО студента
      { wch: 20 }, // Студенческий билет
      { wch: 15 }, // PINFL
      { wch: 15 }, // Номер телефона
      { wch: 15 }, // Телефон родителей
      { wch: 15 }, // Дата рождения
      { wch: 10 }, // Пол
      { wch: 20 }, // Регион
      { wch: 30 }, // Адрес
      { wch: 25 }, // Email
      { wch: 15 }, // Группа
      { wch: 20 }, // Факультет
      { wch: 25 }, // Специальность
      { wch: 8 }, // Курс
      { wch: 20 }, // Дата назначения
    ]
    worksheet['!cols'] = columnWidths

    // Добавляем лист в книгу
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Комнаты')

    // Создаем лист с информацией о фильтрах
    const infoData = [
      { Параметр: 'Общежитие', Значение: structureStore.selectedDormitory.name },
      { Параметр: 'Дата экспорта', Значение: new Date().toLocaleString('ru-RU') },
      { Параметр: 'Количество записей', Значение: roomsData.length },
      { Параметр: 'Примененные фильтры', Значение: getFilterInfoText() },
    ]

    const infoWorksheet = XLSX.utils.json_to_sheet(infoData)
    infoWorksheet['!cols'] = [{ wch: 25 }, { wch: 50 }]
    XLSX.utils.book_append_sheet(workbook, infoWorksheet, 'Информация')

    // Генерируем имя файла
    const fileName = `rooms_${structureStore.selectedDormitory.name}_${new Date().toISOString().slice(0, 10)}.xlsx`

    // Сохраняем файл
    XLSX.writeFile(workbook, fileName)

    showNotification.value = true
    notification.value = {
      type: 'success',
      message: `Экспорт в Excel завершен: ${fileName}`,
    }
    setTimeout(() => hideNotification(), 3000)
  } catch (error) {
    console.error('Ошибка экспорта в Excel:', error)
    showNotification.value = true
    notification.value = {
      type: 'error',
      message: 'Ошибка при экспорте в Excel',
    }
    setTimeout(() => hideNotification(), 3000)
  }
}

const exportToPdf = async () => {
  try {
    // Проверяем, что общежитие выбрано
    if (!structureStore.selectedDormitory) {
      showNotification.value = true
      notification.value = {
        type: 'error',
        message: 'Сначала выберите общежитие',
      }
      setTimeout(() => hideNotification(), 3000)
      return
    }

    // Используем глобальный pdfmake
    if (!window.pdfMake) {
      throw new Error('PDFMake не загружен. Пожалуйста, обновите страницу.')
    }
    const pdfMake = window.pdfMake

    // Получаем полную информацию о студентах с проживанием
    const { structureAPI } = await import('@/services/api')
    const studentsWithDetails = await structureAPI.getStudentsWithDetails({
      dormitory_id: structureStore.selectedDormitory.id,
    })

    const roomsData = []

    // Проверяем, что есть данные для экспорта
    if (studentsWithDetails.length === 0) {
      showNotification.value = true
      notification.value = {
        type: 'error',
        message:
          'Нет данных для экспорта. В выбранном общежитии нет студентов с назначенными койками.',
      }
      setTimeout(() => hideNotification(), 3000)
      return
    }

    // Функция для фильтрации студентов при экспорте
    const shouldIncludeStudent = (student) => {
      // Фильтр по этажу
      if (floorFilter.value && student.floor.number !== parseInt(floorFilter.value)) {
        return false
      }

      // Фильтр по типу комнаты
      switch (roomFilter.value) {
        case 'empty':
          return false // Пустые комнаты не имеют студентов
        case 'available':
          return false // Свободные койки не имеют студентов
        case 'female':
          return student.gender === 'female'
        case 'reserved':
          return false // Резервные комнаты не должны иметь студентов
        case 'occupied':
          return true // Занятые комнаты имеют студентов
        default:
          return true
      }
    }

    // Создаем данные для экспорта
    studentsWithDetails.forEach((student) => {
      if (shouldIncludeStudent(student)) {
        const roomDisplayNumber = student.block
          ? `${student.block.number}-${student.room.blockRoomNumber || student.room.number}`
          : student.room.number

        roomsData.push([
          student.floor.number.toString(),
          roomDisplayNumber,
          student.bed.number.toString(),
          'Занята',
          student.fullName,
          student.studentId,
          student.passportPinfl || '—',
          student.phone || '—',
          student.parentPhone || '—',
          student.birthDate ? formatDateOnly(student.birthDate) : '—',
          student.gender === 'female' ? 'Женский' : 'Мужской',
          student.region || '—',
          student.groupName || '—',
          student.course?.toString() || '—',
        ])
      }
    })

    // Добавляем информацию о свободных койках, если нужно
    if (!roomFilter.value || roomFilter.value === 'available' || roomFilter.value === 'empty') {
      filteredFloors.value.forEach((floor) => {
        if (structureStore.selectedDormitory.type === 1) {
          // ДПС 1: комнаты напрямую
          floor.rooms.forEach((room) => {
            room.beds.forEach((bed) => {
              if (!bed.isOccupied) {
                const shouldInclude =
                  (!roomFilter.value || roomFilter.value === 'available') &&
                  (!floorFilter.value || floor.number === parseInt(floorFilter.value)) &&
                  (!availableBedsFilter.value ||
                    room.beds.filter((b) => !b.isOccupied).length ===
                      parseInt(availableBedsFilter.value))

                if (shouldInclude) {
                  roomsData.push([
                    floor.number.toString(),
                    room.number.toString(),
                    bed.number.toString(),
                    'Свободна',
                    '—',
                    '—',
                    '—',
                    '—',
                    '—',
                    '—',
                    '—',
                    '—',
                    '—',
                    '—',
                  ])
                }
              }
            })
          })
        } else {
          // ДПС 2: блоки
          floor.blocks.forEach((block) => {
            block.rooms.forEach((room) => {
              room.beds.forEach((bed) => {
                if (!bed.isOccupied) {
                  const shouldInclude =
                    (!roomFilter.value || roomFilter.value === 'available') &&
                    (!floorFilter.value || floor.number === parseInt(floorFilter.value)) &&
                    (!availableBedsFilter.value ||
                      room.beds.filter((b) => !b.isOccupied).length ===
                        parseInt(availableBedsFilter.value))

                  if (shouldInclude) {
                    roomsData.push([
                      floor.number.toString(),
                      `${block.number}-${room.blockRoomNumber || room.number}`,
                      bed.number.toString(),
                      'Свободна',
                      '—',
                      '—',
                      '—',
                      '—',
                      '—',
                      '—',
                      '—',
                      '—',
                      '—',
                      '—',
                    ])
                  }
                }
              })
            })
          })
        }
      })
    }

    const docDefinition = {
      content: [
        {
          text: `РАСПРЕДЕЛЕНИЕ СТУДЕНТОВ ПО КОМНАТАМ`,
          style: 'header',
          alignment: 'center',
          margin: [0, 0, 0, 20],
        },
        {
          text: `Общежитие: ${structureStore.selectedDormitory.name}`,
          style: 'subheader',
          margin: [0, 0, 0, 10],
        },
        {
          text: `Дата экспорта: ${new Date().toLocaleDateString('ru-RU')}`,
          style: 'subheader',
          margin: [0, 0, 0, 10],
        },
        {
          text: getFilterInfoText(),
          style: 'subheader',
          margin: [0, 0, 0, 20],
        },
        {
          table: {
            headerRows: 1,
            widths: [
              'auto',
              'auto',
              'auto',
              'auto',
              '*',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
            ],
            body: [
              [
                { text: 'Этаж', style: 'tableHeader' },
                { text: 'Комната', style: 'tableHeader' },
                { text: 'Койка', style: 'tableHeader' },
                { text: 'Статус', style: 'tableHeader' },
                { text: 'ФИО студента', style: 'tableHeader' },
                { text: 'Студ. билет', style: 'tableHeader' },
                { text: 'PINFL', style: 'tableHeader' },
                { text: 'Телефон', style: 'tableHeader' },
                { text: 'Тел. родителей', style: 'tableHeader' },
                { text: 'Дата рождения', style: 'tableHeader' },
                { text: 'Пол', style: 'tableHeader' },
                { text: 'Регион', style: 'tableHeader' },
                { text: 'Группа', style: 'tableHeader' },
                { text: 'Курс', style: 'tableHeader' },
              ],
              ...roomsData,
            ],
          },
        },
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
          color: '#1f2937',
          font: 'Roboto',
        },
        subheader: {
          fontSize: 14,
          bold: true,
          color: '#374151',
          font: 'Roboto',
        },
        tableHeader: {
          bold: true,
          fontSize: 10,
          color: '#ffffff',
          fillColor: '#3b82f6',
          font: 'Roboto',
        },
      },
      defaultStyle: {
        fontSize: 9,
        font: 'Roboto',
      },
    }

    const fileName = `rooms_${structureStore.selectedDormitory.name}_${new Date().toISOString().slice(0, 10)}.pdf`
    pdfMake.createPdf(docDefinition).download(fileName)

    showNotification.value = true
    notification.value = {
      type: 'success',
      message: `Экспорт в PDF завершен: ${fileName}`,
    }
    setTimeout(() => hideNotification(), 3000)
  } catch (error) {
    console.error('Ошибка экспорта в PDF:', error)
    showNotification.value = true
    notification.value = {
      type: 'error',
      message: 'Ошибка при экспорте в PDF',
    }
    setTimeout(() => hideNotification(), 3000)
  }
}

// Функции
const selectDormitory = async (dormitoryId) => {
  await structureStore.selectDormitory(dormitoryId)
}

const getStats = (dormitoryId) => {
  return structureStore.getDormitoryStats(dormitoryId)
}

// Визуальные стили для комнат
const getRoomBorderClass = (room) => {
  if (room.isReserved) {
    return 'border-amber-300 bg-amber-50'
  }
  if (room.isFemale) {
    return 'border-pink-300 bg-pink-50'
  }
  return 'border-gray-200'
}

// Управление койками
const openBedModal = (bed, roomInfo, room = null) => {
  // Проверяем, можно ли назначать на эту койку
  if (room?.isReserved) {
    showNotification.value = true
    notification.value = {
      type: 'error',
      message: 'Нельзя назначать студентов в зарезервированные комнаты',
    }
    setTimeout(() => hideNotification(), 3000)
    return
  }

  selectedBed.value = bed
  selectedRoomInfo.value = roomInfo
  selectedRoom.value = room
  showBedModal.value = true
}

const closeBedModal = () => {
  showBedModal.value = false
  selectedBed.value = null
  selectedRoomInfo.value = ''
  selectedRoom.value = null
}

const handleBedSuccess = (result) => {
  showNotification.value = true
  notification.value = {
    type: 'success',
    message: result.message,
  }

  // Автоматически скрываем уведомление через 5 секунд
  setTimeout(() => {
    hideNotification()
  }, 5000)
}

const hideNotification = () => {
  showNotification.value = false
}

// Функции для работы с фильтрами
const getFilterText = (filterValue) => {
  const filterTexts = {
    empty: 'Пустые комнаты',
    available: 'Свободные койки',
    female: 'Женские комнаты',
    reserved: 'Резервные комнаты',
    occupied: 'Занятые комнаты',
  }
  return filterTexts[filterValue] || filterValue
}

const resetFilters = () => {
  roomFilter.value = ''
  floorFilter.value = ''
  availableBedsFilter.value = ''
}

const getTotalRoomsCount = () => {
  if (!structureStore.selectedDormitory) return 0

  let count = 0
  filteredFloors.value.forEach((floor) => {
    if (structureStore.selectedDormitory.type === 1) {
      count += floor.rooms?.length || 0
    } else {
      floor.blocks?.forEach((block) => {
        count += block.rooms?.length || 0
      })
    }
  })
  return count
}

const getFilterInfoText = () => {
  const filters = []
  if (roomFilter.value) filters.push(`Тип: ${getFilterText(roomFilter.value)}`)
  if (floorFilter.value) filters.push(`Этаж: ${floorFilter.value}`)
  if (availableBedsFilter.value) filters.push(`Свободных мест: ${availableBedsFilter.value}`)

  return filters.length > 0 ? `Фильтры: ${filters.join(', ')}` : 'Фильтры: не применялись'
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

const formatDateOnly = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

// Жизненный цикл
onMounted(async () => {
  await structureStore.loadDormitories()
})
</script>

<style scoped>
/* Дополнительные стили при необходимости */
</style>
