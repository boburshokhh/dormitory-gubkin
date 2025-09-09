<template>
  <div class="max-w-6xl mx-auto py-4 px-4 sm:py-6 sm:px-6 lg:px-8">
    <!-- Загрузка -->
    <div v-if="loading" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
        ></div>
        <p class="text-lg text-gray-600">Загрузка профиля...</p>
      </div>
    </div>

    <!-- Основной контент -->
    <div v-else>
      <!-- Header -->
      <div class="mb-6 sm:mb-8">
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Профиль пользователя</h1>
        <p class="text-sm sm:text-base text-gray-600">
          Управление личной информацией и настройками аккаунта
        </p>
      </div>

      <!-- Профиль -->
      <div class="bg-white rounded-lg shadow-lg">
        <!-- Заголовок профиля -->
        <div class="px-4 sm:px-6 py-4 border-b border-gray-200">
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0"
          >
            <div class="flex items-center space-x-3 sm:space-x-4">
              <div class="flex-shrink-0 relative">
                <!-- Новый компонент аватара -->
                <Avatar
                  :src="userPhoto"
                  size="lg"
                  alt="Фото профиля"
                  :show-zoom-icon="true"
                  @click="handleAvatarClick"
                />

                <!-- Кнопка установки аватара -->
                <button
                  v-if="userPhoto && userPhoto.fileType === 'photo_3x4'"
                  @click="setAsAvatar"
                  class="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full p-1 hover:bg-blue-700 transition-colors"
                  title="Установить как аватар"
                >
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <div class="min-w-0 flex-1">
                <h2 class="text-lg sm:text-xl font-bold text-gray-900 truncate">
                  {{ profile.first_name || profile.username || 'Пользователь' }}
                  {{ profile.last_name || '' }}
                  {{ profile.middle_name || '' }}
                </h2>
                <p class="text-sm sm:text-base text-gray-600 truncate">
                  {{ profile.email || profile.contact }}
                </p>
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1',
                    getRoleClass(profile.role),
                  ]"
                >
                  {{ getRoleText(profile.role) }}
                </span>
              </div>
            </div>

            <!-- Статус профиля -->
            <div v-if="profile.is_profile_filled" class="flex items-center space-x-2">
              <svg
                class="w-4 h-4 sm:w-5 sm:h-5 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-xs sm:text-sm text-green-700 font-medium">Профиль заполнен</span>
            </div>
          </div>
        </div>

        <!-- Форма профиля -->
        <form @submit.prevent="handleSubmit" class="p-4 sm:p-6 space-y-6 sm:space-y-8">
          <!-- Основная информация -->
          <div>
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Основная информация
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <!-- Имя -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Имя *</label>
                <input
                  v-model="form.first_name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.first_name }"
                />
                <p v-if="errors.first_name" class="mt-1 text-sm text-red-600">
                  {{ errors.first_name }}
                </p>
              </div>

              <!-- Фамилия -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Фамилия *</label>
                <input
                  v-model="form.last_name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.last_name }"
                />
                <p v-if="errors.last_name" class="mt-1 text-sm text-red-600">
                  {{ errors.last_name }}
                </p>
              </div>

              <!-- Отчество -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Отчество</label>
                <input
                  v-model="form.middle_name"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <!-- Дата рождения -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Дата рождения</label>
                <input
                  v-model="form.birth_date"
                  type="date"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.birth_date }"
                />
                <p v-if="errors.birth_date" class="mt-1 text-sm text-red-600">
                  {{ errors.birth_date }}
                </p>
              </div>

              <!-- Пол -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Пол</label>
                <select
                  v-model="form.gender"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Выберите пол</option>
                  <option value="male">Мужской</option>
                  <option value="female">Женский</option>
                </select>
              </div>

              <!-- Логин -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Логин</label>
                <input
                  :value="profile.username"
                  type="text"
                  readonly
                  class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed"
                />
                <p class="mt-1 text-sm text-gray-500">Логин нельзя изменить</p>
              </div>
            </div>
          </div>

          <!-- Контактная информация -->
          <div>
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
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
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Контактная информация
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <!-- Телефон -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="+998 XX XXX XX XX"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.phone }"
                />
                <p v-if="errors.phone" class="mt-1 text-sm text-red-600">{{ errors.phone }}</p>
              </div>

              <!-- Телефон родителей -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Телефон родителей</label
                >
                <input
                  v-model="form.parent_phone"
                  type="tel"
                  placeholder="+998 XX XXX XX XX"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.parent_phone }"
                />
                <p v-if="errors.parent_phone" class="mt-1 text-sm text-red-600">
                  {{ errors.parent_phone }}
                </p>
              </div>

              <!-- Email -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  :value="profile.email || profile.contact"
                  type="email"
                  readonly
                  class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 cursor-not-allowed"
                />
                <p class="mt-1 text-sm text-gray-500">
                  Для изменения email обратитесь к администратору
                </p>
              </div>
            </div>
          </div>

          <!-- Адрес -->
          <div>
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Адрес
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <!-- Регион -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Регион</label>
                <select
                  v-model="form.region"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Выберите регион</option>
                  <option v-for="region in regions" :key="region" :value="region">
                    {{ region }}
                  </option>
                </select>
              </div>

              <!-- Адрес -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Адрес</label>
                <input
                  v-model="form.address"
                  type="text"
                  placeholder="Укажите ваш адрес"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <!-- Паспортные данные -->
          <div v-if="isStudent">
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Паспортные данные
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <!-- Серия паспорта -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Серия паспорта</label>
                <input
                  v-model="form.passport_series"
                  type="text"
                  placeholder="AA"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.passport_series }"
                />
                <p v-if="errors.passport_series" class="mt-1 text-sm text-red-600">
                  {{ errors.passport_series }}
                </p>
              </div>

              <!-- ПИНФЛ -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">ПИНФЛ</label>
                <input
                  v-model="form.passport_pinfl"
                  type="text"
                  placeholder="12345678901234"
                  maxlength="14"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.passport_pinfl }"
                />
                <p v-if="errors.passport_pinfl" class="mt-1 text-sm text-red-600">
                  {{ errors.passport_pinfl }}
                </p>
              </div>
            </div>
          </div>

          <!-- Академическая информация (только для студентов) -->
          <div v-if="isStudent">
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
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
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              Академическая информация
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <!-- Студенческий билет -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Номер студенческого билета</label
                >
                <input
                  v-model="form.student_id"
                  type="text"
                  placeholder="21ИП001"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <!-- Курс -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Курс</label>
                <select
                  v-model="form.course"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Выберите курс</option>
                  <option v-for="course in [1, 2, 3, 4, 5]" :key="course" :value="course">
                    {{ course }} курс
                  </option>
                </select>
              </div>

              <!-- Группа -->
              <div>
                <!-- <label class="block text-sm font-medium text-gray-700 mb-2">Группа</label> -->
                <GroupSelect
                  v-model="form.group_id"
                  :filter-by="{ course: form.course }"
                  :error="errors.group_id"
                />
                <p v-if="errors.group_id" class="mt-1 text-sm text-red-600">
                  {{ errors.group_id }}
                </p>
              </div>
            </div>
          </div>

          <!-- Управление файлами -->
          <div v-if="isStudent">
            <h3
              class="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0"
            >
              <span class="flex items-center">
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
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Документы и фото
              </span>
              <button
                @click="loadUserFiles"
                class="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                title="Обновить список файлов"
              >
                🔄 Обновить
              </button>
            </h3>

            <!-- Загруженные файлы -->
            <div v-if="userFiles?.length > 0" class="mb-6">
              <h4 class="text-sm sm:text-md font-medium text-gray-700 mb-3">
                Загруженные файлы ({{ userFiles.length }})
              </h4>
              <div class="grid grid-cols-1 gap-4">
                <div
                  v-for="file in userFiles"
                  :key="file.id"
                  class="border border-gray-300 rounded-lg p-3 sm:p-4 bg-gray-50"
                >
                  <div
                    class="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0"
                  >
                    <div class="flex items-center">
                      <div class="mr-3">
                        <i
                          v-if="file.fileType === 'photo_3x4'"
                          class="fas fa-user-circle text-green-500 text-xl sm:text-2xl"
                        ></i>
                        <i
                          v-else-if="file.fileType === 'passport'"
                          class="fas fa-id-card text-blue-500 text-xl sm:text-2xl"
                        ></i>
                        <i
                          v-else-if="file.fileType === 'social_protection'"
                          class="fas fa-file-shield text-purple-500 text-xl sm:text-2xl"
                        ></i>
                        <i v-else class="fas fa-file text-gray-500 text-xl sm:text-2xl"></i>
                      </div>
                      <div class="min-w-0 flex-1">
                        <p class="text-sm font-medium text-gray-900 truncate">
                          {{ getFileTypeLabel(file.fileType) }}
                          <span
                            v-if="file.status !== 'active'"
                            :class="[
                              'ml-2 px-2 py-0.5 text-xs rounded-full',
                              file.status === 'uploading'
                                ? 'bg-yellow-100 text-yellow-800'
                                : file.status === 'deleted'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-gray-100 text-gray-800',
                            ]"
                          >
                            {{ file.status === 'uploading' ? 'Загружается' : file.status }}
                          </span>
                        </p>
                        <p class="text-xs text-gray-500 truncate">
                          {{ formatFileSize(file.fileSize) }} • {{ formatDate(file.createdAt) }}
                        </p>
                      </div>
                    </div>
                    <div class="flex justify-center sm:justify-end space-x-1 sm:space-x-2">
                      <button
                        @click="viewFile(file)"
                        class="p-1.5 sm:p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                        title="Просмотреть"
                      >
                        <i class="fas fa-eye text-xs sm:text-sm"></i>
                      </button>
                      <button
                        @click="downloadFile(file)"
                        class="p-1.5 sm:p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-full transition-colors"
                        title="Скачать"
                      >
                        <i class="fas fa-download text-xs sm:text-sm"></i>
                      </button>
                      <button
                        @click="selectFileForTempLink(file)"
                        class="p-1.5 sm:p-2 text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded-full transition-colors"
                        title="Создать временную ссылку"
                      >
                        <i class="fas fa-link text-xs sm:text-sm"></i>
                      </button>
                      <button
                        v-if="file.fileType === 'photo_3x4'"
                        @click="setFileAsAvatar(file)"
                        class="p-1.5 sm:p-2 text-purple-600 hover:text-purple-800 hover:bg-purple-50 rounded-full transition-colors"
                        title="Установить как аватар"
                      >
                        <i class="fas fa-user-circle text-xs sm:text-sm"></i>
                      </button>
                      <button
                        @click="deleteFile(file)"
                        class="p-1.5 sm:p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                        title="Удалить"
                      >
                        <i class="fas fa-trash text-xs sm:text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Состояние если нет файлов -->
            <div v-else-if="!userFiles || userFiles.length === 0" class="mb-6">
              <div
                class="text-center py-6 sm:py-8 border-2 border-dashed border-gray-300 rounded-lg"
              >
                <i class="fas fa-file-upload text-gray-400 text-2xl sm:text-3xl mb-3"></i>
                <h4 class="text-base sm:text-lg font-medium text-gray-900 mb-2">
                  Файлы не найдены
                </h4>
                <p class="text-sm sm:text-base text-gray-600">
                  Загрузите паспорт и фото 3x4 используя форму ниже
                </p>
                <button
                  @click="loadUserFiles"
                  class="mt-3 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                >
                  🔄 Обновить список файлов
                </button>
              </div>
            </div>

            <FileManager ref="fileManager" @files-updated="handleFilesUpdated" />

            <!-- Менеджер временных ссылок -->
            <div v-if="selectedFileForTempLink" class="mt-8">
              <TempLinkManager
                :selected-file="selectedFileForTempLink"
                @link-created="handleTempLinkCreated"
              />
            </div>
          </div>

          <!-- Кнопки действий -->
          <div
            class="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-6 border-t border-gray-200"
          >
            <button
              type="button"
              @click="resetForm"
              class="w-full sm:w-auto px-4 sm:px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Сбросить
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="w-full sm:w-auto px-4 sm:px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="saving" class="flex items-center justify-center">
                <svg
                  class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                Сохранение...
              </span>
              <span v-else>Сохранить изменения</span>
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Уведомления -->
    <div
      v-if="notification.message"
      class="fixed top-16 sm:top-20 right-4 sm:right-6 left-4 sm:left-auto z-50"
    >
      <div
        :class="[
          'bg-white border-l-4 rounded-lg shadow-lg p-3 sm:p-4 max-w-md mx-auto sm:mx-0',
          notification.type === 'success' ? 'border-green-500' : 'border-red-500',
        ]"
      >
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg
              v-if="notification.type === 'success'"
              class="w-4 h-4 sm:w-5 sm:h-5 text-green-500"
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
              class="w-4 h-4 sm:w-5 sm:h-5 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="ml-3 flex-1 min-w-0">
            <p class="text-sm text-gray-900 break-words">{{ notification.message }}</p>
          </div>
          <button
            @click="notification.message = ''"
            class="ml-2 sm:ml-4 text-gray-400 hover:text-gray-600 flex-shrink-0"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Модальное окно для просмотра файлов -->
    <FilePreviewModal :show="previewModal.show" :file="previewModal.file" @close="closePreview" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import { profileAPI, filesAPI } from '@/services/api'
