<template>
  <div class="conflict-filter">
    <div class="filter-header">
      <h3>⚙️ Filtros</h3>
      <button @click="toggleFilters" class="toggle-btn">
        {{ showFilters ? '−' : '+' }}
      </button>
    </div>

    <div v-if="showFilters" class="filter-content">
      <div class="filter-group">
        <label for="status-filter">Por Estado:</label>
        <select v-model="selectedStatus" id="status-filter">
          <option value="">-- Todos --</option>
          <option value="ACTIVE">🔴 Actiu</option>
          <option value="ONGOING">🟠 En curs</option>
          <option value="RESOLVED">✅ Resolt</option>
          <option value="INACTIVE">⚪ Inactiu</option>
        </select>
      </div>

      <div class="filter-group">
        <label for="sort-filter">Ordenar per:</label>
        <select v-model="selectedSort" id="sort-filter">
          <option value="name">Nom</option>
          <option value="date">Data (recent)</option>
          <option value="status">Estado</option>
        </select>
      </div>

      <button @click="resetFilters" class="btn btn-secondary">Reiniciar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showFilters = ref(false)
const selectedStatus = ref('')
const selectedSort = ref('name')

const emit = defineEmits(['update:status', 'update:sort'])

const toggleFilters = () => {
  showFilters.value = !showFilters.value
}

const resetFilters = () => {
  selectedStatus.value = ''
  selectedSort.value = 'name'
}

const updateStatus = (value) => {
  emit('update:status', value)
}

const updateSort = (value) => {
  emit('update:sort', value)
}

defineExpose({
  selectedStatus,
  selectedSort,
  updateStatus,
  updateSort
})
</script>

<style scoped>
.conflict-filter {
  background: white;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  cursor: pointer;
}

.filter-header h3 {
  margin: 0;
  color: #333;
  font-size: 1rem;
}

.toggle-btn {
  background: #667eea;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.toggle-btn:hover {
  background: #5568d3;
  transform: scale(1.1);
}

.filter-content {
  padding: 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
}

.filter-group label {
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #666;
  font-size: 0.9rem;
}

.filter-group select {
  padding: 0.6rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.95rem;
  background: white;
}

.filter-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn {
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  align-self: flex-end;
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}
</style>
