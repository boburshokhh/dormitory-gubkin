export const users = [
  // Супер-админ
  {
    id: 1,
    email: 'superadmin@gubkin.ru',
    password: 'admin123',
    role: 'super_admin',
    firstName: 'Иван',
    lastName: 'Петров',
    patronymic: 'Александрович',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  
  // Администраторы
  {
    id: 2,
    email: 'admin1@gubkin.ru',
    password: 'admin123',
    role: 'admin',
    firstName: 'Елена',
    lastName: 'Сидорова',
    patronymic: 'Викторовна',
    isActive: true,
    createdAt: '2024-01-02T00:00:00.000Z'
  },
  {
    id: 3,
    email: 'admin2@gubkin.ru',
    password: 'admin123',
    role: 'admin',
    firstName: 'Дмитрий',
    lastName: 'Козлов',
    patronymic: 'Сергеевич',
    isActive: true,
    createdAt: '2024-01-03T00:00:00.000Z'
  },
  
  // Студенты
  {
    id: 4,
    email: 'student1@student.gubkin.ru',
    password: 'student123',
    role: 'student',
    firstName: 'Анна',
    lastName: 'Иванова',
    patronymic: 'Петровна',
    studentCard: 'СТ-2024-001',
    group: 'ИБ-21-1',
    course: 4,
    phone: '+7 (999) 123-45-67',
    birthDate: '2003-05-15',
    address: 'г. Москва, ул. Ленинский проспект, д. 65, кв. 12',
    isActive: true,
    createdAt: '2024-01-04T00:00:00.000Z'
  },
  {
    id: 5,
    email: 'student2@student.gubkin.ru',
    password: 'student123',
    role: 'student',
    firstName: 'Михаил',
    lastName: 'Смирнов',
    patronymic: 'Андреевич',
    studentCard: 'СТ-2024-002',
    group: 'ГР-20-2',
    course: 5,
    phone: '+7 (999) 234-56-78',
    birthDate: '2002-11-23',
    address: 'г. Санкт-Петербург, Невский проспект, д. 100, кв. 45',
    isActive: true,
    createdAt: '2024-01-05T00:00:00.000Z'
  },
  {
    id: 6,
    email: 'student3@student.gubkin.ru',
    password: 'student123',
    role: 'student',
    firstName: 'Ольга',
    lastName: 'Николаева',
    patronymic: 'Дмитриевна',
    studentCard: 'СТ-2024-003',
    group: 'ХТ-22-1',
    course: 3,
    phone: '+7 (999) 345-67-89',
    birthDate: '2004-03-08',
    address: 'г. Казань, ул. Баумана, д. 58, кв. 23',
    isActive: true,
    createdAt: '2024-01-06T00:00:00.000Z'
  }
];

export const getUserByCredentials = (email, password) => {
  return users.find(user => user.email === email && user.password === password && user.isActive);
};

export const getUserById = (id) => {
  return users.find(user => user.id === id && user.isActive);
}; 