import GroupSelect from '@/components/common/GroupSelect.vue'
import FileManager from '@/components/common/FileManager.vue'
import FilePreviewModal from '@/components/common/FilePreviewModal.vue'
import TempLinkManager from '@/components/common/TempLinkManager.vue'
import Avatar from '@/components/common/Avatar.vue'
import { getAvatarFromUser, normalizeFileUrl, generateFileUrl } from '@/utils/fileUtils'

const authStore = useAuthStore()

// Состояние
const loading = ref(true)
const saving = ref(false)
const profile = ref({})
const regions = ref([])
const errors = ref({})
const notification = ref({ type: '', message: '' })
const fileManager = ref(null)
const selectedFileForTempLink = ref(null)

// Форма
const form = ref({
  first_name: '',
  last_name: '',
  middle_name: '',
  birth_date: '',
  gender: '',
  region: '',
  address: '',
  phone: '',
  parent_phone: '',
  passport_series: '',
  passport_pinfl: '',
  course: '',
  group_id: '',
  student_id: '',
})

// Вычисляемые свойства
const isStudent = computed(() => profile.value.role === 'student')

// Получаем фото пользователя для аватара
const userPhoto = computed(() => {
  return getAvatarFromUser(profile.value, userFiles.value)
})

// Методы
const loadProfile = async () => {
  try {
    loading.value = true
    const response = await profileAPI.getProfile()

    // Определяем правильную структуру ответа
    const profileData = response.profile || response.data?.profile || response

    profile.value = profileData
    form.value = {
      first_name: profile.value.first_name || '',
      last_name: profile.value.last_name || '',
      middle_name: profile.value.middle_name || '',
      birth_date: profile.value.birth_date || '',
      gender: profile.value.gender || '',
      region: profile.value.region || '',
      address: profile.value.address || '',
      phone: profile.value.phone || '',
      parent_phone: profile.value.parent_phone || '',
      passport_series: profile.value.passport_series || '',
      passport_pinfl: profile.value.passport_pinfl || '',
      course: profile.value.course || '',
      group_id: profile.value.group_id || '',
      student_id: profile.value.student_id || '',
    }
  } catch (error) {
    showNotification('error', 'Ошибка загрузки профиля')
  } finally {
    loading.value = false
  }
}

