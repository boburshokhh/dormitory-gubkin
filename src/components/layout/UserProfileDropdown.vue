<template>
  <div class="relative" ref="dropdownRef">
    <!-- Кнопка профиля -->
    <button
      @click="toggleDropdown"
      class="flex items-center space-x-3 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      :class="{ 'bg-blue-50 text-blue-600': isOpen }"
    >
      <!-- Аватар с индикатором статуса -->
      <div class="relative">
        <!-- Аватар пользователя -->
        <Avatar
          :src="userAvatar"
          :username="authStore.userDisplayName"
          size="sm"
          :clickable="false"
          :show-zoom-icon="false"
        />
        <!-- Индикатор онлайн статуса -->
        <div
          class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full"
        ></div>
      </div>

      <!-- Информация пользователя -->
      <div class="text-left hidden sm:block">
        <div class="text-sm font-medium text-gray-900 truncate max-w-32">
          {{ authStore.userDisplayName }}
        </div>
        <div class="text-xs text-gray-500 flex items-center">
          <span class="w-2 h-2 bg-green-400 rounded-full mr-1.5"></span>
          {{ getRoleText(authStore.user?.role) }}
        </div>
      </div>

      <!-- Иконка стрелки с анимацией -->
      <svg
        class="w-4 h-4 text-gray-400 transition-all duration-200"
        :class="{ 'text-blue-600 rotate-180': isOpen }"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fill-rule="evenodd"
          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <!-- Выпадающее меню с анимацией -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute right-0 mt-3 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 backdrop-blur-sm"
        style="
          box-shadow:
            0 20px 25px -5px rgba(0, 0, 0, 0.1),
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
        "
      >
        <!-- Заголовок профиля -->
        <div class="px-4 py-3 border-b border-gray-100">
          <div class="flex items-center space-x-3">
            <!-- Аватар в заголовке -->
            <div class="relative">
              <Avatar
                :src="userAvatar"
                :username="authStore.userDisplayName"
                size="md"
                :clickable="false"
                :show-zoom-icon="false"
              />
              <!-- Кнопка установки аватара -->
              <button
                v-if="userPhoto3x4 && !userAvatar"
                @click="setPhotoAsAvatar"
                class="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full p-1 hover:bg-blue-700 transition-colors"
                title="Установить фото как аватар"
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
            <div class="flex-1 min-w-0">
              <div class="text-sm font-semibold text-gray-900 truncate">
                {{ authStore.userDisplayName }}
              </div>
              <div class="text-xs text-gray-500 flex items-center">
                <span class="w-2 h-2 bg-green-400 rounded-full mr-1.5"></span>
                {{ getRoleText(authStore.user?.role) }}
              </div>
              <div class="text-xs text-gray-400 mt-0.5">
                {{ authStore.user?.email }}
              </div>
            </div>
          </div>
        </div>

        <!-- Основные действия -->
        <div class="py-2">
          <!-- Профиль -->
          <router-link
            to="/profile"
            @click="closeDropdown"
            class="group flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-gray-500 group-hover:text-blue-600"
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
            </div>
            <div class="flex-1">
              <div class="font-medium">Профиль</div>
              <div class="text-xs text-gray-500">Управление аккаунтом</div>
            </div>
            <svg
              class="w-4 h-4 text-gray-400 group-hover:text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </router-link>

          <!-- Панель управления для студентов -->
          <router-link
            v-if="authStore.user?.role === 'student'"
            to="/student/dashboard"
            @click="closeDropdown"
            class="group flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-gray-500 group-hover:text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </div>
            <div class="flex-1">
              <div class="font-medium">Панель управления</div>
              <div class="text-xs text-gray-500">Личный кабинет студента</div>
            </div>
            <svg
              class="w-4 h-4 text-gray-400 group-hover:text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </router-link>

          <!-- Панель управления для администраторов -->
          <router-link
            v-if="authStore.user?.role === 'admin' || authStore.user?.role === 'super_admin'"
            to="/admin/dashboard"
            @click="closeDropdown"
            class="group flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-gray-500 group-hover:text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </div>
            <div class="flex-1">
              <div class="font-medium">Панель управления</div>
              <div class="text-xs text-gray-500">Административная панель</div>
            </div>
            <svg
              class="w-4 h-4 text-gray-400 group-hover:text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </router-link>

          <!-- Настройки -->
          <!-- <button
            @click="openSettings"
            class="group flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-gray-500 group-hover:text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div class="flex-1 text-left">
              <div class="font-medium">Настройки</div>
              <div class="text-xs text-gray-500">Предпочтения системы</div>
            </div>
            <svg
              class="w-4 h-4 text-gray-400 group-hover:text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button> -->
        </div>

        <!-- Разделитель -->
        <div class="border-t border-gray-100 my-2"></div>

        <!-- Дополнительные действия -->
        <div class="py-2">
          <!-- Помощь -->
          <!-- <button
            @click="openHelp"
            class="group flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-gray-500 group-hover:text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="flex-1 text-left">
              <div class="font-medium">Помощь</div>
              <div class="text-xs text-gray-500">Документация и поддержка</div>
            </div>
          </button> -->

          <!-- О системе -->
          <!-- <button
            @click="openAbout"
            class="group flex items-center w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-gray-100 group-hover:bg-blue-100 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-gray-500 group-hover:text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="flex-1 text-left">
              <div class="font-medium">О системе</div>
              <div class="text-xs text-gray-500">Версия и информация</div>
            </div>
          </button> -->
        </div>

        <!-- Разделитель -->
        <!-- <div class="border-t border-gray-100 my-2"></div> -->

        <!-- Выход -->
        <div class="py-2">
          <button
            @click="requestLogout"
            class="group flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-all duration-150"
          >
            <div
              class="flex items-center justify-center w-8 h-8 mr-3 rounded-lg bg-red-100 group-hover:bg-red-200 transition-colors duration-150"
            >
              <svg
                class="w-4 h-4 text-red-500 group-hover:text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </div>
            <div class="flex-1 text-left">
              <div class="font-medium">Выйти</div>
              <div class="text-xs text-red-500">Завершить сессию</div>
            </div>
          </button>
        </div>
      </div>
    </Transition>

    <!-- Модальное окно подтверждения выхода -->
    <LogoutConfirmModal
      :is-open="showConfirmModal"
      @confirm="confirmLogout"
      @cancel="cancelLogout"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/modules/auth.js'
