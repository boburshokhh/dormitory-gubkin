<template>
  <div class="max-w-4xl mx-auto p-6">
    <!-- Заголовок -->
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Заполнение профиля</h1>
      <p class="text-gray-600">Заполните данные для подачи заявки на место в общежитии</p>
    </div>

    <!-- Индикатор прогресса -->
    <div class="mb-6">
      <div class="flex justify-center items-center space-x-4">
        <div v-for="step in totalSteps" :key="step" class="flex items-center">
          <!-- Круг индикатора -->
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors"
            :class="{
              'bg-blue-600 text-white': step < currentStep,
              'bg-blue-100 text-blue-600 border-2 border-blue-600': step === currentStep,
              'bg-gray-200 text-gray-500': step > currentStep,
            }"
          >
            <i v-if="step < currentStep" class="fas fa-check text-xs"></i>
            <span v-else>{{ step }}</span>
          </div>

          <!-- Линия между шагами -->
          <div
            v-if="step < totalSteps"
            class="w-12 h-1 mx-2 transition-colors"
            :class="{
              'bg-blue-600': step < currentStep,
              'bg-gray-200': step >= currentStep,
            }"
          ></div>
        </div>
      </div>

      <!-- Названия шагов -->
      <div class="flex justify-center mt-3 space-x-8">
        <div
          v-for="step in totalSteps"
          :key="step"
          class="text-xs text-center"
          :class="{
            'text-blue-600 font-medium': step === currentStep,
            'text-gray-500': step !== currentStep,
          }"
        >
          {{ getStepTitle(step) }}
        </div>
      </div>
    </div>

    <!-- Сообщение об ошибке -->
    <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <div class="flex">
        <i class="fas fa-exclamation-circle text-red-400 mt-0.5 mr-3" />
        <div>
          <h3 class="text-sm font-medium text-red-800">Ошибка</h3>
          <p class="text-sm text-red-700 mt-1">
            {{ error }}
          </p>
        </div>
        <button @click="clearError" class="ml-auto text-red-400 hover:text-red-600">
          <i class="fas fa-times" />
        </button>
      </div>
    </div>

    <!-- Контент шагов -->
    <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
      <!-- Строгое предупреждение о незаполненных полях -->
      <div v-if="hasValidationErrors" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
        <div class="flex items-center">
          <i class="fas fa-exclamation-circle text-red-500 mr-3" />
          <div>
            <h3 class="text-sm font-medium text-red-800">
              Необходимо заполнить все обязательные поля
            </h3>
            <p class="text-sm text-red-700 mt-1">
              Переход к следующему шагу возможен только после корректного заполнения всех полей,
              отмеченных звездочкой (*). Проверьте выделенные красным поля и исправьте ошибки.
            </p>
          </div>
        </div>
      </div>
      <!-- Шаг 1: Персональные данные -->
      <ProfileStep1
        v-if="currentStep === 1"
        :data="step1Data"
        :errors="validationErrors"
        :loading="isSubmitting"
        :regions="regions"
        @update="updateStep1Data"
      />

      <!-- Шаг 2: Паспортные данные и файлы -->
      <ProfileStep2
        v-if="currentStep === 2"
        :data="step2Data"
        :errors="validationErrors"
        :loading="isSubmitting"
        @update="updateStep2Data"
        @files-changed="handleFilesChanged"
        @uploaded-files-changed="handleUploadedFilesChanged"
      />

      <!-- Шаг 3: Академическая информация -->
      <ProfileStep3
        v-if="currentStep === 3"
        :data="step3Data"
        :profile="profile"
        :errors="validationErrors"
        :loading="isSubmitting"
        :groups="groupsForCourse"
        @update="updateStep3Data"
        @load-groups-by-course="handleLoadGroupsByCourse"
      />
    </div>

    <!-- Навигация -->
    <div class="flex justify-between items-center">
      <button
        v-if="currentStep > 1"
        @click="prevStep"
        class="flex items-center px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        :disabled="isSubmitting"
      >
        <i class="fas fa-chevron-left mr-2" />
        Назад
      </button>

      <div v-else />

      <div class="flex space-x-3">
        <!-- Следующий шаг -->
        <button
          v-if="currentStep < totalSteps"
          @click="nextStep"
          class="flex items-center px-6 py-2 rounded-lg transition-colors"
          :class="{
            'bg-blue-600 text-white hover:bg-blue-700': !hasValidationErrors,
            'bg-gray-400 text-gray-200 cursor-not-allowed': hasValidationErrors,
          }"
          :disabled="isSubmitting || hasValidationErrors"
          :title="
            hasValidationErrors
              ? 'Заполните все обязательные поля для перехода к следующему шагу'
              : ''
          "
        >
          Далее
          <i class="fas fa-chevron-right ml-2" />
        </button>

        <!-- Завершить заполнение профиля -->
        <button
          v-if="currentStep === totalSteps"
          @click="showPreviewModal"
          class="flex items-center px-6 py-2 rounded-lg transition-colors"
          :class="{
            'bg-green-600 text-white hover:bg-green-700': !hasValidationErrors,
            'bg-gray-400 text-gray-200 cursor-not-allowed': hasValidationErrors,
          }"
          :disabled="isSubmitting || hasValidationErrors"
          :title="hasValidationErrors ? 'Заполните все обязательные поля для завершения' : ''"
        >
          <i class="fas fa-check mr-2" />
          Завершить заполнение профиля
        </button>
      </div>
    </div>

    <!-- Модальные окна -->
    <!-- Предварительный просмотр профиля -->
    <ProfilePreviewModal
      :is-open="isPreviewModalOpen"
      :data="allProfileData"
      :regions="regions"
      :groups="allGroups"
      :loading="isSubmitting"
      :is-edit-mode="profile.is_profile_filled"
      @close="closePreviewModal"
      @submit="handleProfileSubmit"
    />

    <!-- Успешное заполнение профиля -->
    <ProfileSuccessModal :is-open="isSuccessModalOpen" @close="closeSuccessModal" />
  </div>
