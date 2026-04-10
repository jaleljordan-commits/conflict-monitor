<template>
  <div class="stats-container">
    <div class="stat-card total">
      <div class="stat-icon">📊</div>
      <div class="stat-content">
        <p class="stat-label">{{ t('conflicts.title') }}</p>
        <p class="stat-value">{{ stats.total }}</p>
      </div>
    </div>

    <div class="stat-card active">
      <div class="stat-icon">🔴</div>
      <div class="stat-content">
        <p class="stat-label">Actius/En curs</p>
        <p class="stat-value">{{ stats.active }}</p>
      </div>
    </div>

    <div class="stat-card resolved">
      <div class="stat-icon">✅</div>
      <div class="stat-content">
        <p class="stat-label">Resolts</p>
        <p class="stat-value">{{ stats.resolved }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { useI18n } from '../i18n'

defineProps({
  stats: {
    type: Object,
    required: true
  }
})

const { t } = useI18n()
</script>

<style scoped>
.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  font-size: 2rem;
}

.stat-content {
  flex: 1;
}

.stat-label {
  margin: 0;
  font-size: 0.9rem;
  color: #666;
  font-weight: 500;
}

.stat-value {
  margin: 0.5rem 0 0 0;
  font-size: 2rem;
  font-weight: bold;
  color: #333;
}

.stat-card.total {
  border-left: 4px solid #667eea;
}

.stat-card.active {
  border-left: 4px solid #ef4444;
}

.stat-card.resolved {
  border-left: 4px solid #22c55e;
}

@media (max-width: 768px) {
  .stats-container {
    grid-template-columns: 1fr;
  }
}
</style>
