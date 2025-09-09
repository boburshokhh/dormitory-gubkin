import { defineStore } from 'pinia'
import { profileAPI } from '@/services/api'
import {
  getProfileStatus,
  isProfileComplete,
  getProfileCompletionPercentage,
} from '@/utils/profileUtils'

export const useStudentProfileStore = defineStore('studentProfile', {
  state: () => ({
    // Основные данные профиля
    profile: {
      id: null,
      username: '',
      email: '',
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
      course: null,
      group_id: null,
      student_id: '',
      is_profile_filled: false,
      role: '',
      created_at: '',
      updated_at: '',
      group: null,
    },

    // Состояние формы wizard
    currentStep: 1,
    totalSteps: 3,
    isSubmitting: false,

    // Состояние загрузки
    loading: false,
    error: null,

    // Данные для селектов
    regions: [],
    availableGroups: [],
    allGroups: [], // Все группы для отображения в превью

    // Состояние валидации
    validationErrors: {},

    // Файлы пользователя
    userFiles: [],
  }),

  getters: {
    // Данные для шага 1
    step1Data: (state) => ({
      first_name: state.profile.first_name,
      last_name: state.profile.last_name,
      middle_name: state.profile.middle_name,
      birth_date: state.profile.birth_date,
      gender: state.profile.gender,
      region: state.profile.region,
      address: state.profile.address,
      phone: state.profile.phone,
      parent_phone: state.profile.parent_phone,
    }),

    // Данные для шага 2
    step2Data: (state) => ({
      passport_series: state.profile.passport_series,
      passport_pinfl: state.profile.passport_pinfl,
    }),

    // Данные для шага 3
    step3Data: (state) => ({
      course: state.profile.course,
      group_id: state.profile.group_id,
      group: state.profile.group,
    }),

    // Группы для выбранного курса
    groupsForCourse: (state) => {
      // Возвращаем все доступные группы, фильтрация будет в компоненте
      return state.availableGroups
    },

    // Проверка наличия всех обязательных полей профиля
    hasAllRequiredFields: (state) => {
      const requiredFields = [
        'username',
        'first_name',
        'last_name',
        'middle_name',
        'birth_date',
        'region',
        'address',
        'phone',
        'parent_phone',
        'email',
        'passport_series',
        'course',
        'group_id',
      ]

      return requiredFields.every((field) => {
        const value = state.profile[field]
        return value !== null && value !== undefined && value !== ''
      })
    },

    // Проверка наличия обязательных файлов
    hasRequiredFiles: (state) => {
      if (!state.userFiles || !Array.isArray(state.userFiles)) {
        return false
      }

      const requiredFileTypes = ['passport', 'photo_3x4']

      return requiredFileTypes.every((fileType) => {
        return state.userFiles.some(
          (file) =>
            file.fileType === fileType && (file.status === 'active' || file.status === 'uploading'),
        )
      })
    },

    // Получение отсутствующих типов файлов
    missingFileTypes: (state) => {
      if (!state.userFiles || !Array.isArray(state.userFiles)) {
        return ['passport', 'photo_3x4']
      }

      const requiredFileTypes = ['passport', 'photo_3x4']
      const existingFileTypes = state.userFiles
        .filter((file) => file.status === 'active' || file.status === 'uploading')
        .map((file) => file.fileType)

      return requiredFileTypes.filter((fileType) => !existingFileTypes.includes(fileType))
    },

    // Получение отсутствующих полей профиля
    missingRequiredFields: (state) => {
      const requiredFields = [
        'username',
        'first_name',
        'last_name',
        'middle_name',
        'birth_date',
        'region',
        'address',
        'phone',
        'parent_phone',
        'email',
        'passport_series',
        'course',
        'group_id',
      ]

      return requiredFields.filter((field) => {
        const value = state.profile[field]
        return value === null || value === undefined || value === ''
      })
    },

    // Универсальная проверка завершенности профиля
    isProfileComplete: (state) => {
      return isProfileComplete(state.profile, state.userFiles)
    },

    // Процент заполнения профиля
    profileCompletionPercentage: (state) => {
      return getProfileCompletionPercentage(state.profile, state.userFiles)
    },

    // Подробная информация о состоянии профиля
    profileStatus: (state) => {
      return getProfileStatus(state.profile, state.userFiles)
    },
  },

  actions: {
    // Строгая валидация данных шага 1 (Персональные данные)
    validateStep1(data) {
      const errors = {}

      if (!data.first_name?.trim()) {
        errors.first_name = 'введите ваше имя (обязательное поле)'
      } else if (data.first_name.trim().length < 2) {
        errors.first_name = 'имя должно содержать минимум 2 символа'
      }

      if (!data.last_name?.trim()) {
        errors.last_name = 'введите вашу фамилию (обязательное поле)'
      } else if (data.last_name.trim().length < 2) {
        errors.last_name = 'фамилия должна содержать минимум 2 символа'
      }

      if (!data.middle_name?.trim()) {
        errors.middle_name = 'введите ваше отчество (обязательное поле)'
      } else if (data.middle_name.trim().length < 2) {
        errors.middle_name = 'отчество должно содержать минимум 2 символа'
      }

      if (!data.birth_date) {
        errors.birth_date = 'выберите вашу дату рождения'
      } else {
        const birthDate = new Date(data.birth_date)
        const today = new Date()
        const age = today.getFullYear() - birthDate.getFullYear()

        if (age < 16) {
          errors.birth_date = 'возраст должен быть минимум 16 лет для поступления в общежитие'
        } else if (age > 100) {
          errors.birth_date = 'проверьте корректность введенной даты'
        }
      }

      if (!data.gender) {
        errors.gender = 'выберите ваш пол (мужской/женский)'
      }

      if (!data.region?.trim()) {
        errors.region = 'выберите ваш регион проживания'
      }

      if (!data.address?.trim()) {
        errors.address = 'укажите полный адрес вашего проживания'
      } else if (data.address.trim().length < 10) {
        errors.address = 'адрес слишком короткий. Укажите полный адрес'
      }

      if (!data.phone?.trim()) {
        errors.phone = 'введите ваш номер телефона (например: +998 90 123 45 67)'
      } else {
        const phoneRegex = /^\+?[0-9\-\s()]+$/
        if (!phoneRegex.test(data.phone.trim()) || data.phone.trim().length < 10) {
          errors.phone = 'некорректный формат. Пример: +998 90 123 45 67'
        }
      }

      if (!data.parent_phone?.trim()) {
        errors.parent_phone = 'введите номер телефона родителя/опекуна'
      } else {
        const phoneRegex = /^\+?[0-9\-\s()]+$/
        if (!phoneRegex.test(data.parent_phone.trim()) || data.parent_phone.trim().length < 10) {
          errors.parent_phone = 'некорректный формат. Пример: +998 90 123 45 67'
        }
      }

      return errors
    },

    // Строгая валидация данных шага 2 (Паспортные данные и файлы)
    validateStep2(data) {
      const errors = {}

      if (!data.passport_series?.trim()) {
        errors.passport_series = 'введите серию и номер паспорта (например: AB, AC, AA)'
      } else if (data.passport_series.trim().length < 2) {
        errors.passport_series = 'серия паспорта слишком короткая. Пример: AB, AC, AA'
      }

      if (!data.passport_pinfl?.trim()) {
        errors.passport_pinfl = 'введите ПИНФЛ (14 цифр без пробелов)'
      } else if (!/^[0-9]{14}$/.test(data.passport_pinfl.replace(/\s/g, ''))) {
        errors.passport_pinfl =
          'ПИНФЛ должен состоять ровно из 14 цифр. Проверьте корректность ввода'
      }

      return errors
    },

    // Строгая валидация данных шага 3 (Академическая информация)
    validateStep3(data) {
      const errors = {}

      if (!data.course) {
        errors.course = 'выберите ваш курс обучения (от 1 до 5)'
      } else if (data.course < 1 || data.course > 5) {
        errors.course = 'некорректный курс. Доступны курсы с 1 по 5'
      }

      if (!data.group_id) {
        errors.group_id = 'выберите вашу учебную группу. Сначала выберите курс'
      }

      return errors
    },

    // Валидация всех данных
    validateAllData(state) {
      return (data) => {
        const errors = {}

        // Проверяем все обязательные поля
        const requiredFields = [
          'username',
          'first_name',
          'last_name',
          'middle_name',
          'birth_date',
          'region',
          'address',
          'phone',
          'parent_phone',
          'email',
          'passport_series',
          'course',
          'group_id',
        ]

        requiredFields.forEach((field) => {
          if (!data[field]) {
            errors[field] = `Поле ${field} обязательно для заполнения`
          }
        })

        return errors
      }
    },

    // Загрузить профиль
    async fetchProfile() {
      this.loading = true
      this.error = null

      try {
        const response = await profileAPI.getProfile()
        this.profile = { ...this.profile, ...response.profile }

        // Загружаем файлы пользователя из файловой системы
        await this.fetchUserFiles()
      } catch (error) {
        this.error = 'Ошибка загрузки профиля: ' + error.message
        console.error('Ошибка загрузки профиля:', error)
      } finally {
        this.loading = false
      }
    },

    // Загрузить файлы пользователя
    async fetchUserFiles() {
      try {
        const { filesAPI } = await import('@/services/api')
        const response = await filesAPI.getFiles()

        // Универсально поддерживаем оба варианта ответа
        const files = response.data?.files || response.files || []

        // Фильтруем только нужные типы файлов
        this.userFiles = files.filter((file) => {
          const isValidStatus = file.status === 'active' || file.status === 'uploading'
          const isCorrectType = ['passport', 'photo_3x4'].includes(file.fileType)
          return isValidStatus && isCorrectType
        })
      } catch (error) {
        console.error('Ошибка загрузки файлов пользователя:', error)
        this.userFiles = []
        return []
      }
    },

    // Загрузить регионы
    async fetchRegions() {
      try {
        // Пока используем статические данные, можно заменить на API
        this.regions = [
          'Андижанская область',
          'Бухарская область',
          'Джизакская область',
          'Кашкадарьинская область',
          'Навоийская область',
          'Наманганская область',
          'Самаркандская область',
          'Сурхандарьинская область',
          'Сырдарьинская область',
          'Ташкентская область',
          'Ферганская область',
          'Хорезмская область',
          'Республика Каракалпакстан',
          'г. Ташкент',
        ]
      } catch (error) {
        console.error('Ошибка загрузки регионов:', error)
        this.regions = []
      }
    },

    // Загрузить группы
    async fetchGroups() {
      try {
        const response = await import('@/services/api')
        const { groupsAPI } = response
        const result = await groupsAPI.getGroups()

        // Сохраняем все группы для превью
        this.allGroups = result.groups || []

        // Если есть курс в профиле, фильтруем группы для него
        if (this.profile.course) {
          this.availableGroups = this.allGroups.filter(
            (group) => Number(group.course) === Number(this.profile.course),
          )
        } else {
          this.availableGroups = this.allGroups
        }
      } catch (error) {
        console.error('Ошибка загрузки групп:', error)
        this.availableGroups = []
        this.allGroups = []
      }
    },

    // Загрузить группы для определенного курса
    async fetchGroupsByCourse(course) {
      try {
        const response = await import('@/services/api')
        const { groupsAPI } = response
        const result = await groupsAPI.getGroupsByCourse(course)

        // Обновляем группы для текущего курса
        this.availableGroups = result.groups || []

        // Также обновляем курс в профиле для синхронизации
        this.profile.course = Number(course)

        // Если у нас еще нет всех групп, загружаем их
        if (this.allGroups.length === 0) {
          await this.fetchGroups()
        }
      } catch (error) {
        console.error('Ошибка загрузки групп по курсу:', error)
        this.availableGroups = []
      }
    },

    async updateFullProfile(profileData) {
      this.isSubmitting = true
      this.error = null

      try {
        const { profileAPI } = await import('@/services/api')
        const response = await profileAPI.updateProfile(profileData)

        if (response.profile) {
          // Обновляем профиль в store
          this.profile = { ...this.profile, ...response.profile }
        }
      } catch (error) {
        console.error('Store: ошибка updateFullProfile:', error)
        this.error = error.response?.data?.error || error.message
        throw error
      } finally {
        this.isSubmitting = false
      }
    },

    // Очистка данных при logout
    clearProfile() {
      this.profile = {
        id: null,
        username: '',
        email: '',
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
        course: null,
        group_id: null,
        student_id: '',
        is_profile_filled: false,
        role: '',
        created_at: '',
        updated_at: '',
        group: null,
      }

      // Очищаем файлы пользователя
      this.userFiles = []

      // Очищаем группы
      this.availableGroups = []
      this.allGroups = []
    },

    // Финальная отправка профиля
    async submitProfile() {
      this.isSubmitting = true
      this.error = null

      try {
        const response = await profileAPI.submitProfile()

        // Активируем файлы пользователя (переводим статус из 'uploading' в 'active')
        await this.activateUserFiles()

        // Обновляем статус
        this.profile.is_profile_filled = true

        return response
      } catch (error) {
        console.error('Store: ошибка в submitProfile:', error)
        this.error = 'Ошибка отправки профиля: ' + error.message
        throw error
      } finally {
        this.isSubmitting = false
      }
    },

    // Активировать файлы пользователя при сохранении профиля
    async activateUserFiles() {
      try {
        const { filesAPI } = await import('@/services/api')

        // Получаем все файлы пользователя (включая временные)
        const response = await filesAPI.getFiles()
        const files = response.files || []

        // Фильтруем только файлы со статусом 'uploading'
        const filesToActivate = files.filter((file) => file.status === 'uploading')

        if (filesToActivate.length > 0) {
          const fileIds = filesToActivate.map((file) => file.id)

          // Активируем файлы
          await filesAPI.activateFiles(fileIds, 'user')

          return fileIds
        }

        return []
      } catch (error) {
        console.error('Ошибка активации файлов:', error)
        // Не прерываем основное сохранение профиля из-за ошибки файлов
        return []
      }
    },

    // Переход к следующему шагу
    nextStep() {
      if (this.currentStep < this.totalSteps) {
        this.currentStep++
      }
    },

    // Переход к предыдущему шагу
    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--
      }
    },

    // Переход к определенному шагу
    goToStep(step) {
      if (step >= 1 && step <= this.totalSteps) {
        this.currentStep = step
      }
    },

    // Очистить ошибку
    clearError() {
      this.error = null
    },

    // Сброс состояния
    resetState() {
      this.currentStep = 1
      this.error = null
      this.validationErrors = {}
      // Не очищаем userFiles здесь, так как они могут быть нужны для проверки
    },

    // Очистить ошибки валидации
    clearValidationErrors() {
      this.validationErrors = {}
    },

    // Получить все данные профиля для отправки
    getAllProfileData() {
      return {
        username: this.profile.username,
        first_name: this.profile.first_name,
        last_name: this.profile.last_name,
        middle_name: this.profile.middle_name,
        birth_date: this.profile.birth_date,
        region: this.profile.region,
        address: this.profile.address,
        phone: this.profile.phone,
        parent_phone: this.profile.parent_phone,
        email: this.profile.email,
        passport_series: this.profile.passport_series,
        course: this.profile.course,
        group_id: this.profile.group_id,
      }
    },
  },
})
