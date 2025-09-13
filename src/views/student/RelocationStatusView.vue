<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Статус заявки на переселение</h1>
      <!-- Здесь будет компонент RelocationStatusCard -->
      <RelocationStatusCard :relocation-id="id" />
    </div>
  </div>
</template>

<script setup>
import RelocationStatusCard from '@/components/student/RelocationStatusCard.vue'
import { defineProps } from 'vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})
</script>
