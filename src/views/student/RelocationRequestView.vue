<template>
  <div class="max-w-5xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
    <div class="py-4 sm:py-6">
      <h1 class="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Заявка на переселение</h1>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <!-- Текущая комната -->
        <div class="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
          <h2 class="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">Текущее размещение</h2>
          <div v-if="currentAccommodation" class="text-xs sm:text-sm text-gray-700 space-y-1">
            <p><span class="font-medium">Общежитие:</span> {{ currentAccommodation.dormitory?.name || '—' }}</p>
            <p><span class="font-medium">Этаж:</span> {{ currentAccommodation.floor?.number ?? '—' }}</p>
            <p><span class="font-medium">Комната:</span> {{ currentAccommodation.room?.number || '—' }}</p>
            <p><span class="font-medium">Койка:</span> {{ currentAccommodation.bedNumber ?? '—' }}</p>
          </div>
          <div v-else class="text-xs sm:text-sm text-gray-500">Нет данных о текущем размещении.</div>

          <div v-if="roommates.length" class="mt-2 sm:mt-3">
            <h3 class="text-xs sm:text-sm font-medium text-gray-900 mb-1">Соседи по комнате</h3>
            <ul class="text-xs sm:text-sm text-gray-700 list-disc pl-4 sm:pl-5 space-y-1">
              <li v-for="m in roommates" :key="m.id">
                Койка {{ m.bedNumber }} — {{ m.fullName }} ({{ m.groupName || 'без группы' }}, {{ m.course || '-' }} курс)
              </li>
            </ul>
          </div>
        </div>

        <!-- Выбор целевой комнаты -->
        <div class="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
          <h2 class="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">Желаемая комната</h2>

          <div class="space-y-3 sm:space-y-4">
            <div>
              <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Общежитие</label>
              <select v-model="selectedDormitoryId" class="w-full border rounded-lg p-2 text-xs sm:text-sm">
                <option :value="null" disabled>Выберите общежитие</option>
                <option v-for="d in dormitories" :key="d.id" :value="d.id">
                  {{ d.name }}
                </option>
              </select>
            </div>

            <div>
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-2 sm:gap-0">
                <label class="block text-xs sm:text-sm font-medium text-gray-700">Комната</label>
                <div class="flex items-center gap-2 text-xs text-gray-500">
                  <span>Статус:</span>
                  <select v-model="occupancyFilter" class="border rounded p-1 text-xs">
                    <option value="all">Все</option>
                    <option value="available">Свободные</option>
                    <option value="full">Полные</option>
                  </select>
                </div>
              </div>
              <Multiselect
                v-model="selectedRoomId"
                :options="roomOptions"
                :searchable="true"
                :disabled="!roomOptions.length"
                valueProp="id"
                label="label"
                placeholder="Выберите комнату и начните вводить номер"
                class="text-xs sm:text-sm"
              >
                <template #option="{ option }">
                  <div class="flex justify-between items-center w-full">
                    <div class="flex items-center gap-2">
                      <span
                        :class="[
                          'inline-block w-2 h-2 rounded-full',
                          option.status === 'free' ? 'bg-green-500' : option.status === 'full' ? 'bg-red-500' : 'bg-yellow-500',
                        ]"
                      ></span>
                      <span class="text-xs sm:text-sm">{{ option.label }}</span>
                    </div>
                    <span class="text-xs text-gray-600">{{ option.statusText }}</span>
                  </div>
                </template>
              </Multiselect>
            </div>

            <div>
              <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Комментарий (необязательно)</label>
              <textarea v-model="comment" rows="3" class="w-full border rounded-lg p-2 text-xs sm:text-sm" placeholder="Причина переселения"></textarea>
            </div>
          </div>
        </div>
      </div>

      <div v-if="selectedRoomDetails" class="mt-4 sm:mt-6 p-3 sm:p-4 bg-white border rounded-lg sm:rounded-xl">
        <h3 class="text-sm sm:text-base font-semibold text-gray-900 mb-2">Информация о комнате №{{ selectedRoomDetails.room?.roomNumber }}</h3>
        <p class="text-xs sm:text-sm text-gray-700 mb-2">
          Свободных мест: <span class="font-medium">{{ selectedRoomDetails.room?.availableBeds }}</span>
          / Всего: <span class="font-medium">{{ selectedRoomDetails.room?.totalBeds }}</span>
        </p>
        <div v-if="(selectedRoomDetails.room?.availableBeds ?? 0) === 0" class="text-xs sm:text-sm text-red-700">Комната заполнена</div>
        <div v-else-if="(selectedRoomDetails.room?.availableBeds ?? 0) < (selectedRoomDetails.room?.totalBeds ?? 0)" class="text-xs sm:text-sm text-yellow-700">Частично занята</div>
        <div v-else class="text-xs sm:text-sm text-green-700">Свободна</div>

        <div v-if="selectedRoomDetails.residents?.length" class="mt-2 sm:mt-3">
          <h4 class="text-xs sm:text-sm font-medium text-gray-900 mb-1">Проживающие студенты</h4>
          <ul class="text-xs sm:text-sm text-gray-700 list-disc pl-4 sm:pl-5 space-y-1">
            <li v-for="r in selectedRoomDetails.residents" :key="r.bedNumber">
              Койка {{ r.bedNumber }} — {{ r.fullName }} ({{ r.groupName || 'без группы' }}, {{ r.course || '-' }} курс)
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-4 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          @click="submit"
          :disabled="submitting || !selectedDormitoryId || !selectedRoomId"
          :class="[
            'px-4 py-2 rounded-lg text-white text-sm font-medium transition-colors',
            submitting || !selectedDormitoryId || !selectedRoomId ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700',
          ]"
        >
          {{ submitting ? 'Отправка...' : 'Отправить заявку' }}
        </button>
        <router-link to="/student/dashboard" class="text-center sm:text-left text-sm text-gray-600 hover:text-gray-800 py-2">Отмена</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications.js'
