/**
 * Центральная утилита для работы с файлами
 * Генерация URL, обработка аватаров, нормализация путей
 */

const PRIMARY_URL = 'https://files.dormitory.gubkin.uz'
const FALLBACK_URL = 'https://45.138.159.79'

// Экспортируем константы для использования в других компонентах
export { PRIMARY_URL, FALLBACK_URL }

/**
 * Очищает URL от двойных слешей
 * @param {string} url - URL для очистки
 * @returns {string} Очищенный URL
 */
function cleanUrl(url) {
  if (!url) return url
  return url.replace(/([^:])\/+/g, '$1/')
}

/**
 * Генерирует URL для файла
 * @param {string} fileName - Имя файла
 * @param {string} baseUrl - Базовый URL (по умолчанию PRIMARY_URL)
 * @returns {string} Полный URL файла
 */
export function generateFileUrl(fileName, baseUrl = PRIMARY_URL) {
  if (!fileName) return null
  return cleanUrl(`${baseUrl}/upload/${fileName}`)
}

/**
 * Генерирует URL для аватара пользователя
 * @param {string} fileName - Имя файла фото 3x4
 * @param {string} baseUrl - Базовый URL (по умолчанию PRIMARY_URL)
 * @returns {string} URL аватара
 */
export function generateAvatarUrl(fileName, baseUrl = PRIMARY_URL) {
  if (!fileName) return null

  let resultUrl

  // Если fileName уже содержит полный путь с папками, используем его как есть
  if (fileName.includes('/')) {
    resultUrl = cleanUrl(`${baseUrl}/upload/${fileName}`)
  } else {
    // Иначе используем стандартную функцию
    resultUrl = generateFileUrl(fileName, baseUrl)
  }

  if (import.meta.env.DEV) {
    console.log('🔗 generateAvatarUrl:', {
      input: fileName,
      hasSlash: fileName.includes('/'),
      result: resultUrl,
    })
  }

  return resultUrl
}

/**
 * Получает аватар пользователя из файлов
 * @param {Array} userFiles - Массив файлов пользователя
 * @param {string} baseUrl - Базовый URL
 * @returns {string|null} URL аватара или null
 */
export function getUserAvatar(userFiles, baseUrl = PRIMARY_URL) {
  if (!userFiles || !Array.isArray(userFiles)) {
    if (import.meta.env.DEV) {
      console.log('❌ getUserAvatar: userFiles не переданы или не являются массивом')
    }
    return null
  }

  if (import.meta.env.DEV) {
    console.log('🔍 getUserAvatar: Анализ файлов пользователя:', {
      totalFiles: userFiles.length,
      files: userFiles.map((f) => ({
        fileType: f.fileType,
        status: f.status,
        fileName: f.fileName,
      })),
    })
  }

  // Ищем фото 3x4 среди файлов пользователя
  const photoFile = userFiles.find(
    (file) =>
      file.fileType === 'photo_3x4' && (file.status === 'active' || file.status === 'uploading'),
  )

  if (photoFile && photoFile.fileName) {
    const avatarUrl = generateAvatarUrl(photoFile.fileName, baseUrl)
    if (import.meta.env.DEV) {
      console.log('✅ getUserAvatar: Найден файл фото 3x4:', {
        fileType: photoFile.fileType,
        status: photoFile.status,
        fileName: photoFile.fileName,
        avatarUrl: avatarUrl,
      })
    }
    return avatarUrl
  }

  if (import.meta.env.DEV) {
    console.log('❌ getUserAvatar: Файл фото 3x4 не найден среди файлов пользователя')
  }

  return null
}

/**
 * Получает аватар из объекта пользователя
 * @param {Object} user - Объект пользователя
 * @param {Array} userFiles - Массив файлов пользователя (опционально)
 * @param {string} baseUrl - Базовый URL
 * @returns {string|null} URL аватара или null
 */
