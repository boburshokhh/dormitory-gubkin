<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Конфетти эффект -->
    <div v-if="showConfetti" class="confetti-container">
      <div v-for="i in 50" :key="i" class="confetti-piece" :style="getConfettiStyle(i)" />
    </div>

    <!-- Фон модального окна -->
    <div
      class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity duration-500"
      :class="{ 'opacity-100': isVisible, 'opacity-0': !isVisible }"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-4">
      <div
        class="relative bg-white rounded-lg shadow-xl max-w-md w-full overflow-hidden transition-all duration-500 transform"
        :class="{ 'scale-100 opacity-100': isVisible, 'scale-75 opacity-0': !isVisible }"
      >
        <!-- Градиентный заголовок -->
        <div
          class="px-6 py-8 bg-gradient-to-br from-green-400 via-green-500 to-green-600 text-center relative overflow-hidden"
        >
          <!-- Анимированные частицы на фоне -->
          <div class="absolute inset-0">
            <div
              v-for="i in 10"
              :key="`particle-${i}`"
              class="particle"
              :style="getParticleStyle(i)"
            />
          </div>

          <!-- Иконка успеха с анимацией -->
          <div class="relative z-10">
            <div
              class="mx-auto w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 success-icon"
              :class="{ 'animate-bounce-scale': isVisible }"
            >
              <i class="fas fa-check text-green-500 text-3xl"></i>
            </div>

            <h3 class="text-2xl font-bold text-white mb-2">Профиль сохранен!</h3>
          </div>
        </div>

        <!-- Контент -->
        <div class="px-6 py-6">
          <!-- Информационное сообщение -->
          <div class="text-center mb-6">
            <!-- <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div class="flex items-center justify-center mb-3">
                <i class="fas fa-graduation-cap text-green-600 text-2xl"></i>
              </div>
              <p class="text-green-800 font-medium text-sm leading-relaxed">
                Ваш профиль студента полностью заполнен и сохранен. Теперь вы можете подавать заявку
                на место в общежитии.
              </p>
            </div> -->

            <!-- Следующие шаги -->
            <!-- <div
              class="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4"
            >
              <h4 class="text-blue-800 font-semibold mb-3 flex items-center justify-center">
                <i class="fas fa-rocket mr-2 text-blue-600"></i>
                Что дальше?
              </h4>
              <div class="text-left space-y-3">
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0 shadow-md"
                  >
                    <i class="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <p class="text-blue-800 text-sm font-medium">Профиль полностью завершен</p>
                    <p class="text-blue-600 text-xs">Все документы загружены и данные сохранены</p>
                  </div>
                </div>
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0 shadow-md animate-pulse"
                  >
                    <i class="fas fa-arrow-right text-sm"></i>
                  </div>
                  <div>
                    <p class="text-blue-800 text-sm font-medium">Готов к подаче заявки!</p>
                    <p class="text-blue-600 text-xs">
                      Теперь можете подать заявку на место в общежитии
                    </p>
                  </div>
                </div>
              </div>
            </div> -->
          </div>

          <!-- Визуальное призывание к действию ИЛИ информация о существующей заявке -->
          <div v-if="loading" class="text-center p-5">
            <i class="fas fa-spinner fa-spin text-2xl text-gray-400"></i>
            <p class="text-gray-600 mt-2">Проверяем статус заявок...</p>
          </div>

          <!-- Если НЕТ активной заявки - показываем призыв к действию -->
          <div
            v-else-if="!hasActiveApplication"
            class="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-orange-200 rounded-xl p-5 mb-6 relative overflow-hidden"
          >
            <!-- Анимированный фон -->
            <div
              class="absolute inset-0 bg-gradient-to-r from-orange-100 to-yellow-100 opacity-50"
            ></div>
            <div
              class="absolute top-0 right-0 w-20 h-20 bg-orange-200 rounded-full -mr-10 -mt-10 opacity-30"
            ></div>
            <div
              class="absolute bottom-0 left-0 w-16 h-16 bg-yellow-200 rounded-full -ml-8 -mb-8 opacity-30"
            ></div>

            <div class="relative z-10">
              <div class="flex items-center justify-center mb-3">
                <div
                  class="w-12 h-12 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mr-3 shadow-lg animate-bounce"
                >
                  <i class="fas fa-building text-white text-xl"></i>
                </div>
                <div>
                  <h4 class="text-orange-800 font-bold text-lg">Готов к подаче заявки!</h4>
                  <p class="text-orange-600 text-sm">Все документы в порядке</p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-orange-700 text-sm leading-relaxed mb-3">
                  🎉 <strong>Поздравляем!</strong> Ваш профиль полностью заполнен.<br />
                  Нажмите кнопку ниже, чтобы подать заявку на общежитие.
                </p>

                <div class="flex items-center justify-center text-xs text-orange-600">
                  <i class="fas fa-clock mr-1"></i>
                  <span>Заявка подается за пару минут</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Если ЕСТЬ активная заявка - показываем информацию -->
          <div
            v-else
            class="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-5 mb-6 relative overflow-hidden"
          >
            <!-- Анимированный фон -->
            <div
              class="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 opacity-50"
            ></div>
            <div
              class="absolute top-0 right-0 w-20 h-20 bg-blue-200 rounded-full -mr-10 -mt-10 opacity-30"
            ></div>
            <div
              class="absolute bottom-0 left-0 w-16 h-16 bg-indigo-200 rounded-full -ml-8 -mb-8 opacity-30"
            ></div>

            <div class="relative z-10">
              <div class="flex items-center justify-center mb-3">
                <div
                  class="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-3 shadow-lg"
                >
                  <i
                    class="fas text-white text-xl"
                    :class="
                      activeApplicationStatus === 'approved'
                        ? 'fa-check-circle'
                        : 'fa-hourglass-half'
                    "
                  ></i>
                </div>
                <div>
                  <h4 class="text-blue-800 font-bold text-lg">
                    Заявка {{ applicationStatusText }}
                  </h4>
                  <p class="text-blue-600 text-sm">
                    {{
                      activeApplicationStatus === 'approved' ? 'Поздравляем!' : 'Ожидайте ответа'
                    }}
                  </p>
                </div>
              </div>

              <div class="text-center">
                <p class="text-blue-700 text-sm leading-relaxed mb-3">
                  <strong>У вас уже есть заявка {{ applicationStatusText }}.</strong><br />
                  {{
                    activeApplicationStatus === 'approved'
                      ? 'Ваша заявка одобрена! Скоро вы получите информацию о размещении.'
                      : 'Заявка рассматривается администрацией. Следите за статусом в личном кабинете.'
                  }}
                </p>

                <div class="flex items-center justify-center text-xs text-blue-600">
                  <i class="fas fa-info-circle mr-1"></i>
                  <span>Подача новой заявки недоступна</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Футер с кнопками -->
        <div class="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div class="space-y-3">
            <!-- Кнопка подачи заявки (только если нет активной заявки) -->
            <router-link
              v-if="!loading && !hasActiveApplication && !APPLICATIONS_SUBMISSION_DISABLED"
              to="/student/application"
              @click="$emit('close')"
              class="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center font-semibold text-lg shadow-lg hover:shadow-xl group"
            >
              <div class="flex items-center">
                <div
                  class="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 group-hover:bg-opacity-30 transition-all"
                >
                  <i class="fas fa-building text-xl"></i>
                </div>
                <div class="text-left">
                  <div class="font-bold">Подать заявку на общежитие</div>
                  <div class="text-blue-100 text-sm font-normal">Следующий шаг →</div>
                </div>
              </div>
            </router-link>

            <!-- Замена CTA, если подача отключена -->
            <div
              v-else-if="!loading && !hasActiveApplication && APPLICATIONS_SUBMISSION_DISABLED"
              class="w-full px-6 py-4 bg-gray-200 text-gray-600 rounded-lg flex items-center justify-center font-semibold text-lg cursor-not-allowed"
            >
              Подача заявлений временно недоступна
            </div>

            <!-- Кнопка перехода к заявкам (если есть активная заявка) -->
            <router-link
              v-else-if="!loading && hasActiveApplication"
              to="/student/dashboard"
              @click="$emit('close')"
              class="w-full px-6 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center font-semibold text-lg shadow-lg hover:shadow-xl group"
            >
              <div class="flex items-center">
                <div
                  class="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3 group-hover:bg-opacity-30 transition-all"
                >
                  <i class="fas fa-clipboard-list text-xl"></i>
                </div>
                <div class="text-left">
                  <div class="font-bold">Посмотреть мои заявки</div>
                  <div class="text-indigo-100 text-sm font-normal">Статус заявок →</div>
                </div>
              </div>
            </router-link>

            <!-- Кнопка во время загрузки -->
            <div
              v-else-if="loading"
              class="w-full px-6 py-4 bg-gray-300 text-gray-500 rounded-lg flex items-center justify-center font-semibold text-lg cursor-not-allowed"
            >
              <i class="fas fa-spinner fa-spin mr-2"></i>
              Проверяем заявки...
            </div>

            <!-- Вторичная кнопка -->
            <button
              @click="$emit('close')"
              class="w-full px-6 py-3 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <i class="fas fa-home mr-2"></i>
              Вернуться в кабинет
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { applicationsAPI } from '@/services/api'
import { APPLICATIONS_SUBMISSION_DISABLED } from '@/config/featureFlags'

