<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/counter.js'
import SvgIcon from '@/components/ui/SvgIcon.vue'

// Импорт SVG иконок
import homeIcon from '@/assets/svg/undraw_coming-home_jmbc.svg'
import chefIcon from '@/assets/svg/undraw_chef_yoa7.svg'
import bookIcon from '@/assets/svg/undraw_book-lover_m9n3.svg'
import athleteIcon from '@/assets/svg/undraw_athletes-training_koqa.svg'
import securityIcon from '@/assets/svg/undraw_security-on_btwg.svg'
import broadcastIcon from '@/assets/svg/undraw_broadcast_gyxl.svg'

const authStore = useAuthStore()
const featuresSection = ref(null)
const currentImageIndex = ref(0)

// Изображения общежития с голубыми оттенками
const dormitoryImages = ref([
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0020.webp',
    alt: 'Помещение для отдыха и чтения',
    title: 'Зона отдыха',
    description:
      'Уютное пространство для чтения, просмотра картинок и приятного времяпрепровождения.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0021.webp',
    alt: 'Коридор общежития',
    title: 'Коридор общежития',
    description: 'Просторный коридор, соединяющий комнаты и общие зоны нашего студенческого дома.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0025.webp',
    alt: 'Вход на территорию общежития',
    title: 'Главный вход',
    description: 'Основной вход на территорию студенческого общежития.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0029.webp',
    alt: 'Вход во второе общежитие',
    title: 'Вход во второе общежитие',
    description: 'Парадный вход во второе здание общежития.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0031.webp',
    alt: 'Стол для настольного тенниса',
    title: 'Настольный теннис',
    description: 'Зона с теннисными столами на первом этаже второго общежития.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0032.webp',
    alt: 'Библиотека общежития',
    title: 'Библиотека',
    description: 'Тихое место с книгами и рабочими местами для студентов.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0034%20(1).webp',
    alt: 'Стадион общежития',
    title: 'Стадион',
    description: 'Открытая спортивная площадка для игр и матчей.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0036.webp',
    alt: 'Спортивный зал',
    title: 'Спортзал',
    description: 'Тренажёры и спортивный инвентарь для занятий физкультурой.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0049.webp',
    alt: 'Компьютерный класс',
    title: 'Компьютерные комнаты',
    description: 'Современные компьютеры и оборудование для учебы и работы.',
  },
  {
    url: 'https://files.dormitory.gubkin.uz/upload/slider-photos/IMG_0051.webp',
    alt: 'Музыкальная комната',
    title: 'Музыкальная комната',
    description: 'Пространство с музыкальными инструментами для репетиций и творчества.',
  },
])

// Информация о филиале РГУ нефти и газа им. И.М. Губкина
const universityInfo = ref({
  name: 'Филиал РГУ нефти и газа (НИУ) имени И.М. Губкина в городе Ташкенте',
  address: '100125, Ташкент, Мирзо-Улугбекский район, ул. Дурмон Йули, 34',
  phone: '+998 71 262-70-91',
  email: 'info@gubkin.uz',
  established: '2007',
  students: '2000+',
  departments: 12,
  faculty: '150+',
})

// Статистика общежития
const stats = ref({
  dormitories: 2,
  totalRooms: 567, // 128 + 439
  totalCapacity: 460, // 220 + 240
  totalArea: 18064, // 5866 + 12198
  floors: 11, // 4 + 7
  amenities: 6,
})

