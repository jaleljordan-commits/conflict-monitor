import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const conflictService = {
  getAllConflicts: () => apiClient.get('/v1/conflicts'),  

  getConflictById: (id) => apiClient.get(`/v1/conflicts/${id}`),
  createConflict: (data) => {
    return apiClient.post('/v1/conflicts', data)
  },
  updateConflict: (id, data) => {
    return apiClient.put(`/v1/conflicts/${id}`, data)
  },
  deleteConflict: (id) => {
    return apiClient.delete(`/v1/conflicts/${id}`)
  }
}

const countryService = {
  getAllCountries: () => {
    return apiClient.get('/v1/countries')
  },
  getCountryById: (id) => {
    return apiClient.get(`/v1/countries/${id}`)
  },
  createCountry: (data) => {
    return apiClient.post('/v1/countries', data)
  },
  updateCountry: (id, data) => {
    return apiClient.put(`/v1/countries/${id}`, data)
  },
  deleteCountry: (id) => {
    return apiClient.delete(`/v1/countries/${id}`)
  }
}

const eventService = {
  getAllEvents: () => {
    return apiClient.get('/v1/events')
  },
  getEventsByConflictId: (conflictId) => {
    return apiClient.get(`/v1/conflicts/${conflictId}/events`)
  },
  createEvent: (data) => {
    return apiClient.post('/events', data)
  },
  updateEvent: (id, data) => {
    return apiClient.put(`/events/${id}`, data)
  },
  deleteEvent: (id) => {
    return apiClient.delete(`/events/${id}`)
  }
}

const factionService = {
  getAllFactions: () => {
    return apiClient.get('/factions')
  },
  getFactionsByConflictId: (conflictId) =>   {
    return apiClient.get(`/conflicts/${conflictId}/factions`)
  },
  createFaction: (data) => {
    return apiClient.post('/factions', data)
  },
  updateFaction: (id, data) => {
    return apiClient.put(`/factions/${id}`, data)
  },
  deleteFaction: (id) => {
    return apiClient.delete(`/factions/${id}`)
  }
}

export {
  countryService,
  eventService,
  factionService
}
