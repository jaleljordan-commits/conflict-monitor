<template>
  <div class="conflict-list-view">
    <div class="view-header">
      <h1>{{ t('conflicts.title') }}</h1>
      <button class="btn btn-primary" @click="showCreateForm">
        ➕ {{ t('conflicts.create') }}
      </button>
    </div>

    <!-- Stats -->
    <StatsDisplay v-if="conflictStore.conflicts.length > 0" :stats="conflictStore.conflictStats" />

    <!-- Search -->
    <SearchBar v-model="conflictStore.searchQuery" :placeholder="t('conflicts.search')" />

    <!-- Create Form Modal -->
    <div v-if="isFormVisible" class="modal-overlay" @click.self="closeForm">
      <div class="modal-content">
        <h2>{{ t('conflicts.create') }}</h2>
        <form @submit.prevent="submitForm" class="form">
          <div class="form-group">
            <label for="name">{{ t('conflicts.title') }}:</label>
            <input v-model="formData.name" id="name" type="text" required />
          </div>
          <div class="form-group">
            <label for="status">{{ t('conflicts.status') }}:</label>
            <select v-model="formData.status" id="status">
              <option value="">-- Selecciona --</option>
              <option value="ACTIVE">Actiu</option>
              <option value="ONGOING">En curs</option>
              <option value="RESOLVED">Resolt</option>
              <option value="INACTIVE">Inactiu</option>
            </select>
          </div>
          <div class="form-group">
            <label for="startDate">{{ t('conflicts.startDate') }}:</label>
            <input v-model="formData.startDate" id="startDate" type="date" />
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">{{ t('button.save') }}</button>
            <button type="button" @click="closeForm" class="btn btn-secondary">
              {{ t('button.cancel') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="conflictStore.loading" class="loading-state">
      <p>{{ t('conflicts.loading') }}...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="conflictStore.error" class="error-state">
      <p>❌ {{ t('conflicts.error') }}: {{ conflictStore.error }}</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="conflictStore.filteredConflicts.length === 0" class="empty-state">
      <p>{{ t('conflicts.noData') }}</p>
    </div>

    <!-- Conflicts List -->
    <div v-else class="conflicts-grid">
      <ConflictCard
        v-for="conflict in conflictStore.filteredConflicts"
        :key="conflict.id"
        :conflict="conflict"
        @delete="deleteConflict(conflict.id)"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, reactive } from 'vue'
import { useConflictStore } from '../stores/conflictStore'
import { useI18n } from '../i18n'
import ConflictCard from '../components/ConflictCard.vue'
import SearchBar from '../components/SearchBar.vue'
import StatsDisplay from '../components/StatsDisplay.vue'

const conflictStore = useConflictStore()
const { t } = useI18n()

const isFormVisible = ref(false)
const formData = reactive({
  name: '',
  status: 'ACTIVE',
  startDate: ''
})

onMounted(() => {
  conflictStore.fetchConflicts()
})

const showCreateForm = () => {
  isFormVisible.value = true
}

const closeForm = () => {
  isFormVisible.value = false
  formData.name = ''
  formData.status = 'ACTIVE'
  formData.startDate = ''
}

const submitForm = async () => {
  try {
    await conflictStore.createConflict({
      ...formData
    })
    closeForm()
    alert('✅ Conflicte creat correctament!')
  } catch (err) {
    alert('❌ Error en crear el conflicte')
  }
}

const deleteConflict = async (id) => {
  if (confirm('¿Estàs segur que vols eliminar aquest conflicte?')) {
    try {
      await conflictStore.deleteConflict(id)
      alert('✅ Conflicte eliminat!')
    } catch (err) {
      alert('❌ Error al eliminar')
    }
  }
}
</script>

<style scoped>
.conflict-list-view {
  width: 100%;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.view-header h1 {
  margin: 0;
  color: white;
  font-size: 2.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
  transform: scale(1.05);
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}

.loading-state,
.error-state,
.empty-state {
  background: white;
  padding: 3rem;
  border-radius: 12px;
  text-align: center;
  font-size: 1.1rem;
  color: #666;
}

.error-state {
  background: #fee2e2;
  color: #991b1b;
}

.conflicts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.modal-content h2 {
  margin-top: 0;
  color: #333;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-actions {
  display: flex;
  gap: 1rem;
}

@media (max-width: 768px) {
  .conflicts-grid {
    grid-template-columns: 1fr;
  }

  .view-header {
    flex-direction: column;
    align-items: stretch;
  }

  .btn {
    width: 100%;
  }
}
</style>