const loadRegions = async () => {
  try {
    const response = await profileAPI.getRegions()
    regions.value = response.regions
  } catch (error) {
    // Ошибка загрузки регионов
  }
}

const validateForm = () => {
  errors.value = {}

  if (!form.value.first_name?.trim()) {
    errors.value.first_name = 'Имя обязательно'
  }

  if (!form.value.last_name?.trim()) {
    errors.value.last_name = 'Фамилия обязательна'
  }

  if (form.value.birth_date) {
    const birthDate = new Date(form.value.birth_date)
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()

    if (age < 16 || age > 100) {
      errors.value.birth_date = 'Возраст должен быть от 16 до 100 лет'
    }
  }

  const phoneRegex = /^\+?[0-9\-\s()]+$/
  if (form.value.phone && !phoneRegex.test(form.value.phone)) {
    errors.value.phone = 'Неверный формат телефона'
  }

  if (form.value.parent_phone && !phoneRegex.test(form.value.parent_phone)) {
    errors.value.parent_phone = 'Неверный формат телефона'
  }

  if (form.value.passport_pinfl && !/^[0-9]{14}$/.test(form.value.passport_pinfl)) {
    errors.value.passport_pinfl = 'ПИНФЛ должен содержать 14 цифр'
  }

  return Object.keys(errors.value).length === 0
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  try {
    saving.value = true
    errors.value = {}

    // Сначала загружаем pending файлы, если они есть
    if (fileManager.value && fileManager.value.hasPendingFiles) {
      const uploadResult = await fileManager.value.uploadPendingFiles()

      if (!uploadResult.success) {
        showNotification('error', 'Ошибка загрузки файлов: ' + uploadResult.errors.join(', '))
        return
      }

      if (uploadResult.uploadedFiles.length > 0) {
        showNotification('success', `Загружено файлов: ${uploadResult.uploadedFiles.length}`)
      }
    }

    // Подготавливаем данные для отправки (убираем пустые поля)
    const updateData = {}
    Object.keys(form.value).forEach((key) => {
      const value = form.value[key]
      if (value !== '' && value !== null && value !== undefined) {
        updateData[key] = value
      }
    })

    const response = await profileAPI.updateProfile(updateData)

    // Обновляем профиль с ответом от сервера
    if (response.profile) {
      profile.value = response.profile
    } else if (response.data?.profile) {
      profile.value = response.data.profile
    }

    // Обновляем данные пользователя в auth store
    await authStore.loadUser()

    // Перезагружаем файлы пользователя
    await loadUserFiles()

    showNotification('success', 'Профиль успешно обновлен')
  } catch (error) {
    if (error.response?.status === 400) {
      showNotification('error', error.response.data.error || 'Ошибка валидации данных')
    } else if (error.response?.status === 500) {
      showNotification('error', 'Внутренняя ошибка сервера. Проверьте логи backend.')
    } else {
      showNotification('error', 'Ошибка обновления профиля')
    }
  } finally {
    saving.value = false
  }
}

