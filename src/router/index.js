import { createRouter, createWebHistory } from 'vue-router'
import { APPLICATIONS_SUBMISSION_DISABLED } from '@/config/featureFlags'
import { useAuthStore } from '@/stores/modules/auth'
import { useNotificationStore } from '@/stores/modules/notifications'

// Основные страницы
import HomeView from '@/views/HomeView.vue'
// import AboutView from '@/views/AboutView.vue'
import DormitoryInfoView from '@/views/DormitoryInfoView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

// Аутентификация
import AuthView from '@/views/auth/AuthView.vue'

// Студенческие страницы
import StudentDashboardView from '@/views/student/DashboardView.vue'
import ApplicationFormView from '@/views/student/ApplicationFormView.vue'
import RoomsView from '@/views/student/RoomsView.vue'
import ProfileFormView from '@/views/student/ProfileFormView.vue'
// Новая страница переселения
import RelocationRequestView from '@/views/student/RelocationRequestView.vue'
// Страница статуса заявки
import ApplicationStatusView from '@/views/student/ApplicationStatusView.vue'
// Страница статуса заявки на переселение
import RelocationStatusView from '@/views/student/RelocationStatusView.vue'

// Административные страницы
import AdminDashboardView from '@/views/admin/AdminDashboardView.vue'
import ApplicationsView from '@/views/admin/ApplicationsView.vue'
import ApplicationDetailView from '@/views/admin/ApplicationDetailView.vue'
import RoomsManagementView from '@/views/admin/RoomsManagementView.vue'
import StructureManagementView from '@/views/admin/StructureManagementView.vue'
import GroupsManagementView from '@/views/admin/GroupsManagementView.vue'

import FilesManagementView from '@/views/admin/FilesManagementView.vue'
import TempLinksView from '@/views/admin/TempLinksView.vue'
import DocumentsManagementView from '@/views/admin/DocumentsManagementView.vue'
// Документооборот удалён

// Профиль
import ProfileView from '@/views/ProfileView.vue'

