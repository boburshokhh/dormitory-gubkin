<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full text-center">
      <div class="mb-8">
        <h1 class="text-9xl font-bold text-blue-600">404</h1>
        <h2 class="mt-4 text-3xl font-bold text-gray-900">Страница не найдена</h2>
        <p class="mt-2 text-lg text-gray-600">
          Извините, запрашиваемая страница не существует.
        </p>
      </div>
      
      <div class="space-y-4">
        <router-link 
          to="/"
          class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
        >
          Вернуться на главную
        </router-link>
        
        <div>
          <button 
            @click="$router.go(-1)"
            class="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Назад
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 404 страница
</script> 