import { profileAPI, dormitoriesAPI, roomsAPI, relocationsAPI } from '@/services/api.js'
import Multiselect from '@vueform/multiselect'
import '@vueform/multiselect/themes/default.css'

const notificationStore = useNotificationStore()

const currentAccommodation = ref(null)
const roommates = ref([])
const dormitories = ref([])
const rooms = ref([])
const roomSearch = ref('')
const occupancyFilter = ref('all')
const selectedRoomDetails = ref(null)
const selectedDormitoryId = ref(null)
const selectedRoomId = ref(null)
const selectedRoomOption = computed(() => roomOptions.value.find((o) => o.id === selectedRoomId.value) || null)
const comment = ref('')
const submitting = ref(false)

const loadAccommodation = async () => {
  try {
    const data = await profileAPI.getAccommodation()
    const payload = data?.data || data || {}
    currentAccommodation.value = payload.accommodation || null
    roommates.value = payload.roommates || []
  } catch (e) {
    currentAccommodation.value = null
    roommates.value = []
  }
}

const loadDormitories = async () => {
  try {
    const data = await dormitoriesAPI.getDormitories()
    dormitories.value = data?.data || data?.dormitories || data || []
  } catch (e) {
    dormitories.value = []
  }
}

const loadRooms = async (dormitoryId) => {
  if (!dormitoryId) {
    rooms.value = []
    return
  }
  try {
    const filter = occupancyFilter.value === 'all' ? undefined : occupancyFilter.value
    const params = { dormitoryId, page: 1, limit: 200 }
    if (filter) params.occupancy = filter
    const data = await roomsAPI.getRooms(params)
    const list = data?.rooms || data?.data || data || []
    rooms.value = list
  } catch (e) {
    rooms.value = []
  }
}
const filteredRooms = computed(() => {
  // По умолчанию показываем все комнаты выбранного ДПС
  // Дополнительно фильтруем текстом, если введён поиск
  const q = roomSearch.value?.toString().trim().toLowerCase()
  if (!q) return rooms.value
  return rooms.value.filter((r) => (r.roomNumber || r.number || '').toString().toLowerCase().includes(q))
})