const routes = [
  // Главная страница
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: {
      title: 'Главная',
      public: true,
    },
  },

  // Информация об общежитиях
  {
    path: '/dormitory-info',
    name: 'DormitoryInfo',
    component: DormitoryInfoView,
    meta: {
      title: 'Общежития',
      public: true,
    },
  },

  // Публичная очередь на заселение
  {
    path: '/queue',
    name: 'PublicQueue',
    component: () => import('@/views/QueueView.vue'),
    meta: {
      title: 'Электронная очередь',
      public: true,
    },
  },

  // Аутентификация и регистрация
  {
    path: '/auth',
    name: 'Auth',
    component: AuthView,
    meta: {
      title: 'Вход в систему',
      public: true,
      redirectIfAuthenticated: true,
    },
  },

  // Регистрация - Шаг 1: Ввод email/телефона
  {
    path: '/auth/register',
    name: 'RegisterStep1',
    component: () => import('@/views/auth/RegisterStep1View.vue'),
    meta: {
      title: 'Регистрация - Шаг 1',
      public: true,
      redirectIfAuthenticated: true,
    },
  },

  // Регистрация - Шаг 2: Подтверждение кода
  {
    path: '/auth/register/verify',
    name: 'RegisterStep2',
    component: () => import('@/views/auth/RegisterStep2View.vue'),
    meta: {
      title: 'Подтверждение кода',
      public: true,
      redirectIfAuthenticated: true,
    },
  },

  // Регистрация - Шаг 3: Создание аккаунта
  {
    path: '/auth/register/complete',
    name: 'RegisterStep3',
    component: () => import('@/views/auth/RegisterStep3View.vue'),
    meta: {
      title: 'Завершение регистрации',
      public: true,
      redirectIfAuthenticated: true,
    },
  },

  // Старые роуты аутентификации (перенаправления)
  {
    path: '/login',
    redirect: '/auth',
  },
  {
    path: '/register',
    redirect: '/auth',
  },

  // Публичная верификация документов (без авторизации)
  {
    path: '/verify/:documentId?',
    name: 'DocumentVerification',
    component: () => import('@/views/DocumentVerificationView.vue'),
    meta: {
      title: 'Верификация документа',
      public: true,
    },
  },

  // Профиль пользователя
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    meta: {
      title: 'Профиль',
      requiresAuth: true,
    },
  },

  // Демо компонента аватара

  // Завершение профиля для новых пользователей
  {
    path: '/profile/complete',
    name: 'CompleteProfile',
    component: ProfileView,
    meta: {
      title: 'Заполнение профиля',
      requiresAuth: true,
      props: { mode: 'complete' },
    },
  },

  // Студенческие роуты
  {
    path: '/student',
    meta: {
      requiresAuth: true,
      requiredRole: 'student',
    },
    children: [
      {
        path: 'dashboard',
        name: 'StudentDashboard',
        component: StudentDashboardView,
        meta: { title: 'Личный кабинет студента' },
      },
      {
        path: 'profile',
        name: 'StudentProfile',
        component: ProfileFormView,
        meta: { title: 'Заполнение профиля' },
      },
      {
        path: 'application',
        name: 'ApplicationForm',
        component: ApplicationFormView,
        meta: { title: 'Подача заявления на общежитие' },
        beforeEnter: async (to, from, next) => {
          if (APPLICATIONS_SUBMISSION_DISABLED) {
            next('/student/dashboard')
            return
          }

          // Проверяем активные заявления
          try {
            const authStore = useAuthStore()
            const notificationStore = useNotificationStore()

            if (!authStore.isAuthenticated) {
              next('/auth')
              return
            }

            const { default: apiClient } = await import('@/services/api')
            const response = await apiClient.get('/applications', {
              params: { page: 1, limit: 10 },
            })

            if (response.data.applications && response.data.applications.length > 0) {
              const sortedApplications = response.data.applications.sort(
                (a, b) => new Date(b.submissionDate) - new Date(a.submissionDate),
              )

              const latestApplication = sortedApplications[0]

              if (latestApplication.status === 'submitted') {
                notificationStore.addNotification({
                  type: 'warning',
                  title: 'Заявление на рассмотрении',
                  message:
                    'У вас уже есть заявление на рассмотрении. Дождитесь решения администрации.',
                })
                next('/student/dashboard')
                return
              }

              if (latestApplication.status === 'approved') {
                notificationStore.addNotification({
                  type: 'info',
                  title: 'Заявление одобрено',
                  message: 'Ваше заявление уже одобрено. Новая заявка не требуется.',
                })
                next('/student/dashboard')
                return
              }
            }

            next()
          } catch (error) {
            console.error('Ошибка проверки заявлений:', error)
            next()
          }
        },
      },
      {
        path: 'queue',
        name: 'Queue',
        component: () => import('@/views/QueueView.vue'),
        meta: { title: 'Электронная очередь' },
      },
      {
        path: 'rooms',
        name: 'StudentRooms',
        component: RoomsView,
        meta: { title: 'Информация о комнатах' },
      },
      {
        path: 'relocation',
        name: 'RelocationRequest',
        component: RelocationRequestView,
        meta: { title: 'Заявка на переселение' },
      },
      {
        path: 'application/:id',
        name: 'ApplicationStatus',
        component: ApplicationStatusView,
        meta: { title: 'Статус заявки на размещение' },
        props: true,
      },
      {
        path: 'relocation/:id',
        name: 'RelocationStatus',
        component: RelocationStatusView,
        meta: { title: 'Статус заявки на переселение' },
        props: true,
      },
    ],
  },

  // Административные роуты
  {
    path: '/admin',
    meta: {
      requiresAuth: true,
      requiredRole: 'admin',
    },
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: AdminDashboardView,
        meta: { title: 'Панель администратора' },
      },
      {
        path: 'applications',
        name: 'Applications',
        component: ApplicationsView,
        meta: { title: 'Заявления студентов' },
      },
      {
        path: 'applications/:id',
        name: 'ApplicationDetail',
        component: ApplicationDetailView,
        meta: { title: 'Детали заявления' },
        props: true,
      },
      {
        path: 'rooms',
        name: 'RoomsManagement',
        component: RoomsManagementView,
        meta: { title: 'Управление комнатами' },
      },
      {
        path: 'structure',
        name: 'StructureManagement',
        component: StructureManagementView,
        meta: { title: 'Управление структурой' },
      },
      {
        path: 'groups',
        name: 'GroupsManagement',
        component: GroupsManagementView,
        meta: { title: 'Управление группами' },
      },
      {
        path: 'users',
        name: 'UsersManagement',
        component: () => import('@/views/admin/UsersView.vue'),
        meta: {
          title: 'Управление пользователями',
          requiresAuth: true,
          roles: ['admin', 'super_admin'],
        },
      },
      {
        path: 'relocations',
        name: 'RelocationsManagement',
        component: () => import('@/views/admin/RelocationsManagementView.vue'),
        meta: { title: 'Заявки на переселение' },
      },
      {
        path: 'documents',
        name: 'DocumentsManagement',
        component: DocumentsManagementView,
        meta: { title: 'Документы для студентов' },
      },

      // Документооборот удалён
      {
        path: 'files',
        name: 'FilesManagement',
        component: FilesManagementView,
        meta: {
          title: 'Управление файлами',
          requiredRole: 'admin',
        },
      },
      {
        path: 'temp-links',
        name: 'TempLinks',
        component: TempLinksView,
        meta: {
          title: 'Временные ссылки',
          requiredRole: 'admin',
        },
      },
    ],
  },

  // Общий дашборд (перенаправление на роль-специфичный)
  {
    path: '/dashboard',
    name: 'Dashboard',
    beforeEnter: (to, from, next) => {
      const authStore = useAuthStore()

      if (!authStore.isAuthenticated) {
        next('/auth')
        return
      }

      const role = authStore.user?.role

      switch (role) {
        case 'super_admin':
        case 'admin':
          next('/admin/dashboard')
          break
        case 'student':
          if (!authStore.isProfileComplete) {
            next('/profile/complete')
          } else {
            next('/student/dashboard')
          }
          break
        default:
          next('/profile')
      }
    },
  },

  // 404 - страница не найдена
  // Документооборот: публичная проверка удалена
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundView,
    meta: {
      title: 'Страница не найдена',
      public: true,
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

// Глобальные навигационные хуки
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Инициализация store при первом заходе
  if (!authStore.initialized) {
    await authStore.initialize()
  }

  // Установка заголовка страницы
  document.title = to.meta.title
    ? `${to.meta.title} - Общежития Филиала РГУ нефти и газа (НИУ) имени И.М. Губкина`
    : 'Общежития Филиала РГУ нефти и газа (НИУ) имени И.М. Губкина'

  // Проверка публичных страниц
  if (to.meta.public) {
    // Перенаправление аутентифицированных пользователей с публичных страниц
    if (to.meta.redirectIfAuthenticated && authStore.isAuthenticated) {
      next('/dashboard')
      return
    }
    next()
    return
  }

  // Проверка аутентификации
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/auth')
    return
  }

  // Проверка ролей
  if (to.meta.requiredRole) {
    const userRole = authStore.user?.role
    const requiredRole = to.meta.requiredRole

    // Проверка прав доступа
    if (!authStore.canAccess(requiredRole)) {
      console.warn(`Доступ запрещён: требуется роль ${requiredRole}, у пользователя ${userRole}`)

      // Перенаправление на соответствующий дашборд
      if (userRole === 'student') {
        next('/student/dashboard')
      } else if (userRole === 'admin' || userRole === 'super_admin') {
        next('/admin/dashboard')
      } else {
        next('/profile')
      }
      return
    }
  }

  // Проверка завершённости профиля для студентов
  if (authStore.isStudent && !authStore.isProfileComplete && to.path !== '/profile/complete') {
    next('/profile/complete')
    return
  }

  next()
})

// Обработка ошибок навигации
router.onError((error) => {
  console.error('Ошибка навигации:', error)
})

export default router
