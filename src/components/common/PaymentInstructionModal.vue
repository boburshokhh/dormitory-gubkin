<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 overflow-y-auto" @click.self="closeModal">
    <!-- Backdrop -->
    <div class="fixed inset-0 bg-black/30 backdrop-blur-md transition-opacity"></div>

    <!-- Modal -->
    <div class="flex min-h-screen items-center justify-center p-4">
      <div class="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <!-- Header -->
        <div class="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-6">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                ></path>
              </svg>
              <h2 class="text-2xl font-bold">Оплата через Ipoteka Retail</h2>
            </div>
            <button @click="closeModal" class="text-white hover:text-gray-200 transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Content -->
        <div class="p-6 max-h-[70vh] overflow-y-auto">
          <!-- Download Buttons -->
          <div class="mb-8">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <svg
                class="w-5 h-5 text-purple-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                ></path>
              </svg>
              Скачать приложение
            </h3>
            <div class="flex flex-col sm:flex-row gap-3">
              <a
                href="https://play.google.com/store/apps/details?id=com.bss.ipotekabank.retail.lite&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-lg"
              >
                <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"
                  />
                </svg>
                <div class="text-left">
                  <div class="text-sm opacity-90">Скачать в</div>
                  <div class="font-semibold">Google Play</div>
                </div>
              </a>
              <a
                href="https://apps.apple.com/uz/app/ipoteka-retail/id1637057203"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-center px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
              >
                <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"
                  />
                </svg>
                <div class="text-left">
                  <div class="text-sm opacity-90">Скачать в</div>
                  <div class="font-semibold">App Store</div>
                </div>
              </a>
            </div>
          </div>

          <!-- Step-by-step Instructions -->
          <div class="mb-8">
            <h3 class="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <svg
                class="w-5 h-5 text-purple-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                ></path>
              </svg>
              Пошаговая инструкция
            </h3>

            <div class="space-y-4">
              <div
                v-for="(step, index) in steps"
                :key="index"
                class="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div
                  class="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm"
                >
                  {{ index + 1 }}
                </div>
                <div class="flex-1">
                  <p class="text-gray-900 font-medium">{{ step.title }}</p>
                  <p class="text-gray-600 text-sm mt-1">{{ step.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Visual Guide -->
          <div class="mb-8">
            <h3 class="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <svg
                class="w-5 h-5 text-purple-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2z"
                ></path>
              </svg>
              Визуальная инструкция
            </h3>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div
                v-for="(image, index) in images"
                :key="index"
                class="group cursor-pointer"
                @click="openFancybox(index)"
              >
                <div
                  class="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
                >
                  <img
                    :src="image.src"
                    :alt="image.alt"
                    class="w-full h-32 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    @error="handleImageError"
                    @load="handleImageLoad"
                  />
                  <!-- Индикатор загрузки -->
                  <div
                    class="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center"
                  >
                    <svg
                      class="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2z"
                      ></path>
                    </svg>
                  </div>
                  <div
                    class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center"
                  >
                    <svg
                      class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                      ></path>
                    </svg>
                  </div>
                </div>
                <p class="text-xs text-gray-600 mt-2 text-center">{{ image.caption }}</p>
              </div>
            </div>
          </div>

          <!-- Important Information -->
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 class="font-semibold text-blue-900 mb-4 flex items-center">
              <svg
                class="w-5 h-5 text-blue-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              Важная информация
            </h4>
            <ul class="text-sm text-blue-800 space-y-2">
              <li class="flex items-start space-x-2">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>Убедитесь, что у вас установлена последняя версия приложения</span>
              </li>
              <!-- <li class="flex items-start space-x-2">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>Для оплаты используйте номер студенческого билета</span>
              </li> -->
              <li class="flex items-start space-x-2">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>Сохраните чек об оплате для подтверждения</span>
              </li>
              <li class="flex items-start space-x-2">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <span>При возникновении проблем обращайтесь в службу поддержки Ipoteka</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Footer -->
        <div class="bg-gray-50 px-6 py-4 flex justify-end">
          <button
            @click="closeModal"
            class="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Props
const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
})

// Emits
const emit = defineEmits(['close'])

