<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="cancel"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md transition-all duration-300 transform border border-white/20"
      >
        <div class="p-4 sm:p-6">
          <div class="flex items-center justify-center mb-4">
            <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <svg
                class="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
          </div>

          <h3 class="text-lg font-semibold text-gray-900 text-center mb-2">Подтверждение выхода</h3>

          <p class="text-gray-600 text-center mb-6">Вы хотите выйти из аккаунта?</p>

          <div class="flex space-x-3">
            <button
              @click="cancel"
              class="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 font-medium"
            >
              Нет
            </button>
            <button
              @click="confirm"
              class="flex-1 px-4 py-2 text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200 font-medium"
            >
              Да
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['confirm', 'cancel'])

const confirm = () => {
  emit('confirm')
}

const cancel = () => {
  emit('cancel')
}
</script>