</template>

<script>
import { computed, onMounted, ref } from 'vue'
import { useStudentProfileStore } from '@/stores/modules/studentProfile'
import { useNotificationStore } from '@/stores/modules/notifications'
import ProfileStep1 from './ProfileStep1.vue'
import ProfileStep2 from './ProfileStep2.vue'
import ProfileStep3 from './ProfileStep3.vue'
import ProfilePreviewModal from './ProfilePreviewModal.vue'
import ProfileSuccessModal from './ProfileSuccessModal.vue'

export default {
  name: 'ProfileWizard',
  components: {
    ProfileStep1,
    ProfileStep2,
    ProfileStep3,
    ProfilePreviewModal,
    ProfileSuccessModal,
  },
  setup() {
    const profileStore = useStudentProfileStore()
    const notificationStore = useNotificationStore()

    // Проверяем, что store инициализирован
    if (!profileStore) {
      console.error('ProfileStore не инициализирован')
      return {}
    }

    // Состояние загрузки
    const initialLoading = ref(true)

    // Состояние модальных окон
    const isPreviewModalOpen = ref(false)
    const isSuccessModalOpen = ref(false)

    // Локальные данные для каждого шага
    const localStep1Data = ref({})
    const localStep2Data = ref({})
    const localStep3Data = ref({})

    // Выбранные файлы (не загруженные на сервер)
    const selectedFiles = ref({
      passport: null,
      photo: null,
      social_protection: null,
    })

    // Загруженные файлы (с сервера)
    const uploadedFiles = ref({
      passport: null,
      photo: null,
      social_protection: null,
    })

    // Вычисляемые свойства
    const currentStep = computed(() => profileStore?.currentStep || 1)
    const totalSteps = computed(() => profileStore?.totalSteps || 3)
    const profile = computed(() => profileStore?.profile || {})
    const error = computed(() => profileStore?.error || null)
    const isSubmitting = computed(() => profileStore?.isSubmitting || false)
    const validationErrors = computed(() => profileStore?.validationErrors || {})
    const regions = computed(() => profileStore?.regions || [])

    // Данные шагов (объединяем профиль и локальные данные)
    const step1Data = computed(() => ({
      ...(profileStore?.step1Data || {}),
      ...localStep1Data.value,
    }))

    const step2Data = computed(() => ({
      ...(profileStore?.step2Data || {}),
      ...localStep2Data.value,
    }))

    const step3Data = computed(() => ({
      ...(profileStore?.step3Data || {}),
      ...localStep3Data.value,
    }))

    const groupsForCourse = computed(() => profileStore?.groupsForCourse || [])

    // Безопасный доступ к группам для превью
    const allGroups = computed(() => profileStore?.allGroups || [])

    // Все данные профиля для предварительного просмотра
    const allProfileData = computed(() => {
      const data = {
        // Сначала данные из профиля (чтобы взять email и другие поля)
        ...(profileStore?.profile || {}),
        // Потом локальные данные шагов (они перезапишут нужные поля)
        ...step1Data.value,
        ...step2Data.value,
        ...step3Data.value,
      }

      // Отладочная информация
      console.log('ProfileWizard: формирование allProfileData', {
        profileGroupId: profileStore?.profile?.group_id,
        step3GroupId: step3Data.value.group_id,
        finalGroupId: data.group_id,
        step3Data: step3Data.value,
      })

      // Добавляем информацию о выбранных файлах
      if (selectedFiles.value.passport) {
        data.passport_file_selected = true
        data.passport_file_name = selectedFiles.value.passport.name
      }

      if (selectedFiles.value.photo) {
        data.photo_3x4_selected = true
        data.photo_3x4_name = selectedFiles.value.photo.name
      }

      // Добавляем информацию о загруженных файлах
      if (uploadedFiles.value.passport) {
        data.passport_file_selected = true
        data.passport_file_name = uploadedFiles.value.passport.originalName || 'Файл паспорта'
        data.passport_file_uploaded = true
        data.passport_file_id = uploadedFiles.value.passport.id
        data.passport_file_url = uploadedFiles.value.passport.url
      }

      if (uploadedFiles.value.photo) {
        data.photo_3x4_selected = true
        data.photo_3x4_name = uploadedFiles.value.photo.originalName || 'Фото 3x4'
        data.photo_3x4_uploaded = true
        data.photo_3x4_id = uploadedFiles.value.photo.id
        data.photo_3x4_url = uploadedFiles.value.photo.url
      }

      if (uploadedFiles.value.social_protection) {
        data.social_protection_file_selected = true
        data.social_protection_file_name =
          uploadedFiles.value.social_protection.originalName || 'Документ социальной защиты'
        data.social_protection_file_uploaded = true
        data.social_protection_file_id = uploadedFiles.value.social_protection.id
        data.social_protection_file_url = uploadedFiles.value.social_protection.url
      }

      // Добавляем информацию о выбранном документе соц. защиты (если еще не загружен)
      if (selectedFiles.value.social_protection) {
        data.social_protection_file_selected = true
        data.social_protection_file_name = selectedFiles.value.social_protection.name
      }

      return data
    })

    const availableGroups = computed(() => profileStore?.availableGroups || [])

    // Строгая проверка валидации для текущего шага
    const hasValidationErrors = computed(() => {
      const currentStepNum = profileStore?.currentStep || 1
      const errors = getValidationErrorsForStep(currentStepNum)
      return Object.keys(errors).length > 0
    })

    // Получение ошибок валидации для конкретного шага
    const getValidationErrorsForStep = (stepNum) => {
      let stepData = {}
      let errors = {}

      if (stepNum === 1) {
        stepData = step1Data.value
        errors = profileStore?.validateStep1(stepData) || {}
      } else if (stepNum === 2) {
        stepData = step2Data.value
        errors = profileStore?.validateStep2(stepData) || {}

        // Строгая проверка файлов для второго шага
        const hasPassportFile =
          stepData.hasPassportFile || selectedFiles.value.passport || uploadedFiles.value.passport
        const hasPhotoFile =
          stepData.hasPhotoFile || selectedFiles.value.photo || uploadedFiles.value.photo

        if (!hasPassportFile) {
          errors.passport_file =
            'Необходимо выбрать файл паспорта. Поддерживаются форматы: PDF, JPG, PNG до 5МБ'
        }
        if (!hasPhotoFile) {
          errors.photo_file = 'Необходимо выбрать фото 3x4. Поддерживаются форматы: JPG, PNG до 5МБ'
        }

        // Проверяем социальную защиту (если включена, то файл обязателен)
        if (stepData.hasSocialProtection) {
          const hasSocialProtectionFile =
            stepData.hasSocialProtectionFile ||
            selectedFiles.value.social_protection ||
            uploadedFiles.value.social_protection

          if (!hasSocialProtectionFile) {
            errors.social_protection_file =
              'Выберите документ, подтверждающий право на социальную защиту'
          }
        }
      } else if (stepNum === 3) {
        stepData = step3Data.value
        errors = profileStore?.validateStep3(stepData) || {}
      }

      return errors
    }

    // Методы
    const getStepTitle = (step) => {
      const titles = {
        1: 'Персональные данные',
        2: 'Паспорт и документы',
        3: 'Учебная информация',
      }
      return titles[step] || `Шаг ${step}`
    }

    const nextStep = () => {
      // Проверяем валидацию текущего шага перед переходом
      if (!validateCurrentStep()) {
        return // Не переходим, если есть ошибки
      }

      profileStore?.nextStep()
    }

    // Строгая валидация текущего шага - без возможности пропуска
    const validateCurrentStep = () => {
      const currentStepNum = profileStore?.currentStep || 1
      const errors = getValidationErrorsForStep(currentStepNum)

      const stepTitles = {
        1: 'Персональные данные',
        2: 'Паспортные данные и документы',
        3: 'Академическая информация',
      }

      const stepTitle = stepTitles[currentStepNum] || `Шаг ${currentStepNum}`

      if (Object.keys(errors).length > 0) {
        // Показываем ошибки в store для отображения в форме
        if (profileStore) {
          profileStore.validationErrors = errors
        }

        // Формируем понятные названия полей для пользователя
        const fieldNames = {
          // Шаг 1
          first_name: 'Имя',
          last_name: 'Фамилия',
          middle_name: 'Отчество',
          birth_date: 'Дата рождения',
          gender: 'Пол',
          region: 'Регион',
          address: 'Адрес проживания',
          phone: 'Номер телефона',
          parent_phone: 'Номер телефона родителя',
          // Шаг 2
          passport_series: 'Серия и номер паспорта',
          passport_pinfl: 'ПИНФЛ (14 цифр)',
          passport_file: 'Файл паспорта',
          photo_file: 'Фото 3x4',
          social_protection_file: 'Документ социальной защиты',
          // Шаг 3
          course: 'Курс обучения',
          group_id: 'Учебная группа',
        }

        // Показываем первую ошибку как основное уведомление
        const firstErrorField = Object.keys(errors)[0]
        const firstErrorMessage = errors[firstErrorField]
        const fieldDisplayName = fieldNames[firstErrorField] || firstErrorField

        notificationStore.showError(
          `${stepTitle}: ${fieldDisplayName} - ${firstErrorMessage}. Заполните все обязательные поля для продолжения.`,
        )

        return false
      }

      // Очищаем ошибки если всё заполнено корректно
      if (profileStore) {
        profileStore.validationErrors = {}
      }
      return true
    }

    const prevStep = () => {
      profileStore?.prevStep()
    }

    const clearError = () => {
      profileStore?.clearError()
    }

    // Обновление локальных данных
    const updateStep1Data = (data) => {
      localStep1Data.value = { ...localStep1Data.value, ...data }
    }

    const updateStep2Data = (data) => {
      localStep2Data.value = { ...localStep2Data.value, ...data }
    }

    const updateStep3Data = (data) => {
      localStep3Data.value = { ...localStep3Data.value, ...data }
    }

    // Обработчики событий
    const handleFilesChanged = (fileData) => {
      // Обновляем информацию о выбранных файлах
      if (fileData.type === 'passport') {
        selectedFiles.value.passport = fileData.file
      } else if (fileData.type === 'photo') {
        selectedFiles.value.photo = fileData.file
      } else if (fileData.type === 'social_protection') {
        selectedFiles.value.social_protection = fileData.file
      }
    }

    // Обработчик загруженных файлов
    const handleUploadedFilesChanged = (files) => {
      uploadedFiles.value = { ...files }
    }

    // Проверка изменений в данных
    const checkForChanges = (newData, originalData, selectedFiles) => {
      // Проверяем изменения в основных полях
      const fieldsToCheck = [
        'first_name',
        'last_name',
        'middle_name',
        'birth_date',
        'gender',
        'region',
        'address',
        'phone',
        'parent_phone',
        'passport_series',
        'passport_pinfl',
        'course',
        'group_id',
      ]

      for (const field of fieldsToCheck) {
        if (newData[field] !== originalData[field]) {
          return true
        }
      }

      // Проверяем изменения в файлах
      if (selectedFiles.passport || selectedFiles.photo || selectedFiles.social_protection) {
        return true
      }

      return false
    }

    // Загрузка файлов пользователя
    const loadUserFiles = async () => {
      try {
        // Импортируем API напрямую
        const apiModule = await import('@/services/api')
        const api = apiModule.api || apiModule.default?.api || apiModule.default

        if (!api) {
          throw new Error('API не найден')
        }

        // Загружаем все файлы (паспорт, фото и социальная защита)
        const filesResponse = await api.files.getFiles()
        if (filesResponse.success) {
          const files = filesResponse.data.files

          // Фильтруем файлы по типам
          const passportFile = files.find(
            (file) =>
              file.fileType === 'passport' ||
              (file.originalName && file.originalName.toLowerCase().includes('паспорт')) ||
              (file.originalName && file.originalName.toLowerCase().includes('passport')),
          )

          const photoFile = files.find(
            (file) =>
              file.fileType === 'photo_3x4' ||
              file.fileType === 'photo' ||
              (file.originalName && file.originalName.toLowerCase().includes('фото')) ||
              (file.originalName && file.originalName.toLowerCase().includes('photo')) ||
              (file.originalName && file.originalName.toLowerCase().includes('3x4')),
          )

          const socialProtectionFile = files.find((file) => file.fileType === 'social_protection')

          if (passportFile) {
            uploadedFiles.value.passport = passportFile
          }

          if (photoFile) {
            uploadedFiles.value.photo = photoFile
          }

          if (socialProtectionFile) {
            uploadedFiles.value.social_protection = socialProtectionFile
          }
        }
      } catch (error) {
        console.error('ProfileWizard: ошибка загрузки файлов:', error)
      }
    }

    // Показ модального окна финального подтверждения
    const showPreviewModal = async () => {
      // Строгая проверка всех шагов перед показом модального окна
      let allValid = true

      // Проверяем каждый шаг по отдельности
      for (let step = 1; step <= totalSteps.value; step++) {
        const stepErrors = getValidationErrorsForStep(step)
        if (Object.keys(stepErrors).length > 0) {
          allValid = false
          // Переходим на первый проблемный шаг
          profileStore?.goToStep(step)
          if (profileStore) {
            profileStore.validationErrors = stepErrors
          }

          const stepTitles = {
            1: 'Персональные данные',
            2: 'Паспортные данные и документы',
            3: 'Академическая информация',
          }

          notificationStore.showError(
            `Ошибка в разделе "${stepTitles[step]}": заполните все обязательные поля перед завершением профиля.`,
          )
          return
        }
      }

      if (!allValid) {
        return
      }

      // Очищаем ошибки если всё в порядке
      if (profileStore) {
        profileStore.validationErrors = {}
      }

      // Загружаем актуальные файлы перед показом модального окна
      await loadUserFiles()

      isPreviewModalOpen.value = true
    }

    const closePreviewModal = () => {
      isPreviewModalOpen.value = false
    }

    const closeSuccessModal = () => {
      isSuccessModalOpen.value = false
    }

    const handleProfileSubmit = async () => {
      try {
        const profileData = { ...allProfileData.value }

        // Удаляем служебные поля
        delete profileData.passport_file_selected
        delete profileData.passport_file_name
        delete profileData.passport_file_uploaded
        delete profileData.passport_file_id
        delete profileData.passport_file_url
        delete profileData.photo_3x4_selected
        delete profileData.photo_3x4_name
        delete profileData.photo_3x4_uploaded
        delete profileData.photo_3x4_id
        delete profileData.photo_3x4_url
        delete profileData.social_protection_file_selected
        delete profileData.social_protection_file_name
        delete profileData.social_protection_file_uploaded
        delete profileData.social_protection_file_id
        delete profileData.social_protection_file_url
        delete profileData.hasPassportFile
        delete profileData.hasPhotoFile
        delete profileData.hasSocialProtectionFile
        delete profileData.is_profile_filled
        delete profileData.id
        delete profileData.username
        delete profileData.contact
        delete profileData.contact_type
        delete profileData.email
        delete profileData.role
        delete profileData.created_at
        delete profileData.updated_at

        // Проверяем обязательные поля
        const requiredFields = [
          'first_name',
          'last_name',
          'middle_name',
          'birth_date',
          'gender',
          'region',
          'address',
          'phone',
          'parent_phone',
          'passport_series',
          'passport_pinfl',
          'course',
          'group_id',
        ]

        const missingFields = requiredFields.filter((field) => !profileData[field])
        if (missingFields.length > 0) {
          notificationStore.showError(`Не заполнены обязательные поля: ${missingFields.join(', ')}`)
          return
        }

        // Проверяем файлы (загруженные или выбранные)
        const hasPassportFile =
          selectedFiles.value.passport ||
          step2Data.value.hasPassportFile ||
          uploadedFiles.value.passport
        const hasPhotoFile =
          selectedFiles.value.photo || step2Data.value.hasPhotoFile || uploadedFiles.value.photo

        if (!hasPassportFile) {
          notificationStore.showError('Необходимо выбрать скан паспорта')
          return
        }

        if (!hasPhotoFile) {
          notificationStore.showError('Необходимо выбрать фото 3x4')
          return
        }

        // Проверяем социальную защиту (если включена, то файл обязателен)
        if (step2Data.value.hasSocialProtection) {
          const hasSocialProtectionFile =
            selectedFiles.value.social_protection ||
            step2Data.value.hasSocialProtectionFile ||
            uploadedFiles.value.social_protection

          if (!hasSocialProtectionFile) {
            notificationStore.showError('Необходимо загрузить документ социальной защиты')
            return
          }
        }

        // Проверяем, есть ли изменения
        const originalProfile = profileStore.profile
        const hasChanges = checkForChanges(profileData, originalProfile, selectedFiles.value)

        if (!hasChanges) {
          // Если присутствуют выбранные или загруженные файлы, изменения считаем существенными
          const anyFilesPresent =
            selectedFiles.value.passport ||
            selectedFiles.value.photo ||
            selectedFiles.value.social_protection ||
            uploadedFiles.value.passport ||
            uploadedFiles.value.photo ||
            uploadedFiles.value.social_protection

          if (!anyFilesPresent) {
            notificationStore.showInfo('Данные не изменились. Профиль уже актуален.')
            closePreviewModal()
            return
          }
        }

        // Используем API метод
        const { profileAPI } = await import('@/services/api')

        let response
        if (
          selectedFiles.value.passport ||
          selectedFiles.value.photo ||
          selectedFiles.value.social_protection
        ) {
          // Если есть новые файлы, отправляем с файлами
          // Но также включаем информацию о уже загруженных файлах
          const filesToSend = {
            passport: selectedFiles.value.passport || null,
            photo: selectedFiles.value.photo || null,
            social_protection: selectedFiles.value.social_protection || null,
          }

          // Добавляем информацию о уже загруженных файлах в данные профиля
          if (uploadedFiles.value.passport) {
            profileData.existing_passport_file_id = uploadedFiles.value.passport.id
          }
          if (uploadedFiles.value.photo) {
            profileData.existing_photo_file_id = uploadedFiles.value.photo.id
          }
          if (uploadedFiles.value.social_protection) {
            profileData.existing_social_protection_file_id =
              uploadedFiles.value.social_protection.id
          }

          console.log('Отправляем данные с файлами:', {
            profileData,
            filesToSend,
            uploadedFiles: uploadedFiles.value,
          })

          response = await profileAPI.submitProfileWithFiles(profileData, filesToSend)
        } else {
          // Если файлы не изменились, отправляем только данные профиля
          // Но включаем информацию о существующих файлах
          if (uploadedFiles.value.passport) {
            profileData.existing_passport_file_id = uploadedFiles.value.passport.id
          }
          if (uploadedFiles.value.photo) {
            profileData.existing_photo_file_id = uploadedFiles.value.photo.id
          }
          if (uploadedFiles.value.social_protection) {
            profileData.existing_social_protection_file_id =
              uploadedFiles.value.social_protection.id
          }

          console.log('Отправляем только данные профиля:', {
            profileData,
            uploadedFiles: uploadedFiles.value,
          })

          response = await profileAPI.updateProfile(profileData)
        }

        // Обновляем профиль в store
        await profileStore?.fetchProfile()

        closePreviewModal()
        isSuccessModalOpen.value = true

        notificationStore.showSuccess('Профиль успешно обновлен!')
      } catch (error) {
        console.error('❌ Ошибка отправки профиля с файлами:', error)
        notificationStore.showError(
          'Ошибка отправки профиля: ' + (error.response?.data?.error || error.message),
        )
      }
    }

    const handleLoadGroupsByCourse = async (course) => {
      try {
        await profileStore?.fetchGroupsByCourse(course)
      } catch (error) {
        notificationStore.showError('Ошибка загрузки групп: ' + error.message)
      }
    }

    // Инициализация
    onMounted(async () => {
      try {
        // Загружаем профиль пользователя
        await profileStore?.fetchProfile()

        // Загружаем справочные данные и файлы
        await Promise.all([
          profileStore?.fetchRegions(),
          profileStore?.fetchGroups(),
          loadUserFiles(),
        ])

        // Всегда начинаем с первого шага для строгого заполнения
        profileStore?.goToStep(1)
      } catch (error) {
        notificationStore.showError('Ошибка загрузки данных: ' + error.message)
      } finally {
        initialLoading.value = false
      }
    })

    return {
      // Состояние
      currentStep,
      totalSteps,
      profile,
      error,
      isSubmitting,
      validationErrors,
      regions,
      initialLoading,

      // Состояние модальных окон
      isPreviewModalOpen,
      isSuccessModalOpen,

      // Данные шагов
      step1Data,
      step2Data,
      step3Data,
      groupsForCourse,
      allProfileData,
      availableGroups,
      allGroups,

      // Выбранные файлы
      selectedFiles,

      // Валидация
      hasValidationErrors,
      getValidationErrorsForStep,

      // Методы
      getStepTitle,
      nextStep,
      prevStep,
      clearError,
      validateCurrentStep,
      updateStep1Data,
      updateStep2Data,
      updateStep3Data,
      handleFilesChanged,
      handleUploadedFilesChanged,
      loadUserFiles,
      checkForChanges,
      handleProfileSubmit,
      handleLoadGroupsByCourse,
      showPreviewModal,
      closePreviewModal,
      closeSuccessModal,
    }
  },
}
</script>

<style scoped>
/* Кастомные стили для анимаций */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}
</style>