// Data
const steps = ref([
  {
    title: 'Скачайте приложение Ipoteka Retail',
    description: 'Установите приложение из Google Play или App Store',
  },
  {
    title: 'Зарегистрируйтесь в приложении',
    description: 'Создайте аккаунт и подтвердите номер телефона',
  },
  {
    title: 'Выберите раздел "Платежи"',
    description: 'В главном меню найдите раздел для оплаты услуг',
  },
  {
    title: 'Найдите "Образование" в списке услуг',
    description: 'Введите "Образование" в поиске или найдите в списке',
  },
  {
    title: 'Найдите "НИУ имени И.М.Губкина (Общежитие)" в списке услуг',
    description: 'Введите "НИУ имени И.М.Губкина (Общежитие)" в поиске или найдите в списке',
  },
  {
    title: 'Введите ФИО, ПИНФЛ, номер общежития, номер комнаты и сумму к оплате',
    description: 'Укажите все необходимые данные для оплаты',
  },

  {
    title: 'Подтвердите платеж',
    description: 'Проверьте данные и подтвердите оплату',
  },
])

const images = ref([
  {
    src: 'https://files.dormitory.gubkin.uz/upload/ipoteka/1.jpg',
    alt: 'Шаг 1 - Главный экран приложения',
    caption: 'Главный экран',
    fallback:
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2QjZCNkIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qn9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjx0ZXh0IHg9IjE1MCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5QjlCQTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjwvc3ZnPgo=',
  },
  {
    src: 'https://files.dormitory.gubkin.uz/upload/ipoteka/2.jpg',
    alt: 'Шаг 2 - Выбор раздела платежей',
    caption: 'Раздел платежей',
    fallback:
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2QjZCNkIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjx0ZXh0IHg9IjE1MCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5QjlCQTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjwvc3ZnPgo=',
  },
  {
    src: 'https://files.dormitory.gubkin.uz/upload/ipoteka/3.jpg',
    alt: 'Шаг 3 - Поиск организации ГУБКИН',
    caption: 'Поиск ГУБКИН',
    fallback:
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2QjZCNkIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjx0ZXh0IHg9IjE1MCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5QjlCQTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjwvc3ZnPgo=',
  },
  {
    src: 'https://files.dormitory.gubkin.uz/upload/ipoteka/4.jpg',
    alt: 'Шаг 4 - Ввод данных для оплаты',
    caption: 'Ввод данных',
    fallback:
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2QjZCNkIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjx0ZXh0IHg9IjE1MCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5QjlCQTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjwvc3ZnPgo=',
  },
])

// Methods
const closeModal = () => {
  emit('close')
}

const handleImageError = (event) => {
  const img = event.target
  // Находим соответствующее изображение в массиве
  const imageIndex = images.value.findIndex((imgItem) => imgItem.src === img.src)
  if (imageIndex !== -1 && images.value[imageIndex].fallback) {
    img.src = images.value[imageIndex].fallback
  } else {
    // Fallback по умолчанию
    img.src =
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2QjZCNkIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjx0ZXh0IHg9IjE1MCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5QjlCQTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qp9C10L3RgtC+0LzRgyDQv9C+0LvRg9GH0LjRgtGMINC/0L7Qv9GA0L7QsdC+0LvRj9C10Lw8L3RleHQ+Cjwvc3ZnPgo='
  }
  img.alt = 'Изображение недоступно'
}

const handleImageLoad = (event) => {
  const img = event.target
  // Скрываем индикатор загрузки
  const loadingIndicator = img.parentElement.querySelector('.animate-pulse')
  if (loadingIndicator) {
    loadingIndicator.style.display = 'none'
  }
}

const openFancybox = (index) => {
  // Проверяем, доступен ли Fancybox
  if (typeof Fancybox !== 'undefined') {
    Fancybox.show(
      images.value.map((img) => ({
        src: img.src,
        caption: img.caption,
      })),
      {
        startIndex: index,
        loop: true,
        buttons: ['zoom', 'slideShow', 'fullScreen', 'close'],
        animationEffect: 'fade',
        transitionEffect: 'slide',
        preventCaptionOverlap: true,
        idleTime: false,
        gutter: 50,
        keyboard: {
          Escape: 'close',
          Delete: 'close',
          Backspace: 'close',
          PageUp: 'next',
          PageDown: 'prev',
          ArrowUp: 'next',
          ArrowDown: 'prev',
          ArrowRight: 'next',
          ArrowLeft: 'prev',
        },
        // Мобильные настройки
        mobile: {
          preventCaptionOverlap: true,
          toolbar: true,
          buttons: ['close', 'slideShow', 'fullScreen'],
        },
      },
    )
  } else {
    // Fallback - открываем изображение в новой вкладке
    window.open(images.value[index].src, '_blank')
  }
}

// Keyboard event handler
const handleKeydown = (event) => {
  if (event.key === 'Escape' && props.isOpen) {
    closeModal()
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
/* Custom scrollbar for modal content */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* Анимация для индикатора загрузки */
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Улучшенный backdrop эффект */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
</style>
