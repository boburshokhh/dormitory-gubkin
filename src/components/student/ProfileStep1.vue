<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Персональные данные</h2>
      <p class="text-gray-600">Заполните основную информацию о себе</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Фамилия -->
      <div>
        <label for="last_name" class="block text-sm font-medium text-gray-700 mb-2">
          Фамилия *
        </label>
        <input
          id="last_name"
          v-model="formData.last_name"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.last_name }"
          placeholder="Введите фамилию"
          required
        />
        <p v-if="errors.last_name" class="mt-1 text-sm text-red-600">
          {{ errors.last_name }}
        </p>
      </div>

      <!-- Имя -->
      <div>
        <label for="first_name" class="block text-sm font-medium text-gray-700 mb-2"> Имя * </label>
        <input
          id="first_name"
          v-model="formData.first_name"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.first_name }"
          placeholder="Введите имя"
          required
        />
        <p v-if="errors.first_name" class="mt-1 text-sm text-red-600">
          {{ errors.first_name }}
        </p>
      </div>

      <!-- Отчество -->
      <div class="md:col-span-2">
        <label for="middle_name" class="block text-sm font-medium text-gray-700 mb-2">
          Отчество *
        </label>
        <input
          id="middle_name"
          v-model="formData.middle_name"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.middle_name }"
          placeholder="Введите отчество"
          required
        />
        <p v-if="errors.middle_name" class="mt-1 text-sm text-red-600">
          {{ errors.middle_name }}
        </p>
      </div>

      <!-- Дата рождения -->
      <div>
        <label for="birth_date" class="block text-sm font-medium text-gray-700 mb-2">
          Дата рождения *
        </label>
        <input
          id="birth_date"
          v-model="formData.birth_date"
          type="date"
          :min="minBirthDate"
          :max="maxBirthDate"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.birth_date }"
          required
        />
        <p v-if="errors.birth_date" class="mt-1 text-sm text-red-600">
          {{ errors.birth_date }}
        </p>
      </div>

      <!-- Пол -->
      <div>
        <label for="gender" class="block text-sm font-medium text-gray-700 mb-2"> Пол * </label>
        <select
          id="gender"
          v-model="formData.gender"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.gender }"
          required
        >
          <option value="">Выберите пол</option>
          <option value="male">Мужской</option>
          <option value="female">Женский</option>
        </select>
        <p v-if="errors.gender" class="mt-1 text-sm text-red-600">
          {{ errors.gender }}
        </p>
      </div>

      <!-- Регион -->
      <div>
        <label for="region" class="block text-sm font-medium text-gray-700 mb-2"> Регион * </label>
        <select
          id="region"
          v-model="formData.region"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.region }"
          required
        >
          <option value="">Выберите регион</option>
          <option v-for="region in regions" :key="region" :value="region">
            {{ region }}
          </option>
        </select>
        <p v-if="errors.region" class="mt-1 text-sm text-red-600">
          {{ errors.region }}
        </p>
      </div>

      <!-- Адрес -->
      <div>
        <label for="address" class="block text-sm font-medium text-gray-700 mb-2">
          Адрес проживания *
        </label>
        <input
          id="address"
          v-model="formData.address"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.address }"
          placeholder="Укажите полный адрес"
          required
        />
        <p v-if="errors.address" class="mt-1 text-sm text-red-600">
          {{ errors.address }}
        </p>
      </div>

      <!-- Телефон -->
      <div>
        <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
          Номер телефона *
        </label>
        <input
          id="phone"
          v-model="formData.phone"
          type="tel"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.phone }"
          placeholder="+998 90 123 45 67"
          required
        />
        <p v-if="errors.phone" class="mt-1 text-sm text-red-600">
          {{ errors.phone }}
        </p>
      </div>

      <!-- Телефон родителя -->
      <div>
        <label for="parent_phone" class="block text-sm font-medium text-gray-700 mb-2">
          Номер телефона родителя *
        </label>
        <input
          id="parent_phone"
          v-model="formData.parent_phone"
          type="tel"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.parent_phone }"
          placeholder="+998 90 123 45 67"
          required
        />
        <p v-if="errors.parent_phone" class="mt-1 text-sm text-red-600">
          {{ errors.parent_phone }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, reactive, watch } from 'vue'

export default {
  name: 'ProfileStep1',
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    errors: {
      type: Object,
      default: () => ({}),
    },
    loading: {
      type: Boolean,
      default: false,
    },
    regions: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['update'],
  setup(props, { emit }) {
    // Реактивные данные формы
    const formData = reactive({
      first_name: '',
      last_name: '',
      middle_name: '',
      birth_date: '',
      gender: '',
      region: '',
      address: '',
      phone: '',
      parent_phone: '',
      ...props.data,
    })

    // Ограничения дат
    const maxBirthDate = computed(() => {
      const date = new Date()
      date.setFullYear(date.getFullYear() - 16)
      return date.toLocaleDateString('en-CA')
    })

    const minBirthDate = computed(() => {
      const date = new Date()
      date.setFullYear(date.getFullYear() - 100)
      return date.toLocaleDateString('en-CA')
    })

    // Функция форматирования номера телефона
    const formatPhoneNumber = (phone) => {
      if (!phone) return ''

      // Удаляем все нецифровые символы кроме +
      let cleaned = phone.replace(/[^\d+]/g, '')

      // Если номер начинается с 998, добавляем +
      if (cleaned.startsWith('998')) {
        cleaned = '+' + cleaned
      }

      // Если номер начинается с 8, заменяем на +998
      if (cleaned.startsWith('8') && cleaned.length > 1) {
        cleaned = '+998' + cleaned.substring(1)
      }

      // Если номер начинается с 9 (без кода страны), добавляем +998
      if (cleaned.startsWith('9') && cleaned.length >= 9) {
        cleaned = '+998' + cleaned
      }

      return cleaned
    }

    // Watchers для обновления данных
    watch(
      () => props.data,
      (newData) => {
        Object.assign(formData, newData)
      },
      { deep: true, immediate: true },
    )

    // Watcher для эмита изменений
    watch(
      formData,
      (newData) => {
        emit('update', { ...newData })
      },
      { deep: true },
    )

    // Форматирование телефонных номеров в реальном времени
    watch(
      () => formData.phone,
      (newValue) => {
        if (newValue && newValue.length > 0) {
          const formatted = formatPhoneNumber(newValue)
          if (formatted !== newValue) {
            formData.phone = formatted
          }
        }
      },
    )

    watch(
      () => formData.parent_phone,
      (newValue) => {
        if (newValue && newValue.length > 0) {
          const formatted = formatPhoneNumber(newValue)
          if (formatted !== newValue) {
            formData.parent_phone = formatted
          }
        }
      },
    )

    return {
      formData,
      maxBirthDate,
      minBirthDate,
    }
  },
}
</script>

<style scoped>
/* Кастомные стили для улучшения UX */
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Анимация для ошибок */
.border-red-500 {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translateX(-2px);
  }
  20%,
  40%,
  60%,
  80% {
    transform: translateX(2px);
  }
}
</style>