export default {
  name: 'ProfileSuccessModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['close'],
  setup(props, { emit }) {
    const isVisible = ref(false)
    const showConfetti = ref(false)
    const hasActiveApplication = ref(false)
    const activeApplicationStatus = ref(null)
    const loading = ref(false)

    // Проверка активных заявок
    const checkActiveApplications = async () => {
      try {
        loading.value = true
        const response = await applicationsAPI.getApplications({
          page: 1,
          limit: 10,
        })

        if (response.data?.applications && response.data.applications.length > 0) {
          // Проверяем, есть ли активные заявления (submitted или approved)
          const activeApps = response.data.applications.filter(
            (app) => app.status === 'submitted' || app.status === 'approved',
          )

          if (activeApps.length > 0) {
            hasActiveApplication.value = true
            activeApplicationStatus.value = activeApps[0].status
          }
        }
      } catch (error) {
        console.error('Ошибка проверки заявлений:', error)
      } finally {
        loading.value = false
      }
    }

    // Анимация появления модального окна
    watch(
      () => props.isOpen,
      async (newValue) => {
        if (newValue) {
          // Проверяем активные заявки при открытии модального окна
          await checkActiveApplications()

          await nextTick()
          setTimeout(() => {
            isVisible.value = true
            showConfetti.value = true

            // Убираем конфетти через 3 секунды
            setTimeout(() => {
              showConfetti.value = false
            }, 3000)
          }, 10)
        } else {
          isVisible.value = false
          showConfetti.value = false
          // Сбрасываем состояние при закрытии
          hasActiveApplication.value = false
          activeApplicationStatus.value = null
        }
      },
    )

    // Генерация стилей для конфетти
    const getConfettiStyle = (index) => {
      const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffd93d', '#ff8c8c']
      const left = Math.random() * 100
      const animationDelay = Math.random() * 3
      const animationDuration = 3 + Math.random() * 2

      return {
        left: `${left}%`,
        backgroundColor: colors[index % colors.length],
        animationDelay: `${animationDelay}s`,
        animationDuration: `${animationDuration}s`,
      }
    }

    // Генерация стилей для частиц на фоне
    const getParticleStyle = (index) => {
      const size = 4 + Math.random() * 8
      const left = Math.random() * 100
      const top = Math.random() * 100
      const animationDelay = Math.random() * 2
      const animationDuration = 2 + Math.random() * 3

      return {
        left: `${left}%`,
        top: `${top}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${animationDelay}s`,
        animationDuration: `${animationDuration}s`,
      }
    }

    // Вычисляемые свойства для отображения статуса
    const applicationStatusText = computed(() => {
      if (!hasActiveApplication.value) return ''

      switch (activeApplicationStatus.value) {
        case 'submitted':
          return 'на рассмотрении'
        case 'approved':
          return 'принята'
        default:
          return 'активная'
      }
    })

    const applicationStatusColor = computed(() => {
      if (!hasActiveApplication.value) return ''

      switch (activeApplicationStatus.value) {
        case 'submitted':
          return 'text-orange-600'
        case 'approved':
          return 'text-green-600'
        default:
          return 'text-blue-600'
      }
    })

    return {
      isVisible,
      showConfetti,
      hasActiveApplication,
      activeApplicationStatus,
      applicationStatusText,
      applicationStatusColor,
      loading,
      getConfettiStyle,
      getParticleStyle,
      APPLICATIONS_SUBMISSION_DISABLED,
    }
  },
}
</script>

<style scoped>
/* Анимация для иконки успеха */
@keyframes bounce-scale {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.animate-bounce-scale {
  animation: bounce-scale 1s ease-in-out infinite;
}

.success-icon {
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

/* Конфетти анимация */
.confetti-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 60;
}

.confetti-piece {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #ff6b6b;
  animation: confetti-fall linear infinite;
}

@keyframes confetti-fall {
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

/* Частицы на фоне заголовка */
.particle {
  position: absolute;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  animation: float infinite ease-in-out;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-10px) rotate(180deg);
    opacity: 1;
  }
}

/* Анимации для кнопок */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Улучшенные стили для градиента */
.bg-gradient-to-br {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #15803d 100%);
}

/* Стили для плавного появления */
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 500ms;
}

/* Responsive стили */
@media (max-width: 640px) {
  .flex-col {
    flex-direction: column;
  }

  .sm\:flex-row {
    flex-direction: row;
  }
}
</style>