export function getAvatarFromUser(user, userFiles = null, baseUrl = PRIMARY_URL) {
  if (!user) return null

  // Отладочная информация
  if (import.meta.env.DEV) {
    console.log('🔍 getAvatarFromUser: Анализ пользователя:', {
      userId: user.id,
      fullName: user.fullName,
      avatarFileName: user.avatarFileName,
      avatar_file_name: user.avatar_file_name,
      userFiles: userFiles ? userFiles.length : 'не переданы',
      hasUserFiles: !!userFiles && Array.isArray(userFiles),
    })
  }

  // Если у пользователя есть файлы, ищем фото 3x4
  if (userFiles && Array.isArray(userFiles)) {
    const avatarUrl = getUserAvatar(userFiles, baseUrl)
    if (avatarUrl) {
      if (import.meta.env.DEV) {
        console.log('✅ getAvatarFromUser: Найден аватар в файлах пользователя:', avatarUrl)
      }
      return avatarUrl
    }
  }

  // Если есть avatarFileName в пользователе (из API)
  if (user.avatarFileName) {
    const avatarUrl = generateAvatarUrl(user.avatarFileName, baseUrl)
    if (import.meta.env.DEV) {
      console.log('✅ getAvatarFromUser: Найден аватар из avatarFileName:', avatarUrl)
    }
    return avatarUrl
  }

  // Если есть avatar_file_name в пользователе (старый формат)
  if (user.avatar_file_name) {
    const avatarUrl = generateAvatarUrl(user.avatar_file_name, baseUrl)
    if (import.meta.env.DEV) {
      console.log('✅ getAvatarFromUser: Найден аватар из avatar_file_name:', avatarUrl)
    }
    return avatarUrl
  }

  if (import.meta.env.DEV) {
    console.log('❌ getAvatarFromUser: Аватар не найден для пользователя:', user.fullName)
  }

  return null
}

/**
 * Нормализует URL файла
 * @param {string|Object} fileUrl - URL файла или объект с URL
 * @returns {string|null} Нормализованный URL
 */
export function normalizeFileUrl(fileUrl) {
  if (!fileUrl) return null

  try {
    // Если это объект с URL
    if (typeof fileUrl === 'object' && fileUrl && fileUrl.url) {
      return normalizeFileUrl(fileUrl.url)
    }

    // Если это строка URL
    if (typeof fileUrl === 'string') {
      const cleanedUrl = cleanUrl(fileUrl)

      // Если URL уже использует новую структуру, возвращаем как есть
      if (cleanedUrl.startsWith(`${PRIMARY_URL}/upload/`)) {
        return cleanedUrl
      }

      // Если URL использует API прокси, конвертируем в внешний домен
      if (cleanedUrl.includes('/api/files/proxy/')) {
        try {
          const url = new URL(cleanedUrl)
          const pathParts = url.pathname.split('/')
          const proxyIndex = pathParts.indexOf('proxy')

          if (proxyIndex !== -1 && pathParts.length > proxyIndex + 1) {
            // Извлекаем путь файла после 'proxy'
            const filePath = decodeURIComponent(pathParts.slice(proxyIndex + 1).join('/'))
            return generateFileUrl(filePath)
          }
        } catch (error) {
          console.warn('❌ Ошибка конвертации прокси URL:', error)
          return cleanedUrl
        }
      }

      // Если URL использует старую структуру, конвертируем
      if (
        cleanedUrl.includes('/photo_3x4/') ||
        cleanedUrl.includes('/avatar/') ||
        cleanedUrl.includes('/profile/')
      ) {
        try {
          const url = new URL(cleanedUrl)
          const pathParts = url.pathname.split('/')

          // Если путь содержит папки, сохраняем их
          if (pathParts.length > 2) {
            const relativePath = pathParts.slice(2).join('/') // Убираем пустой элемент и 'upload'
            return generateAvatarUrl(relativePath)
          } else {
            const fileName = pathParts[pathParts.length - 1]
            return generateFileUrl(fileName)
          }
        } catch (error) {
          console.warn('❌ Ошибка конвертации URL:', error)
          return cleanedUrl
        }
      }

      // Если это локальный URL, конвертируем в внешний
      if (cleanedUrl.includes('localhost') || cleanedUrl.includes('192.168.1.253')) {
        try {
          const url = new URL(cleanedUrl)
          const pathParts = url.pathname.split('/')
          const fileName = pathParts[pathParts.length - 1]

          return generateFileUrl(fileName)
        } catch (error) {
          console.warn('❌ Ошибка конвертации локального URL:', error)
          return cleanedUrl
        }
      }

      // Если это уже внешний URL, возвращаем как есть
      if (cleanedUrl.startsWith('http')) {
        return cleanedUrl
      }

      // Если это относительный путь, добавляем базовый URL
      if (cleanedUrl.startsWith('/')) {
        return generateFileUrl(cleanedUrl.substring(1))
      }

      // Если это просто имя файла, добавляем полный путь
      return generateFileUrl(cleanedUrl)
    }

    return null
  } catch (error) {
    console.warn('❌ Ошибка нормализации URL:', error)
    return fileUrl
  }
}

/**
 * Проверяет, является ли URL внешним хранилищем
 * @param {string} url - URL для проверки
 * @returns {boolean} True если URL внешнего хранилища
 */
export function isExternalStorageUrl(url) {
  if (!url) return false

  try {
    const urlObj = new URL(url)
    return urlObj.hostname === 'files.dormitory.gubkin.uz' || urlObj.hostname === '45.138.159.79'
  } catch (error) {
    return false
  }
}

