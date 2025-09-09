import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { 
  rooms, 
  blocks,
  getAvailableRooms,
  getRoomsByBlock,
  getRoomsByFloor,
  getRoomById,
  bookRoom,
  releaseRoom
} from '@/mock-data/rooms.js';

export const useRoomsStore = defineStore('rooms', () => {
  // State
  const roomsList = ref([]);
  const blocksList = ref([]);
  const selectedBlock = ref('');
  const selectedFloor = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  
  // Getters
  const availableRooms = computed(() => getAvailableRooms());
  const totalRooms = computed(() => rooms.length);
  const occupiedRooms = computed(() => 
    rooms.reduce((sum, room) => sum + room.occupied, 0)
  );
  const totalCapacity = computed(() => 
    rooms.reduce((sum, room) => sum + room.capacity, 0)
  );
  const occupancyRate = computed(() => {
    return totalCapacity.value > 0 
      ? Math.round((occupiedRooms.value / totalCapacity.value) * 100) 
      : 0;
  });
  
  // Actions
  const loadRooms = async () => {
    try {
      isLoading.value = true;
      error.value = null;
      
      // Имитируем задержку API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      roomsList.value = rooms;
      blocksList.value = blocks;
      
      return rooms;
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };
  
  const loadRoomsByBlock = async (blockId) => {
    try {
      isLoading.value = true;
      error.value = null;
      
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const blockRooms = getRoomsByBlock(blockId);
      roomsList.value = blockRooms;
      selectedBlock.value = blockId;
      
      return blockRooms;
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };
  
  const loadRoomsByFloor = async (blockId, floor) => {
    try {
      isLoading.value = true;
      error.value = null;
      
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const floorRooms = getRoomsByFloor(blockId, floor);
      roomsList.value = floorRooms;
      selectedBlock.value = blockId;
      selectedFloor.value = floor;
      
      return floorRooms;
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };
  
  const bookRoomForStudent = async (roomId, studentId) => {
    try {
      isLoading.value = true;
      error.value = null;
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const bookedRoom = bookRoom(roomId, studentId);
      
      if (!bookedRoom) {
        throw new Error('Не удалось забронировать комнату');
      }
      
      // Обновляем локальное состояние
      const roomIndex = roomsList.value.findIndex(room => room.id === roomId);
      if (roomIndex !== -1) {
        roomsList.value[roomIndex] = bookedRoom;
      }
      
      return bookedRoom;
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };
  
  const releaseRoomFromStudent = async (roomId, studentId) => {
    try {
      isLoading.value = true;
      error.value = null;
      
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const releasedRoom = releaseRoom(roomId, studentId);
      
      if (!releasedRoom) {
        throw new Error('Не удалось освободить комнату');
      }
      
      // Обновляем локальное состояние
      const roomIndex = roomsList.value.findIndex(room => room.id === roomId);
      if (roomIndex !== -1) {
        roomsList.value[roomIndex] = releasedRoom;
      }
      
      return releasedRoom;
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };
  
  const getRoomDetails = (roomId) => {
    return getRoomById(roomId);
  };
  
  const clearError = () => {
    error.value = null;
  };
  
  const resetFilters = () => {
    selectedBlock.value = '';
    selectedFloor.value = null;
  };
  
  return {
    // State
    roomsList,
    blocksList,
    selectedBlock,
    selectedFloor,
    isLoading,
    error,
    
    // Getters
    availableRooms,
    totalRooms,
    occupiedRooms,
    totalCapacity,
    occupancyRate,
    
    // Actions
    loadRooms,
    loadRoomsByBlock,
    loadRoomsByFloor,
    bookRoomForStudent,
    releaseRoomFromStudent,
    getRoomDetails,
    clearError,
    resetFilters
  };
}); 