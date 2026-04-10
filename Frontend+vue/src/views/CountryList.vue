<template>
  <div class="country-list-view">
    <h1>{{ t('countries.title') }}</h1>

    <!-- Search -->
    <SearchBar v-model="countryStore.searchQuery" :placeholder="t('countries.name')" />

    <!-- Loading -->
    <div v-if="countryStore.loading" class="loading-state">
      <p>{{ t('countries.loading') }}...</p>
    </div>

    <!-- Error -->
    <div v-else-if="countryStore.error" class="error-state">
      <p>❌ {{ t('countries.noData') }}: {{ countryStore.error }}</p>
    </div>

    <!-- Empty -->
    <div v-else-if="countryStore.filteredCountries.length === 0" class="empty-state">
      <p>{{ t('countries.noData') }}</p>
    </div>

    <!-- Countries Grid -->
    <div v-else class="countries-grid">
      <CountryCard v-for="country in countryStore.filteredCountries" :key="country.id" :country="country">
        <div v-if="country.conflicts && country.conflicts.length > 0" class="conflicts-info">
          <p>⚔️ {{ country.conflicts.length }} {{ t('countries.conflicts') }}</p>
        </div>
      </CountryCard>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCountryStore } from '../stores/countryStore'
import { useI18n } from '../i18n'
import CountryCard from '../components/CountryCard.vue'
import SearchBar from '../components/SearchBar.vue'

const countryStore = useCountryStore()
const { t } = useI18n()

onMounted(() => {
  countryStore.fetchCountries()
})
</script>

<style scoped>
.country-list-view {
  width: 100%;
}

.country-list-view h1 {
  color: white;
  margin-bottom: 2rem;
  font-size: 2.5rem;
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

.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.conflicts-info {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
  text-align: center;
  color: #667eea;
  font-weight: 600;
}

.conflicts-info p {
  margin: 0;
}

@media (max-width: 768px) {
  .countries-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
}
</style>
