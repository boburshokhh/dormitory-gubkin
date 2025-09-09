<template>
  <div class="avatar-container">
    <div
      class="avatar-wrapper"
      :class="[
        `size-${size}`,
        { 'cursor-pointer': props.clickable && hasImage },
        { 'hover:scale-105': props.clickable && hasImage },
      ]"
      @click="handleClick"
    >
      <!-- Изображение аватара -->
      <div v-if="avatarUrl" class="avatar-image-container">
        <img
          :src="avatarUrl"
          :alt="alt"
          class="avatar-image"
          @error="handleImageError"
          @load="handleImageLoad"
        />

        <!-- Индикатор загрузки -->
        <div v-if="loading" class="avatar-loading">
          <div class="loading-spinner"></div>
        </div>

        <!-- Иконка увеличения -->
        <div v-if="hasImage && !loading && showZoomIcon" class="avatar-zoom-icon">
          <svg class="zoom-icon" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clip-rule="evenodd"
            />
            <path
              fill-rule="evenodd"
              d="M5 8a1 1 0 011-1h1a1 1 0 110 2H6a1 1 0 01-1-1z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
      </div>

      <!-- Инициалы пользователя -->
      <div v-else-if="username" class="avatar-initials">
        <span class="initials-text">{{ getUserInitials() }}</span>
      </div>

      <!-- Заглушка аватара -->
      <div v-else class="avatar-placeholder">
        <svg class="placeholder-icon" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>

    <!-- Скрытая ссылка для Fancybox -->
    <a
      v-if="hasImage && avatarUrl"
      :href="avatarUrl"
      :data-fancybox="fancyboxGroup"
      :data-caption="alt || 'Аватар пользователя'"
      class="fancybox-trigger"
      style="display: none"
    ></a>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { normalizeFileUrl } from '@/utils/fileUtils'
import { Fancybox } from '@fancyapps/ui'

// Импортируем стили Fancybox
import '@fancyapps/ui/dist/fancybox/fancybox.css'

// Props
const props = defineProps({
  // URL изображения или объект файла
  src: {
    type: [String, Object],
    default: null,
  },
  // Имя пользователя для генерации инициалов
  username: {
    type: String,
    default: '',
  },
  // Размер аватара (sm, md, lg, xl)
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value),
  },
  // Альтернативный текст
  alt: {
    type: String,
    default: 'Аватар',
  },
  // Показывать ли иконку увеличения
  showZoomIcon: {
    type: Boolean,
    default: true,
  },
  // Можно ли кликать на аватар
  clickable: {
    type: Boolean,
    default: true,
  },
  // Fallback для ошибок загрузки
  fallback: {
    type: String,
    default: '',
  },
  // Группа для Fancybox (для галереи)
  group: {
    type: String,
    default: 'avatars',
  },
})

// Emits
const emit = defineEmits(['click', 'error', 'load'])

// Reactive data
const loading = ref(false)
const imageError = ref(false)

// Вычисляемое свойство для URL аватара
const avatarUrl = computed(() => {
  if (!props.src) return null

  try {
    // Используем единую утилиту для нормализации URL
    const normalizedUrl = normalizeFileUrl(props.src)

    if (import.meta.env.DEV) {
      console.log('🔄 Avatar: Обработка src:', {
        original: props.src,
        normalized: normalizedUrl,
        username: props.username,
      })
    }

    return normalizedUrl
  } catch (error) {
    console.warn('❌ Avatar: Ошибка обработки src:', error)
    return props.src
  }
})

const hasImage = computed(() => {
  return !!avatarUrl.value && !imageError.value
})

// Группа для Fancybox
const fancyboxGroup = computed(() => {
  return props.group || 'avatars'
})

// Methods
const handleClick = () => {
  if (!props.clickable) return

  if (hasImage.value) {
    emit('click', props.src)
    openFancybox()
  } else {
    emit('click', null)
  }
}

const openFancybox = () => {
  if (!avatarUrl.value) return

  try {
    // Создаем конфигурацию Fancybox
    const fancyboxOptions = {
      // Основные настройки
      dragToClose: true,
      closeButton: true,
      fullscreen: true,
      keyboard: true,
      zoom: true,
      panzoom: true,

      // Настройки изображений
      Image: {
        zoom: true,
        click: 'close',
        wheel: 'slide',
        zoomFade: true,
        zoomRatio: 0.5,
        zoomScrollToImage: true,
      },

      // Настройки галереи
      Carousel: {
        infinite: false,
        center: true,
        fill: true,
        dragFree: true,
        adaptiveHeight: true,
        adaptiveWidth: true,
      },

      // Настройки тулбара
      Toolbar: {
        display: [
          { id: 'prev', position: 'center' },
          { id: 'counter', position: 'center' },
          { id: 'next', position: 'center' },
          'zoom',
          'slideshow',
          'fullscreen',
          'download',
          'thumbs',
          'close',
        ],
      },

      // Настройки слайдшоу
      Slideshow: {
        autoStart: false,
        speed: 3000,
      },

      // Настройки миниатюр
      Thumbs: {
        autoStart: false,
        axis: 'x',
      },

      // Обработчики событий
      on: {
        init: (fancybox) => {
          console.log('✅ Fancybox: Галерея инициализирована')
          emit('load', { type: 'fancybox-init', fancybox })
        },
        reveal: (fancybox, slide) => {
          console.log('✅ Fancybox: Слайд открыт', slide)
        },
        done: (fancybox, slide) => {
          console.log('✅ Fancybox: Слайд загружен', slide)
        },
        error: (fancybox, slide) => {
          console.error('❌ Fancybox: Ошибка загрузки слайда', slide)
          emit('error', { type: 'fancybox-error', slide })
        },
        close: (fancybox) => {
          console.log('✅ Fancybox: Галерея закрыта')
        },
      },
    }

    // Открываем Fancybox с изображением
    Fancybox.show(
      [
        {
          src: avatarUrl.value,
          type: 'image',
          caption: props.alt || 'Аватар пользователя',
        },
      ],
      fancyboxOptions,
    )
  } catch (error) {
    console.error('❌ Avatar: Ошибка открытия Fancybox:', error)
    emit('error', { type: 'fancybox-error', error })
  }
}

