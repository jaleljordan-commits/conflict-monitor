<template>
  <div class="country-card">
    <div class="card-image">
      <img :src="getFlagUrl(country.code)" :alt="country.name" class="flag-image" />
    </div>
    <div class="card-content">
      <h3>{{ country.name }}</h3>
      <p class="country-code">{{ country.code }}</p>
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  country: {
    type: Object,
    required: true
  }
})

const getFlagUrl = (countryCode) => {
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/4x3/${countryCode?.toLowerCase()}.svg`
}
</script>

<style scoped>
.country-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.country-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.card-image {
  width: 100%;
  height: 160px;
  overflow: hidden;
  background: #f0f0f0;
}

.flag-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-content {
  padding: 1.5rem;
  text-align: center;
}

.card-content h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
  color: #333;
}

.country-code {
  margin: 0;
  color: #999;
  font-size: 0.9rem;
  font-weight: 600;
}
</style>
