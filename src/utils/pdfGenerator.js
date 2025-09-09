import QRCode from 'qrcode'

// Динамический импорт pdfMake для избежания проблем с SSR
let pdfMake = null

const initPdfMake = async () => {
  if (!pdfMake) {
    const pdfMakeModule = await import('pdfmake/build/pdfmake')
    const pdfFontsModule = await import('pdfmake/build/vfs_fonts')
    pdfMake = pdfMakeModule.default || pdfMakeModule
    const pdfFonts = pdfFontsModule.default || pdfFontsModule
    // Аккуратно инициализируем vfs для шрифтов (учитываем разные сборки)
    pdfMake.vfs =
      (pdfFonts && pdfFonts.pdfMake && pdfFonts.pdfMake.vfs) || pdfFonts?.vfs || pdfMake.vfs || {}
    if (!pdfMake.vfs) pdfMake.vfs = {}

    // Используем только дефолтные шрифты pdfmake (Roboto из vfs_fonts)
  }
  return pdfMake
}

// Используем стандартные шрифты pdfMake
// По умолчанию используется Roboto, который хорошо подходит для документов

/**
 * Генерирует QR-код в формате base64
 * @param {string} text - Текст для QR-кода
 * @returns {Promise<string>} - base64 строка QR-кода
 */