const resetForm = () => {
  // Сбрасываем форму к исходным данным профиля
  form.value = {
    first_name: profile.value.first_name || '',
    last_name: profile.value.last_name || '',
    middle_name: profile.value.middle_name || '',
    birth_date: profile.value.birth_date || '',
    gender: profile.value.gender || '',
    region: profile.value.region || '',
    address: profile.value.address || '',
    phone: profile.value.phone || '',
    parent_phone: profile.value.parent_phone || '',
    passport_series: profile.value.passport_series || '',
    passport_pinfl: profile.value.passport_pinfl || '',
    course: profile.value.course || '',
    group_id: profile.value.group_id || '',
    student_id: profile.value.student_id || '',
  }
  errors.value = {}
}

const showNotification = (type, message) => {
  notification.value = { type, message }
  setTimeout(() => {
    notification.value = { type: '', message: '' }
  }, 5000)
}

const handleFilesUpdated = async (event) => {
  // Обновляем список файлов пользователя
  await loadUserFiles()

  if (event.file) {
    const fileTypeLabel = getFileTypeLabel(event.type)
    if (event.pending) {
      showNotification('info', `${fileTypeLabel} выбран для загрузки`)
    } else {
      showNotification('success', `${fileTypeLabel} успешно загружен`)
    }
  } else {
    showNotification('success', `${getFileTypeLabel(event.type)} удален`)
  }
}

