export const applications = [
  {
    id: 1,
    studentId: 4,
    status: 'submitted', // 'submitted', 'approved', 'rejected'
    submittedAt: '2024-07-01T10:30:00.000Z',
    reviewedAt: null,
    reviewedBy: null,
    rejectionReason: null,
    roomId: null,
    documents: {
      personalData: {
        firstName: 'Анна',
        lastName: 'Иванова',
        patronymic: 'Петровна',
        birthDate: '2003-05-15',
        phone: '+7 (999) 123-45-67',
        email: 'student1@student.gubkin.ru',
        address: 'г. Москва, ул. Ленинский проспект, д. 65, кв. 12'
      },
      studentInfo: {
        studentCard: 'СТ-2024-001',
        group: 'ИБ-21-1',
        course: 4,
        faculty: 'Информатика и вычислительная техника'
      },
      accommodation: {
        preferredBlock: 'А',
        roomType: 'double', // 'single', 'double'
        hasAllergies: false,
        allergies: '',
        additionalInfo: 'Предпочитаю тишину для учебы'
      }
    }
  },
  {
    id: 2,
    studentId: 5,
    status: 'approved',
    submittedAt: '2024-06-25T14:15:00.000Z',
    reviewedAt: '2024-06-26T09:20:00.000Z',
    reviewedBy: 2,
    rejectionReason: null,
    roomId: 101,
    documents: {
      personalData: {
        firstName: 'Михаил',
        lastName: 'Смирнов',
        patronymic: 'Андреевич',
        birthDate: '2002-11-23',
        phone: '+7 (999) 234-56-78',
        email: 'student2@student.gubkin.ru',
        address: 'г. Санкт-Петербург, Невский проспект, д. 100, кв. 45'
      },
      studentInfo: {
        studentCard: 'СТ-2024-002',
        group: 'ГР-20-2',
        course: 5,
        faculty: 'Геология и разработка нефтяных месторождений'
      },
      accommodation: {
        preferredBlock: 'Б',
        roomType: 'double',
        hasAllergies: true,
        allergies: 'Аллергия на пыль',
        additionalInfo: 'Прошу учесть медицинские особенности'
      }
    }
  },
  {
    id: 3,
    studentId: 6,
    status: 'rejected',
    submittedAt: '2024-06-20T16:45:00.000Z',
    reviewedAt: '2024-06-21T11:30:00.000Z',
    reviewedBy: 3,
    rejectionReason: 'Не предоставлены все необходимые документы. Отсутствует справка о доходах родителей.',
    roomId: null,
    documents: {
      personalData: {
        firstName: 'Ольга',
        lastName: 'Николаева',
        patronymic: 'Дмитриевна',
        birthDate: '2004-03-08',
        phone: '+7 (999) 345-67-89',
        email: 'student3@student.gubkin.ru',
        address: 'г. Казань, ул. Баумана, д. 58, кв. 23'
      },
      studentInfo: {
        studentCard: 'СТ-2024-003',
        group: 'ХТ-22-1',
        course: 3,
        faculty: 'Химическая технология и экология'
      },
      accommodation: {
        preferredBlock: 'В',
        roomType: 'single',
        hasAllergies: false,
        allergies: '',
        additionalInfo: ''
      }
    }
  }
];

export const getApplicationsByStudentId = (studentId) => {
  return applications.filter(app => app.studentId === studentId);
};

export const getAllApplications = () => {
  return applications;
};

export const getApplicationById = (id) => {
  return applications.find(app => app.id === id);
};

export const updateApplicationStatus = (id, status, reviewedBy, rejectionReason = null, roomId = null) => {
  const appIndex = applications.findIndex(app => app.id === id);
  if (appIndex !== -1) {
    applications[appIndex] = {
      ...applications[appIndex],
      status,
      reviewedAt: new Date().toISOString(),
      reviewedBy,
      rejectionReason,
      roomId
    };
    return applications[appIndex];
  }
  return null;
}; 