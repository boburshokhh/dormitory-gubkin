<template>
  <div class="svg-icon-container">
    <img :src="src" :alt="alt" class="svg-icon" @error="handleError" @load="handleLoad" />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: 'Icon',
  },
  size: {
    type: String,
    default: 'w-12 h-12',
  },
})

const hasError = ref(false)

const handleError = () => {
  hasError.value = true
  console.warn(`Failed to load SVG icon: ${props.src}`)
}

const handleLoad = () => {
  console.log(`SVG icon loaded successfully: ${props.src}`)
}
</script>

<style scoped>
.svg-icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.svg-icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: all 0.3s ease;
}

.svg-icon:hover {
  transform: scale(1.05);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

/* Специальные стили для карточек */
.feature-card .svg-icon {
  transition: all 0.3s ease;
}

.feature-card:hover .svg-icon {
  transform: scale(1.1);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15));
}
</style>
