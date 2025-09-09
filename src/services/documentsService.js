import apiClient from './api'

export const documentsAPI = {
  // Получение всех документов с информацией о студентах
  async getAllDocuments() {
    try {
      const response = await apiClient.get('/documents/all')
      return response.data
    } catch (error) {
      console.error('Ошибка получения всех документов:', error)
      throw error
    }
  },

  // Генерация документа "НАПРАВЛЕНИЕ на размещение в ДПС"
  async generateDormitoryDirection(studentId) {
    try {
      const response = await apiClient.post(`/documents/generate/dormitory-direction/${studentId}`)
      return response.data
    } catch (error) {
      console.error('Ошибка генерации документа:', error)
      throw error
    }
  },

  // Получение списка документов студента
  async getStudentDocuments(studentId) {
    try {
      const response = await apiClient.get(`/documents/student/${studentId}`)
      return response.data
    } catch (error) {
      console.error('Ошибка получения документов студента:', error)
      throw error
    }
  },

  // Получение конкретного документа
  async getDocument(documentId) {
    try {
      const response = await apiClient.get(`/documents/${documentId}`)
      return response.data
    } catch (error) {
      console.error('Ошибка получения документа:', error)
      throw error
    }
  },

  // Удаление документа
  async deleteDocument(documentId) {
    try {
      const response = await apiClient.delete(`/documents/${documentId}`)
      return response.data
    } catch (error) {
      console.error('Ошибка удаления документа:', error)
      throw error
    }
  },

  // Скачивание документа
  async downloadDocument(downloadUrl, fileName = 'document.pdf') {
    try {
      console.log('Скачивание документа:', downloadUrl)

      const response = await fetch(downloadUrl)
      if (!response.ok) {
        throw new Error(`Ошибка скачивания документа: ${response.status} ${response.statusText}`)
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      console.log('Документ успешно скачан:', fileName)
      return true
    } catch (error) {
      console.error('Ошибка скачивания документа:', error)
      throw error
    }
  },

  // Деактивация документов студента (при освобождении койки)
  async deactivateStudentDocuments(studentId) {
    try {
      const response = await apiClient.put(`/documents/student/${studentId}/deactivate`)
      return response.data
    } catch (error) {
      console.error('Ошибка деактивации документов студента:', error)
      throw error
    }
  },
}
