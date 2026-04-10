<template>
  <div id="app" class="app-container">
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">🌍 {{ t('appTitle') }}</h1>
        <nav class="app-nav">
          <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
            {{ t('nav.conflicts') }}
          </router-link>
          <router-link to="/countries" class="nav-link" :class="{ active: $route.path === '/countries' }">
            {{ t('nav.countries') }}
          </router-link>
          <router-link to="/about" class="nav-link" :class="{ active: $route.path === '/about' }">
            {{ t('nav.about') }}
          </router-link>
          <select v-model="currentLanguage" class="language-selector">
            <option value="ca">Català</option>
            <option value="en">English</option>
          </select>
        </nav>
      </div>
    </header>

    <main class="app-main">
      <router-view />
    </main>

    <footer class="app-footer">
      <p>{{ t('footer.description') }}</p>
      <p>{{ currentYear }} - Global Conflict Monitor</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from './i18n'

const { t, locale } = useI18n()
const currentLanguage = ref(locale.value)
const currentYear = new Date().getFullYear()

watch(currentLanguage, (newLang) => {
  locale.value = newLang
  localStorage.setItem('language', newLang)
})
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.app-header {
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  margin: 0;
  font-size: 1.8rem;
  font-weight: bold;
}

.app-nav {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.active {
  color: #fff;
}

.language-selector {
  padding: 0.5rem;
  background: #444;
  color: white;
  border: 1px solid #667eea;
  border-radius: 4px;
  cursor: pointer;
}

.app-main {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 2rem;
}

.app-footer {
  background: rgba(0, 0, 0, 0.8);
  color: white;
  text-align: center;
  padding: 2rem;
  margin-top: 2rem;
}

.app-footer p {
  margin: 0.5rem 0;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 1rem;
  }

  .app-nav {
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }

  .app-main {
    padding: 1rem;
  }
}
</style>