const handleImageError = (event) => {
  // Скрываем изображение при ошибке загрузки
  event.target.style.display = 'none'
}

const setAsAvatar = () => {
  // Проверяем, что userPhoto содержит ID файла
  // Если это avatar_url из профиля, то ID не будет
  if (userPhoto.value && userPhoto.value.id) {
    // Это файл из базы данных, можно установить как аватар
    setFileAsAvatar(userPhoto.value)
  } else {
    showNotification('warning', 'Этот аватар уже установлен или не может быть изменен')
  }
}

const handleAvatarClick = (avatarData) => {
  // Здесь можно добавить дополнительную логику при клике на аватар
}

const getRoleText = (role) => {
  const roleTexts = {
    student: 'Студент',
    admin: 'Администратор',
    super_admin: 'Супер-администратор',
  }
  return roleTexts[role] || role
}

const getRoleClass = (role) => {
  const roleClasses = {
    student: 'bg-blue-100 text-blue-800',
    admin: 'bg-purple-100 text-purple-800',
    super_admin: 'bg-red-100 text-red-800',
  }
  return roleClasses[role] || 'bg-gray-100 text-gray-800'
}

// Методы для работы с файлами
const userFiles = ref([])
const previewModal = ref({ show: false, file: null })

// Вычисляемые свойства для проверки существующих файлов
const hasPassportFile = computed(() => {
  return userFiles.value.some(
    (file) => file.fileType === 'passport' && ['active', 'uploading'].includes(file.status),
  )
})

