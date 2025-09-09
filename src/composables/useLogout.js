import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/modules/auth.js'

export function useLogout() {
  const router = useRouter()
  const authStore = useAuthStore()
  const showConfirmModal = ref(false)

  const requestLogout = () => {
    showConfirmModal.value = true
  }

  const confirmLogout = async () => {
    try {
      await authStore.logout()
      router.push('/')
    } catch (error) {
      console.error('Ошибка при выходе:', error)
    } finally {
      showConfirmModal.value = false
    }
  }

  const cancelLogout = () => {
    showConfirmModal.value = false
  }

  return {
    showConfirmModal,
    requestLogout,
    confirmLogout,
    cancelLogout,
  }
}
