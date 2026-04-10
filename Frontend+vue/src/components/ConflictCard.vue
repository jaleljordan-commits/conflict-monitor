<template>
  <div class="conflict-card" :class="`status-${conflict.status?.toLowerCase()}`">
    <div class="card-header">
      <h3>{{ conflict.name }}</h3>
      <span class="status-badge" :class="`status-${conflict.status?.toLowerCase()}`">
        {{ getStatusLabel(conflict.status) }}
      </span>
    </div>

    <div class="card-body">
      <div class="info-row">
        <span class="label">🌍 {{ t('conflicts.country') }}:</span>
        <span class="value">
          <img v-if="conflict.country?.code" :src="getFlagUrl(conflict.country.code)" :alt="conflict.country.name" class="flag-icon" />
          {{ conflict.country?.name }}
        </span>
      </div>

      <div class="info-row">
        <span class="label">📅 {{ t('conflicts.startDate') }}:</span>
        <span class="value">{{ formatDate(conflict.startDate) }}</span>
      </div>

      <div v-if="conflict.endDate" class="info-row">
        <span class="label">🏁 {{ t('conflicts.endDate') }}:</span>
        <span class="value">{{ formatDate(conflict.endDate) }}</span>
      </div>

      <div v-if="conflict.factions && conflict.factions.length > 0" class="info-row">
        <span class="label">⚔️ {{ t('conflicts.factions') }}:</span>
        <span class="value">{{ conflict.factions.length }}</span>
      </div>

      <div v-if="conflict.events && conflict.events.length > 0" class="info-row">
        <span class="label">📰 {{ t('conflicts.events') }}:</span>
        <span class="value">{{ conflict.events.length }}</span>
      </div>
    </div>

    <div class="card-footer">
      <router-link :to="`/conflicts/${conflict.id}`" class="btn btn-primary">
        {{ t('conflicts.details') }}
      </router-link>
      <button @click="$emit('delete')" class="btn btn-danger">
        🗑️ {{ t('conflicts.delete') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import { useI18n } from '../i18n'

defineProps({
  conflict: {
    type: Object,
    required: true
  }
})

defineEmits(['delete'])

const { t } = useI18n()

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('ca-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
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
</script>

<style scoped>
.conflict-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  border-left: 5px solid #ddd;
}

.conflict-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.conflict-card.status-active {
  border-left-color: #ef4444;
}

.conflict-card.status-ongoing {
  border-left-color: #f97316;
}

.conflict-card.status-resolved {
  border-left-color: #22c55e;
}

.conflict-card.status-inactive {
  border-left-color: #999;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.card-header h3 {
  margin: 0;
  font-size: 1.3rem;
  color: #333;
}

.status-badge {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
  white-space: nowrap;
}

.status-badge.status-active {
  background: #fee2e2;
  color: #991b1b;
}

.status-badge.status-resolved {
  background: #dcfce7;
  color: #166534;
}

.status-badge.status-ongoing {
  background: #ffedd5;
  color: #92400e;
}

.status-badge.status-inactive {
  background: #e5e7eb;
  color: #374151;
}

.card-body {
  padding: 1.5rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
}

.label {
  font-weight: 600;
  color: #666;
}

.value {
  color: #333;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.flag-icon {
  width: 20px;
  height: 15px;
  border-radius: 2px;
}

.card-footer {
  display: flex;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
}

.btn {
  flex: 1;
  padding: 0.6rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  text-decoration: none;
  text-align: center;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
  transform: scale(1.02);
}

.btn-danger {
  background: #ef4444;
  color: white;
}

.btn-danger:hover {
  background: #dc2626;
}
</style>
