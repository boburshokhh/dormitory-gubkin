<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/modules/auth.js'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppNotification from '@/components/common/AppNotification.vue'
import NotificationSystem from '@/components/common/NotificationSystem.vue'

const authStore = useAuthStore()

onMounted(() => {
  authStore.loadUserFromStorage()
})
</script>

<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Основной контент с отступом от фиксированного хедера -->
    <main class="pt-16">
      <router-view />
    </main>

    <!-- Footer -->
    <AppFooter />

    <!-- Уведомления -->
    <AppNotification />
    <NotificationSystem />
  </div>
</template>

<style>
/* Глобальные стили */
html {
  scroll-behavior: smooth;
}

/* Плавные переходы для выпадающих меню */
.group:hover .group-hover\:opacity-100 {
  transform: translateY(0);
}

/* Анимация бургер-меню */
@media (max-width: 1023px) {
  .mobile-menu-enter-active,
  .mobile-menu-leave-active {
    transition: transform 0.3s ease-in-out;
  }

  .mobile-menu-enter-from,
  .mobile-menu-leave-to {
    transform: translateX(100%);
  }
}

/* Градиентная анимация для активных ссылок */
.router-link-active {
  color: #2563eb;
}

.router-link-active span {
  width: 100%;
}
</style>
