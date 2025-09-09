export const blocks = [
  { id: 'A', name: 'Блок А', floors: [1, 2, 3, 4, 5] },
  { id: 'B', name: 'Блок Б', floors: [1, 2, 3, 4, 5] },
  { id: 'C', name: 'Блок В', floors: [1, 2, 3, 4] }
];

export const rooms = [
  // Блок А - Этаж 1
  { id: 101, number: '101', blockId: 'A', floor: 1, capacity: 2, occupied: 2, students: [5], type: 'double', hasBalcony: true, hasPrivateBathroom: false },
  { id: 102, number: '102', blockId: 'A', floor: 1, capacity: 2, occupied: 0, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: false },
  { id: 103, number: '103', blockId: 'A', floor: 1, capacity: 2, occupied: 1, students: [], type: 'double', hasBalcony: false, hasPrivateBathroom: false },
  { id: 104, number: '104', blockId: 'A', floor: 1, capacity: 1, occupied: 0, students: [], type: 'single', hasBalcony: false, hasPrivateBathroom: true },
  { id: 105, number: '105', blockId: 'A', floor: 1, capacity: 1, occupied: 1, students: [], type: 'single', hasBalcony: false, hasPrivateBathroom: true },
  
  // Блок А - Этаж 2
  { id: 201, number: '201', blockId: 'A', floor: 2, capacity: 2, occupied: 0, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: false },
  { id: 202, number: '202', blockId: 'A', floor: 2, capacity: 2, occupied: 1, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: false },
  { id: 203, number: '203', blockId: 'A', floor: 2, capacity: 2, occupied: 2, students: [], type: 'double', hasBalcony: false, hasPrivateBathroom: false },
  { id: 204, number: '204', blockId: 'A', floor: 2, capacity: 1, occupied: 0, students: [], type: 'single', hasBalcony: false, hasPrivateBathroom: true },
  { id: 205, number: '205', blockId: 'A', floor: 2, capacity: 1, occupied: 0, students: [], type: 'single', hasBalcony: false, hasPrivateBathroom: true },
  
  // Блок Б - Этаж 1
  { id: 111, number: '111', blockId: 'B', floor: 1, capacity: 2, occupied: 1, students: [], type: 'double', hasBalcony: false, hasPrivateBathroom: false },
  { id: 112, number: '112', blockId: 'B', floor: 1, capacity: 2, occupied: 0, students: [], type: 'double', hasBalcony: false, hasPrivateBathroom: false },
  { id: 113, number: '113', blockId: 'B', floor: 1, capacity: 2, occupied: 2, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: false },
  { id: 114, number: '114', blockId: 'B', floor: 1, capacity: 1, occupied: 1, students: [], type: 'single', hasBalcony: true, hasPrivateBathroom: true },
  { id: 115, number: '115', blockId: 'B', floor: 1, capacity: 1, occupied: 0, students: [], type: 'single', hasBalcony: true, hasPrivateBathroom: true },
  
  // Блок Б - Этаж 2
  { id: 211, number: '211', blockId: 'B', floor: 2, capacity: 2, occupied: 0, students: [], type: 'double', hasBalcony: false, hasPrivateBathroom: false },
  { id: 212, number: '212', blockId: 'B', floor: 2, capacity: 2, occupied: 1, students: [], type: 'double', hasBalcony: false, hasPrivateBathroom: false },
  { id: 213, number: '213', blockId: 'B', floor: 2, capacity: 2, occupied: 0, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: false },
  { id: 214, number: '214', blockId: 'B', floor: 2, capacity: 1, occupied: 0, students: [], type: 'single', hasBalcony: true, hasPrivateBathroom: true },
  { id: 215, number: '215', blockId: 'B', floor: 2, capacity: 1, occupied: 1, students: [], type: 'single', hasBalcony: true, hasPrivateBathroom: true },
  
  // Блок В - Этаж 1
  { id: 121, number: '121', blockId: 'C', floor: 1, capacity: 2, occupied: 2, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: true },
  { id: 122, number: '122', blockId: 'C', floor: 1, capacity: 2, occupied: 1, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: true },
  { id: 123, number: '123', blockId: 'C', floor: 1, capacity: 2, occupied: 0, students: [], type: 'double', hasBalcony: true, hasPrivateBathroom: true },
  { id: 124, number: '124', blockId: 'C', floor: 1, capacity: 1, occupied: 0, students: [], type: 'single', hasBalcony: false, hasPrivateBathroom: true },
  { id: 125, number: '125', blockId: 'C', floor: 1, capacity: 1, occupied: 1, students: [], type: 'single', hasBalcony: false, hasPrivateBathroom: true }
];

export const getAvailableRooms = () => {
  return rooms.filter(room => room.occupied < room.capacity);
};

export const getRoomsByBlock = (blockId) => {
  return rooms.filter(room => room.blockId === blockId);
};

export const getRoomsByFloor = (blockId, floor) => {
  return rooms.filter(room => room.blockId === blockId && room.floor === floor);
};

export const getRoomById = (id) => {
  return rooms.find(room => room.id === id);
};

export const bookRoom = (roomId, studentId) => {
  const roomIndex = rooms.findIndex(room => room.id === roomId);
  if (roomIndex !== -1 && rooms[roomIndex].occupied < rooms[roomIndex].capacity) {
    rooms[roomIndex].students.push(studentId);
    rooms[roomIndex].occupied += 1;
    return rooms[roomIndex];
  }
  return null;
};

export const releaseRoom = (roomId, studentId) => {
  const roomIndex = rooms.findIndex(room => room.id === roomId);
  if (roomIndex !== -1) {
    const studentIndex = rooms[roomIndex].students.indexOf(studentId);
    if (studentIndex !== -1) {
      rooms[roomIndex].students.splice(studentIndex, 1);
      rooms[roomIndex].occupied -= 1;
      return rooms[roomIndex];
    }
  }
  return null;
}; 