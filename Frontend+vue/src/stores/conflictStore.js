import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { conflictService } from '../services/api'

export const useConflictStore = defineStore('conflict', () => {
  const conflicts = ref([])
  const currentConflict = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const searchQuery = ref('')

  // Computed
  const filteredConflicts = computed(() => {
    if (!searchQuery.value.trim()) {
      return conflicts.value
    }
    return conflicts.value.filter(conflict =>
      conflict.name?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      conflict.country?.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  })

  const activeConflicts = computed(() => {
    return conflicts.value.filter(c => c.status === 'ACTIVE' || c.status === 'ONGOING')
  })

  const conflictStats = computed(() => {
    return {
      total: conflicts.value.length,
      active: activeConflicts.value.length,
      resolved: conflicts.value.filter(c => c.status === 'RESOLVED').length
    }
  })

  // Actions
  const fetchConflicts = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await conflictService.getAllConflicts()  // Cambia axios.get por conflictService.getAllConflicts()
    conflicts.value = response.data
  } catch (err) {
    error.value = err.message
    console.error('Error fetching conflicts:', err)
  } finally {
    loading.value = false
  }
}

  async function fetchConflictById(id) {
    loading.value = true
    error.value = null
    try {
      const response = await conflictService.getConflictById(id)
      currentConflict.value = response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching conflict:', err)
    } finally {
      loading.value = false
    }
  }

  async function createConflict(data) {
    try {
      const response = await conflictService.createConflict(data)
      conflicts.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  async function updateConflict(id, data) {
    try {
      const response = await conflictService.updateConflict(id, data)
      const index = conflicts.value.findIndex(c => c.id === id)
      if (index !== -1) {
        conflicts.value[index] = response.data
      }
      return response.data
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  async function deleteConflict(id) {
    try {
      await conflictService.deleteConflict(id)
      conflicts.value = conflicts.value.filter(c => c.id !== id)
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  function setSearchQuery(query) {
    searchQuery.value = query
  }

  return {
    conflicts,
    currentConflict,
    loading,
    error,
    searchQuery,
    filteredConflicts,
    activeConflicts,
    conflictStats,
    fetchConflicts,
    fetchConflictById,
    createConflict,
    updateConflict,
    deleteConflict,
    setSearchQuery
  }
})
