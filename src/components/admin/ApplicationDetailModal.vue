<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="close"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-y-auto transition-all duration-300 transform border border-white/20"
      >
        <div class="p-4 sm:p-6">
          <div class="mt-3">
            <div
              class="flex justify-between items-center mb-6 sticky top-0 bg-white/95 backdrop-blur-sm z-10 pb-4 border-b border-gray-200/50"
            >
              <h3 class="text-xl sm:text-2xl leading-6 font-medium text-gray-900">Детали заявки</h3>
              <button @click="close" class="text-gray-400 hover:text-gray-600 transition-colors">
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
                  ></path>
                </svg>
              </button>
            </div>

            <!-- Состояние загрузки -->
            <div v-if="application && application.loading" class="text-center py-20">
              <div class="inline-flex items-center">
                <svg
                  class="animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600"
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
                <span class="text-lg text-gray-600">Загрузка деталей заявки...</span>
              </div>
            </div>

            <!-- Форма отклонения заявки -->
            <div v-else-if="showRejectForm" class="px-2">
              <div class="mb-6">
                <h4 class="text-xl font-semibold text-red-600 mb-4">Отклонение заявки</h4>
                <p class="text-gray-600 mb-6">
                  Укажите причину отклонения заявки студента
                  <span class="font-medium"
                    >{{ application.student.lastName }} {{ application.student.firstName }}</span
                  >
                </p>
              </div>

              <div class="space-y-4">
                <div>
                  <label for="rejectionReason" class="block text-sm font-medium text-gray-700 mb-2">
                    Причина отклонения <span class="text-red-500">*</span>
                  </label>
                  <textarea
                    id="rejectionReason"
                    v-model="rejectionReason"
                    rows="4"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Укажите подробную причину отклонения заявки..."
                    :class="{ 'border-red-500': rejectionError }"
                  ></textarea>
                  <p v-if="rejectionError" class="mt-1 text-sm text-red-600">
                    {{ rejectionError }}
                  </p>
                </div>

                <div class="flex justify-end space-x-4 pt-4">
                  <button
                    @click="cancelReject"
                    class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Отмена
                  </button>
                  <button
                    @click="confirmReject"
                    :disabled="isSubmitting"
                    class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    <svg
                      v-if="isSubmitting"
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
                    {{ isSubmitting ? 'Отклонение...' : 'Отклонить заявку' }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Детали заявки -->
            <div v-else-if="application && !application.loading" class="px-2">
              <!-- Статус заявки -->
              <div
                class="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <h2 class="text-xl font-bold text-gray-900">
                      {{ application.student.lastName }} {{ application.student.firstName }}
                      <span v-if="application.student.middleName">{{
                        application.student.middleName
                      }}</span>
                    </h2>
                    <p class="text-gray-600">{{ application.student.email }}</p>
                  </div>
                  <div class="text-right">
                    <div class="flex flex-col items-end space-y-2">
                      <span
                        class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                        :class="statusBadgeClass(application.status)"
                      >
                        {{ getStatusText(application.status) }}
                      </span>
                      <span
                        class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                        :class="
                          application.is_queue
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-orange-100 text-orange-800'
                        "
                      >
                        {{ application.is_queue ? 'В очереди' : 'Вне очереди' }}
                        <span
                          v-if="application.is_queue && application.queue_position"
                          class="ml-1"
                        >
                          ({{ application.queue_position }})
                        </span>
                      </span>
                      <p class="text-sm text-gray-500">
                        Подана:
                        {{ new Date(application.submissionDate).toLocaleDateString('ru-RU') }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Персональная информация -->
              <div class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Персональная информация
                  </h4>
                </div>
                <div class="p-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">ФИО</label>
                      <p class="text-sm text-gray-900 font-medium">
                        {{ application.student.lastName }} {{ application.student.firstName }}
                        <span v-if="application.student.middleName">{{
                          application.student.middleName
                        }}</span>
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Email</label>
                      <p class="text-sm text-gray-900">
                        {{ application.student.email || 'Не указан' }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Телефон</label>
                      <p class="text-sm text-gray-900">
                        {{ application.student.phone || 'Не указан' }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Студенческий билет</label>
                      <p class="text-sm text-gray-900 font-mono">
                        {{ application.student.studentId || 'Не указан' }}
                      </p>
                    </div>
                    <div v-if="application.student.gender" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Пол</label>
                      <p class="text-sm text-gray-900">
                        {{ application.student.gender === 'male' ? 'Мужской' : 'Женский' }}
                      </p>
                    </div>
                    <div v-if="application.student.birthDate" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Дата рождения</label>
                      <p class="text-sm text-gray-900">
                        {{ new Date(application.student.birthDate).toLocaleDateString('ru-RU') }}
                      </p>
                    </div>
                    <div v-if="application.student.region" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Регион</label>
                      <p class="text-sm text-gray-900">{{ application.student.region }}</p>
                    </div>
                    <div v-if="application.student.address" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Адрес</label>
                      <p class="text-sm text-gray-900">{{ application.student.address }}</p>
                    </div>
                    <div v-if="application.student.parentPhone" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Телефон родителей</label>
                      <p class="text-sm text-gray-900">{{ application.student.parentPhone }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Паспортные данные -->
              <div class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg
                      class="w-5 h-5 mr-2 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Паспортные данные
                  </h4>
                </div>
                <div class="p-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Серия паспорта</label>
                      <p class="text-sm text-gray-900 font-mono">
                        {{ application.student.passportSeries || 'Не указана' }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">ПИНФЛ</label>
                      <p class="text-sm text-gray-900 font-mono">
                        {{ application.student.passportPinfl || 'Не указан' }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Академическая информация -->
              <div class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg
                      class="w-5 h-5 mr-2 text-purple-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17 1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"
                      />
                    </svg>
                    Академическая информация
                  </h4>
                </div>
                <div class="p-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Группа</label>
                      <p class="text-sm text-gray-900 font-medium">
                        {{ application.student.groupName || 'Не указана' }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Курс</label>
                      <p class="text-sm text-gray-900">
                        {{ application.student.course || 'Не указан' }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Учебный год</label>
                      <p class="text-sm text-gray-900">{{ application.academicYear }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Семестр</label>
                      <p class="text-sm text-gray-900">
                        {{ getSemesterText(application.semester) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Информация о заявке -->
              <div class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg
                      class="w-5 h-5 mr-2 text-orange-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Информация о заявке
                  </h4>
                </div>
                <div class="p-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Общежитие</label>
                      <p class="text-sm text-gray-900">
                        {{ application.dormitory ? application.dormitory.name : 'Любое доступное' }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500"
                        >Предпочитаемый тип комнаты</label
                      >
                      <p class="text-sm text-gray-900">
                        {{ getRoomTypeText(application.preferredRoomType) }}
                      </p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Дата подачи</label>
                      <p class="text-sm text-gray-900">
                        {{ new Date(application.submissionDate).toLocaleString('ru-RU') }}
                      </p>
                    </div>
                    <div v-if="application.priorityScore" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Приоритетный балл</label>
                      <p class="text-sm text-gray-900 font-medium">
                        {{ application.priorityScore }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Файлы -->
              <div
                v-if="application.files && application.files.length > 0"
                class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg
                      class="w-5 h-5 mr-2 text-indigo-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Загруженные файлы
                  </h4>
                </div>
                <div class="p-6">
                  <!-- Группировка файлов по типам -->
                  <div class="space-y-6">
                    <div
                      v-for="(files, fileType) in groupedFiles"
                      :key="fileType"
                      class="space-y-3"
                    >
                      <h5 class="text-md font-medium text-gray-700 flex items-center">
                        <span
                          class="w-3 h-3 rounded-full mr-2"
                          :class="getFileTypeColor(fileType)"
                        ></span>
                        {{ getFileTypeText(fileType) }}
                        <span class="ml-2 text-sm text-gray-500">({{ files.length }})</span>
                      </h5>
                      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div
                          v-for="file in files"
                          :key="file.id"
                          class="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                        >
                          <div class="flex items-start justify-between">
                            <div class="flex-1 min-w-0">
                              <div class="flex items-center space-x-2 mb-2">
                                <svg
                                  class="w-4 h-4 text-gray-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fill-rule="evenodd"
                                    d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                                    clip-rule="evenodd"
                                  />
                                </svg>
                                <span class="text-sm font-medium text-gray-900 truncate">{{
                                  file.originalName
                                }}</span>
                              </div>
                              <div class="text-xs text-gray-500 space-y-1">
                                <p>Размер: {{ formatFileSize(file.fileSize) }}</p>
                                <p>
                                  Загружен:
                                  {{ new Date(file.createdAt).toLocaleDateString('ru-RU') }}
                                </p>
                                <div class="flex items-center space-x-2">
                                  <span
                                    v-if="file.isVerified"
                                    class="text-green-600 flex items-center"
                                  >
                                    <svg
                                      class="w-3 h-3 mr-1"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fill-rule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clip-rule="evenodd"
                                      />
                                    </svg>
                                    Проверен
                                  </span>
                                  <span v-else class="text-yellow-600 flex items-center">
                                    <svg
                                      class="w-3 h-3 mr-1"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                    >
                                      <path
                                        fill-rule="evenodd"
                                        d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                        clip-rule="evenodd"
                                      />
                                    </svg>
                                    Не проверен
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div class="flex flex-col space-y-2">
                              <button
                                @click="downloadFile(file)"
                                class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                                :title="`Скачать ${file.originalName}`"
                              >
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path
                                    fill-rule="evenodd"
                                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                    clip-rule="evenodd"
                                  />
                                </svg>
                              </button>
                              <button
                                v-if="file.publicUrl"
                                @click="openFile(file, files.indexOf(file))"
                                class="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-colors"
                                :title="`Открыть ${file.originalName}`"
                              >
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                  <path
                                    d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"
                                  />
                                  <path
                                    d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Рассмотрение заявки -->
              <div
                v-if="application.reviewDate || application.reviewer"
                class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Рассмотрение заявки
                  </h4>
                </div>
                <div class="p-6">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div v-if="application.reviewDate" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Дата рассмотрения</label>
                      <p class="text-sm text-gray-900">
                        {{ new Date(application.reviewDate).toLocaleString('ru-RU') }}
                      </p>
                    </div>
                    <div v-if="application.reviewer" class="space-y-1">
                      <label class="text-sm font-medium text-gray-500">Рассмотрел</label>
                      <p class="text-sm text-gray-900">
                        {{ application.reviewer.firstName }} {{ application.reviewer.lastName }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Причина отказа -->
              <div
                v-if="application.rejectionReason"
                class="mb-8 bg-white rounded-lg border border-red-200 overflow-hidden"
              >
                <div class="bg-red-50 px-6 py-4 border-b border-red-200">
                  <h4 class="text-lg font-semibold text-red-600 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Причина отказа
                  </h4>
                </div>
                <div class="p-6">
                  <p class="text-sm text-red-800">{{ application.rejectionReason }}</p>
                </div>
              </div>

              <!-- Примечания -->
              <div
                v-if="application.notes"
                class="mb-8 bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 class="text-lg font-semibold text-gray-800 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Примечания
                  </h4>
                </div>
                <div class="p-6">
                  <p class="text-sm text-gray-700">{{ application.notes }}</p>
                </div>
              </div>
            </div>

            <!-- Действия -->
            <div
              v-if="application && !application.loading && !showRejectForm"
              class="border-t pt-6 mt-6 sticky bottom-0 bg-white"
            >
              <div class="flex justify-end space-x-4">
                <button
                  @click="close"
                  class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Закрыть
                </button>
                <button
                  v-if="application.status === 'submitted'"
                  @click="toggleQueueType"
                  class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {{ application.is_queue ? 'Убрать из очереди' : 'Добавить в очередь' }}
                </button>
                <button
                  v-if="application.status === 'submitted'"
                  @click="showRejectForm = true"
                  class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Отклонить
                </button>
                <button
                  v-if="application.status === 'submitted'"
                  @click="showApprovalModal = true"
                  class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Одобрить
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Модальное окно предварительного просмотра файлов -->
        <FilePreviewModal
          :show="showFilePreview"
          :file="selectedFile"
          :files="application?.files || []"
          :initial-index="selectedFileIndex"
          @close="closeFilePreview"
        />

        <!-- Модальное окно подтверждения одобрения (рендерится в body, поверх всех окон) -->
        <teleport to="body">
          <ApprovalConfirmModal
            :show="showApprovalModal"
            :application="application"
            :loading="isApprovingApplication"
            @close="showApprovalModal = false"
            @confirm="handleApprovalConfirm"
          />
        </teleport>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useApplicationsStore } from '@/stores/modules/applications'
import FilePreviewModal from '@/components/common/FilePreviewModal.vue'
import ApprovalConfirmModal from '@/components/admin/ApprovalConfirmModal.vue'

const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  application: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'status-updated'])

const applicationsStore = useApplicationsStore()

// Состояние формы отклонения
const showRejectForm = ref(false)
const rejectionReason = ref('')
const rejectionError = ref('')
const isSubmitting = ref(false)

// Состояние для предварительного просмотра файлов
const showFilePreview = ref(false)
const selectedFile = ref(null)
const selectedFileIndex = ref(0)

// Состояние модального окна одобрения
const showApprovalModal = ref(false)
const isApprovingApplication = ref(false)

// Группировка файлов по типам
const groupedFiles = computed(() => {
  if (!props.application?.files) return {}

  return props.application.files.reduce((groups, file) => {
    const type = file.fileType || 'other'
    if (!groups[type]) {
      groups[type] = []
    }
    groups[type].push(file)
    return groups
  }, {})
})

const close = () => {
  emit('close')
  // Сбрасываем состояние формы
  showRejectForm.value = false
  rejectionReason.value = ''
  rejectionError.value = ''
  isSubmitting.value = false

  // Сбрасываем состояние модального окна одобрения
  showApprovalModal.value = false
  isApprovingApplication.value = false
}

const statusBadgeClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'bg-yellow-100 text-yellow-800'
    case 'approved':
      return 'bg-green-100 text-green-800'
    case 'rejected':
      return 'bg-red-100 text-red-800'
    case 'cancelled':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'submitted':
      return 'На рассмотрении'
    case 'approved':
      return 'Одобрена'
    case 'rejected':
      return 'Отклонена'
    case 'cancelled':
      return 'Отозвана'
    default:
      return status
  }
}

const getSemesterText = (semester) => {
  switch (semester) {
    case '1':
      return '1 семестр'
    case '2':
      return '2 семестр'
    case 'summer':
      return 'Летний семестр'
    default:
      return semester
  }
}

const getRoomTypeText = (roomType) => {
  switch (roomType) {
    case 'single':
      return 'Одноместная'
    case 'double':
      return 'Двухместная'
    case 'triple':
      return 'Трехместная'
    default:
      return 'Любая'
  }
}

const getFileTypeText = (fileType) => {
  const types = {
    passport: 'Паспорт',
    student_id: 'Студенческий билет',
    medical_certificate: 'Медицинская справка',
    photo: 'Фотография',
    other: 'Другие документы',
  }
  return types[fileType] || fileType
}

const getFileTypeColor = (fileType) => {
  const colors = {
    passport: 'bg-blue-500',
    student_id: 'bg-green-500',
    medical_certificate: 'bg-yellow-500',
    photo: 'bg-purple-500',
    other: 'bg-gray-500',
  }
  return colors[fileType] || 'bg-gray-500'
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Б'
  const k = 1024
  const sizes = ['Б', 'КБ', 'МБ', 'ГБ']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const downloadFile = (file) => {
  if (file.publicUrl) {
    const link = document.createElement('a')
    link.href = file.publicUrl
    link.download = file.originalName
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } else {
    // Если нет прямой ссылки, можно сделать запрос к API для получения файла
    console.log('Скачивание файла:', file.id)
  }
}

const openFile = (file, index = 0) => {
  selectedFile.value = file
  selectedFileIndex.value = index
  showFilePreview.value = true
}

const closeFilePreview = () => {
  showFilePreview.value = false
  selectedFile.value = null
  selectedFileIndex.value = 0
}

const handleApprovalConfirm = async () => {
  try {
    isApprovingApplication.value = true
    await applicationsStore.reviewApplication(props.application.id, { status: 'approved' })
    emit('status-updated')
    close()
  } catch (error) {
    console.error('Ошибка при одобрении заявки:', error)
    alert('Ошибка при одобрении заявки. Попробуйте еще раз.')
  } finally {
    isApprovingApplication.value = false
  }
}

const cancelReject = () => {
  showRejectForm.value = false
  rejectionReason.value = ''
  rejectionError.value = ''
}

const toggleQueueType = async () => {
  try {
    const newQueueStatus = !props.application.is_queue
    await applicationsStore.updateApplication(props.application.id, {
      is_queue: newQueueStatus,
    })
    emit('status-updated')
    // Обновляем локальное состояние
    props.application.is_queue = newQueueStatus
  } catch (error) {
    console.error('Ошибка при изменении типа заявки:', error)
    alert('Ошибка при изменении типа заявки. Попробуйте еще раз.')
  }
}

const confirmReject = async () => {
  // Валидация
  if (!rejectionReason.value.trim()) {
    rejectionError.value = 'Необходимо указать причину отклонения'
    return
  }

  if (rejectionReason.value.trim().length < 10) {
    rejectionError.value = 'Причина отклонения должна содержать минимум 10 символов'
    return
  }

  try {
    isSubmitting.value = true
    rejectionError.value = ''

    await applicationsStore.reviewApplication(props.application.id, {
      status: 'rejected',
      rejectionReason: rejectionReason.value.trim(),
    })

    emit('status-updated')
    close()
  } catch (error) {
    console.error('Ошибка при отклонении заявки:', error)
    rejectionError.value = 'Ошибка при отклонении заявки. Попробуйте еще раз.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