const handleImageError = (event) => {
  loading.value = false
  imageError.value = true
  console.error('❌ Avatar: Ошибка загрузки изображения:', {
    src: props.src,
    avatarUrl: avatarUrl.value,
    username: props.username,
    event: event,
  })
  emit('error', event)
}

const handleImageLoad = (event) => {
  loading.value = false
  imageError.value = false
  if (import.meta.env.DEV) {
    console.log('✅ Avatar: Изображение успешно загружено:', {
      src: props.src,
      avatarUrl: avatarUrl.value,
      username: props.username,
    })
  }
  emit('load', event)
}

// Генерация инициалов из имени пользователя
const getUserInitials = () => {
  if (!props.username) return '?'

  const names = props.username.trim().split(' ')

  if (names.length === 1) {
    return names[0].charAt(0).toUpperCase()
  }

  if (names.length >= 2) {
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase()
  }

  return '?'
}

// Lifecycle
onMounted(() => {
  if (hasImage.value) {
    loading.value = true
  }
})

// Watch for src changes
watch(
  () => props.src,
  (newSrc) => {
    if (newSrc) {
      loading.value = true
      imageError.value = false
    }
  },
  { immediate: true },
)

// Cleanup on unmount
onUnmounted(() => {
  // Fancybox автоматически очищает ресурсы при закрытии
})
</script>

<style scoped>
.avatar-container {
  position: relative;
  display: inline-block;
}

.avatar-wrapper {
  position: relative;
  border-radius: 50%;
  overflow: hidden;
  background-color: #f3f4f6;
  transition: all 0.2s ease-in-out;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.avatar-wrapper.cursor-pointer {
  cursor: pointer;
}

.avatar-wrapper.cursor-pointer:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Размеры аватара */
.avatar-wrapper.size-sm {
  width: 32px;
  height: 32px;
}

.avatar-wrapper.size-md {
  width: 48px;
  height: 48px;
}

.avatar-wrapper.size-lg {
  width: 64px;
  height: 64px;
}

.avatar-wrapper.size-xl {
  width: 96px;
  height: 96px;
}

/* Изображение аватара */
.avatar-image-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

/* Инициалы пользователя */
.avatar-initials {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.initials-text {
  font-size: 0.6em;
  line-height: 1;
  text-align: center;
}

.size-sm .initials-text {
  font-size: 0.5em;
}

.size-md .initials-text {
  font-size: 0.6em;
}

.size-lg .initials-text {
  font-size: 0.7em;
}

.size-xl .initials-text {
  font-size: 0.8em;
}

/* Заглушка аватара */
.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e5e7eb;
  color: #9ca3af;
}

.placeholder-icon {
  width: 60%;
  height: 60%;
}

/* Иконка увеличения */
.avatar-zoom-icon {
  position: absolute;
  top: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
}

.avatar-wrapper:hover .avatar-zoom-icon {
  opacity: 1;
}

.zoom-icon {
  width: 12px;
  height: 12px;
}

/* Индикатор загрузки */
.avatar-loading {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.8);
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #e5e7eb;
  border-top: 2px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Скрытая ссылка для Fancybox */
.fancybox-trigger {
  display: none !important;
}

/* Кастомные стили для Fancybox */
:deep(.fancybox__container) {
  z-index: 9999;
}

:deep(.fancybox__backdrop) {
  background-color: rgba(0, 0, 0, 0.9);
}

:deep(.fancybox__content) {
  background-color: transparent;
}

:deep(.fancybox__image) {
  border-radius: 8px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

:deep(.fancybox__toolbar) {
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 8px;
  padding: 8px;
}

:deep(.fancybox__button) {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  border-radius: 6px;
  transition: all 0.2s ease-in-out;
}

:deep(.fancybox__button:hover) {
  background-color: rgba(255, 255, 255, 0.2);
}

:deep(.fancybox__caption) {
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
}

:deep(.fancybox__counter) {
  color: white;
  font-size: 14px;
  font-weight: 500;
}

/* Адаптивность для мобильных устройств */
@media (max-width: 768px) {
  :deep(.fancybox__toolbar) {
    padding: 6px;
  }

  :deep(.fancybox__button) {
    width: 32px;
    height: 32px;
  }

  :deep(.fancybox__caption) {
    padding: 8px 12px;
    font-size: 12px;
  }
}
</style>
