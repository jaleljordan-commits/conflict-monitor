#  Ejemplos de Código - Requisitos Técnicos Implementados

Este documento muestra ejemplos reales del código que implementa cada requisito técnico.

---

##  REQUISITOS OBLIGATORIOS

### 1⃣ DIRECTIVES DE REACTIVIDAD

####  `v-model` - Captura Bidireccional de Datos

**Archivo:** `src/components/SearchBar.vue`

```vue
<template>
  <div class="search-bar">
    <input
      v-model="modelValue"
      :placeholder="placeholder"
      type="text"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="modelValue" @click="$emit('update:modelValue', '')"></span>
  </div>
</template>

<script setup>
defineProps({
  modelValue: String,  // ← Recibe el valor
  placeholder: String
})
defineEmits(['update:modelValue'])  // ← Emite cambios
</script>
```

**Donde se usa:**
- En `ConflictList.vue`: `<SearchBar v-model="conflictStore.searchQuery" />`
- En `CountryList.vue`: `<SearchBar v-model="countryStore.searchQuery" />`

**Ventajas:**
- Búsqueda en tiempo real
- Sincronización automática entre entrada y store

---

####  `v-bind (:)` - Binding Dinámico

**Archivo:** `src/components/ConflictCard.vue`

```vue
<template>
  <!-- 1. Binding de clases dinámicas -->
  <div class="conflict-card" :class="`status-${conflict.status?.toLowerCase()}`">
    <!-- ... -->
  </div>

  <!-- 2. Binding de atributos (src) -->
  <img
    v-if="conflict.country?.code"
    :src="getFlagUrl(conflict.country.code)"
    :alt="conflict.country.name"
    class="flag-icon"
  />

  <!-- 3. Binding de estilos inline -->
  <span class="status-badge" :class="`status-${conflict.status?.toLowerCase()}`">
    {{ getStatusLabel(conflict.status) }}
  </span>
</template>

<script setup>
const getFlagUrl = (countryCode) => {
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/1x1/${countryCode?.toLowerCase()}.svg`
}
</script>