// Особенности общежития
const dormitoryFeatures = ref([
  {
    icon: homeIcon,
    title: 'Комфортабельные комнаты',
    description: 'Стандартные двухместные жилые комнаты с современной мебелью',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    icon: chefIcon,
    title: 'Кухни на этажах',
    description: 'Кухни на каждом этаже с холодильниками и стиральными машинами',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    icon: bookIcon,
    title: 'Учебные зоны',
    description: 'Тихие комнаты для занятий и соблюдение режима дня',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    icon: athleteIcon,
    title: 'Спортивные объекты',
    description: 'Спорткомплекс на территории филиала для активного отдыха',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
  {
    icon: securityIcon,
    title: 'Безопасность',
    description: 'Контрольно-пропускной режим и соблюдение правил внутреннего распорядка',
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
  },
  {
    icon: broadcastIcon,
    title: 'Санитарные удобства',
    description: 'Санузлы и ванные комнаты на каждом этаже',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
  },
])

// Кафедры университета
const departments = ref([
  'Бурение нефтяных и газовых скважин',
  'Разработка нефтяных, газовых и газоконденсатных месторождений',
  'Технологии геологической и геофизической разведки',
  'Проектирование, строительство и эксплуатация систем трубопроводного транспорта',
  'Экономика нефти и газа',
  'Математика и информатика',
  'Физика, электроника и электротехника',
  'Общая химия, химия нефти и газа',
  'Общепрофессиональные дисциплины',
  'Иностранные языки',
  'Социально-гуманитарные дисциплины',
  'Физическое воспитание и спорт',
])

let autoSlideInterval = null

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % dormitoryImages.value.length
}

const previousImage = () => {
  currentImageIndex.value =
    currentImageIndex.value === 0 ? dormitoryImages.value.length - 1 : currentImageIndex.value - 1
}

const scrollToFeatures = () => {
  this.$router.push('/dormitory-info')
  // featuresSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const startAutoSlide = () => {
  autoSlideInterval = setInterval(nextImage, 5000)
}

