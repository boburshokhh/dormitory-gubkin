<template>
  <div
    class="lg:hidden fixed inset-0 z-40 transform transition-all duration-500 ease-in-out"
    :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
  >
    <!-- Backdrop -->
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="$emit('close')"></div>

    <!-- Меню -->
    <div
      class="absolute right-0 top-0 h-full w-72 max-w-xs bg-gradient-to-b from-white to-gray-50 shadow-2xl"
    >
      <div class="p-4 pt-16">
        <div v-if="authStore.isAuthenticated" class="mb-6 pb-4 border-b border-gray-200">
          <div class="flex items-center space-x-3">
            <!-- Аватар пользователя -->
            <div class="relative">
              <Avatar
                :src="userAvatar"
                :username="authStore.userDisplayName"
                size="md"
                :clickable="true"
                :show-zoom-icon="true"
              />
              <!-- Индикатор онлайн статуса -->
              <div
                class="absolute -bottom-1 -left-1 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 border-2 border-white rounded-full shadow-lg"
              ></div>
            </div>
            <div class="flex-1 min-w-0">
              <div class="font-semibold text-gray-900 text-base truncate">
                {{ authStore.userDisplayName }}
              </div>
              <div class="text-xs text-gray-500 truncate">
                {{ authStore.user?.firstName }} {{ authStore.user?.lastName }}
              </div>
            </div>
          </div>
        </div>

        <!-- Навигационные ссылки -->
        <nav class="space-y-2">
          <router-link
            to="/"
            @click="$emit('close')"
            class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-600 rounded-lg transition-all duration-300 font-medium group"
          >
            <div
              class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
            >
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </div>
            <div>
              <div class="font-semibold text-sm">Главная</div>
              <div class="text-xs text-gray-500">Начальная страница</div>
            </div>
          </router-link>

          <router-link
            to="/dormitory-info"
            @click="$emit('close')"
            class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-violet-50 hover:text-purple-600 rounded-lg transition-all duration-300 font-medium group"
          >
            <div
              class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
            >
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <div>
              <div class="font-semibold text-sm">Об общежитии</div>
              <div class="text-xs text-gray-500">Информация и правила</div>
            </div>
          </router-link>

          <!-- <router-link
            to="/queue"
            @click="$emit('close')"
            class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-600 rounded-lg transition-all duration-300 font-medium group"
          >
            <div
              class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
            >
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <div>
              <div class="font-semibold text-sm">Очередь</div>
              <div class="text-xs text-gray-500">Электронная очередь</div>
            </div>
          </router-link> -->

          <template v-if="authStore.isStudent">
            <router-link
              to="/student/dashboard"
              @click="$emit('close')"
              class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-600 rounded-lg transition-all duration-300 font-medium group"
            >
              <div
                class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
              >
                <svg
                  class="w-4 h-4 text-white"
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
              <div>
                <div class="font-semibold text-sm">Личный кабинет</div>
                <div class="text-xs text-gray-500">Управление заявками</div>
              </div>
            </router-link>
          </template>

          <template v-if="authStore.isAdmin || authStore.isSuperAdmin">
            <router-link
              to="/admin/dashboard"
              @click="$emit('close')"
              class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-600 rounded-lg transition-all duration-300 font-medium group"
            >
              <div
                class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
              >
                <svg
                  class="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <div class="font-semibold text-sm">Панель управления</div>
                <div class="text-xs text-gray-500">Управление системой</div>
              </div>
            </router-link>

            <router-link
              to="/admin/structure"
              @click="$emit('close')"
              class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-blue-50 hover:text-indigo-600 rounded-lg transition-all duration-300 font-medium group"
            >
              <div
                class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
              >
                <svg
                  class="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <div class="font-semibold text-sm">Структура</div>
                <div class="text-xs text-gray-500">Управление структурой</div>
              </div>
            </router-link>

            <router-link
              to="/admin/rooms"
              @click="$emit('close')"
              class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 hover:text-teal-600 rounded-lg transition-all duration-300 font-medium group"
            >
              <div
                class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
              >
                <svg
                  class="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 5a2 2 0 012-2h2a2 2 0 012 2v6H8V5z"
                  />
                </svg>
              </div>
              <div>
                <div class="font-semibold text-sm">Комнаты</div>
                <div class="text-xs text-gray-500">Распределение студентов</div>
              </div>
            </router-link>

            <router-link
              to="/admin/users"
              @click="$emit('close')"
              class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 hover:text-teal-600 rounded-lg transition-all duration-300 font-medium group"
            >
              <div
                class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
              >
                <svg
                  class="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  ></path>
                </svg>
              </div>
              <div>
                <div class="font-semibold text-sm">Пользователи</div>
                <div class="text-xs text-gray-500">Управление пользователями</div>
              </div>
            </router-link>
          </template>

          <!-- Профиль и выход (если авторизован) -->
          <template v-if="authStore.isAuthenticated">
            <div class="pt-4 mt-4 border-t border-gray-200 space-y-2">
              <router-link
                to="/profile"
                @click="$emit('close')"
                class="flex items-center px-3 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-amber-50 hover:to-yellow-50 hover:text-amber-600 rounded-lg transition-all duration-300 font-medium group"
              >
                <div
                  class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
                >
                  <svg
                    class="w-4 h-4 text-white"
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
                <div>
                  <div class="font-semibold text-sm">Профиль</div>
                  <div class="text-xs text-gray-500">Настройки аккаунта</div>
                </div>
              </router-link>

              <button
                @click="requestLogout"
                class="flex items-center w-full px-3 py-3 text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 rounded-lg transition-all duration-300 font-medium group"
              >
                <div
                  class="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200"
                >
                  <svg
                    class="w-4 h-4 text-white"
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
                <div>
                  <div class="font-semibold text-sm">Выйти</div>
                  <div class="text-xs text-gray-500">Завершить сессию</div>
                </div>
              </button>
            </div>
          </template>

          <!-- Кнопки авторизации (если не авторизован) -->
          <template v-if="!authStore.isAuthenticated">
            <div class="pt-4 mt-4 border-t border-gray-200 space-y-3">
              <router-link
                to="/auth"
                @click="$emit('close')"
                class="flex items-center justify-center px-4 py-3 border-2 border-gray-300 text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:border-gray-400 rounded-lg transition-all duration-300 font-medium group"
              >
                <svg
                  class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                <span class="font-semibold text-sm">Войти в систему</span>
              </router-link>

              <router-link
                to="/auth/register"
                @click="$emit('close')"
                class="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 group"
              >
                <svg
                  class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                <span class="font-semibold text-sm">Подать заявку</span>
              </router-link>
            </div>
          </template>
        </nav>
      </div>
    </div>

    <!-- Модальное окно подтверждения выхода -->
    <LogoutConfirmModal
      :is-open="showConfirmModal"
      @confirm="handleConfirmLogout"
      @cancel="cancelLogout"
    />
  </div>
