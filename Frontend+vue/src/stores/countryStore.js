import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { countryService } from '../services/api'

export const useCountryStore = defineStore('country', () => {
  const countries = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searchQuery = ref('')

  const filteredCountries = computed(() => {
    if (!searchQuery.value.trim()) {
      return countries.value
    }
    return countries.value.filter(country =>
      country.name?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      country.code?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  })

  async function fetchCountries() {
    loading.value = true
    error.value = null
    try {
      const response = await countryService.getAllCountries()
      countries.value = response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching countries:', err)
    } finally {
      loading.value = false
    }
  }

  function setSearchQuery(query) {
    searchQuery.value = query
  }

  return {
    countries,
    loading,
    error,
    searchQuery,
    filteredCountries,
    fetchCountries,
    setSearchQuery
  }
})
