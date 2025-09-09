<template>
  <component 
    :is="is" 
    :class="buttonClasses"
    :disabled="disabled || loading"
    v-bind="$attrs"
    @click="handleClick"
  >
    <div class="flex items-center justify-center space-x-2">
      <!-- Иконка loading -->
      <svg 
        v-if="loading" 
        class="animate-spin h-4 w-4" 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      
      <!-- Иконка слева -->
      <component 
        v-if="iconLeft && !loading" 
        :is="iconLeft" 
        class="w-4 h-4" 
      />
      
      <!-- Контент кнопки -->
      <span v-if="$slots.default || text">
        <slot>{{ text }}</slot>
      </span>
      
      <!-- Иконка справа -->
      <component 
        v-if="iconRight && !loading" 
        :is="iconRight" 
        class="w-4 h-4" 
      />
    </div>
  </component>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  // Тип элемента (button, router-link, a)
  is: {
    type: String,
    default: 'button'
  },
  // Вариант стиля
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost', 'danger'].includes(value)
  },
  // Размер кнопки
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  // Текст кнопки
  text: {
    type: String
  },
  // Состояние loading
  loading: {
    type: Boolean,
    default: false
  },
  // Отключена ли кнопка
  disabled: {
    type: Boolean,
    default: false
  },
  // Полная ширина
  fullWidth: {
    type: Boolean,
    default: false
  },
  // Скругленные углы
  rounded: {
    type: String,
    default: 'lg',
    validator: (value) => ['none', 'sm', 'md', 'lg', 'full'].includes(value)
  },
  // Иконка слева
  iconLeft: {
    type: [String, Object]
  },
  // Иконка справа
  iconRight: {
    type: [String, Object]
  }
});

const emit = defineEmits(['click']);

const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};

const buttonClasses = computed(() => {
  const classes = ['inline-flex', 'items-center', 'justify-center', 'font-medium', 'transition-all', 'duration-200', 'focus:outline-none', 'focus:ring-2', 'focus:ring-offset-2'];

  // Размеры
  const sizeClasses = {
    sm: ['px-3', 'py-1.5', 'text-sm'],
    md: ['px-4', 'py-2', 'text-sm'],
    lg: ['px-6', 'py-3', 'text-base'],
    xl: ['px-8', 'py-4', 'text-lg']
  };
  classes.push(...sizeClasses[props.size]);

  // Скругление
  const roundedClasses = {
    none: [],
    sm: ['rounded-sm'],
    md: ['rounded-md'],
    lg: ['rounded-lg'],
    full: ['rounded-full']
  };
  classes.push(...roundedClasses[props.rounded]);

  // Варианты стилей
  const variantClasses = {
    primary: [
      'bg-gradient-to-r', 'from-blue-600', 'to-purple-600',
      'hover:from-blue-700', 'hover:to-purple-700',
      'text-white', 'shadow-md', 'hover:shadow-lg',
      'focus:ring-blue-500', 'transform', 'hover:scale-105'
    ],
    secondary: [
      'bg-gray-100', 'hover:bg-gray-200',
      'text-gray-900', 'border', 'border-gray-300',
      'focus:ring-gray-500'
    ],
    outline: [
      'border-2', 'border-blue-600', 'text-blue-600',
      'hover:bg-blue-600', 'hover:text-white',
      'focus:ring-blue-500'
    ],
    ghost: [
      'text-gray-700', 'hover:bg-gray-100',
      'focus:ring-gray-500'
    ],
    danger: [
      'bg-red-600', 'hover:bg-red-700',
      'text-white', 'shadow-md', 'hover:shadow-lg',
      'focus:ring-red-500'
    ]
  };
  classes.push(...variantClasses[props.variant]);

  // Полная ширина
  if (props.fullWidth) {
    classes.push('w-full');
  }

  // Отключенное состояние
  if (props.disabled || props.loading) {
    classes.push('opacity-50', 'cursor-not-allowed');
  }

  return classes;
});
</script> 