const hasPhotoFile = computed(() => {
  return userFiles.value.some(
    (file) => file.fileType === 'photo_3x4' && ['active', 'uploading'].includes(file.status),
  )
})

const loadUserFiles = async () => {
  try {
    // Используем правильный метод API
    const response = await profileAPI.getUserFiles()

    // Обрабатываем ответ в зависимости от структуры
    const files = response.data?.files || response.files || []

    if (files.length === 0) {
      userFiles.value = []
      return
    }

    // Берем файлы подходящих типов (игнорируем статус, так как сервер может возвращать "uploading")
    userFiles.value = files.filter((file) => {
      const isCorrectType = ['passport', 'photo_3x4', 'social_protection'].includes(file.fileType)
      // Показываем файлы со статусом 'active' или 'uploading' (но НЕ 'deleted')
      const isValidStatus = ['active', 'uploading'].includes(file.status)

      return isCorrectType && isValidStatus
    })
  } catch (error) {
    userFiles.value = []
  }
}

const getFileTypeLabel = (fileType) => {
  const labels = {
    photo_3x4: 'Фото 3x4',
    passport: 'Паспорт',
    social_protection: 'Документ социальной защиты',
    document: 'Документ',
    avatar: 'Аватар',
  }
  return labels[fileType] || 'Файл'
}

