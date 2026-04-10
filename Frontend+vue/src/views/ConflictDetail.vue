<template>
  <div class="conflict-detail-view">
    <!-- Loading -->
    <div v-if="conflictStore.loading" class="loading-state">
      <p>{{ t('conflicts.loading') }}...</p>
    </div>

    <!-- Error -->
    <div v-else-if="conflictStore.error" class="error-state">
      <p>❌ Error: {{ conflictStore.error }}</p>
      <router-link to="/" class="btn btn-secondary">{{ t('button.back') }}</router-link>
    </div>

    <!-- Conflict Detail -->
    <div v-else-if="conflict" class="detail-container">
      <div class="detail-header">
        <router-link to="/" class="btn btn-secondary">← {{ t('button.back') }}</router-link>
        <button @click="deleteConflict" class="btn btn-danger">🗑️ {{ t('conflicts.delete') }}</button>
      </div>

      <div class="detail-card">
        <div class="card-header">
          <h1>{{ conflict.name }}</h1>
          <span class="status-badge" :class="`status-${conflict.status?.toLowerCase()}`">
            {{ getStatusLabel(conflict.status) }}
          </span>
        </div>

        <div class="card-body">
          <!-- Main Info -->
          <section class="detail-section">
            <h2>📋 Informació General</h2>
            <div class="info-grid">
              <div class="info-item">
                <label>País</label>
                <div class="value">
                  <img v-if="conflict.country?.code" :src="getFlagUrl(conflict.country.code)" :alt="conflict.country.name" class="flag-icon" />
                  {{ conflict.country?.name }}
                </div>
              </div>

              <div class="info-item">
                <label>Data d'Inici</label>
                <div class="value">📅 {{ formatDate(conflict.startDate) }}</div>
              </div>

              <div v-if="conflict.endDate" class="info-item">
                <label>Data de Finalització</label>
                <div class="value">🏁 {{ formatDate(conflict.endDate) }}</div>
              </div>

              <div class="info-item">
                <label>Durada</label>
                <div class="value">⏱️ {{ getDuration(conflict.startDate, conflict.endDate) }}</div>
              </div>
            </div>
          </section>

          <!-- Factions -->
          <section v-if="conflict.factions && conflict.factions.length > 0" class="detail-section">
            <h2>⚔️ Faccions Implicades ({{ conflict.factions.length }})</h2>
            <div class="factions-list">
              <div v-for="faction in conflict.factions" :key="faction.id" class="faction-item">
                <h4>{{ faction.name }}</h4>
                <p v-if="faction.description" class="description">{{ faction.description }}</p>
              </div>
            </div>
          </section>

          <!-- Events -->
          <section v-if="conflict.events && conflict.events.length > 0" class="detail-section">
            <h2>📰 Events ({{ conflict.events.length }})</h2>
            <div class="events-timeline">
              <div v-for="event in sortedEvents" :key="event.id" class="event-item">
                <div class="event-date">{{ formatDate(event.eventDate) }}</div>
                <div class="event-content">
                  <h4>{{ event.title }}</h4>
                  <p v-if="event.description">{{ event.description }}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="empty-state">
      <p>❌ Conflicte no trobat</p>
      <router-link to="/" class="btn btn-secondary">{{ t('button.back') }}</router-link>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConflictStore } from '../stores/conflictStore'
import { useI18n } from '../i18n'

const route = useRoute()
const router = useRouter()
const conflictStore = useConflictStore()
const { t } = useI18n()

const conflict = computed(() => conflictStore.currentConflict)

const sortedEvents = computed(() => {
  if (!conflict.value?.events) return []
  return [...conflict.value.events].sort((a, b) => 
    new Date(b.eventDate) - new Date(a.eventDate)
  )
})

onMounted(() => {
  conflictStore.fetchConflictById(route.params.id)
})

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('ca-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getDuration = (startDate, endDate) => {
  if (!startDate) return '-'
  const start = new Date(startDate)
  const end = endDate ? new Date(endDate) : new Date()
  const days = Math.floor((end - start) / (1000 * 60 * 60 * 24))
  return `${days} dies`
}

const getStatusLabel = (status) => {
  const labels = {
    'ACTIVE': '🔴 Actiu',
    'RESOLVED': '✅ Resolt',
    'ONGOING': '🟠 En curs',
    'INACTIVE': '⚪ Inactiu'
  }
  return labels[status] || status
}

const getFlagUrl = (countryCode) => {
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/1x1/${countryCode?.toLowerCase()}.svg`
}

const deleteConflict = async () => {
  if (confirm('¿Estàs segur?')) {
    try {
      await conflictStore.deleteConflict(conflict.value.id)
      router.push('/')
    } catch (err) {
      alert('❌ Error al eliminar')
    }
  }
}
</script>

<style scoped>
.conflict-detail-view {
  width: 100%;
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

.detail-header {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-secondary {
  background: #6b7280;
  color: white;
}

.btn-secondary:hover {
  background: #4b5563;
}

.btn-danger {
  background: #ef4444;
  color: white;
}

.btn-danger:hover {
  background: #dc2626;
}

.detail-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.card-header h1 {
  margin: 0;
  font-size: 2rem;
}

.status-badge {
  padding: 0.75rem 1.5rem;
  border-radius: 20px;
  font-weight: bold;
  font-size: 1rem;
}

.status-badge.status-active {
  background: rgba(239, 68, 68, 0.2);
  color: #fecaca;
}

.status-badge.status-resolved {
  background: rgba(34, 197, 94, 0.2);
  color: #dcfce7;
}

.status-badge.status-ongoing {
  background: rgba(249, 115, 22, 0.2);
  color: #fed7aa;
}

.status-badge.status-inactive {
  background: rgba(107, 114, 128, 0.2);
  color: #d1d5db;
}

.card-body {
  padding: 2rem;
}

.detail-section {
  margin-bottom: 2.5rem;
}

.detail-section h2 {
  color: #333;
  border-bottom: 2px solid #667eea;
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.info-item {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 3px solid #667eea;
}

.info-item label {
  display: block;
  font-weight: 600;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.info-item .value {
  font-size: 1.1rem;
  color: #333;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.flag-icon {
  width: 24px;
  height: 18px;
  border-radius: 2px;
}

.factions-list {
  display: grid;
  gap: 1rem;
}

.faction-item {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 3px solid #ef4444;
}

.faction-item h4 {
  margin-top: 0;
  color: #333;
}

.faction-item .description {
  margin: 0.5rem 0 0 0;
  color: #666;
  font-size: 0.95rem;
}

.events-timeline {
  position: relative;
  padding-left: 2rem;
}

.events-timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #667eea;
}

.event-item {
  margin-bottom: 2rem;
  position: relative;
}

.event-item::before {
  content: '';
  position: absolute;
  left: -2.5rem;
  top: 0.5rem;
  width: 12px;
  height: 12px;
  background: #667eea;
  border-radius: 50%;
  border: 2px solid white;
}

.event-date {
  color: #667eea;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.event-content h4 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.event-content p {
  margin: 0;
  color: #666;
}

@media (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .card-header h1 {
    font-size: 1.5rem;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
