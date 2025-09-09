/**
 * Утилиты для работы с профилем студента
 */

// Обязательные поля профиля
export const REQUIRED_PROFILE_FIELDS = [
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

// Обязательные типы файлов
export const REQUIRED_FILE_TYPES = ['passport', 'photo_3x4']

/**
 * Проверяет заполненность всех обязательных полей профиля
 * @param {Object} profile - Объект профиля
 * @returns {boolean} - true если все поля заполнены
 */
export const hasAllRequiredFields = (profile) => {
  if (!profile) return false

  return REQUIRED_PROFILE_FIELDS.every((field) => {
    const value = profile[field]
    return value !== null && value !== undefined && value !== ''
  })
}

/**
 * Проверяет наличие всех обязательных файлов
 * @param {Array} files - Массив файлов пользователя
 * @returns {boolean} - true если все файлы загружены
 */
export const hasRequiredFiles = (files) => {
  if (!files || !Array.isArray(files)) {
    return false
  }

  return REQUIRED_FILE_TYPES.every((fileType) => {
    return files.some(
      (file) =>
        file.fileType === fileType && (file.status === 'active' || file.status === 'uploading'),
    )
  })
}

/**
 * Получает список отсутствующих полей профиля
 * @param {Object} profile - Объект профиля
 * @returns {Array} - Массив названий отсутствующих полей
 */
export const getMissingFields = (profile) => {
  if (!profile) return REQUIRED_PROFILE_FIELDS

  return REQUIRED_PROFILE_FIELDS.filter((field) => {
    const value = profile[field]
    return value === null || value === undefined || value === ''
  })
}

/**
 * Получает список отсутствующих типов файлов
 * @param {Array} files - Массив файлов пользователя
 * @returns {Array} - Массив отсутствующих типов файлов
 */
export const getMissingFileTypes = (files) => {
  if (!files || !Array.isArray(files)) {
    return [...REQUIRED_FILE_TYPES]
  }

  const existingFileTypes = files
    .filter((file) => file.status === 'active' || file.status === 'uploading')
    .map((file) => file.fileType)

  return REQUIRED_FILE_TYPES.filter((fileType) => !existingFileTypes.includes(fileType))
}

/**
 * Проверяет полную завершенность профиля (поля + файлы)
 * @param {Object} profile - Объект профиля
 * @param {Array} files - Массив файлов пользователя
 * @returns {boolean} - true если профиль полностью заполнен
 */
export const isProfileComplete = (profile, files) => {
  return hasAllRequiredFields(profile) && hasRequiredFiles(files)
}

/**
 * Вычисляет процент заполнения профиля
 * @param {Object} profile - Объект профиля
 * @param {Array} files - Массив файлов пользователя
 * @returns {number} - Процент заполнения (0-100)
 */
export const getProfileCompletionPercentage = (profile, files) => {
  const totalRequiredFields = REQUIRED_PROFILE_FIELDS.length
  const totalRequiredFiles = REQUIRED_FILE_TYPES.length
  const totalRequirements = totalRequiredFields + totalRequiredFiles

  const completedFields = totalRequiredFields - getMissingFields(profile).length
  const completedFiles = totalRequiredFiles - getMissingFileTypes(files).length
  const completedRequirements = completedFields + completedFiles

  return Math.round((completedRequirements / totalRequirements) * 100)
}

/**
 * Получает полную информацию о статусе профиля
 * @param {Object} profile - Объект профиля
 * @param {Array} files - Массив файлов пользователя
 * @returns {Object} - Объект с информацией о статусе
 */
export const getProfileStatus = (profile, files) => {
  const missingFields = getMissingFields(profile)
  const missingFiles = getMissingFileTypes(files)
  const hasAllFields = missingFields.length === 0
  const hasAllFiles = missingFiles.length === 0
  const isComplete = hasAllFields && hasAllFiles
  const completionPercentage = getProfileCompletionPercentage(profile, files)

  return {
    isComplete,
    hasAllFields,
    hasAllFiles,
    missingFields,
    missingFiles,
    completionPercentage,
    // Флаг из базы данных (может отличаться от реального состояния)
    dbFlag: profile?.is_profile_filled || false,
  }
}

/**
 * Получает человекочитаемое название поля
 * @param {string} field - Название поля
 * @returns {string} - Человекочитаемое название
 */
export const getFieldDisplayName = (field) => {
  const fieldNames = {
    username: 'Имя пользователя',
    first_name: 'Имя',
    last_name: 'Фамилия',
    middle_name: 'Отчество',
    birth_date: 'Дата рождения',
    region: 'Регион',
    address: 'Адрес',
    phone: 'Телефон',
    parent_phone: 'Телефон родителей',
    email: 'Email',
    passport_series: 'Серия паспорта',
    course: 'Курс',
    group_id: 'Группа',
  }

  return fieldNames[field] || field
}

/**
 * Получает человекочитаемое название типа файла
 * @param {string} fileType - Тип файла
 * @returns {string} - Человекочитаемое название
 */
export const getFileTypeDisplayName = (fileType) => {
  const fileTypeNames = {
    passport: 'Скан паспорта',
    photo_3x4: 'Фото 3x4',
  }

  return fileTypeNames[fileType] || fileType
}