const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 Б'
  const k = 1024
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
  const i = Math.floor(Math.log(parseInt(bytes)) / Math.log(k))
  return parseFloat((parseInt(bytes) / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const viewFile = (file) => {
  if (!file.url && !file.fileName) {
    showNotification('error', 'Файл недоступен для просмотра')
    return
  }

  let fileUrl
  if (file.url) {
    fileUrl = normalizeFileUrl(file.url)
  } else if (file.fileName) {
    fileUrl = generateFileUrl(file.fileName)
  } else {
    showNotification('error', 'Файл недоступен для просмотра')
    return
  }

  // Формируем правильный объект для FilePreviewModal
  const fileForPreview = {
    id: file.id,
    originalName: file.originalName,
    fileName: file.fileName,
    fileType: file.fileType,
    mimeType: file.mimeType,
    fileSize: file.fileSize,
    publicUrl: fileUrl, // FilePreviewModal ожидает publicUrl
    url: fileUrl,
    createdAt: file.createdAt,
    isVerified: file.isVerified,
  }

  previewModal.value = { show: true, file: fileForPreview }
}

const downloadFile = async (file) => {
  try {
    let fileUrl
    if (file.url) {
      fileUrl = normalizeFileUrl(file.url)
    } else if (file.fileName) {
      fileUrl = generateFileUrl(file.fileName)
    } else {
      throw new Error('URL файла недоступен')
    }

    // Проверяем, что URL использует внешний домен
    if (!fileUrl.includes('files.dormitory.gubkin.uz') && !fileUrl.includes('45.138.159.79')) {
      throw new Error('URL не использует внешний домен')
    }
    // Скачиваем файл напрямую по URL
    const response = await fetch(fileUrl)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const blob = await response.blob()

    // Создаем ссылку для скачивания
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = file.originalName || 'file'
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    showNotification('success', 'Файл успешно скачан')
  } catch (error) {
    // Fallback: попробуем через временную ссылку
    try {
      const tempLinkResponse = await filesAPI.generateTempLink(file.id, 1) // 1 час
      const tempLink = tempLinkResponse.data.tempLink

      // Скачиваем файл по временной ссылке
      const blob = await filesAPI.downloadFileByTempLink(tempLink.token)

      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = file.originalName || 'file'
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      showNotification('success', 'Файл успешно скачан')
    } catch (fallbackError) {
      showNotification('error', 'Ошибка скачивания файла')
    }
  }
}

const setFileAsAvatar = async (file) => {
  try {
    // Проверяем, что файл имеет необходимые свойства
    if (!file || !file.id) {
      throw new Error('Файл не содержит ID')
    }

    await profileAPI.setFileAsAvatar(file.id)

    // Обновляем только аватар без полной перезагрузки профиля
    profile.value.avatar_url = file.url
    profile.value.avatar_file_id = file.id

    showNotification('success', 'Фото профиля успешно обновлено')
  } catch (error) {
    showNotification('error', `Ошибка установки фото как аватара: ${error.message}`)
  }
}

const deleteFile = async (file) => {
  const fileTypeLabel =
    file.fileType === 'passport'
      ? 'паспорт'
      : file.fileType === 'photo_3x4'
        ? 'фото 3x4'
        : file.fileType === 'social_protection'
          ? 'документ социальной защиты'
          : 'файл'
  if (confirm(`Вы уверены, что хотите удалить ${fileTypeLabel}?`)) {
    try {
      await profileAPI.deleteFile(file.id)

      // Удаляем файл из локального массива
      userFiles.value = userFiles.value.filter((f) => f.id !== file.id)

      showNotification('success', `${fileTypeLabel} успешно удален`)

      // Обновляем FileManager после удаления
      if (fileManager.value) {
        await fileManager.value.loadUserFiles()
      }
    } catch (error) {
      showNotification('error', `Ошибка удаления ${fileTypeLabel}`)
    }
  }
}

const closePreview = () => {
  previewModal.value = { show: false, file: null }
}

const selectFileForTempLink = (file) => {
  selectedFileForTempLink.value = file
}

const handleTempLinkCreated = (linkData) => {
  showNotification('success', `Временная ссылка создана для файла "${linkData.fileName}"`)
}

// Жизненный цикл
onMounted(async () => {
  await Promise.all([loadProfile(), loadRegions()])
  await loadUserFiles()
})
</script>

<style scoped>
/* Дополнительные стили для мобильной адаптивности */
@media (max-width: 640px) {
  /* Улучшаем отображение полей ввода на мобильных */
  input,
  select {
    font-size: 16px; /* Предотвращает зум на iOS */
  }

  /* Уменьшаем отступы для компактности */
  .space-y-6 > * + * {
    margin-top: 1.25rem;
  }

  /* Улучшаем отображение кнопок */
  button {
    min-height: 44px; /* Минимальная высота для удобного нажатия */
  }

  /* Улучшаем отображение иконок в файлах */
  .fas {
    line-height: 1;
  }
}

/* Улучшаем отображение длинных имен файлов */
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Улучшаем отображение уведомлений на мобильных */
@media (max-width: 640px) {
  .break-words {
    word-break: break-word;
  }
}
</style>