const generateQRCode = async (text) => {
  try {
    const qrDataURL = await QRCode.toDataURL(text, {
      width: 100,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
    return qrDataURL
  } catch (error) {
    console.error('Ошибка генерации QR-кода:', error)
    return null
  }
}

/**
 * Генерирует PDF-документ "НАПРАВЛЕНИЕ на размещение в ДПС"
 * @param {Object} data - Данные для документа
 * @param {boolean} returnBuffer - Если true, возвращает Buffer, иначе открывает в браузере
 * @returns {Promise<Buffer|void>} - Buffer если returnBuffer=true, иначе void
 */
export const generateDormitoryDirectionPDF = async (data, returnBuffer = false) => {
  try {
    // Инициализируем pdfMake
    const pdfMakeInstance = await initPdfMake()

    // Генерируем QR-код для верификации документа
    const verificationUrl = returnBuffer
      ? `https://dormitory.gubkin.uz/verify/${data.documentId}`
      : `${window.location.origin}/verify/${data.documentId}`
    const qrCodeDataURL = await generateQRCode(verificationUrl)

    // Определение документа
    // Хелпер форматирования даты рождения: «11» октября 2025 г
    const formatBirthDate = (value) => {
      if (!value) return '«___»________ 20__ г'
      const months = [
        'января',
        'февраля',
        'марта',
        'апреля',
        'мая',
        'июня',
        'июля',
        'августа',
        'сентября',
        'октября',
        'ноября',
        'декабря',
      ]
      const d = new Date(value)
      if (isNaN(d.getTime())) return '«___»________ 20__ г'
      const day = String(d.getDate()).padStart(2, '0')
      const month = months[d.getMonth()]
      const year = d.getFullYear()
      return `«${day}» ${month} ${year} г`
    }

    // Используем дефолтный шрифт из pdfmake (Roboto)
    const defaultFont = undefined

    const docDefinition = {
      pageSize: 'A4',
      pageMargins: [85, 57, 43, 57], // левое 3см, верх 2см, правое 1.5см, низ 2см (в пунктах: 1см = 28.35pt)

      defaultStyle: {
        font: defaultFont,
        fontSize: 14,
        lineHeight: 1.08,
        alignment: 'justify',
      },

      content: [
        // Заголовок документа
        {
          text: `НАПРАВЛЕНИЕ на размещение в ДПС №${data.dormitoryNumber || '____'}`,
          style: 'header',
          alignment: 'center',
          margin: [0, 0, 0, 20],
        },

        // Вводная фраза
        {
          text: 'Прошу предоставить место в ДПС студенту:',
          margin: [0, 0, 0, 15],
        },

        // ФИО студента
        {
          text: `Ф.И.О.: ${data.fullName || '________________________________'}`,
          margin: [0, 0, 0, 8],
        },

        // Дата рождения
        {
          text: `год рождения ${formatBirthDate(data.birthDate)}`,
          margin: [0, 0, 0, 8],
        },

        // Адрес (слово "адрес" 14pt, скобки 10pt, значение 14pt)
        {
          text: [
            { text: 'адрес ', style: 'addressValue' },
            { text: '(место рождения; регион, район, улица, дом, кв): ', style: 'addressLabel' },
            { text: data.address || '____________________________', style: 'addressValue' },
          ],
          margin: [0, 0, 0, 8],
        },

        // Пустая строка
        {
          text: ' ',
          margin: [0, 0, 0, 8],
        },

        // Факультет
        {
          text: `Факультет: ${data.faculty || '________________'}`,
          margin: [0, 0, 0, 8],
        },

        // Курс и номер группы (без подчеркиваний)
        {
          text: `Курс: ${data.course || '____'}   № группы: ${data.groupNumber || '____________'}`,
          margin: [0, 0, 0, 8],
        },

        // Форма обучения
        {
          text: `Форма обучения: ${data.studyForm || 'очная'}`,
          margin: [0, 0, 0, 8],
        },

        // Основание
        {
          text: `Основание: ${data.basis || 'иногородний / первокурсник / нуждается в жилье'}`,
          margin: [0, 0, 0, 8],
        },

        // Блок размещения сразу после Основания
        { text: `ДПС №: ${data.dormitoryNumber || '____'}`, margin: [0, 0, 0, 8] },
        { text: `Этаж: ${data.floor || '____'}`, margin: [0, 0, 0, 8] },
        {
          text: `Комната №: ${data.dormitoryNumber === '2' ? `${data.block || '____'}/${data.room || '____'}` : data.room || '____'}`,
          margin: [0, 0, 0, 8],
        },

        // Пустая строка
        {
          text: ' ',
          margin: [0, 0, 0, 8],
        },

        // Период проживания
        {
          text: `Период проживания: 2025-2026 учебный год.`,
          margin: [0, 0, 0, 30],
        },

        // Подписи и печать
        {
          columns: [
            {
              width: '70%',
              stack: [
                {
                  text: 'Руководитель офиса регистратора Н. Хусанбаева',
                  margin: [0, 0, 0, 5],
                },
                {
                  text: ' ',
                  margin: [0, 0, 0, 10],
                },
                {
                  text: 'М.П.',
                  margin: [0, 0, 0, 0],
                },
              ],
            },
            {
              width: '30%',
              stack: [
                {
                  text: '_____/подпись/',
                  alignment: 'right',
                  fontSize: 10,
                  margin: [0, 0, 0, 5],
                },
              ],
            },
          ],
          margin: [0, 0, 0, 30],
        },

        // QR-код для верификации
        qrCodeDataURL
          ? {
              columns: [
                {
                  width: '*',
                  text: '',
                },
                {
                  width: 80,
                  stack: [
                    {
                      image: qrCodeDataURL,
                      width: 60,
                      height: 60,
                      alignment: 'center',
                      margin: [0, 0, 0, 5],
                    },
                    {
                      text: 'QR код',
                      fontSize: 8,
                      alignment: 'center',
                      color: '#666666',
                    },
                  ],
                },
              ],
              margin: [0, 10, 0, 0],
            }
          : null,

        // Метаданные документа (скрытые в комментарии)
        {
          text: `Документ сгенерирован: ${data.generatedAt.toLocaleString('ru-RU')}`,
          fontSize: 8,
          color: '#999999',
          alignment: 'right',
          margin: [0, 20, 0, 0],
        },
        {
          text: `ID документа: ${data.documentId}`,
          fontSize: 8,
          color: '#999999',
          alignment: 'right',
          margin: [0, 5, 0, 0],
        },
      ].filter(Boolean), // Убираем null элементы

      styles: {
        header: {
          fontSize: 16,
          bold: true,
          margin: [0, 0, 0, 20],
        },
        addressLabel: {
          fontSize: 10,
        },
        addressValue: {
          fontSize: 14,
        },
      },
    }

    // Создаем PDF
    if (returnBuffer) {
      // Возвращаем Buffer для сохранения на сервере
      return new Promise((resolve, reject) => {
        const pdfDocGenerator = pdfMakeInstance.createPdf(docDefinition)
        pdfDocGenerator.getBuffer((buffer) => {
          resolve(buffer)
        })
      })
    } else {
      // Открываем в браузере (для фронтенда)
      pdfMakeInstance.createPdf(docDefinition).open()
    }
  } catch (error) {
    console.error('Ошибка генерации PDF:', error)
    if (!returnBuffer) {
      alert('Ошибка при генерации PDF документа')
    }
    throw error
  }
}

/**
 * Предварительный просмотр PDF без открытия в новом окне
 * @param {Object} data - Данные для документа
 * @returns {Promise<Blob>} - Blob объект PDF
 */
export const previewDormitoryDirectionPDF = async (data) => {
  try {
    // Инициализируем pdfMake
    const pdfMakeInstance = await initPdfMake()

    const verificationUrl = `${window.location.origin}/verify/${data.documentId}`
    const qrCodeDataURL = await generateQRCode(verificationUrl)

    const docDefinition = {
      // Та же структура документа...
      pageSize: 'A4',
      pageMargins: [85, 57, 43, 57],
      defaultStyle: {
        font: 'Roboto',
        fontSize: 14,
        lineHeight: 1.08,
        alignment: 'justify',
      },
      content: [
        // Упрощенная версия для предварительного просмотра
        {
          text: 'НАПРАВЛЕНИЕ на размещение в ДПС №____',
          style: 'header',
          alignment: 'center',
          margin: [0, 0, 0, 15],
        },
        {
          text: `Прошу предоставить место в ДПС студенту:`,
          margin: [0, 0, 0, 10],
        },
        {
          text: `Ф.И.О.: ${data.fullName}`,
          margin: [0, 0, 0, 8],
        },
        // ... остальные поля
      ],
      styles: {
        header: {
          fontSize: 16,
          bold: true,
          alignment: 'center',
        },
      },
    }

    return new Promise((resolve, reject) => {
      const pdfDocGenerator = pdfMakeInstance.createPdf(docDefinition)
      pdfDocGenerator.getBlob((blob) => {
        resolve(blob)
      })
    })
  } catch (error) {
    console.error('Ошибка предварительного просмотра PDF:', error)
    throw error
  }
}