</template>

<style scoped>
/* Дополнительные стили для мобильного меню */
.router-link-active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.router-link-active .text-gray-500 {
  color: rgba(255, 255, 255, 0.8);
}

/* Улучшенные hover эффекты */
.group:hover .group-hover\:scale-110 {
  transform: scale(1.05);
}

/* Кастомные тени */
.shadow-2xl {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Компактные стили для мобильного меню */
@media (max-width: 640px) {
  .w-72 {
    width: 18rem;
  }

  .max-w-xs {
    max-width: 20rem;
  }
}
</style>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/modules/auth.js'
import { useLogout } from '@/composables/useLogout.js'
import { useNotificationStore } from '@/stores/modules/notifications.js'
import { profileAPI } from '@/services/api.js'
import { getAvatarFromUser } from '@/utils/fileUtils'
import LogoutConfirmModal from '@/components/common/LogoutConfirmModal.vue'
import Avatar from '@/components/common/Avatar.vue'

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const { showConfirmModal, requestLogout, confirmLogout, cancelLogout } = useLogout()

const handleConfirmLogout = () => {
  confirmLogout()
  emit('close')
}

const getRoleText = (role) => {
  const roleTexts = {
    student: 'Студент',
    admin: 'Администратор',
    super_admin: 'Супер-администратор',
  }
  return roleTexts[role] || ''
}

// Аватар и управление фото
const userFiles = ref([])
const userAvatar = computed(() => {
  // Сначала пытаемся получить аватар из avatarFileName пользователя
  if (authStore.user?.avatarFileName) {
    return getAvatarFromUser(authStore.user) || ''
  }
  // Затем из файлов пользователя
  return getAvatarFromUser(authStore.user, userFiles.value) || ''
})
const userPhoto3x4 = computed(
  () => userFiles.value.find((f) => f.fileType === 'photo_3x4' && f.status === 'active') || null,
)

const loadUserFiles = async () => {
  try {
    const response = await profileAPI.getUserFiles()
    const files = response.data?.files || response.files || []
    userFiles.value = files.filter((file) => {
      const isActive = file.status === 'active'
      const isCorrectType = ['passport', 'photo_3x4'].includes(file.fileType)
      return isActive && isCorrectType
    })
  } catch {
    userFiles.value = []
  }
}

const setPhotoAsAvatar = async () => {
  if (!userPhoto3x4.value) return
  try {
    await profileAPI.setFileAsAvatar(userPhoto3x4.value.id)
    // Перезагружаем пользователя для получения обновленного avatarFileName
    await authStore.loadUser()
    await loadUserFiles()
    notificationStore.addNotification({
      type: 'success',
      title: 'Успешно',
      message: 'Фото профиля успешно установлено как аватар',
    })
  } catch (error) {
    console.error('Ошибка установки аватара:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось установить фото как аватар',
    })
  }
}

onMounted(() => {
  if (authStore.isAuthenticated) loadUserFiles()
})
</script>
