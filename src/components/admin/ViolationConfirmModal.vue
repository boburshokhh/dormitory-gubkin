<template>
  <div v-if="show" class="fixed inset-0 z-[9999] overflow-y-auto" role="dialog" aria-modal="true">
    <div class="fixed inset-0 bg-black/30 backdrop-blur-sm" @click="$emit('close')"></div>
    <div class="flex items-center justify-center min-h-screen p-4">
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-md border border-gray-100">
        <div class="px-5 py-4 border-b">
          <h3 class="text-lg font-semibold text-gray-900">
            Подтверждение: отметить как нарушителя
          </h3>
        </div>
        <div class="p-5 space-y-4">
          <div class="flex items-start gap-3">
            <div class="flex-shrink-0">
              <svg class="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fill-rule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clip-rule="evenodd"
                />
              </svg>
            </div>
            <div class="text-sm text-gray-700 leading-5">
              Укажите краткую причину. Действие будет зафиксировано в журнале.
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Причина (обязательно)</label
            >
            <textarea
              v-model="localReason"
              rows="3"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Кратко опишите причину"
            ></textarea>
            <p v-if="reasonError" class="text-xs text-red-600 mt-1">{{ reasonError }}</p>
          </div>
          <label class="inline-flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              v-model="localNotify"
              class="rounded border-gray-300 text-red-600 focus:ring-red-500"
            />
            Оповестить по e-mail
          </label>
        </div>
        <div class="px-5 py-4 border-t flex gap-2 justify-end">
          <button
            @click="$emit('close')"
            :disabled="loading"
            class="px-4 py-2 rounded-lg border text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Отмена
          </button>
          <button
            @click="handleConfirm"
            :disabled="loading"
            class="px-4 py-2 rounded-lg text-sm text-white bg-red-600 hover:bg-red-700 disabled:opacity-50"
          >
            {{ loading ? 'Сохраняем...' : 'Отметить' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  defaultNotify: { type: Boolean, default: false },
})

const emit = defineEmits(['close', 'confirm'])

const localReason = ref('')
const localNotify = ref(props.defaultNotify)
const reasonError = ref('')

watch(
  () => props.show,
  (v) => {
    if (v) {
      localReason.value = ''
      localNotify.value = props.defaultNotify
      reasonError.value = ''
    }
  },
)

const handleConfirm = () => {
  if (!localReason.value || localReason.value.trim().length < 2) {
    reasonError.value = 'Укажите причину'
    return
  }
  emit('confirm', { reason: localReason.value.trim(), notifyEmail: !!localNotify.value })
}
</script>