/**
 * Получает имя файла из URL
 * @param {string} url - URL файла
 * @returns {string|null} Имя файла
 */
export function getFileNameFromUrl(url) {
  if (!url) return null

  try {
    const urlObj = new URL(url)
    const pathParts = urlObj.pathname.split('/')
    return pathParts[pathParts.length - 1]
  } catch (error) {
    console.warn('❌ Ошибка извлечения имени файла:', error)
    return null
  }
}

/**
 * Создает URL для загрузки файла
 * @param {string} fileName - Имя файла
 * @param {string} userId - ID пользователя
 * @returns {string} URL для загрузки
 */
export function createUploadUrl(fileName, userId) {
  return generateFileUrl(`${userId}/${fileName}`)
}

/**
 * Проверяет доступность файла
 * @param {string} url - URL файла
 * @returns {Promise<boolean>} Доступен ли файл
 */
export async function checkFileAvailability(url) {
  if (!url) return false

  try {
    const response = await fetch(url, {
      method: 'HEAD',
      mode: 'cors',
      timeout: 3000,
    })
    return response.ok
  } catch (error) {
    console.warn(`❌ Файл недоступен: ${url}`, error.message)
    return false
  }
}

/**
 * Получает лучший доступный URL для файла
 * @param {string} primaryUrl - Основной URL
 * @param {string} fallbackUrl - Резервный URL
 * @returns {Promise<string>} Доступный URL
 */
export async function getBestAvailableUrl(primaryUrl, fallbackUrl = null) {
  if (await checkFileAvailability(primaryUrl)) {
    return primaryUrl
  }

  if (fallbackUrl && (await checkFileAvailability(fallbackUrl))) {
    return fallbackUrl
  }

  return primaryUrl
}

/**
 * Форматирует размер файла
 * @param {number} bytes - Размер в байтах
 * @returns {string} Отформатированный размер
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Получает расширение файла
 * @param {string} fileName - Имя файла
 * @returns {string} Расширение файла
 */
export function getFileExtension(fileName) {
  if (!fileName) return ''
  return fileName.split('.').pop().toLowerCase()
}

/**
 * Проверяет, является ли файл изображением
 * @param {string} fileName - Имя файла
 * @returns {boolean} True если файл изображение
 */
export function isImageFile(fileName) {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg']
  const extension = getFileExtension(fileName)
  return imageExtensions.includes(extension)
}

/**
 * Проверяет, является ли файл документом
 * @param {string} fileName - Имя файла
 * @returns {boolean} True если файл документ
 */
export function isDocumentFile(fileName) {
  const documentExtensions = ['pdf', 'doc', 'docx', 'txt', 'rtf']
  const extension = getFileExtension(fileName)
  return documentExtensions.includes(extension)
}

/**
 * Получает иконку для типа файла
 * @param {string} fileName - Имя файла
 * @returns {string} Название иконки
 */
export function getFileIcon(fileName) {
  if (isImageFile(fileName)) return 'image'
  if (isDocumentFile(fileName)) return 'document'
  return 'file'
}

/**
 * Получает цвет для типа файла
 * @param {string} fileName - Имя файла
 * @returns {string} CSS класс цвета
 */
export function getFileColor(fileName) {
  if (isImageFile(fileName)) return 'text-blue-600'
  if (isDocumentFile(fileName)) return 'text-green-600'
  return 'text-gray-600'
}

/**
 * Проверяет доступность внешнего домена файлов
 * @returns {Promise<boolean>} Доступен ли внешний домен
 */
export async function checkExternalDomainAvailability() {
  try {
    const response = await fetch(`${PRIMARY_URL}/health`, {
      method: 'HEAD',
      mode: 'cors',
      timeout: 5000,
    })
    return response.ok
  } catch (error) {
    console.warn('❌ Внешний домен недоступен:', error.message)
    return false
  }
}

/**
 * Получает лучший доступный URL для файла с проверкой доступности
 * @param {string} fileName - Имя файла
 * @returns {Promise<string>} Доступный URL
 */
export async function getBestAvailableFileUrl(fileName) {
  if (!fileName) return null

  // Сначала проверяем основной домен
  const primaryUrl = generateFileUrl(fileName, PRIMARY_URL)
  if (await checkFileAvailability(primaryUrl)) {
    return primaryUrl
  }

  // Если основной недоступен, проверяем резервный
  const fallbackUrl = generateFileUrl(fileName, FALLBACK_URL)
  if (await checkFileAvailability(fallbackUrl)) {
    return fallbackUrl
  }

  // Если ни один не доступен, возвращаем основной
  return primaryUrl
}