<style scoped>
.conflict-card.status-active { border-left-color: #ef4444; }
.conflict-card.status-ongoing { border-left-color: #f97316; }
.conflict-card.status-resolved { border-left-color: #22c55e; }

.status-badge.status-active { background: #fee2e2; color: #991b1b; }
.status-badge.status-resolved { background: #dcfce7; color: #166534; }
</style>
```

**Características implementadas:**
-  Clases CSS dinámicas según estado del conflicto
-  URLs dinámicas de banderas según código de país
-  Colores adaptativos basados en datos

---

####  `v-for` - Renderización de Listas

**Archivo:** `src/views/ConflictList.vue`

```vue
<template>
  <!-- v-for + v-key para optimización -->
  <div class="conflicts-grid">
    <ConflictCard
      v-for="conflict in conflictStore.filteredConflicts"
      :key="conflict.id"
      :conflict="conflict"
      @delete="deleteConflict(conflict.id)"
    />
  </div>

  <!-- v-for con index -->
  <div v-for="(event, index) in sortedEvents" :key="event.id">
    <p>{{ index + 1 }}. {{ event.title }}</p>
  </div>

  <!-- v-for con destructuring -->
  <div v-for="{ id, name, status } in conflicts" :key="id">
    <h3>{{ name }}</h3>
    <span>{{ status }}</span>
  </div>
</template>

<script setup>
import { useConflictStore } from '../stores/conflictStore'

const conflictStore = useConflictStore()

// Computed que filtra la lista para v-for
const filteredConflicts = computed(() => {
  return conflicts.value.filter(c =>
    c.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
</script>
```

**Optimizaciones:**
-  Uso de `id` como `:key` para mejor rendimiento
-  Combinación con Computed Properties
-  Renderización condicional dentro del loop

---

####  `v-if / v-else-if / v-else` - Gestión de Estados

**Archivo:** `src/views/ConflictList.vue`

```vue
<template>
  <!-- Estado: Cargando -->
  <div v-if="conflictStore.loading" class="loading-state">
    <p>{{ t('conflicts.loading') }}...</p>
  </div>

  <!-- Estado: Error -->
  <div v-else-if="conflictStore.error" class="error-state">
    <p> {{ t('conflicts.error') }}: {{ conflictStore.error }}</p>
  </div>

  <!-- Estado: Vacío -->
  <div v-else-if="conflictStore.filteredConflicts.length === 0" class="empty-state">
    <p>{{ t('conflicts.noData') }}</p>
  </div>

  <!-- Estado: Contenido Cargado -->
  <div v-else class="conflicts-grid">
    <ConflictCard v-for="conflict in filteredConflicts" :key="conflict.id" />
  </div>

  <!-- Modal: mostrar/ocultar -->
  <div v-if="isFormVisible" class="modal-overlay">
    <div class="modal-content">
      <!-- Contenido del formulario -->
    </div>
  </div>
</template>

<script setup>
const conflictStore = useConflictStore()
const isFormVisible = ref(false)

// Control de visibilidad del modal
const showCreateForm = () => { isFormVisible.value = true }
const closeForm = () => { isFormVisible.value = false }
</script>
```

**Estados Manejados:**
-  Cargando datos
-  Error en la solicitud
-  Lista vacía / sin búsqueda
-  Contenido disponible
-  Formulario modal

---

### 2⃣ COMUNICACIÓN ENTRE COMPONENTES

####  `Props` - Pasar Datos al Componente Hijo

**Archivo:** `src/components/ConflictCard.vue`

```vue
<script setup>
// Definición de Props
defineProps({
  conflict: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.id && value.name && value.status
    }
  }
})

defineEmits(['delete'])
</script>

<template>
  <!-- Acceso a props -->
  <div class="conflict-card">
    <h3>{{ conflict.name }}</h3>
    <p>{{ conflict.status }}</p>
    <span v-if="conflict.country?.code">
      {{ conflict.country.name }}
    </span>
  </div>
</template>
```

**Uso desde el padre - `ConflictList.vue`:**

```vue
<template>
  <ConflictCard
    v-for="conflict in filteredConflicts"
    :key="conflict.id"
    :conflict="conflict"      <!-- ← Props -->
    @delete="deleteConflict"
  />
</template>
```

**Ventajas:**
-  Props tipadas y validadas
-  Componente reutilizable
-  Datos fluyen hacia abajo

---

####  `Emits` - Comunicar Acciones al Padre

**Archivo:** `src/components/ConflictCard.vue`

```vue
<template>
  <div class="card-footer">
    <button @click="$emit('delete')" class="btn btn-danger">
       {{ t('conflicts.delete') }}
    </button>
  </div>
</template>

<script setup>
defineEmits(['delete'])  <!-- ← Declaración -->
</script>
```

**Manejador en el padre - `ConflictList.vue`:**

```vue
<template>
  <ConflictCard
    v-for="conflict in conflicts"
    :key="conflict.id"
    :conflict="conflict"
    @delete="deleteConflict(conflict.id)"  <!-- ← Escuchar evento -->
  />
</template>

<script setup>
const deleteConflict = async (id) => {
  if (confirm('¿Estás seguro?')) {
    try {
      await conflictStore.deleteConflict(id)
      alert(' Eliminado!')
    } catch (err) {
      alert(' Error')
    }
  }
}
</script>
```

**Flujo:**
1. Usuario hace clic en botón "Eliminar" en ConflictCard
2. Componente hijo emite evento `delete`
3. Padre escucha `@delete` y ejecuta `deleteConflict()`
4. Se actualiza el store y se refleja en la UI

---

### 3⃣ LÓGICA Y NAVEGACIÓN

####  `Computed Properties` - Datos Derivados Reactivos

**Archivo:** `src/stores/conflictStore.js`

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useConflictStore = defineStore('conflict', () => {
  const conflicts = ref([])
  const searchQuery = ref('')

  //  Computed 1: Filtrado en tiempo real
  const filteredConflicts = computed(() => {
    if (!searchQuery.value.trim()) {
      return conflicts.value
    }
    return conflicts.value.filter(conflict =>
      conflict.name?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      conflict.country?.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  })

  //  Computed 2: Filtro de activos
  const activeConflicts = computed(() => {
    return conflicts.value.filter(c => c.status === 'ACTIVE' || c.status === 'ONGOING')
  })

  //  Computed 3: Estadísticas
  const conflictStats = computed(() => {
    return {
      total: conflicts.value.length,
      active: activeConflicts.value.length,
      resolved: conflicts.value.filter(c => c.status === 'RESOLVED').length
    }
  })

  return {
    conflicts,
    searchQuery,
    filteredConflicts,  // ← Se reactualiza automáticamente
    activeConflicts,
    conflictStats
  }
})
```

**Uso en componente:**

```vue
<template>
  <!-- Se actualiza automáticamente cuando searchQuery cambia -->
  <ConflictCard v-for="conflict in conflictStore.filteredConflicts" />

  <!-- Estadísticas reactivas -->
  <StatsDisplay :stats="conflictStore.conflictStats" />
</template>

<script setup>
const conflictStore = useConflictStore()

// v-model actualiza searchQuery
const updateSearch = (query) => {
  conflictStore.setSearchQuery(query)
  // filteredConflicts se actualiza automáticamente!
}
</script>
```

**Ventajas:**
-  Búsqueda en tiempo real SIN necesidad de button
-  Estadísticas siempre sincronizadas
-  Rendimiento optimizado (memorización)

---

####  `Rutes Dinámicas` - Navegación por ID

**Archivo:** `src/router/index.js`

```javascript
import { createRouter, createWebHistory } from 'vue-router'
import ConflictList from '../views/ConflictList.vue'
import ConflictDetail from '../views/ConflictDetail.vue'

const routes = [
  {
    path: '/',
    name: 'ConflictList',
    component: ConflictList
  },
  {
    path: '/conflicts/:id',  // ← Parámetro dinámico
    name: 'ConflictDetail',
    component: ConflictDetail,
    props: true  // ← Pasar :id como prop
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
```

**Uso desde componente hijo:**

```vue
<!-- ConflictCard.vue - Navegar a detalle -->
<template>
  <router-link :to="`/conflicts/${conflict.id}`" class="btn btn-primary">
    {{ t('conflicts.details') }}
  </router-link>
</template>
```

**En la vista de detalle:**

```vue
<!-- ConflictDetail.vue - Recibir el ID -->
<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useConflictStore } from '../stores/conflictStore'

const route = useRoute()
const conflictStore = useConflictStore()

// Recibir el ID de la URL
onMounted(() => {
  conflictStore.fetchConflictById(route.params.id)  // ← ID desde URL
})

const conflict = computed(() => conflictStore.currentConflict)
</script>

<template>
  <div v-if="conflict">
    <h1>{{ conflict.name }}</h1>
    <!-- Mostrar datos del conflicto -->
  </div>
</template>
```

**Rutas disponibles:**
- `/` → ConflictList
- `/conflicts/123` → ConflictDetail con ID=123
- `/countries` → CountryList
- `/about` → Acerca de

---

### 4⃣ ESTRUCTURA Y REUTILIZACIÓN

####  `Pinia Store` - Gestión Global de Estado

**Archivo:** `src/stores/conflictStore.js`

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { conflictService } from '../services/api'

export const useConflictStore = defineStore('conflict', () => {
  // Estado reactivo
  const conflicts = ref([])
  const currentConflict = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Acciones (métodos)
  async function fetchConflicts() {
    loading.value = true
    try {
      const response = await conflictService.getAllConflicts()
      conflicts.value = response.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function createConflict(data) {
    const response = await conflictService.createConflict(data)
    conflicts.value.push(response.data)
    return response.data
  }

  return {
    // Estado
    conflicts,
    currentConflict,
    loading,
    error,

    // Acciones
    fetchConflicts,
    createConflict
  }
})
```

**Uso en componentes:**

```vue
<script setup>
import { useConflictStore } from '../stores/conflictStore'

const conflictStore = useConflictStore()

// Llamar acciones
conflictStore.fetchConflicts()

// Acceder a estado
console.log(conflictStore.conflicts)  // Array de conflictos
</script>

<template>
  <!-- Acceso a estado del store -->
  <div v-if="conflictStore.loading">Cargando...</div>
  <div>Total: {{ conflictStore.conflicts.length }}</div>
</template>
```

**Ventajas:**
-  Estado compartido entre componentes
-  Lógica centralizada
-  Reactividad automática

---

####  `Slots` - Componentes Flexibles

**Archivo:** `src/components/CountryCard.vue` (contenedor)

```vue
<template>
  <div class="country-card">
    <div class="card-image">
      <img :src="getFlagUrl(country.code)" :alt="country.name" />
    </div>
    <div class="card-content">
      <h3>{{ country.name }}</h3>
      <p class="country-code">{{ country.code }}</p>

      <!-- ← SLOT: Espacio flexible para contenido -->
      <slot></slot>

      <!-- ← SLOT CON NOMBRE: Contenido específico -->
      <slot name="footer"></slot>
    </div>
  </div>
</template>
```

**Uso en padre - `CountryList.vue`:**

```vue
<template>
  <div class="countries-grid">
    <CountryCard v-for="country in countryStore.filteredCountries" :country="country">
      <!-- Contenido del slot default -->
      <div v-if="country.conflicts?.length > 0" class="conflicts-info">
        <p> {{ country.conflicts.length }} conflictos</p>
      </div>

      <!-- Contenido del slot "footer" -->
      <template #footer>
        <button @click="viewCountry(country.id)">Ver detalles</button>
      </template>
    </CountryCard>
  </div>
</template>
```

**Resultado:**
-  Componente reutilizable
-  Contenido flexible desde el padre
-  Sin necesidad de props adicionales

---

### 5⃣ BONUS - CARACTERÍSTICAS EXTRA

####  Banderas Automáticas con Flag Icons API

**Archivo:** `src/components/ConflictCard.vue` y `ConflictDetail.vue`

```javascript
const getFlagUrl = (countryCode) => {
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/1x1/${countryCode?.toLowerCase()}.svg`
}
```

**En el template:**

```vue
<img
  v-if="conflict.country?.code"
  :src="getFlagUrl(conflict.country.code)"
  :alt="conflict.country.name"
  class="flag-icon"
/>
```

**Resultado:**
-  Bandera de España para código "ES"
-  Bandera de Francia para código "FR"
-  Bandera de Ucrania para código "UA"
-  Sin necesidad de descargar imágenes localmente

---

####  Multidioma (Catalán/Inglés)

**Archivo:** `src/i18n/index.js`

```javascript
import ca from './locales/ca.json'
import en from './locales/en.json'

const messages = {
  ca,
  en
}

const locale = ref(localStorage.getItem('language') || 'ca')

export const useI18n = () => {
  const t = (key) => {
    const keys = key.split('.')
    let message = messages[locale.value]
    for (const k of keys) {
      message = message?.[k]
    }
    return message || key
  }
  return { t, locale }
}
```

**Uso en componentes:**

```vue
<script setup>
import { useI18n } from '../i18n'

const { t, locale } = useI18n()
</script>

<template>
  <!-- Traducciones dinámicas -->
  <h1>{{ t('conflicts.title') }}</h1>
  <p>{{ t('conflicts.search') }}</p>

  <!-- Selector de idioma -->
  <select v-model="locale">
    <option value="ca">Català</option>
    <option value="en">English</option>
  </select>
</template>
```

**Archivos de traducción:**
- `src/i18n/locales/ca.json` - Catalán
- `src/i18n/locales/en.json` - Inglés

---

##  Matriz de Requisitos

| Requisito | Archivo | Línea | Descripción |
|-----------|---------|-------|------------|
| **v-model** | SearchBar.vue | 2-8 | Búsqueda en tiempo real |
| **v-bind** | ConflictCard.vue | 5-12 | Clases y atributos dinámicos |
| **v-for** | ConflictList.vue | 40 | Renderización de lista |
| **v-if** | ConflictList.vue | 30-40 | Estados (loading, error, vacío) |
| **Props** | ConflictCard.vue | 50 | Recibir datos de conflicto |
| **Emits** | ConflictCard.vue | 60 | Evento de eliminación |
| **Computed** | conflictStore.js | 15-25 | Búsqueda y estadísticas |
| **Rutas** | router/index.js | 12-18 | Navegación por ID |
| **Pinia** | stores/ | Todos | Gestión de estado global |
| **Slots** | CountryCard.vue | 8 | Contenido flexible |
| **Banderas** | ConflictCard.vue | 65 | Country Flags API |
| **i18n** | App.vue | 25-30 | Multidioma Català/English |

---

##  Conclusión

Esta aplicación implementa **CORRECTAMENTE** todos los requisitos técnicos:

 Directives: v-model, v-bind, v-for, v-if
 Comunicación: Props & Emits
 Lógica: Computed Properties & Rutas Dinámicas
 Estructura: Pinia Store & Slots
 Bonus: Banderas, i18n, Responsive