const normalizeAvailable = (r) => {
  const toInt = (v) => {
    const n = Number(v)
    return Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : 0
  }
  const total = toInt(r.totalBeds ?? r.bed_count ?? r.capacity)
  const occupied = toInt(r.occupiedBeds ?? r.occupied)
  let free = r.availableBeds !== undefined ? toInt(r.availableBeds) : total - occupied
  if (total > 0) {
    if (free > total) free = total
    if (free < 0) free = 0
  } else {
    // если total неизвестен – не ломаем статус, считаем свободных = 0
    free = Math.max(0, free)
  }
  return free
}

const normalizeTotal = (r) => {
  const toInt = (v) => {
    const n = Number(v)
    return Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : 0
  }
  return toInt(r.totalBeds ?? r.bed_count ?? r.capacity)
}

const roomOptions = computed(() => {
  return rooms.value.map((r) => {
    const free = normalizeAvailable(r)
    const total = normalizeTotal(r)
    let status = 'partial'
    if (total > 0) {
      if (free === total) status = 'free'
      else if (free === 0) status = 'full'
      else status = 'partial'
    } else {
      // неизвестная вместимость — показываем как частично, чтобы не вводить в заблуждение
      status = 'partial'
    }
    const statusText = status === 'free' ? 'Пустая' : status === 'full' ? 'Заполнена' : 'Частично занята'
    return {
      id: r.id,
      label: `${r.roomNumber || r.number}`,
      free,
      total,
      status,
      statusText,
    }
  })
})


watch(selectedDormitoryId, (val) => {
  selectedRoomId.value = null
  loadRooms(val)
})

watch(occupancyFilter, () => {
  if (selectedDormitoryId.value) {
    selectedRoomId.value = null
    loadRooms(selectedDormitoryId.value)
  }
})

watch(selectedRoomId, async (roomId) => {
  selectedRoomDetails.value = null
  if (!roomId) return
  try {
    const res = await roomsAPI.getRoomResidents(roomId)
    selectedRoomDetails.value = res?.data || res || null
    // если список комнат перезагрузился и объект опции потерян, восстановим опцию из ответа
    const exists = roomOptions.value.some((o) => o.id === roomId)
    if (!exists && selectedRoomDetails.value?.room) {
      const r = selectedRoomDetails.value.room
      const free = Number(r.availableBeds) || 0
      const total = Number(r.totalBeds) || 0
      const status = total > 0 ? (free === total ? 'free' : free === 0 ? 'full' : 'partial') : 'partial'
      const statusText = status === 'free' ? 'Пустая' : status === 'full' ? 'Заполнена' : 'Частично занята'
      rooms.value = [
        ...rooms.value,
        { id: r.id, roomNumber: r.roomNumber, totalBeds: total, availableBeds: free, occupiedBeds: (total - free) },
      ]
    }
  } catch (e) {
    selectedRoomDetails.value = null
  }
})

const submit = async () => {
  if (!selectedDormitoryId.value || !selectedRoomId.value) return
  try {
    submitting.value = true
    await relocationsAPI.createRelocationRequest({
      targetDormitoryId: selectedDormitoryId.value,
      targetRoomId: selectedRoomId.value,
      comment: comment.value?.trim() || undefined,
    })
    notificationStore.addNotification({
      type: 'success',
      title: 'Заявка отправлена',
      message: 'Заявка на переселение отправлена на рассмотрение',
    })
    window.history.back()
  } catch (e) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось отправить заявку на переселение',
    })
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await Promise.all([loadAccommodation(), loadDormitories()])
})
</script>


