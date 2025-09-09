<template>
  <header class="relative z-50">
    <nav class="bg-blue-50 shadow-sm border-b border-blue-100 fixed w-full top-0">
      <div class="mx-auto px-6">
        <div class="flex justify-between items-center h-16">
          <!-- Логотип Филиала РГУ нефти и газа (НИУ) имени И.М. Губкина -->
          <div class="flex items-center flex-shrink-0">
            <router-link
              to="/"
              class="flex items-center hover:opacity-80 transition-opacity duration-200"
            >
              <img
                src="https://www.priem.gubkin.uz/assets/gubkin_logo-75ce35e1.png"
                alt="Дом проживания студентов филиала РГУ нефти и газа (НИУ) имени И.М. Губкина в городе Ташкенте"
                class="h-10 w-auto"
                @error="handleImageError"
              />
            </router-link>
          </div>

          <!-- Центральная навигация -->
          <div class="hidden lg:flex items-center space-x-6">
            <router-link
              to="/"
              class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
            >
              Главная
            </router-link>

            <router-link
              to="/dormitory-info"
              class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
            >
              Об общежитии
            </router-link>

            <!-- <router-link
              to="/queue"
              class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100 flex items-center"
            >
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Очередь
            </router-link> -->

            <!-- Демо-страница (только в development) -->

            <template v-if="authStore.isStudent">
              <router-link
                to="/student/dashboard"
                class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
              >
                Личный кабинет
              </router-link>
            </template>

            <template v-if="authStore.isAdmin || authStore.isSuperAdmin">
              <router-link
                to="/admin/dashboard"
                class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
              >
                Панель управления
              </router-link>
              <router-link
                to="/admin/structure"
                class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
              >
                Структура
              </router-link>
              <router-link
                to="/admin/rooms"
                class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
              >
                Комнаты
              </router-link>
              <router-link
                to="/admin/users"
                class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-3 py-2 rounded-md hover:bg-blue-100"
              >
                Пользователи
              </router-link>
            </template>
          </div>

          <!-- Кнопки справа -->
          <div class="hidden lg:flex items-center space-x-4">
            <template v-if="!authStore.isAuthenticated">
              <router-link
                to="/auth"
                class="text-gray-800 hover:text-blue-700 font-semibold text-sm px-4 py-2 rounded-md hover:bg-blue-100"
              >
                Войти
              </router-link>
              <router-link
                to="/auth/register"
                class="bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-semibold shadow-md transition-all duration-300"
              >
                Прием заявок
              </router-link>
            </template>

            <template v-else>
              <!-- Профиль пользователя -->
              <UserProfileDropdown />
            </template>
          </div>

          <!-- Бургер-меню кнопка (мобильные) -->
          <div class="lg:hidden flex items-center">
            <button
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="relative z-50 p-2 rounded text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
            >
              <div class="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  class="block h-0.5 w-6 bg-gray-600 transform transition-all duration-300"
                  :class="mobileMenuOpen ? 'rotate-45 translate-y-0.5' : ''"
                ></span>
                <span
                  class="block h-0.5 w-6 bg-gray-600 transform transition-all duration-300 mt-1"
                  :class="mobileMenuOpen ? 'opacity-0' : ''"
                ></span>
                <span
                  class="block h-0.5 w-6 bg-gray-600 transform transition-all duration-300 mt-1"
                  :class="mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''"
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- Мобильное меню -->
      <MobileMenu :isOpen="mobileMenuOpen" @close="mobileMenuOpen = false" />
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/modules/auth.js'
import UserProfileDropdown from '@/components/layout/UserProfileDropdown.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'

const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const handleImageError = (event) => {
  // Если логотип не загрузился, скрываем его
  event.target.style.display = 'none'
}
</script>

<style scoped>
/* Градиентная анимация для активных ссылок */
.router-link-active {
  color: #2563eb;
}

.router-link-active span {
  width: 100%;
}
</style>
