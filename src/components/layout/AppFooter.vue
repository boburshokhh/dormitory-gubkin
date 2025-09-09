<template>
  <footer class="bg-gray-800 text-white">
    <div class="mx-auto px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Контактная информация -->
        <div>
          <h4 class="text-lg font-semibold mb-6 text-white">Контактная информация</h4>
          <div class="space-y-4">
            <div class="flex items-start space-x-3">
              <svg
                class="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5"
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
              <span class="text-gray-300 text-sm leading-relaxed">
                100125, г.Ташкент Мирзо-Улугбекский район,<br />
                ул. Дурмон йули, д. 34
              </span>
            </div>
            <div class="flex items-center space-x-3">
              <svg
                class="w-5 h-5 text-blue-400 flex-shrink-0"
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
              <span class="text-gray-300 text-sm">+998 71 200-01-56</span>
            </div>
            <div class="flex items-center space-x-3">
              <svg
                class="w-5 h-5 text-blue-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span class="text-gray-300 text-sm">info@gubkin.uz</span>
            </div>
          </div>
        </div>

        <!-- Полезные ссылки -->
        <div>
          <h4 class="text-lg font-semibold mb-6 text-white">Полезные ссылки</h4>
          <ul class="space-y-3">
            <li>
              <a
                href="https://priem.gubkin.uz"
                target="_blank"
                class="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
              >
                Официальный сайт
              </a>
            </li>
            <li>
              <router-link
                to="/dormitory-info"
                class="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
              >
                Об общежитии
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Мы в социальных сетях -->
        <div>
          <h4 class="text-lg font-semibold mb-6 text-white">Мы в социальных сетях</h4>
          <div class="flex space-x-4">
            <!-- Telegram -->
            <a
              href="#"
              class="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.141 1.44-.755 4.84-.996 6.423-.102.68-.302 1.085-.496 1.112-.42.043-.739-.28-1.145-.549-1.588-1.06-2.486-1.725-4.026-2.764-1.78-1.203-.625-1.865.388-2.945.264-.281 4.852-4.451 4.945-4.833.012-.048.024-.221-.088-.312-.112-.092-.279-.061-.398-.035-.168.035-2.845 1.808-8.034 5.31-.761.53-1.449.788-2.064.775-.679-.015-1.984-.384-2.956-.698-1.191-.384-2.138-.587-2.057-1.239.042-.338.507-.682 1.394-1.032C4.267 9.807 8.188 8.235 12 6.672c3.676-1.506 4.448-1.78 4.951-1.787.11-.002.355.025.514.154.133.109.169.253.184.294.016.041.044.235.029.363z"
                />
              </svg>
            </a>

            <!-- Instagram -->
            <a
              href="#"
              class="w-10 h-10 bg-gray-700 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                />
              </svg>
            </a>

            <!-- Facebook -->
            <a
              href="#"
              class="w-10 h-10 bg-gray-700 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Нижняя часть футера -->
      <div
        class="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center"
      >
        <div class="text-gray-400 text-sm mb-4 md:mb-0">
          © {{ currentYear }} Филиал РГУ нефти и газа (НИУ) имени И.М. Губкина в городе Ташкенте.
          Все права защищены.
        </div>
        <div class="flex space-x-6 text-sm">
          <a href="#" class="text-gray-400 hover:text-white transition-colors duration-200">
            Политика конфиденциальности
          </a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors duration-200">
            Условия использования
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/counter.js'

const authStore = useAuthStore()

const currentYear = computed(() => new Date().getFullYear())

const handleImageError = (event) => {
  // Если логотип не загрузился, скрываем его
  event.target.style.display = 'none'
}
</script>