import { useLogout } from '@/composables/useLogout.js'
import { useNotificationStore } from '@/stores/modules/notifications.js'
import { profileAPI } from '@/services/api.js'
import LogoutConfirmModal from '@/components/common/LogoutConfirmModal.vue'
import Avatar from '@/components/common/Avatar.vue'
import { getAvatarFromUser } from '@/utils/fileUtils'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const { showConfirmModal, requestLogout, confirmLogout, cancelLogout } = useLogout()

const isOpen = ref(false)
const dropdownRef = ref(null)
const userFiles = ref([])

// Вычисляемые свойства для аватара
const userAvatar = computed(() => {
  return getAvatarFromUser(authStore.user, userFiles.value)
})

const userPhoto3x4 = computed(() => {
  return (
    userFiles.value?.find((file) => file.fileType === 'photo_3x4' && file.status === 'active') ||
    null
  )
})

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const closeDropdown = () => {
  isOpen.value = false
}

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isOpen.value = false
  }
}

const handleEscapeKey = (event) => {
  if (event.key === 'Escape' && isOpen.value) {
    isOpen.value = false
  }
}

// Загрузка файлов пользователя
const loadUserFiles = async () => {
  try {
    console.log('🔄 UserProfileDropdown: Загружаем файлы пользователя...')
    const response = await profileAPI.getUserFiles()

    const files = response.data?.files || response.files || []
    console.log('📁 UserProfileDropdown: Полученные файлы:', files)

    // Фильтруем только активные файлы нужных типов
    userFiles.value = files.filter((file) => {
      const isActive = file.status === 'active'
      const isCorrectType = ['passport', 'photo_3x4'].includes(file.fileType)
      return isActive && isCorrectType
    })

    console.log('✨ UserProfileDropdown: Отфильтрованные файлы:', userFiles.value)
  } catch (error) {
    console.error('❌ UserProfileDropdown: Ошибка загрузки файлов:', error)
    userFiles.value = []
  }
}

// Установка фото как аватара
const setPhotoAsAvatar = async () => {
  if (!userPhoto3x4.value) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Фото 3x4 не найдено',
    })
    return
  }

  try {
    console.log('🖼️ UserProfileDropdown: Устанавливаем аватар:', userPhoto3x4.value.originalName)

    await profileAPI.setFileAsAvatar(userPhoto3x4.value.id)

    // Обновляем данные пользователя в auth store
    await authStore.loadUser()

    // Перезагружаем файлы
    await loadUserFiles()

    notificationStore.addNotification({
      type: 'success',
      title: 'Успешно',
      message: 'Фото профиля успешно обновлено',
    })

    closeDropdown()
  } catch (error) {
    console.error('❌ UserProfileDropdown: Ошибка установки аватара:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось установить фото как аватар',
    })
  }
}

// Обработка ошибки загрузки аватара
const handleAvatarError = (event) => {
  console.log('❌ UserProfileDropdown: Ошибка загрузки аватара, скрываем изображение')
  event.target.style.display = 'none'
}

// Дополнительные функции
const openSettings = () => {
  closeDropdown()
  notificationStore.addNotification({
    type: 'info',
    title: 'Настройки',
    message: 'Функция настроек будет доступна в следующем обновлении',
  })
}

const openHelp = () => {
  closeDropdown()
  notificationStore.addNotification({
    type: 'info',
    title: 'Помощь',
    message: 'Документация и поддержка будут доступны в ближайшее время',
  })
}

const openAbout = () => {
  closeDropdown()
  notificationStore.addNotification({
    type: 'info',
    title: 'О системе',
    message:
      'Система управления общежитиями Филиала РГУ нефти и газа (НИУ) имени И.М. Губкина v1.0.0',
  })
}

onMounted(async () => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleEscapeKey)

  // Загружаем файлы пользователя при монтировании компонента
  await loadUserFiles()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleEscapeKey)
})

const getRoleText = (role) => {
  const roleTexts = {
    student: 'Студент',
    admin: 'Администратор',
    super_admin: 'Супер-администратор',
  }
  return roleTexts[role] || ''
}
</script>

<style scoped>
/* Дополнительные стили для улучшения анимаций */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Кастомная анимация для стрелки */
.rotate-180 {
  transform: rotate(180deg);
}

/* Улучшенные тени */
.shadow-2xl {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Эффект размытия фона */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}
</style>