const stopAutoSlide = () => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval)
    autoSlideInterval = null
  }
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  stopAutoSlide()
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <!-- Hero Section с каруселью изображений -->
    <!-- <img src="../assets/svg/undraw_athletes-training_koqa.svg" alt="" /> -->
    <div class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Фоновая карусель изображений -->
      <div class="absolute inset-0 z-0">
        <div class="relative w-full h-full">
          <div
            v-for="(image, index) in dormitoryImages"
            :key="index"
            class="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            :class="{
              'opacity-100': currentImageIndex === index,
              'opacity-0': currentImageIndex !== index,
            }"
          >
            <img :src="image.url" :alt="image.alt" class="w-full h-full object-cover" />
            <div
              class="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"
            ></div>
          </div>
        </div>

        <!-- Индикаторы карусели -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
          <button
            v-for="(image, index) in dormitoryImages"
            :key="index"
            @click="currentImageIndex = index"
            class="w-3 h-3 rounded-full transition-all duration-300"
            :class="
              currentImageIndex === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
            "
          ></button>
        </div>
      </div>

      <!-- Контент Hero секции -->
      <div class="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div class="mb-8">
          <div
            class="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-6"
          >
            <div class="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span class="text-white font-medium text-sm"
              >Филиал РГУ нефти и газа (НИУ) имени И.М. Губкина в городе Ташкенте</span
            >
          </div>
        </div>

        <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          <span class="block text-gray-200">ДОМ</span>
          <span class="block bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            ПРОЖИВАНИЯ СТУДЕНТОВ
          </span>
        </h1>

        <p class="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-4xl mx-auto">
          Добро пожаловать в современный дом проживания студентов филиала РГУ нефти и газа (НИУ)
          имени И.М. Губкина в городе Ташкенте. Комфорт, безопасность и инновации для будущих
          специалистов нефтегазовой отрасли.
        </p>

        <div
          class="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <router-link
            v-if="!authStore.isAuthenticated"
            to="/register"
            class="group relative px-8 py-4 bg-white text-gray-800 hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <span class="relative z-10">Заполнить анкету</span>
          </router-link>

          <!-- <router-link
            v-if="authStore.isStudent"
            to="/student/dashboard"
            class="group relative px-8 py-4 bg-white text-gray-800 hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            Моя очередь
          </router-link> -->

          <router-link
            v-if="authStore.isAdmin || authStore.isSuperAdmin"
            to="/admin/dashboard"
            class="group relative px-8 py-4 bg-white text-gray-800 hover:bg-gray-100 font-semibold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            Панель управления
          </router-link>

          <button
            @click="scrollToFeatures"
            class="group flex items-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white font-semibold rounded-full transition-all duration-300"
          >
            <router-link to="/dormitory-info">Узнать больше</router-link>
            <svg
              class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>

        <!-- Информация о текущем изображении -->
        <div class="mt-16 text-center">
          <div
            class="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3"
          >
            <div class="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span class="text-white font-medium">{{
              dormitoryImages[currentImageIndex].title
            }}</span>
          </div>
          <p class="text-gray-300 text-sm mt-2 max-w-md mx-auto">
            {{ dormitoryImages[currentImageIndex].description }}
          </p>
        </div>
      </div>

      <!-- Навигационные кнопки карусели -->
      <button
        @click="previousImage"
        class="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 group"
      >
        <svg
          class="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        @click="nextImage"
        class="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 group"
      >
        <svg
          class="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>

    <!-- Особенности общежития -->
    <div class="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-6"
          >
            <div class="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span class="text-gray-700 font-medium text-sm">Наши преимущества</span>
          </div>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Особенности нашего дома проживания студентов
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto">
            Все необходимое для комфортной жизни и успешной учебы
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in dormitoryFeatures"
            :key="index"
            class="group feature-card relative overflow-hidden bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
          >
            <!-- Градиентный фон -->
            <div
              class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500"
              :class="feature.color"
            ></div>

            <!-- Иконка -->
            <div class="relative p-8">
              <div
                class="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110"
                :class="feature.bgColor"
              >
                <SvgIcon :src="feature.icon" :alt="feature.title" class="w-12 h-12" />
              </div>

              <h3
                class="text-xl font-bold text-gray-800 mb-4 text-center group-hover:text-gray-700 transition-colors duration-300"
              >
                {{ feature.title }}
              </h3>

              <p class="text-gray-600 leading-relaxed text-center text-sm">
                {{ feature.description }}
              </p>
            </div>

            <!-- Декоративная линия -->
            <div
              class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r transition-all duration-300 group-hover:scale-x-110"
              :class="feature.color"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Система электронной очереди -->
    <div class="py-20 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-6"
          >
            <div class="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            <span class="text-gray-700 font-medium text-sm">Электронная очередь</span>
          </div>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Система электронной очереди
          </h2>
          <p class="text-xl text-gray-600 max-w-4xl mx-auto">
            Простой и прозрачный процесс заселения в общежитие
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <!-- Анкета -->
          <div class="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
              <div
                class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Анкета</h3>
              <p class="text-gray-600 text-sm">
                Заполните анкету, чтобы встать в очередь на заселение.
              </p>
            </div>
            <router-link
              v-if="!authStore.isAuthenticated"
              to="/register"
              class="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-full hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Заполнить анкету
            </router-link>
            <router-link
              v-else-if="authStore.isStudent"
              to="/student/dashboard"
              class="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-full hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Моя анкета
            </router-link>
          </div>

          <!-- Очередь -->
          <div class="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
              <div
                class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Очередь на размещение</h3>
              <p class="text-gray-600 text-sm">
                Актуальная очередь. Чем раньше вы подали заявку — тем выше ваша позиция.
              </p>
            </div>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between items-center">
                <span class="text-gray-600">Номер в очереди</span>
                <span class="font-semibold text-gray-800">Автоматически</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-600">ФИО</span>
                <span class="font-semibold text-gray-800">Ваши данные</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-600">Дата подачи</span>
                <span class="font-semibold text-gray-800">Автоматически</span>
              </div>
            </div>
          </div>

          <!-- Заселение -->
          <div class="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
              <div
                class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Список заселённых</h3>
              <p class="text-gray-600 text-sm">
                Здесь отображаются студенты, которые уже получили место в общежитии.
              </p>
            </div>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between items-center">
                <span class="text-gray-600">ФИО</span>
                <span class="font-semibold text-gray-800">Заселённые</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-600">Дата заселения</span>
                <span class="font-semibold text-gray-800">Автоматически</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-600">Общежитие/комната</span>
                <span class="font-semibold text-gray-800">Назначено</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Как это работает -->
        <div class="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
          <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">Как это работает?</h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="text-center">
              <div
                class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                1
              </div>
              <h4 class="font-semibold text-gray-800 mb-2">Заполните анкету</h4>
              <p class="text-sm text-gray-600">Укажите все необходимые данные в онлайн-форме</p>
            </div>
            <div class="text-center">
              <div
                class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                2
              </div>
              <h4 class="font-semibold text-gray-800 mb-2">Получите номер в очереди</h4>
              <p class="text-sm text-gray-600">
                После отправки анкеты система автоматически поставит вас в список
              </p>
            </div>
            <div class="text-center">
              <div
                class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                3
              </div>
              <h4 class="font-semibold text-gray-800 mb-2">Следите за продвижением</h4>
              <p class="text-sm text-gray-600">Вы всегда можете видеть своё место в очереди</p>
            </div>
            <div class="text-center">
              <div
                class="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                4
              </div>
              <h4 class="font-semibold text-gray-800 mb-2">Размещение в общежитие</h4>
              <p class="text-sm text-gray-600">
                После предоставления места ваша фамилия будет перенесена в список заселённых
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Дополнительные преимущества -->
    <div class="py-16 bg-white">
      <div class="max-w-6xl mx-auto px-6">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Почему выбирают наш дом проживания студентов?
          </h3>
          <p class="text-lg text-gray-600">
            Современные условия проживания для успешной учебы в доме проживания студентов
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="text-center p-6">
            <div
              class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center"
            >
              <span class="text-white text-2xl font-bold">2</span>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">Общежития</h4>
            <p class="text-sm text-gray-600">ДПС №1 и ДПС №2</p>
          </div>

          <div class="text-center p-6">
            <div
              class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center"
            >
              <span class="text-white text-2xl font-bold">450</span>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">Мест</h4>
            <p class="text-sm text-gray-600">Для студентов всех курсов</p>
          </div>

          <div class="text-center p-6">
            <div
              class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <span class="text-white text-2xl font-bold">567</span>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">Комнат</h4>
            <p class="text-sm text-gray-600">Стандартные двухместные</p>
          </div>

          <div class="text-center p-6">
            <div
              class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center"
            >
              <span class="text-white text-2xl font-bold">18064</span>
            </div>
            <h4 class="font-semibold text-gray-800 mb-2">м² площадь</h4>
            <p class="text-sm text-gray-600">Общая площадь двух ДПС</p>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="relative py-24 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-900 to-black"></div>
      <div class="absolute inset-0 bg-black/10"></div>

      <div class="relative z-10 max-w-4xl mx-auto text-center px-6">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
          Готовы стать частью нашего университета?
        </h2>
        <p class="text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
          Присоединяйтесь к тысячам студентов, которые уже выбрали качественное образование и
          комфортное проживание в доме проживания студентов филиала РГУ нефти и газа (НИУ) имени
          И.М. Губкина в городе Ташкенте.
        </p>

        <div
          class="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <router-link
            v-if="!authStore.isAuthenticated"
            to="/register"
            class="group relative px-10 py-4 bg-white text-gray-800 hover:text-gray-700 font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            Встать в очередь сейчас
          </router-link>

          <router-link
            v-if="!authStore.isAuthenticated"
            to="/login"
            class="px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-gray-800 font-bold rounded-full transition-all duration-300"
          >
            Войти в систему
          </router-link>
        </div>

        <div class="mt-12 text-center">
          <div
            class="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3"
          >
            <div class="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span class="text-white font-medium">Официальный сайт: gubkin.uz</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Дополнительные анимации */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

/* Кастомный скроллбар для списка кафедр */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #6b7280;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #4b5563;
}

/* Анимации для карточек */
@keyframes cardFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.group:hover {
  animation: cardFloat 2s ease-in-out infinite;
}

/* Отключаем анимацию для иконок внутри карточек */
.group:hover .svg-icon {
  animation: none;
}

/* Градиентные эффекты для карточек */
.group::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: 1.5rem;
  pointer-events: none;
}

.group:hover::before {
  opacity: 1;
}

/* Эффект свечения для иконок */
.group:hover img {
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
}
</style>
