<template>
  <div class="p-3 sm:p-4 md:p-8">
    <div class="mb-4 sm:mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold">Заявки на заселение</h1>
      <p class="text-sm sm:text-base text-gray-600 mt-2 flex items-center">
        <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
            clip-rule="evenodd"
          />
        </svg>
        По умолчанию показаны заявки с 1 августа по сегодня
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
                  placeholder="Поиск по ФИО, email или группе..."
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
              Используйте фильтры для поиска и сортировки заявок по различным критериям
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
              title="Фильтр по статусу заявки"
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

          <!-- Регион проживания -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1"
              >Регион проживания</label
            >
            <select
              v-model="filterRegion"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по региону проживания студента"
            >
              <option value="">Все регионы</option>
              <option v-for="r in regions" :key="r.id" :value="r.name">{{ r.name }}</option>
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

          <!-- Тип общежития -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Тип общежития</label>
            <select
              v-model="filterDormitoryType"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по типу общежития (ДПС 1 или ДПС 2)"
            >
              <option value="">Все ДПС</option>
              <option value="type_1">ДПС 1</option>
              <option value="type_2">ДПС 2</option>
            </select>
          </div>

          <!-- Тип заявки (очередь/вне очереди) -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Тип заявки</label>
            <select
              v-model="filterQueueType"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по типу заявки (очередь или вне очереди)"
            >
              <option value="">Все заявки</option>
              <option value="true">В очереди</option>
              <option value="false">Вне очереди</option>
            </select>
          </div>

          <!-- Социальная защита -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1"
              >Социальная защита</label
            >
            <select
              v-model="filterHasSocialProtection"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по наличию социальной защиты у студента"
            >
              <option value="">Все</option>
              <option value="true">Только с соц. защитой</option>
              <option value="false">Без соц. защиты</option>
            </select>
          </div>

          <!-- Пол студента -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Пол студента</label>
            <select
              v-model="filterGender"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по полу студента"
            >
              <option value="">Любой пол</option>
              <option value="male">Мужской</option>
              <option value="female">Женский</option>
            </select>
          </div>

          <!-- Назначение комнаты -->
          <div class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1"
              >Назначение комнаты</label
            >
            <select
              v-model="filterRoomAssigned"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по назначению комнаты - показывает заявки студентов, которым уже назначена койка в общежитии"
            >
              <option value="">Все заявки</option>
              <option value="true">Комната назначена</option>
              <option value="false">Комната не назначена</option>
            </select>
          </div>

          <!-- Фильтр по этажу (показывается только когда комната назначена) -->
          <div v-if="filterRoomAssigned === 'true'" class="flex flex-col">
            <label class="text-xs sm:text-sm font-medium text-gray-700 mb-1">Этаж</label>
            <select
              v-model="filterFloor"
              class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              title="Фильтр по этажу размещения студента"
            >
              <option value="">Все этажи</option>
              <option v-for="floor in floors" :key="floor" :value="floor">{{ floor }} этаж</option>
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
            <button
              @click="resetToCurrentMonth"
              class="text-xs text-blue-600 hover:text-blue-800 underline self-start"
              title="Сбросить фильтр дат на период с 1 августа по сегодня"
            >
              Период по умолчанию (с 1 августа)
            </button>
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
              @click="exportPdf"
              class="px-3 sm:px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm"
              title="Экспорт отфильтрованных заявок в PDF документ"
            >
              Экспорт PDF
            </button>
            <button
              @click="exportExcel"
              class="px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
              title="Экспорт отфильтрованных заявок в Excel файл"
            >
              Экспорт Excel
            </button>
            <button
              @click="downloadPhotosArchive"
              :disabled="photosLoading"
              class="px-3 sm:px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              title="Скачать архив с фотографиями 3x4 отфильтрованных студентов"
            >
              <span v-if="photosLoading" class="flex items-center">
                <svg
                  class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                Загрузка...
              </span>
              <span v-else class="flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Архив фото
              </span>
            </button>
          </div>
        </div>
      </div>

      <div v-if="applicationsStore.isLoading" class="text-center py-8 sm:py-10">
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

      <div v-else-if="applicationsStore.error" class="text-center py-8 sm:py-10">
        <div class="text-sm sm:text-base text-red-500 mb-4">{{ applicationsStore.error }}</div>
        <button
          @click="applicationsStore.loadApplications"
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
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                №
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                ФИО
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
                Общежитие
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Комната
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
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Тип заявки
              </th>
              <th scope="col" class="relative px-6 py-3">
                <span class="sr-only">Действия</span>
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="application in filteredApplications"
              :key="application.id"
              :class="[
                'transition-colors',
                application.student?.is_violator
                  ? 'bg-yellow-50 border-l-4 border-yellow-400 hover:bg-yellow-100'
                  : 'hover:bg-gray-50',
              ]"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ getApplicationIndex(application) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div>
                    <div class="text-sm font-medium text-gray-900">
                      {{ application.student.lastName }} {{ application.student.firstName }}
                    </div>
                    <div class="text-sm text-gray-500">
                      {{ application.student.email || 'Email не указан' }}
                    </div>
                  </div>
                  <span
                    v-if="application.student?.is_violator"
                    class="ml-2 inline-flex items-center px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full"
                  >
                    <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Нарушитель
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div>{{ application.student.groupName || 'Группа не указана' }}</div>
                <div class="text-xs text-gray-400">
                  {{ application.student.course ? `${application.student.course} курс` : '' }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ application.dormitory ? application.dormitory.name : 'Любое доступное' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div>
                  <span
                    class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                    :class="
                      application.roomAssigned
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    "
                  >
                    {{ application.roomAssigned ? 'Назначена' : 'Не назначена' }}
                  </span>
                </div>
                <div v-if="application.roomAssigned" class="text-xs text-gray-400 mt-1 space-y-0.5">
                  <div v-if="application.floorNumber">{{ application.floorNumber }} этаж</div>
                  <div v-if="application.roomNumber">Комната {{ application.roomNumber }}</div>
                  <div v-if="application.bedNumber">Койка {{ application.bedNumber }}</div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(getSubmissionDate(application)) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="statusClass(application.status)"
                >
                  {{ getStatusText(application.status) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-col space-y-1">
                  <span
                    class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                    :class="
                      application.is_queue
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-orange-100 text-orange-800'
                    "
                  >
                    {{ application.is_queue ? 'В очереди' : 'Вне очереди' }}
                  </span>
                  <div
                    v-if="application.is_queue && application.queue_position"
                    class="text-xs text-gray-500"
                  >
                    Позиция: {{ application.queue_position }}
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex justify-end items-center space-x-2">
                  <button
                    @click="downloadStudentPhoto(application)"
                    class="text-purple-600 hover:text-purple-900 transition-colors p-1"
                    title="Скачать фото 3x4 студента"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                  </button>
                  <button
                    @click="openApplicationModal(application)"
                    class="text-indigo-600 hover:text-indigo-900 transition-colors"
                    title="Открыть подробную информацию о заявке"
                  >
                    Подробнее
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Мобильный вид: карточки -->
        <div class="md:hidden space-y-3">
          <div
            v-for="application in filteredApplications"
            :key="application.id"
            :class="[
              'border rounded-lg p-3 sm:p-4 shadow-sm',
              application.student?.is_violator
                ? 'bg-yellow-50 border-yellow-300 border-l-4 border-l-yellow-400'
                : 'bg-white',
            ]"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-sm text-gray-500 font-medium">
                    №{{ getApplicationIndex(application) }}
                  </span>
                  <div class="font-semibold text-gray-900">
                    {{ application.student.lastName }} {{ application.student.firstName }}
                  </div>
                  <span
                    v-if="application.student?.is_violator"
                    class="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full"
                  >
                    <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Нарушитель
                  </span>
                </div>
                <div class="text-sm text-gray-500">
                  {{ application.student.email || 'Email не указан' }}
                </div>
              </div>
              <span
                class="shrink-0 px-2 py-0.5 text-xs font-medium rounded-full"
                :class="statusClass(application.status)"
              >
                {{ getStatusText(application.status) }}
              </span>
            </div>

            <div
              class="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs sm:text-sm text-gray-600"
            >
              <div>
                <div class="text-gray-400">Группа</div>
                <div class="truncate">{{ application.student.groupName || '—' }}</div>
              </div>
              <div>
                <div class="text-gray-400">ДПС</div>
                <div>
                  {{
                    application.dormitory?.type === 'type_1' || application.dormitory?.type === 1
                      ? 'ДПС 1'
                      : application.dormitory?.type
                        ? 'ДПС 2'
                        : '—'
                  }}
                </div>
              </div>
              <div>
                <div class="text-gray-400">Подано</div>
                <div class="truncate">{{ formatDate(getSubmissionDate(application)) }}</div>
              </div>
              <div>
                <div class="text-gray-400">Соц. защита</div>
                <div>{{ application.student.hasSocialProtection ? 'Да' : 'Нет' }}</div>
              </div>
              <div>
                <div class="text-gray-400">Тип заявки</div>
                <div>
                  <span
                    class="px-1.5 py-0.5 text-xs font-medium rounded-full"
                    :class="
                      application.is_queue
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-orange-100 text-orange-800'
                    "
                  >
                    {{ application.is_queue ? 'В очереди' : 'Вне очереди' }}
                  </span>
                  <div
                    v-if="application.is_queue && application.queue_position"
                    class="text-xs text-gray-500 mt-1"
                  >
                    Позиция: {{ application.queue_position }}
                  </div>
                </div>
              </div>
              <div class="col-span-2 sm:col-span-1">
                <div class="text-gray-400">Комната</div>
                <div>
                  <span
                    class="px-1.5 py-0.5 text-xs font-medium rounded-full"
                    :class="
                      application.roomAssigned
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    "
                  >
                    {{ application.roomAssigned ? 'Назначена' : 'Не назначена' }}
                  </span>
                  <div
                    v-if="application.roomAssigned"
                    class="text-xs text-gray-500 mt-1 space-y-0.5"
                  >
                    <div v-if="application.floorNumber">{{ application.floorNumber }} этаж</div>
                    <div v-if="application.roomNumber">Комната {{ application.roomNumber }}</div>
                    <div v-if="application.bedNumber">Койка {{ application.bedNumber }}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-3 flex justify-between items-center">
              <button
                @click="downloadStudentPhoto(application)"
                class="text-purple-600 hover:text-purple-900 text-xs sm:text-sm flex items-center"
                title="Скачать фото 3x4 студента"
              >
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Фото
              </button>
              <button
                @click="openApplicationModal(application)"
                class="text-indigo-600 hover:text-indigo-900 text-xs sm:text-sm"
                title="Открыть подробную информацию о заявке"
              >
                Подробнее
              </button>
            </div>
          </div>
        </div>

        <!-- Если нет заявок -->
        <div v-if="filteredApplications.length === 0" class="text-center py-8 sm:py-10">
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Заявки не найдены</h3>
          <p class="mt-1 text-xs sm:text-sm text-gray-500">
            {{
              searchQuery || filterStatus
                ? 'Попробуйте изменить параметры поиска'
                : 'Пока нет поданных заявок'
            }}
          </p>
        </div>
      </div>

      <div
        v-if="!applicationsStore.isLoading && !applicationsStore.error"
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

    <ApplicationDetailModal
      :show="isModalOpen"
      :application="selectedApplication"
      @close="closeApplicationModal"
      @status-updated="handleStatusUpdate"
    />
  </div>
</div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useApplicationsStore } from '@/stores/modules/applications'
import { useNotificationStore } from '@/stores/modules/notifications'
import ApplicationDetailModal from '@/components/admin/ApplicationDetailModal.vue'
import { groupsAPI, profileAPI } from '@/services/api'
import apiClient from '@/services/api'
import * as XLSX from 'xlsx'

const applicationsStore = useApplicationsStore()
const notificationStore = useNotificationStore()

const searchQuery = ref('')
const filterStatus = ref('')
const filterCourse = ref(0)
const filterRegion = ref('')
const filterGroupId = ref('')
const filterDormitoryType = ref('')
const filterQueueType = ref('')
const filterHasSocialProtection = ref('')
const filterGender = ref('')
const filterRoomAssigned = ref('')
const filterFloor = ref('')
const sortOrder = ref('desc')

// Состояние фильтров
const showFilters = ref(false)

// Список этажей для фильтра
const floors = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

// Подсчет активных фильтров
const activeFiltersCount = computed(() => {
  let count = 0
  if (filterStatus.value) count++
  if (filterCourse.value) count++
  if (filterRegion.value) count++
  if (filterGroupId.value) count++
  if (filterDormitoryType.value) count++
  if (filterQueueType.value) count++
  if (filterHasSocialProtection.value) count++
  if (filterGender.value) count++
  if (filterRoomAssigned.value) count++
  if (filterFloor.value) count++
  if (filterDateFrom.value || filterDateTo.value) count++
  return count
})

// Переключение видимости фильтров
const toggleFilters = () => {
  showFilters.value = !showFilters.value
}

// Функции для работы с датами
const getCurrentMonthRange = () => {
  // Новый дефолтный период: с 1 августа (начало учебного года) по сегодня
  const now = new Date()
  const currentYear = now.getFullYear()
  const augustMonthIndex = 7 // Август (0-based)

  // Если сейчас август или позже — берем 1 августа текущего года,
  // иначе — 1 августа прошлого года
  const startYear = now.getMonth() >= augustMonthIndex ? currentYear : currentYear - 1
  const startDate = new Date(startYear, augustMonthIndex, 1)
  const endDate = now

  const formatDate = (date) => date.toLocaleDateString('en-CA')

  return {
    from: formatDate(startDate),
    to: formatDate(endDate),
  }
}

// Устанавливаем значения по умолчанию - текущий месяц
const currentMonthRange = getCurrentMonthRange()
const filterDateFrom = ref(currentMonthRange.from)
const filterDateTo = ref(currentMonthRange.to)
const page = ref(1)
const limit = ref(20)
const isModalOpen = ref(false)
const selectedApplication = ref(null)
const regions = ref([])
const groups = ref([])
const photosLoading = ref(false)

// Данные берём с сервера уже отфильтрованные/пагинированные
const filteredApplications = computed(() => applicationsStore.applications)

const pagination = computed(() => applicationsStore.pagination)
const totalPages = computed(() => {
  // Если выбран "ВСЕ", то всего 1 страница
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

  // Если выбран "ВСЕ", показываем с 1
  if (limit.value === 'ALL') {
    return filteredApplications.value.length > 0 ? 1 : 0
  }

  return (page.value - 1) * limit.value + (filteredApplications.value.length > 0 ? 1 : 0)
})

const endIndex = computed(() => {
  // Если выбран "ВСЕ", показываем общее количество
  if (limit.value === 'ALL') {
    return filteredApplications.value.length
  }

  const end = (page.value - 1) * limit.value + filteredApplications.value.length
  return Math.min(end, pagination.value.total)
})

// Генерация списка страниц с многоточиями
const pages = computed(() => {
  const total = totalPages.value
  const current = page.value
  const delta = 1 // число соседних страниц

  // Если выбран "ВСЕ", показываем только одну страницу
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

const loadData = async () => {
  // Определяем параметры сортировки
  let sortBy = 'submission_date'
  let sortOrderParam = sortOrder.value === 'asc' ? 'asc' : 'desc'

  await applicationsStore.loadApplications({
    page: page.value,
    limit: limit.value,
    search: searchQuery.value || undefined,
    status: filterStatus.value || undefined,
    course: filterCourse.value || undefined,
    region: filterRegion.value || undefined,
    group_id: filterGroupId.value || undefined,
    dormitory_type: filterDormitoryType.value || undefined,
    is_queue: filterQueueType.value || undefined,
    has_social_protection: filterHasSocialProtection.value || undefined,
    gender: filterGender.value || undefined,
    room_assigned: filterRoomAssigned.value || undefined,
    floor: filterFloor.value || undefined,
    date_from: filterDateFrom.value || undefined,
    date_to: filterDateTo.value || undefined,
    sort_by: sortBy,
    sort_order: sortOrderParam,
  })

  // Синхронизация с ответом сервера
  const serverPage = applicationsStore.pagination.page || page.value
  const serverLimit = applicationsStore.pagination.limit || limit.value
  if (serverPage !== page.value) page.value = serverPage
  if (serverLimit !== limit.value) limit.value = serverLimit
}

const goToPage = (newPage) => {
  // Если выбран "ВСЕ", то навигация по страницам не нужна
  if (limit.value === 'ALL') {
    return
  }

  const total = totalPages.value
  if (newPage < 1 || newPage > total) return
  page.value = newPage
}

const handlePageSizeChange = () => {
  // При выборе "ВСЕ" устанавливаем страницу 1
  // При выборе конкретного лимита также устанавливаем страницу 1
  page.value = 1
}

const resetToCurrentMonth = () => {
  const range = getCurrentMonthRange()
  filterDateFrom.value = range.from
  filterDateTo.value = range.to
}

const resetAllFilters = () => {
  // Сбрасываем все фильтры к значениям по умолчанию
  searchQuery.value = ''
  filterStatus.value = ''
  filterCourse.value = 0
  filterRegion.value = ''
  filterGroupId.value = ''
  filterDormitoryType.value = ''
  filterQueueType.value = ''
  filterHasSocialProtection.value = ''
  filterGender.value = ''
  filterRoomAssigned.value = ''
  filterFloor.value = ''
  sortOrder.value = 'desc'

  // Сбрасываем даты к текущему месяцу
  const range = getCurrentMonthRange()
  filterDateFrom.value = range.from
  filterDateTo.value = range.to

  // Сбрасываем пагинацию
  page.value = 1
  limit.value = 20

  // Загружаем данные с очищенными фильтрами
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

const sortOrderText = computed(() => {
  const sortTexts = {
    desc: 'Сортировка: сначала новые',
    asc: 'Сортировка: сначала старые',
  }
  return sortTexts[sortOrder.value] || 'Сортировка: сначала новые'
})

// Унифицированные дата-поля и форматирование с секундами
const getSubmissionDate = (app) =>
  app?.submissionDate ||
  app?.submittedAt ||
  app?.submission_date ||
  app?.createdAt ||
  app?.created_at

const formatDate = (value) => {
  if (!value) return '—'
  const d =
    typeof value === 'number' || /\d{10,}/.test(String(value))
      ? new Date(Number(value))
      : new Date(value)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

// Функция для вычисления порядкового номера заявки
const getApplicationIndex = (application) => {
  const index = filteredApplications.value.findIndex((app) => app.id === application.id)
  return index >= 0 ? index + 1 : '—'
}

const openApplicationModal = async (application) => {
  try {
    // Показываем модальное окно с индикатором загрузки
    selectedApplication.value = { ...application, loading: true }
    isModalOpen.value = true

    // Загружаем полные данные заявки
    const fullApplication = await applicationsStore.loadApplication(application.id)
    selectedApplication.value = fullApplication
  } catch (error) {
    console.error('Ошибка загрузки деталей заявки:', error)
    closeApplicationModal()
    // Можно добавить уведомление об ошибке
  }
}

const closeApplicationModal = () => {
  isModalOpen.value = false
  selectedApplication.value = null
}

const handleStatusUpdate = () => {
  // Сохраняем текущие параметры фильтрации и пагинации
  loadData()
}

// Клиентский экспорт PDF (без запроса к бэкенду)
const ensureJsPDF = () =>
  new Promise((resolve, reject) => {
    if (window.jspdf?.jsPDF) return resolve(window.jspdf.jsPDF)
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
    script.onload = () => resolve(window.jspdf.jsPDF)
    script.onerror = reject
    document.head.appendChild(script)
  })

const exportPdf = async () => {
  try {
    const jsPDF = await ensureJsPDF()
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })

    // Надёжный Unicode-шрифт с поддержкой кириллицы
    const ensureFont = async (urls, family = 'NotoSans', fileName = 'NotoSans-Regular.ttf') => {
      let lastErr
      for (const url of urls) {
        try {
          const res = await fetch(url, { cache: 'no-store' })
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          const ct = res.headers.get('content-type') || ''
          const buffer = await res.arrayBuffer()
          if (buffer.byteLength < 1024) throw new Error('Empty/too small font file')
          // Быстрая проверка подписи TTF/OTF
          const dv = new DataView(buffer)
          const tag = dv.getUint32(0)
          const isTTF = tag === 0x00010000 // 00010000
          const isOTF = tag === 0x4f54544f // 'OTTO'
          if (!isTTF && !isOTF) throw new Error(`Invalid TTF/OTF signature (tag=${tag})`)
          // Преобразуем в base64 и регистрируем
          const bytes = new Uint8Array(buffer)
          const chunkSize = 0x8000
          let binary = ''
          for (let i = 0; i < bytes.length; i += chunkSize) {
            const chunk = bytes.subarray(i, i + chunkSize)
            // Преобразуем Uint8Array в строку порциями, без TS-кастов
            binary += String.fromCharCode.apply(null, Array.from(chunk))
          }
          const base64 = btoa(binary)
          doc.addFileToVFS(fileName, base64)
          doc.addFont(fileName, family, 'normal')
          doc.setFont(family)
          return
        } catch (e) {
          lastErr = e
          // eslint-disable-next-line no-console
          console.warn(`Не удалось загрузить шрифт: ${url}`, e)
        }
      }
      // Последний шанс — встроенный шрифт (латиница), чтобы не падать
      // eslint-disable-next-line no-console
      console.error('Кириллический TTF не загружен. PDF может отобразить кракозябры.')
      doc.setFont('helvetica', 'normal')
    }

    // Основной + fallback шрифты (TTF) с кириллицей
    await ensureFont([
      // Локальные пути (положите файлы в public/fonts)
      `${window.location.origin}/fonts/DejaVuSans.ttf`,
      `${window.location.origin}/fonts/NotoSans-Regular.ttf`,
      `${window.location.origin}/fonts/LiberationSans-Regular.ttf`,
      // Крайний fallback — CDN (npm mirrors)
      'https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37/ttf/DejaVuSans.ttf',
      'https://unpkg.com/dejavu-fonts-ttf@2.37/ttf/DejaVuSans.ttf',
    ])

    // ГОСТ-параметры
    doc.setFontSize(14)
    doc.setLineHeightFactor(1.5)

    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 40 // чуть меньшие поля по бокам
    let y = margin

    // Заголовок по центру
    doc.text('СПИСОК ЗАЯВОК НА ЗАСЕЛЕНИЕ', pageWidth / 2, y, { align: 'center' })
    y += 24

    // Краткое описание применённых фильтров
    const contentWidth = pageWidth - margin * 2
    const filterParts = []
    if (filterStatus.value) filterParts.push(`Статус: ${getStatusText(filterStatus.value)}`)
    if (filterCourse.value) filterParts.push(`Курс: ${filterCourse.value}`)
    if (filterGender.value)
      filterParts.push(`Пол: ${filterGender.value === 'male' ? 'мужской' : 'женский'}`)
    if (filterRegion.value) filterParts.push(`Регион: ${filterRegion.value}`)
    if (filterGroupId.value) {
      const g = (groups.value || []).find((gr) => String(gr.id) === String(filterGroupId.value))
      filterParts.push(`Группа: ${g?.name || filterGroupId.value}`)
    }
    if (filterDormitoryType.value)
      filterParts.push(
        `ДПС: ${filterDormitoryType.value === 'type_1' || filterDormitoryType.value === '1' ? 'ДПС 1' : 'ДПС 2'}`,
      )
    if (filterHasSocialProtection.value)
      filterParts.push(
        filterHasSocialProtection.value === 'true'
          ? 'Соц. защита: имеется'
          : 'Соц. защита: не имеется',
      )
    if (filterRoomAssigned.value)
      filterParts.push(
        filterRoomAssigned.value === 'true' ? 'Комната назначена: да' : 'Комната назначена: нет',
      )
    if (filterFloor.value) filterParts.push(`Этаж: ${filterFloor.value}`)
    if (searchQuery.value) filterParts.push(`Поиск: "${searchQuery.value}"`)

    // Показываем информацию о датах
    const currentRange = getCurrentMonthRange()
    const isDefaultRange =
      filterDateFrom.value === currentRange.from && filterDateTo.value === currentRange.to

    if (isDefaultRange) {
      filterParts.push('Период: с 1 августа по сегодня')
    } else {
      if (filterDateFrom.value) filterParts.push(`Дата от: ${filterDateFrom.value}`)
      if (filterDateTo.value) filterParts.push(`Дата до: ${filterDateTo.value}`)
    }
    const filtersLine =
      filterParts.length > 0 ? `Фильтры: ${filterParts.join('; ')}` : 'Фильтры: не применялись'
    doc.setFontSize(11)
    const wrappedFilters = doc.splitTextToSize(filtersLine, contentWidth)
    doc.text(wrappedFilters, margin, y)
    y += wrappedFilters.length * 16

    // Сводка
    const rows = filteredApplications.value
    const totalCount = rows.length
    const submittedCount = rows.filter((a) => a.status === 'submitted').length
    const approvedCount = rows.filter((a) => a.status === 'approved').length
    const rejectedCount = rows.filter((a) => a.status === 'rejected').length
    const cancelledCount = rows.filter((a) => a.status === 'cancelled').length
    const socialYes = rows.filter((a) => a.student?.hasSocialProtection).length
    // Краткая сводка только с общим количеством
    doc.text(`Итого: ${totalCount}`, margin, y)
    y += 16

    // Таблица (№ | ФИО | Группа | Общежитие | Размещение)
    // contentWidth уже посчитан выше
    let cols = [
      { key: 'n', title: '№', w: 50 },
      { key: 'fio', title: 'ФИО', w: 200 },
      { key: 'group', title: 'Группа', w: 100 },
      { key: 'dorm', title: 'Общежитие', w: 120 },
      { key: 'room', title: 'Размещение', w: 150 },
    ]
    const totalW = cols.reduce((s, c) => s + c.w, 0)
    const scale = contentWidth / totalW
    cols = cols.map((c) => ({ ...c, w: Math.floor(c.w * scale) }))

    const baseRowH = 24
    const innerPad = 6
    const lineAdvance = 21 // ~14pt * 1.5
    const drawHeader = () => {
      let x = margin
      cols.forEach((c) => {
        doc.rect(x, y, c.w, baseRowH)
        doc.text(c.title, x + innerPad, y + 16, { maxWidth: c.w - innerPad * 2 })
        x += c.w
      })
      y += baseRowH
    }
    const drawRow = (values) => {
      // Готовим многострочные тексты и вычисляем высоту строки
      const prepared = cols.map((c, i) => {
        const text = String(values[i] ?? '')
        if (c.key === 'n') return [text]
        if (c.key === 'fio') {
          // Формат ФИО: если не помещается, используем инициал имени: "Фамилия И."
          const parts = text.trim().split(/\s+/g)
          const ln = parts[0] || ''
          const fn = parts[1] || ''
          const width = c.w - innerPad * 2
          const full = fn ? `${ln} ${fn}` : ln
          const fullW = doc.getTextWidth(full)
          const compact = fn ? `${ln} ${fn.charAt(0)}.` : ln
          const display = fullW > width ? compact : full
          return doc.splitTextToSize(display, width)
        }
        return doc.splitTextToSize(text, c.w - innerPad * 2)
      })
      const linesCount = prepared.reduce((m, arr) => Math.max(m, arr.length || 1), 1)
      const rowH = Math.max(baseRowH, 18 + (linesCount - 1) * lineAdvance)

      // Проверяем разрыв страницы уже зная реальную высоту строки
      if (y > pageHeight - margin - rowH) {
        doc.addPage()
        y = margin
        drawHeader()
      }

      // Рисуем рамки и текст
      let x = margin
      cols.forEach((c, i) => {
        doc.rect(x, y, c.w, rowH)
        const arr = prepared[i]
        if (c.key === 'n') {
          const text = String(values[i] ?? '')
          const tw = doc.getTextWidth(text)
          const tx = x + c.w - innerPad - tw
          doc.text(text, tx, y + 16)
        } else {
          // многострочный текст
          let ty = y + 16
          ;(arr && arr.length ? arr : ['']).forEach((ln) => {
            doc.text(ln, x + innerPad, ty, { maxWidth: c.w - innerPad * 2 })
            ty += lineAdvance
          })
        }
        x += c.w
      })
      y += rowH
    }

    drawHeader()
    rows.forEach((app, idx) => {
      const fio = `${app.student.lastName || ''} ${app.student.firstName || ''}`.trim() || '—'
      const groupName = app.student.groupName || '—'
      const dormName = app.dormitory?.name || '—'

      // Формируем информацию о размещении
      let roomInfo = 'Не назначена'
      if (app.roomAssigned) {
        const parts = []
        if (app.floorNumber) parts.push(`${app.floorNumber} эт.`)
        if (app.roomNumber) parts.push(`к. ${app.roomNumber}`)
        if (app.bedNumber) parts.push(`м. ${app.bedNumber}`)
        roomInfo = parts.length > 0 ? parts.join(', ') : 'Назначена'
      }

      const orderNumber = idx + 1
      drawRow([orderNumber, fio, groupName, dormName, roomInfo])
    })

    if (y + 24 > pageHeight - margin) {
      doc.addPage()
      y = margin
    }
    doc.text(`Итого позиций: ${rows.length}`, margin, y + 20)

    doc.save(`applications_${new Date().toISOString().slice(0, 10)}.pdf`)
  } catch (e) {
    console.error('Ошибка экспорта PDF:', e)
  }
}

// Скачивание фото отдельного студента из заявки
const downloadStudentPhoto = async (application) => {
  try {
    // Получаем детальную информацию о заявке через API
    const response = await apiClient.get(`/applications/${application.id}`)

    if (!response.data?.success || !response.data?.data) {
      throw new Error('Не удалось получить данные заявки')
    }

    const applicationData = response.data.data
    const files = applicationData.files || []

    // Ищем файл с типом photo_3x4
    const photoFile = files.find(
      (file) => file.fileType === 'photo_3x4' && file.status === 'active',
    )

    if (!photoFile) {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Фото не найдено',
        message: 'У этого студента нет загруженной фотографии 3x4',
        duration: 5000,
      })
      return
    }

    // Используем publicUrl для скачивания
    const photoUrl = photoFile.publicUrl

    if (!photoUrl) {
      throw new Error('Ссылка на фото недоступна')
    }

    // Скачиваем фотографию
    const photoResponse = await fetch(photoUrl, {
      mode: 'cors',
      headers: {
        Accept: 'image/*',
      },
    })

    if (!photoResponse.ok) {
      throw new Error(`HTTP ${photoResponse.status}: ${photoResponse.statusText}`)
    }

    const photoBlob = await photoResponse.blob()

    // Определяем расширение файла из MIME type или оригинального имени файла
    let extension = 'jpg' // по умолчанию
    if (photoBlob.type) {
      const mimeToExt = {
        'image/jpeg': 'jpg',
        'image/jpg': 'jpg',
        'image/png': 'png',
        'image/gif': 'gif',
        'image/webp': 'webp',
      }
      extension = mimeToExt[photoBlob.type] || 'jpg'
    } else if (photoFile.originalName) {
      // Если MIME type не определился, пробуем из оригинального имени файла
      const match = photoFile.originalName.match(/\.([^.]+)$/)
      if (match) {
        extension = match[1].toLowerCase()
      }
    }

    // Формируем имя файла: "Группа - Фамилия Имя.jpg"
    const student = applicationData.student
    const fullName = `${student.lastName || ''} ${student.firstName || ''}`.trim() || 'Студент'
    const groupName = student.groupName || 'Группа не указана'
    const fileName = `${groupName} - ${fullName}`.replace(/[<>:"/\\|?*]/g, '_') + `.${extension}`

    // Создаем ссылку для скачивания
    const url = URL.createObjectURL(photoBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    notificationStore.addNotification({
      type: 'success',
      title: 'Фото скачано',
      message: `Фотография студента ${fullName} успешно скачана`,
      duration: 3000,
    })
  } catch (error) {
    console.error('Ошибка скачивания фото студента:', error)

    let errorMessage = 'Не удалось скачать фотографию студента'

    if (error.message.includes('404')) {
      errorMessage = 'Файл фотографии не найден на сервере'
    } else if (error.message.includes('403')) {
      errorMessage = 'Доступ к файлу фотографии запрещен'
    } else if (
      error.message.includes('NetworkError') ||
      error.message.includes('Failed to fetch')
    ) {
      errorMessage = 'Ошибка сети. Проверьте подключение к интернету'
    } else if (error.message.includes('не удалось получить данные')) {
      errorMessage = 'Не удалось получить информацию о заявке'
    }

    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка скачивания',
      message: errorMessage,
      duration: 5000,
    })
  }
}

// Скачивание архива фотографий 3x4 всех отфильтрованных студентов
const downloadPhotosArchive = async () => {
  try {
    photosLoading.value = true

    // Используем текущие отфильтрованные заявки из store (учитывает пагинацию и фильтры)
    const applications = filteredApplications.value || []

    if (applications.length === 0) {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Заявки не найдены',
        message: 'Нет заявок на текущей странице для скачивания фотографий',
        duration: 5000,
      })
      return
    }

    // Динамически загружаем JSZip
    const { default: JSZip } = await import('jszip')
    const zip = new JSZip()

    // Создаем папку для фотографий
    const photosFolder = zip.folder('photos_3x4')

    // Счетчики для отчета
    let downloadedCount = 0
    let errorCount = 0
    let noPhotoCount = 0
    const errors = []
    const studentsWithoutPhotos = []

    // Обрабатываем каждую заявку
    for (let i = 0; i < applications.length; i++) {
      const application = applications[i]
      const student = application.student

      try {
        // Получаем детальную информацию о заявке для получения файлов
        const detailResponse = await apiClient.get(`/applications/${application.id}`)

        if (!detailResponse.data?.success || !detailResponse.data?.data) {
          throw new Error('Не удалось получить данные заявки')
        }

        const applicationData = detailResponse.data.data
        const files = applicationData.files || []

        // Ищем файл с типом photo_3x4
        const photoFile = files.find(
          (file) => file.fileType === 'photo_3x4' && file.status === 'active',
        )

        if (!photoFile) {
          noPhotoCount++
          studentsWithoutPhotos.push({
            fullName: `${student.lastName || ''} ${student.firstName || ''}`.trim() || 'Студент',
            reason: 'Файл фото не найден в заявке',
          })
          continue
        }

        // Используем publicUrl для скачивания
        const photoUrl = photoFile.publicUrl

        if (!photoUrl) {
          errorCount++
          errors.push(
            `${student.lastName || ''} ${student.firstName || ''}: Ссылка на фото недоступна`,
          )
          continue
        }

        // Скачиваем фотографию
        const photoResponse = await fetch(photoUrl, {
          mode: 'cors',
          headers: {
            Accept: 'image/*',
          },
        })

        if (!photoResponse.ok) {
          throw new Error(`HTTP ${photoResponse.status}: ${photoResponse.statusText}`)
        }

        const photoBlob = await photoResponse.blob()

        // Определяем расширение файла из MIME type или оригинального имени файла
        let extension = 'jpg' // по умолчанию
        if (photoBlob.type) {
          const mimeToExt = {
            'image/jpeg': 'jpg',
            'image/jpg': 'jpg',
            'image/png': 'png',
            'image/gif': 'gif',
            'image/webp': 'webp',
          }
          extension = mimeToExt[photoBlob.type] || 'jpg'
        } else if (photoFile.originalName) {
          const match = photoFile.originalName.match(/\.([^.]+)$/)
          if (match) {
            extension = match[1].toLowerCase()
          }
        }

        // Формируем имя файла: "Группа - Фамилия Имя.jpg"
        const fullName = `${student.lastName || ''} ${student.firstName || ''}`.trim() || 'Студент'
        const groupName = student.groupName || 'Группа не указана'
        const fileName =
          `${groupName} - ${fullName}`.replace(/[<>:"/\\|?*]/g, '_') + `.${extension}`

        // Добавляем файл в архив
        photosFolder.file(fileName, photoBlob)
        downloadedCount++
      } catch (error) {
        console.error(`Ошибка скачивания фото для ${student.lastName} ${student.firstName}:`, error)
        const fullName = `${student.lastName || ''} ${student.firstName || ''}`.trim() || 'Студент'
        errors.push(`${fullName}: ${error.message}`)
        errorCount++
      }
    }

    // Проверяем, удалось ли скачать хотя бы одну фотографию
    if (downloadedCount === 0) {
      notificationStore.addNotification({
        type: 'error',
        title: 'Ошибка скачивания',
        message: 'Не удалось скачать ни одной фотографии. Проверьте подключение к интернету.',
        duration: 8000,
      })
      return
    }

    // Добавляем файл с отчетом
    const reportContent = [
      `ОТЧЕТ О СКАЧИВАНИИ ФОТОГРАФИЙ 3x4`,
      `Дата создания: ${new Date().toLocaleString('ru-RU')}`,
      ``,
      `СТАТИСТИКА ТЕКУЩЕЙ СТРАНИЦЫ:`,
      `- Заявок на текущей странице: ${applications.length}`,
      `- Страница: ${page.value} из ${totalPages.value}`,
      `- Размер страницы: ${limit.value === 'ALL' ? 'Все записи' : limit.value}`,
      `- Успешно скачано фотографий: ${downloadedCount}`,
      `- Студентов без фотографий: ${noPhotoCount}`,
      `- Ошибок при скачивании: ${errorCount}`,
      ``,
      `ПРИМЕНЕННЫЕ ФИЛЬТРЫ:`,
    ]

    // Добавляем информацию о фильтрах
    const filterInfo = []
    if (filterStatus.value) filterInfo.push(`Статус: ${getStatusText(filterStatus.value)}`)
    if (filterCourse.value) filterInfo.push(`Курс: ${filterCourse.value}`)
    if (filterGender.value)
      filterInfo.push(`Пол: ${filterGender.value === 'male' ? 'мужской' : 'женский'}`)
    if (filterRegion.value) filterInfo.push(`Регион: ${filterRegion.value}`)
    if (filterGroupId.value) {
      const g = (groups.value || []).find((gr) => String(gr.id) === String(filterGroupId.value))
      filterInfo.push(`Группа: ${g?.name || filterGroupId.value}`)
    }
    if (filterDormitoryType.value) {
      filterInfo.push(
        `ДПС: ${filterDormitoryType.value === 'type_1' || filterDormitoryType.value === '1' ? 'ДПС 1' : 'ДПС 2'}`,
      )
    }
    if (filterHasSocialProtection.value) {
      filterInfo.push(
        filterHasSocialProtection.value === 'true'
          ? 'Соц. защита: имеется'
          : 'Соц. защита: не имеется',
      )
    }
    if (filterRoomAssigned.value) {
      filterInfo.push(
        filterRoomAssigned.value === 'true' ? 'Комната назначена: да' : 'Комната назначена: нет',
      )
    }
    if (filterFloor.value) filterInfo.push(`Этаж: ${filterFloor.value}`)
    if (searchQuery.value) filterInfo.push(`Поиск: "${searchQuery.value}"`)

    const currentRange = getCurrentMonthRange()
    const isDefaultRange =
      filterDateFrom.value === currentRange.from && filterDateTo.value === currentRange.to
    if (isDefaultRange) {
      filterInfo.push('Период: с 1 августа по сегодня')
    } else {
      if (filterDateFrom.value) filterInfo.push(`Дата от: ${filterDateFrom.value}`)
      if (filterDateTo.value) filterInfo.push(`Дата до: ${filterDateTo.value}`)
    }

    reportContent.push(filterInfo.length > 0 ? filterInfo.join('\n- ') : '- Фильтры не применялись')

    if (studentsWithoutPhotos.length > 0) {
      reportContent.push('\n\nСТУДЕНТЫ БЕЗ ФОТОГРАФИЙ:')
      studentsWithoutPhotos.forEach((student) => {
        reportContent.push(`- ${student.fullName} (${student.reason})`)
      })
    }

    if (errors.length > 0) {
      reportContent.push('\n\nОШИБКИ ПРИ СКАЧИВАНИИ:')
      errors.forEach((error) => {
        reportContent.push(`- ${error}`)
      })
    }

    zip.file('ОТЧЕТ.txt', reportContent.join('\n'))

    // Генерируем и скачиваем архив
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    const fileName = `photos_3x4_${new Date().toISOString().slice(0, 10)}.zip`

    // Создаем ссылку для скачивания
    const url = URL.createObjectURL(zipBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    // Показываем уведомление о результате
    const pageInfo = limit.value === 'ALL' ? 'всех записей' : `страницы ${page.value}`
    if (downloadedCount === applications.length - noPhotoCount) {
      notificationStore.addNotification({
        type: 'success',
        title: 'Архив создан успешно!',
        message: `Скачано: ${downloadedCount} фотографий из ${applications.length} заявок (${pageInfo}). Имя файла: ${fileName}`,
        duration: 6000,
      })
    } else {
      notificationStore.addNotification({
        type: 'warning',
        title: 'Архив создан с предупреждениями',
        message: `Скачано: ${downloadedCount} из ${applications.length} фотографий (${pageInfo}). Без фото: ${noPhotoCount}, ошибок: ${errorCount}. Подробности в файле ОТЧЕТ.txt внутри архива.`,
        duration: 8000,
      })
    }
  } catch (error) {
    console.error('Ошибка создания архива фотографий:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка создания архива',
      message: error.message || 'Неизвестная ошибка при создании архива',
      duration: 8000,
    })
  } finally {
    photosLoading.value = false
  }
}

// Экспорт в Excel
const exportExcel = async () => {
  try {
    // Определяем лимит для экспорта
    let exportLimit = limit.value

    // Если выбран "ВСЕ", то экспортируем все данные
    // Если выбран конкретный лимит, то экспортируем только этот лимит
    if (limit.value === 'ALL') {
      exportLimit = 'ALL'
    }

    // Определяем параметры сортировки для экспорта
    let sortBy = 'submission_date'
    let sortOrderParam = sortOrder.value === 'asc' ? 'asc' : 'desc'

    // Получаем данные для экспорта напрямую из API, не изменяя store
    const response = await apiClient.get('/applications', {
      params: {
        page: 1,
        limit: exportLimit,
        search: searchQuery.value || undefined,
        status: filterStatus.value || undefined,
        course: filterCourse.value || undefined,
        region: filterRegion.value || undefined,
        group_id: filterGroupId.value || undefined,
        dormitory_type: filterDormitoryType.value || undefined,
        has_social_protection: filterHasSocialProtection.value || undefined,
        gender: filterGender.value || undefined,
        room_assigned: filterRoomAssigned.value || undefined,
        floor: filterFloor.value || undefined,
        date_from: filterDateFrom.value || undefined,
        date_to: filterDateTo.value || undefined,
        sort_by: sortBy,
        sort_order: sortOrderParam,
      },
    })

    const applications = response.data?.data?.applications || filteredApplications.value

    // Подготавливаем данные для Excel
    const excelData = applications.map((app, index) => ({
      'Порядковый номер': index + 1, // Простой порядковый номер
      'ФИО студента':
        `${app.student?.lastName || ''} ${app.student?.firstName || ''}`.trim() || '—',
      Пол:
        app.student?.gender === 'male'
          ? 'Мужской'
          : app.student?.gender === 'female'
            ? 'Женский'
            : '—',
      Группа: app.student?.groupName || '—',
      Курс: app.student?.course || '—',
      'Нуждается в соц. защите': app.student?.hasSocialProtection ? 'Да' : 'Нет',
      'Комната назначена': app.roomAssigned ? 'Да' : 'Нет',
      Этаж: app.roomAssigned && app.floorNumber ? `${app.floorNumber} этаж` : '—',
      'Номер комнаты': app.roomAssigned && app.roomNumber ? app.roomNumber : '—',
      'Номер койки': app.roomAssigned && app.bedNumber ? app.bedNumber : '—',
      'Время подачи заявки': formatDate(getSubmissionDate(app)),
      ДПС:
        app.dormitory?.type === 'type_1' || app.dormitory?.type === 1
          ? 'ДПС 1'
          : app.dormitory?.type === 'type_2' || app.dormitory?.type === 2
            ? 'ДПС 2'
            : '—',
      Регион: app.student?.region || '—',
    }))

    // Создаем рабочую книгу
    const workbook = XLSX.utils.book_new()

    // Создаем лист с данными
    const worksheet = XLSX.utils.json_to_sheet(excelData)

    // Настраиваем ширину колонок
    const columnWidths = [
      { wch: 15 }, // Порядковый номер
      { wch: 25 }, // ФИО студента
      { wch: 12 }, // Пол
      { wch: 15 }, // Группа
      { wch: 8 }, // Курс
      { wch: 20 }, // Нуждается в соц. защите
      { wch: 20 }, // Комната назначена
      { wch: 12 }, // Этаж
      { wch: 15 }, // Номер комнаты
      { wch: 12 }, // Номер койки
      { wch: 20 }, // Время подачи заявки
      { wch: 10 }, // ДПС
      { wch: 15 }, // Регион
    ]
    worksheet['!cols'] = columnWidths

    // Добавляем лист в книгу
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Список студентов')

    // Генерируем информацию о фильтрах
    const filterInfo = []
    if (filterStatus.value) filterInfo.push(`Статус: ${getStatusText(filterStatus.value)}`)
    if (filterCourse.value) filterInfo.push(`Курс: ${filterCourse.value}`)
    if (filterGender.value)
      filterInfo.push(`Пол: ${filterGender.value === 'male' ? 'мужской' : 'женский'}`)
    if (filterRegion.value) filterInfo.push(`Регион: ${filterRegion.value}`)
    if (filterGroupId.value) {
      const g = (groups.value || []).find((gr) => String(gr.id) === String(filterGroupId.value))
      filterInfo.push(`Группа: ${g?.name || filterGroupId.value}`)
    }
    if (filterDormitoryType.value) {
      filterInfo.push(
        `ДПС: ${filterDormitoryType.value === 'type_1' || filterDormitoryType.value === '1' ? 'ДПС 1' : 'ДПС 2'}`,
      )
    }
    if (filterHasSocialProtection.value) {
      filterInfo.push(
        filterHasSocialProtection.value === 'true'
          ? 'Соц. защита: имеется'
          : 'Соц. защита: не имеется',
      )
    }
    if (filterRoomAssigned.value) {
      filterInfo.push(
        filterRoomAssigned.value === 'true' ? 'Комната назначена: да' : 'Комната назначена: нет',
      )
    }
    if (filterFloor.value) {
      filterInfo.push(`Этаж: ${filterFloor.value}`)
    }
    if (searchQuery.value) filterInfo.push(`Поиск: "${searchQuery.value}"`)

    // Показываем информацию о датах
    const currentRange = getCurrentMonthRange()
    const isDefaultRange =
      filterDateFrom.value === currentRange.from && filterDateTo.value === currentRange.to
    if (isDefaultRange) {
      filterInfo.push('Период: с 1 августа по сегодня')
    } else {
      if (filterDateFrom.value) filterInfo.push(`Дата от: ${filterDateFrom.value}`)
      if (filterDateTo.value) filterInfo.push(`Дата до: ${filterDateTo.value}`)
    }

    // Создаем лист с информацией о фильтрах
    const infoData = [
      { Параметр: 'Всего записей', Значение: applications.length },
      { Параметр: 'Лимит выборки', Значение: limit.value === 'ALL' ? 'Все записи' : limit.value },
      { Параметр: 'Дата экспорта', Значение: new Date().toLocaleString('ru-RU') },
      {
        Параметр: 'Примененные фильтры',
        Значение: filterInfo.length > 0 ? filterInfo.join('; ') : 'Не применялись',
      },
    ]

    const infoWorksheet = XLSX.utils.json_to_sheet(infoData)
    infoWorksheet['!cols'] = [{ wch: 25 }, { wch: 50 }]
    XLSX.utils.book_append_sheet(workbook, infoWorksheet, 'Информация')

    // Генерируем имя файла
    const fileName = `applications_${new Date().toISOString().slice(0, 10)}.xlsx`

    // Сохраняем файл
    XLSX.writeFile(workbook, fileName)

    console.log(`Экспорт в Excel завершен: ${fileName}`)
  } catch (error) {
    console.error('Ошибка экспорта в Excel:', error)
    // Можно добавить уведомление пользователю об ошибке
  }
}

onMounted(() => {
  loadData()
  // Параллельно подгружаем справочники
  Promise.all([groupsAPI.getGroups({ active_only: 'true' }), profileAPI.getRegions()])
    .then(([groupsRes, regionsRes]) => {
      groups.value = groupsRes.groups || groupsRes.data || groupsRes || []
      regions.value = regionsRes.regions || regionsRes.data || regionsRes || []
      console.log('Загруженные регионы:', regions.value)
    })
    .catch((error) => {
      console.error('Ошибка загрузки справочников:', error)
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
    filterRegion,
    filterGroupId,
    filterDormitoryType,
    filterQueueType,
    filterHasSocialProtection,
    filterGender,
    filterRoomAssigned,
    filterFloor,
    sortOrder,
    /* Убрали авто-запрос по датам */
    // filterDateFrom,
    // filterDateTo,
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
  /* Улучшаем отображение полей ввода на мобильных */
  input,
  select {
    font-size: 16px; /* Предотвращает зум на iOS */
  }

  /* Улучшаем отображение кнопок */
  button {
    min-height: 44px; /* Минимальная высота для удобного нажатия */
  }

  /* Улучшаем отображение таблицы на мобильных */
  .overflow-x-auto {
    -webkit-overflow-scrolling: touch;
  }
}

/* Улучшаем отображение длинных текстов */
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Улучшаем отображение пагинации на мобильных */
@media (max-width: 640px) {
  nav.isolate {
    font-size: 0.875rem;
  }

  nav button {
    padding: 0.375rem 0.5rem;
  }
}

/* Улучшаем отображение фильтров на мобильных */
@media (max-width: 640px) {
  .grid-cols-1 {
    gap: 0.75rem;
  }
}
</style>
