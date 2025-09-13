<template>
  <div class="p-3 sm:p-4 md:p-8">
    <div class="mb-4 sm:mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold">Заявки на переселение</h1>
      <p class="text-sm sm:text-base text-gray-600 mt-2 flex items-center">
        <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            clip-rule="evenodd"
          />
        </svg>
        Управление заявками студентов на смену комнаты
      </p>
    </div>

    <div class="bg-white shadow-md rounded-lg overflow-hidden">
      <div class="px-3 sm:px-4 md:px-6 py-3 sm:py-4">
        <!-- Поиск и кнопка фильтров -->
        <div class="mb-3 sm:mb-4">
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <!-- Поиск -->
            <div class="flex-1">
              <div class="relative w-full">
                <input
                  type="text"
                  v-model="searchQuery"
                  placeholder="Поиск по ФИО студента, email или группе..."
                  class="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                  title="Поиск по имени, фамилии, email или названию группы"
                />
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    class="h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            
            <!-- Кнопка фильтров -->
            <button
              @click="toggleFilters"
              class="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm sm:text-base"
              :class="{ 'bg-blue-50 border-blue-300 text-blue-700': showFilters }"
            >
              <svg
                class="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"
                />
              </svg>
              <span class="hidden sm:inline">Фильтры</span>
              <span v-if="activeFiltersCount > 0" class="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-blue-600 rounded-full">
                {{ activeFiltersCount }}
              </span>
              <svg
                class="w-4 h-4 transition-transform duration-200"
                :class="{ 'rotate-180': showFilters }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Фильтры (скрыты по умолчанию) -->
        <div
          v-show="showFilters"
          class="mb-3 sm:mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200 transition-all duration-300"
        >
          <div class="mb-3">
            <h3 class="text-sm sm:text-base font-semibold text-gray-900 mb-1">Фильтры и сортировка</h3>
            <p class="text-xs sm:text-sm text-gray-600">
              Используйте фильтры для поиска и сортировки заявок на переселение
            </p>
          </div>

          <!-- Фильтры в виде таблицы -->
          <div
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
          >
          <!-- Статус заявки -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Статус заявки</label>
            <select
              v-model="filterStatus"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по статусу заявки на переселение"
            >
              <option value="">Все статусы</option>
              <option value="submitted">На рассмотрении</option>
              <option value="approved">Одобренные</option>
              <option value="rejected">Отклоненные</option>
              <option value="cancelled">Отозванные</option>
            </select>
          </div>

          <!-- Курс обучения -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Курс обучения</label>
            <select
              v-model.number="filterCourse"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по курсу обучения студента"
            >
              <option :value="0">Все курсы</option>
              <option v-for="c in [1, 2, 3, 4, 5]" :key="c" :value="c">{{ c }} курс</option>
            </select>
          </div>

          <!-- Учебная группа -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Учебная группа</label>
            <select
              v-model="filterGroupId"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по учебной группе студента"
            >
              <option value="">Все группы</option>
              <option v-for="g in groups" :key="g.id" :value="String(g.id)">{{ g.name }}</option>
            </select>
          </div>

          <!-- Тип общежития (текущее) -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Текущее ДПС</label>
            <select
              v-model="filterCurrentDormitoryType"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по типу текущего общежития"
            >
              <option value="">Все ДПС</option>
              <option value="type_1">ДПС 1</option>
              <option value="type_2">ДПС 2</option>
            </select>
          </div>

          <!-- Тип общежития (целевое) -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Целевое ДПС</label>
            <select
              v-model="filterTargetDormitoryType"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по типу целевого общежития"
            >
              <option value="">Все ДПС</option>
              <option value="type_1">ДПС 1</option>
              <option value="type_2">ДПС 2</option>
            </select>
          </div>

          <!-- Сортировка -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Сортировка</label>
            <select
              v-model="sortOrder"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Сортировка заявок по дате подачи"
            >
              <option value="desc">Сначала новые</option>
              <option value="asc">Сначала старые</option>
            </select>
          </div>

          <!-- Фильтр по дате подачи -->
          <div class="flex flex-col gap-2 w-full">
            <div class="flex flex-col sm:flex-row gap-2 sm:items-end">
              <div class="flex flex-col">
                <label class="text-xs text-gray-600 mb-1">Дата от:</label>
                <input
                  type="date"
                  v-model="filterDateFrom"
                  class="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  title="Фильтр по дате подачи заявки (от)"
                />
              </div>
              <div class="flex flex-col">
                <label class="text-xs text-gray-600 mb-1">Дата до:</label>
                <input
                  type="date"
                  v-model="filterDateTo"
                  class="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  title="Фильтр по дате подачи заявки (до)"
                />
              </div>
              <button
                @click="applyDateFilter"
                class="h-9 sm:h-10 px-3 sm:px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                title="Применить фильтр по датам подачи заявок"
              >
                Применить
              </button>
            </div>
          </div>
        </div>

        <!-- Кнопки управления -->
        <div
          class="flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-between items-start sm:items-center"
        >
          <div class="flex flex-wrap gap-2 sm:gap-3">
            <button
              @click="loadData"
              class="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              title="Обновить список заявок с текущими фильтрами"
            >
              Обновить
            </button>

            <button
              @click="resetAllFilters"
              class="px-3 sm:px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
              title="Сбросить все фильтры и поиск"
            >
              <svg
                class="w-4 h-4 mr-1 sm:mr-2 inline"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                ></path>
              </svg>
              Сбросить фильтры
            </button>
          </div>

          <div
            class="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 items-start sm:items-center w-full sm:w-auto"
          >
            <!-- Индикатор текущей сортировки -->
            <div class="text-xs text-gray-500 sm:hidden w-full text-center py-1 bg-gray-50 rounded">
              {{ sortOrderText }}
            </div>

            <!-- Кнопки экспорта -->
            <button
              @click="exportExcel"
              class="px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
              title="Экспорт отфильтрованных заявок в Excel файл"
            >
              Экспорт Excel
            </button>
          </div>
        </div>
      </div>

      <div v-if="isLoading" class="text-center py-8 sm:py-10">
        <div class="inline-flex items-center">
          <svg
            class="animate-spin -ml-1 mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 text-blue-600"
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
          <span class="text-sm sm:text-base text-gray-600">Загрузка данных...</span>
        </div>
      </div>

      <div v-else-if="error" class="text-center py-8 sm:py-10">
        <div class="text-sm sm:text-base text-red-500 mb-4">{{ error }}</div>
        <button
          @click="loadData"
          class="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          Попробовать снова
        </button>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 hidden md:table">
          <thead class="bg-gray-50">
            <tr>
              <th
                scope="col"
                class="sticky left-0 bg-gray-50 z-10 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200"
              >
                №
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                ФИО студента
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Группа
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Текущее размещение
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Размещение по переезду
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Дата подачи
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Статус
              </th>
              <th
                scope="col"
                class="sticky right-0 bg-gray-50 z-10 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-l border-gray-200"
              >
                Действия
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="relocation in filteredRelocations"
              :key="relocation.id"
              class="hover:bg-gray-50 transition-colors"
            >
              <td class="sticky left-0 bg-white z-10 px-6 py-4 whitespace-nowrap text-sm text-gray-500 border-r border-gray-200">
                {{ getRelocationIndex(relocation) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div>
                    <div class="text-sm font-medium text-gray-900">
                      {{ relocation.student?.lastName }} {{ relocation.student?.firstName }}
                    </div>
                    <div class="text-sm text-gray-500">
                      {{ relocation.student?.email || 'Email не указан' }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div>{{ relocation.student?.groupName || 'Группа не указана' }}</div>
                <div class="text-xs text-gray-400">
                  {{ relocation.student?.course ? `${relocation.student.course} курс` : '' }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div v-if="relocation.currentAccommodation">
                  <div class="font-medium">{{ relocation.currentAccommodation.dormitoryName }}</div>
                  <div class="text-xs text-gray-400">
                    {{ relocation.currentAccommodation.floorNumber }} этаж, 
                    комната {{ relocation.currentAccommodation.roomNumber }}, 
                    койка {{ relocation.currentAccommodation.bedNumber }}
                  </div>
                </div>
                <div v-else class="text-gray-400">Не указано</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div v-if="relocation.targetAccommodation">
                  <div class="font-medium">{{ relocation.targetAccommodation.dormitoryName }}</div>
                  <div class="text-xs text-gray-400">
                    {{ relocation.targetAccommodation.floorNumber }} этаж, 
                    комната {{ relocation.targetAccommodation.roomNumber }}
                    <span v-if="relocation.targetAccommodation.bedNumber">, койка {{ relocation.targetAccommodation.bedNumber }}</span>
                  </div>
                </div>
                <div v-else class="text-gray-400">Не указано</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(relocation.createdAt) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="statusClass(relocation.status)"
                >
                  {{ getStatusText(relocation.status) }}
                </span>
              </td>
              <td class="sticky right-0 bg-white z-10 px-6 py-4 whitespace-nowrap text-right text-sm font-medium border-l border-gray-200">
                <div class="flex justify-end items-center space-x-2">
                  <button
                    v-if="relocation.status === 'submitted'"
                    @click="openApprovalModal(relocation)"
                    class="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                    title="Одобрить заявку на переселение"
                  >
                    Принять
                  </button>
                  <button
                    v-if="relocation.status === 'submitted'"
                    @click="openRejectModal(relocation)"
                    class="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
                    title="Отклонить заявку на переселение"
                  >
                    Отказать
                  </button>
                  <span
                    v-if="relocation.status !== 'submitted'"
                    class="text-xs text-gray-500"
                  >
                    {{ getStatusText(relocation.status) }}
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Мобильный вид: карточки -->
        <div class="md:hidden space-y-3">
          <div
            v-for="relocation in filteredRelocations"
            :key="relocation.id"
            class="border rounded-lg p-3 sm:p-4 shadow-sm bg-white"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-sm text-gray-500 font-medium">
                    №{{ getRelocationIndex(relocation) }}
                  </span>
                  <div class="font-semibold text-gray-900">
                    {{ relocation.student?.lastName }} {{ relocation.student?.firstName }}
                  </div>
                </div>
                <div class="text-sm text-gray-500">
                  {{ relocation.student?.email || 'Email не указан' }}
                </div>
              </div>
              <span
                class="shrink-0 px-2 py-0.5 text-xs font-medium rounded-full"
                :class="statusClass(relocation.status)"
              >
                {{ getStatusText(relocation.status) }}
              </span>
            </div>

            <div
              class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-600"
            >
              <div>
                <div class="text-gray-400">Группа</div>
                <div class="truncate">{{ relocation.student?.groupName || '—' }}</div>
              </div>
              <div>
                <div class="text-gray-400">Подано</div>
                <div class="truncate">{{ formatDate(relocation.createdAt) }}</div>
              </div>
              <div class="col-span-2">
                <div class="text-gray-400">Текущее размещение</div>
                <div v-if="relocation.currentAccommodation">
                  {{ relocation.currentAccommodation.dormitoryName }}, 
                  {{ relocation.currentAccommodation.floorNumber }} этаж, 
                  комната {{ relocation.currentAccommodation.roomNumber }}, 
                  койка {{ relocation.currentAccommodation.bedNumber }}
                </div>
                <div v-else>Не указано</div>
              </div>
              <div class="col-span-2">
                <div class="text-gray-400">Размещение по переезду</div>
                <div v-if="relocation.targetAccommodation">
                  {{ relocation.targetAccommodation.dormitoryName }}, 
                  {{ relocation.targetAccommodation.floorNumber }} этаж, 
                  комната {{ relocation.targetAccommodation.roomNumber }}
                  <span v-if="relocation.targetAccommodation.bedNumber">, койка {{ relocation.targetAccommodation.bedNumber }}</span>
                </div>
                <div v-else>Не указано</div>
              </div>
            </div>

            <div class="mt-3 flex justify-end items-center space-x-2">
              <button
                v-if="relocation.status === 'submitted'"
                @click="openApprovalModal(relocation)"
                class="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                title="Одобрить заявку на переселение"
              >
                Принять
              </button>
              <button
                v-if="relocation.status === 'submitted'"
                @click="openRejectModal(relocation)"
                class="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
                title="Отклонить заявку на переселение"
              >
                Отказать
              </button>
              <span
                v-if="relocation.status !== 'submitted'"
                class="text-xs text-gray-500"
              >
                {{ getStatusText(relocation.status) }}
              </span>
            </div>
          </div>
        </div>

        <!-- Если нет заявок -->
        <div v-if="filteredRelocations.length === 0" class="text-center py-8 sm:py-10">
          <svg
            class="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Заявки не найдены</h3>
          <p class="mt-1 text-xs sm:text-sm text-gray-500">
            {{
              searchQuery || filterStatus
                ? 'Попробуйте изменить параметры поиска'
                : 'Пока нет поданных заявок на переселение'
            }}
          </p>
        </div>
      </div>

      <div
        v-if="!isLoading && !error"
        class="px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200"
      >
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <p class="text-xs sm:text-sm text-gray-700">
            <span v-if="limit === 'ALL'">
              Показано {{ startIndex }}–{{ endIndex }} из {{ pagination.total }} заявок (все записи)
            </span>
            <span v-else>
              Показано {{ startIndex }}–{{ endIndex }} из {{ pagination.total }} заявок
            </span>
          </p>

          <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            <div class="flex items-center gap-2">
              <label class="text-xs sm:text-sm text-gray-600">На странице:</label>
              <select
                v-model="limit"
                @change="handlePageSizeChange"
                class="border rounded-md px-2 py-1 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                title="Количество заявок на странице"
              >
                <option :value="20">20</option>
                <option :value="50">50</option>
                <option :value="100">100</option>
                <option :value="200">200</option>
                <option value="ALL">ВСЕ</option>
              </select>
            </div>

            <nav
              v-if="limit !== 'ALL'"
              class="isolate inline-flex -space-x-px rounded-md shadow-sm"
              aria-label="Pagination"
            >
              <button
                class="relative inline-flex items-center rounded-l-md px-2 py-1.5 text-sm font-medium ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                :disabled="page === 1"
                @click="goToPage(1)"
                title="Перейти на первую страницу"
              >
                «
              </button>
              <button
                class="relative inline-flex items-center px-2 py-1.5 text-sm font-medium ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                :disabled="page === 1"
                @click="goToPage(page - 1)"
                title="Перейти на предыдущую страницу"
              >
                ‹
              </button>

              <template v-for="(p, idx) in pages" :key="`p-${idx}-${p}`">
                <span
                  v-if="p === '…'"
                  class="relative inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-500 ring-1 ring-inset ring-gray-300"
                >
                  …
                </span>
                <button
                  v-else
                  class="relative inline-flex items-center px-3 py-1.5 text-sm font-medium ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                  :class="
                    p === page
                      ? 'z-10 bg-blue-600 text-white hover:bg-blue-600 ring-blue-600'
                      : 'bg-white text-gray-700'
                  "
                  @click="goToPage(p)"
                >
                  {{ p }}
                </button>
              </template>

              <button
                class="relative inline-flex items-center px-2 py-1.5 text-sm font-medium ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                :disabled="page === totalPages"
                @click="goToPage(page + 1)"
                title="Перейти на следующую страницу"
              >
                ›
              </button>
              <button
                class="relative inline-flex items-center rounded-r-md px-2 py-1.5 text-sm font-medium ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                :disabled="page === totalPages"
                @click="goToPage(totalPages)"
                title="Перейти на последнюю страницу"
              >
                »
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно подтверждения одобрения -->
    <teleport to="body">
      <RelocationApprovalModal
        :show="showApprovalModal"
        :relocation="selectedRelocation"
        :loading="isApproving"
        @close="closeApprovalModal"
        @confirm="handleApprovalConfirm"
      />
    </teleport>

    <!-- Модальное окно подтверждения отклонения -->
    <teleport to="body">
      <RelocationRejectModal
        :show="showRejectModal"
        :relocation="selectedRelocation"
        :loading="isRejecting"
        @close="closeRejectModal"
        @confirm="handleRejectConfirm"
      />
    </teleport>
  </div>
</div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications'
import RelocationApprovalModal from '@/components/admin/RelocationApprovalModal.vue'
import RelocationRejectModal from '@/components/admin/RelocationRejectModal.vue'
import { groupsAPI, relocationsAPI } from '@/services/api'
import * as XLSX from 'xlsx'

const notificationStore = useNotificationStore()

const isLoading = ref(false)
const error = ref('')

// Фильтры
const searchQuery = ref('')
const filterStatus = ref('')
const filterCourse = ref(0)
const filterGroupId = ref('')
const filterCurrentDormitoryType = ref('')
const filterTargetDormitoryType = ref('')
const sortOrder = ref('desc')
const filterDateFrom = ref('')
const filterDateTo = ref('')

// Состояние фильтров
const showFilters = ref(false)

// Подсчет активных фильтров
const activeFiltersCount = computed(() => {
  let count = 0
  if (filterStatus.value) count++
  if (filterCourse.value) count++
  if (filterGroupId.value) count++
  if (filterCurrentDormitoryType.value) count++
  if (filterTargetDormitoryType.value) count++
  if (filterDateFrom.value || filterDateTo.value) count++
  return count
})

// Переключение видимости фильтров
const toggleFilters = () => {
  showFilters.value = !showFilters.value
}

// Пагинация
const page = ref(1)
const limit = ref(20)

// Данные
const relocations = ref([])
const pagination = ref({})
const groups = ref([])
const selectedRelocation = ref(null)

// Модальные окна
const showApprovalModal = ref(false)
const showRejectModal = ref(false)
const isApproving = ref(false)
const isRejecting = ref(false)

// Вычисляемые свойства
const filteredRelocations = computed(() => relocations.value)

const totalPages = computed(() => {
  if (limit.value === 'ALL') {
    return 1
  }
  return (
    pagination.value.totalPages ||
    Math.max(1, Math.ceil((pagination.value.total || 0) / (pagination.value.limit || limit.value)))
  )
})

const startIndex = computed(() => {
  if (pagination.value.total === 0) return 0
  if (limit.value === 'ALL') {
    return filteredRelocations.value.length > 0 ? 1 : 0
  }
  return (page.value - 1) * limit.value + (filteredRelocations.value.length > 0 ? 1 : 0)
})

const endIndex = computed(() => {
  if (limit.value === 'ALL') {
    return filteredRelocations.value.length
  }
  const end = (page.value - 1) * limit.value + filteredRelocations.value.length
  return Math.min(end, pagination.value.total)
})

const pages = computed(() => {
  const total = totalPages.value
  const current = page.value
  const delta = 1

  if (limit.value === 'ALL') {
    return [1]
  }

  const result = []
  const left = Math.max(2, current - delta)
  const right = Math.min(total - 1, current + delta)

  result.push(1)
  if (left > 2) result.push('…')
  for (let i = left; i <= right; i += 1) result.push(i)
  if (right < total - 1) result.push('…')
  if (total > 1) result.push(total)
  return result
})

const sortOrderText = computed(() => {
  const sortTexts = {
    desc: 'Сортировка: сначала новые',
    asc: 'Сортировка: сначала старые',
  }
  return sortTexts[sortOrder.value] || 'Сортировка: сначала новые'
})

// Методы
const loadData = async () => {
  isLoading.value = true
  error.value = ''
  
  try {
    let sortBy = 'created_at'
    let sortOrderParam = sortOrder.value === 'asc' ? 'asc' : 'desc'

    const response = await relocationsAPI.getRelocations({
      page: page.value,
      limit: limit.value,
      search: searchQuery.value || undefined,
      status: filterStatus.value || undefined,
      course: filterCourse.value || undefined,
      group_id: filterGroupId.value || undefined,
      current_dormitory_type: filterCurrentDormitoryType.value || undefined,
      target_dormitory_type: filterTargetDormitoryType.value || undefined,
      date_from: filterDateFrom.value || undefined,
      date_to: filterDateTo.value || undefined,
      sort_by: sortBy,
      sort_order: sortOrderParam,
    })

    if (response.success && response.data) {
      relocations.value = response.data.relocations || []
      pagination.value = response.data.pagination || {}
    } else {
      error.value = response.error || 'Ошибка загрузки данных'
    }
  } catch (err) {
    console.error('Ошибка загрузки заявок на переселение:', err)
    error.value = 'Ошибка загрузки данных'
  } finally {
    isLoading.value = false
  }
}

const goToPage = (newPage) => {
  if (limit.value === 'ALL') {
    return
  }
  const total = totalPages.value
  if (newPage < 1 || newPage > total) return
  page.value = newPage
}

const handlePageSizeChange = () => {
  page.value = 1
}

const resetAllFilters = () => {
  searchQuery.value = ''
  filterStatus.value = ''
  filterCourse.value = 0
  filterGroupId.value = ''
  filterCurrentDormitoryType.value = ''
  filterTargetDormitoryType.value = ''
  sortOrder.value = 'desc'
  filterDateFrom.value = ''
  filterDateTo.value = ''
  page.value = 1
  limit.value = 20
  loadData()
}

const applyDateFilter = () => {
  page.value = 1
  loadData()
}

const statusClass = (status) => {
  const classes = {
    submitted: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800',
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status) => {
  const statusTexts = {
    submitted: 'На рассмотрении',
    approved: 'Одобрена',
    rejected: 'Отклонена',
    cancelled: 'Отозвана',
  }
  return statusTexts[status] || status
}

const formatDate = (value) => {
  if (!value) return '—'
  const d = new Date(value)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getRelocationIndex = (relocation) => {
  const index = filteredRelocations.value.findIndex((r) => r.id === relocation.id)
  return index >= 0 ? index + 1 : '—'
}

const openApprovalModal = (relocation) => {
  selectedRelocation.value = relocation
  showApprovalModal.value = true
}

const closeApprovalModal = () => {
  showApprovalModal.value = false
  selectedRelocation.value = null
}

const openRejectModal = (relocation) => {
  selectedRelocation.value = relocation
  showRejectModal.value = true
}

const closeRejectModal = () => {
  showRejectModal.value = false
  selectedRelocation.value = null
}

const handleApprovalConfirm = async (adminComment) => {
  try {
    isApproving.value = true
    await relocationsAPI.reviewRelocation(selectedRelocation.value.id, {
      status: 'approved',
      adminComment
    })
    notificationStore.addNotification({
      type: 'success',
      title: 'Заявка одобрена',
      message: 'Заявка на переселение успешно одобрена',
      duration: 3000
    })
    closeApprovalModal()
    loadData()
  } catch (error) {
    console.error('Ошибка при одобрении заявки:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось одобрить заявку. Попробуйте еще раз.',
      duration: 5000
    })
  } finally {
    isApproving.value = false
  }
}

const handleRejectConfirm = async (adminComment) => {
  try {
    isRejecting.value = true
    await relocationsAPI.reviewRelocation(selectedRelocation.value.id, {
      status: 'rejected',
      adminComment
    })
    notificationStore.addNotification({
      type: 'success',
      title: 'Заявка отклонена',
      message: 'Заявка на переселение отклонена',
      duration: 3000
    })
    closeRejectModal()
    loadData()
  } catch (error) {
    console.error('Ошибка при отклонении заявки:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось отклонить заявку. Попробуйте еще раз.',
      duration: 5000
    })
  } finally {
    isRejecting.value = false
  }
}

// Экспорт в Excel
const exportExcel = async () => {
  try {
    let exportLimit = limit.value
    if (limit.value === 'ALL') {
      exportLimit = 'ALL'
    }

    let sortBy = 'created_at'
    let sortOrderParam = sortOrder.value === 'asc' ? 'asc' : 'desc'

    const response = await relocationsAPI.getRelocations({
      page: 1,
      limit: exportLimit,
      search: searchQuery.value || undefined,
      status: filterStatus.value || undefined,
      course: filterCourse.value || undefined,
      group_id: filterGroupId.value || undefined,
      current_dormitory_type: filterCurrentDormitoryType.value || undefined,
      target_dormitory_type: filterTargetDormitoryType.value || undefined,
      date_from: filterDateFrom.value || undefined,
      date_to: filterDateTo.value || undefined,
      sort_by: sortBy,
      sort_order: sortOrderParam,
    })

    const relocationsData = response.data?.relocations || filteredRelocations.value

    const excelData = relocationsData.map((relocation, index) => ({
      'Порядковый номер': index + 1,
      'ФИО студента': `${relocation.student?.lastName || ''} ${relocation.student?.firstName || ''}`.trim() || '—',
      'Email': relocation.student?.email || '—',
      'Группа': relocation.student?.groupName || '—',
      'Курс': relocation.student?.course || '—',
      'Текущее ДПС': relocation.currentAccommodation?.dormitoryName || '—',
      'Текущий этаж': relocation.currentAccommodation?.floorNumber || '—',
      'Текущая комната': relocation.currentAccommodation?.roomNumber || '—',
      'Текущая койка': relocation.currentAccommodation?.bedNumber || '—',
      'Целевое ДПС': relocation.targetAccommodation?.dormitoryName || '—',
      'Целевой этаж': relocation.targetAccommodation?.floorNumber || '—',
      'Целевая комната': relocation.targetAccommodation?.roomNumber || '—',
      'Целевая койка': relocation.targetAccommodation?.bedNumber || '—',
      'Комментарий': relocation.comment || '—',
      'Дата подачи': formatDate(relocation.createdAt),
      'Статус': getStatusText(relocation.status),
    }))

    const workbook = XLSX.utils.book_new()
    const worksheet = XLSX.utils.json_to_sheet(excelData)

    const columnWidths = [
      { wch: 15 }, // Порядковый номер
      { wch: 25 }, // ФИО студента
      { wch: 25 }, // Email
      { wch: 15 }, // Группа
      { wch: 8 }, // Курс
      { wch: 15 }, // Текущее ДПС
      { wch: 12 }, // Текущий этаж
      { wch: 15 }, // Текущая комната
      { wch: 12 }, // Текущая койка
      { wch: 15 }, // Целевое ДПС
      { wch: 12 }, // Целевой этаж
      { wch: 15 }, // Целевая комната
      { wch: 12 }, // Целевая койка
      { wch: 30 }, // Комментарий
      { wch: 20 }, // Дата подачи
      { wch: 15 }, // Статус
    ]
    worksheet['!cols'] = columnWidths

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Заявки на переселение')

    const fileName = `relocations_${new Date().toISOString().slice(0, 10)}.xlsx`
    XLSX.writeFile(workbook, fileName)

    console.log(`Экспорт в Excel завершен: ${fileName}`)
  } catch (error) {
    console.error('Ошибка экспорта в Excel:', error)
  }
}

onMounted(() => {
  loadData()
  // Загружаем справочники
  groupsAPI.getGroups({ active_only: 'true' })
    .then((response) => {
      groups.value = response.groups || response.data || response || []
    })
    .catch((error) => {
      console.error('Ошибка загрузки групп:', error)
    })
})

// Релоад при изменении пагинации/фильтров/поиска
watch(page, () => {
  loadData()
})

watch(
  [
    filterStatus,
    filterCourse,
    filterGroupId,
    filterCurrentDormitoryType,
    filterTargetDormitoryType,
    sortOrder,
    limit,
  ],
  () => {
    page.value = 1
    loadData()
  },
)

// Дебаунс для поиска
let searchTimer
watch(
  () => searchQuery.value,
  () => {
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => {
      page.value = 1
      loadData()
    }, 400)
  },
)
</script>

<style scoped>
/* Дополнительные стили для мобильной адаптивности */
@media (max-width: 640px) {
  input,
  select {
    font-size: 16px;
  }

  button {
    min-height: 44px;
  }

  .overflow-x-auto {
    -webkit-overflow-scrolling: touch;
  }
}

.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 640px) {
  nav.isolate {
    font-size: 0.875rem;
  }

  nav button {
    padding: 0.375rem 0.5rem;
  }
}

@media (max-width: 640px) {
  .grid-cols-1 {
    gap: 0.75rem;
  }
}
</style>
