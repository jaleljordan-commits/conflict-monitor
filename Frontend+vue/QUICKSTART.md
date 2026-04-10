#  Guía de Inicio Rápido - Global Conflict Monitor

##  Pasos Iniciales

### 1Instalar Dependencias

```bash
cd /home/usuario/Descargas/Conflict\ monitor/Frontend+vue
npm install
```

**Esto instalará:**
- Vue 3
- Pinia (State Management)
- Vue Router (Routing)
- Axios (HTTP Client)
- Vite (Build Tool)

### 2 Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

**La aplicación estará disponible en:**
 **http://localhost:5173**

### 3 Verificar que el Backend está corriendo

Asegúrate de que tu API Backend esté corriendo en `http://localhost:8080`

Si tienes el Backend en otro puerto, edita `vite.config.js`:

```javascript
proxy: {
  '/api': {
    target: 'http://tu-host:tu-puerto',  // ← Cambia aquí
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '')
  }
}
```

---

##  Estructura de Carpetas Explicada

```
Frontend+vue/

 index.html                    # Archivo HTML principal
 package.json                  # Dependencias y scripts
 vite.config.js               # Configuración de Vite y proxy API

 src/
    main.js                  # Punto de entrada (monta la app)
    App.vue                  # Componente raíz (layout principal)

    router/
       index.js             # Definición de rutas

    stores/                  #  PINIA STATE MANAGEMENT
       conflictStore.js     # Store para conflictos
       countryStore.js      # Store para países

    views/                   #  PANTALLAS PRINCIPALES
       ConflictList.vue     # Listado de conflictos
       ConflictDetail.vue   # Detalle de un conflicto
       CountryList.vue      # Listado de países
       About.vue            # Página de información

    components/              #  COMPONENTES REUTILIZABLES
       SearchBar.vue        # v-model (búsqueda)
       ConflictCard.vue     # Props + Emits (tarjeta)
       CountryCard.vue      # <slot> (tarjeta flexible)
       StatsDisplay.vue     # Computed Properties
       ConflictFilter.vue   # Filtros avanzados
       Pagination.vue       # Paginación
       DateRangePicker.vue  # Filtro de fechas

    services/                #  LLAMADAS A API
       api.js               # Axios client + endpoints

    i18n/                    #  INTERNACIONALIZACIÓN
       index.js             # Configuración i18n
       locales/
           ca.json          # Traducciones Catalán
           en.json          # Traducciones Inglés

    assets/
        style.css            # Estilos globales

 README.md                     # Documentación completa
 .gitignore                   # Archivos ignorados por Git
 .env.example                 # Variables de entorno (template)
```

---

##  Requisitos Técnicos Implementados

###  **Directives de Reactividad**

#### 1. **v-model** ← Captura bidireccional de datos
```vue
<!-- SearchBar.vue - Búsqueda en tiempo real -->
<input v-model="modelValue" @input="$emit('update:modelValue', $event.target.value)" />
```
**Ubicación:** `src/components/SearchBar.vue`

#### 2. **v-bind (:)** ← Binding dinámico
```vue
<!-- ConflictCard.vue - Clases dinámicas según estado -->
<span class="status-badge" :class="`status-${conflict.status?.toLowerCase()}`">
```
**Ubicación:** `src/components/ConflictCard.vue`

#### 3. **v-for** ← Renderización de listas
```vue
<!-- ConflictList.vue - Listado de conflictos -->
<ConflictCard v-for="conflict in conflictStore.filteredConflicts" :key="conflict.id" />
```
**Ubicación:** `src/views/ConflictList.vue`

#### 4. **v-if** ← Gestión de estados
```vue
<!-- ConflictList.vue - Estados diferentes -->
<div v-if="conflictStore.loading">Cargando...</div>
<div v-else-if="conflictStore.error">Error...</div>
<div v-else-if="conflictStore.filteredConflicts.length === 0">Sin datos</div>
<div v-else>Contenido</div>
```
**Ubicación:** `src/views/ConflictList.vue`

---

###  **Comunicación entre Componentes**

#### 1. **Props** ← Pasar datos a componentes hijos
```vue
<!-- ConflictCard.vue -->
<script setup>
defineProps({
  conflict: { type: Object, required: true }
})
</script>
```
**Ubicación:** `src/components/ConflictCard.vue:4`

#### 2. **Emits** ← Comunicar acciones al padre
```vue
<!-- ConflictCard.vue -->
<button @click="$emit('delete')">Eliminar</button>

<!-- ConflictList.vue (padre) -->
<ConflictCard @delete="deleteConflict(conflict.id)" />
```
**Ubicación:** `src/components/ConflictCard.vue:50` y `src/views/ConflictList.vue:90`

---

###  **Lógica y Navegación**

#### 1. **Computed Properties** ← Datos derivados reactivos
```javascript
// conflictStore.js - Búsqueda en tiempo real
const filteredConflicts = computed(() => {
  if (!searchQuery.value.trim()) return conflicts.value
  return conflicts.value.filter(conflict =>
    conflict.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// conflictStore.js - Estadísticas
const conflictStats = computed(() => ({
  total: conflicts.value.length,
  active: activeConflicts.value.length,
  resolved: conflicts.value.filter(c => c.status === 'RESOLVED').length
}))
```
**Ubicación:** `src/stores/conflictStore.js:13-52`

#### 2. **Rutes Dinámicas** ← Navegación por ID
```javascript
// router/index.js
{
  path: '/conflicts/:id',
  name: 'ConflictDetail',
  component: ConflictDetail,
  props: true
}

// ConflictDetail.vue - Accede al ID
const route = useRoute()
conflictStore.fetchConflictById(route.params.id)
```
**Ubicación:** `src/router/index.js:15-20` y `src/views/ConflictDetail.vue:75`

---

###  **Estructura y Reutilización**

#### 1. **Pinia Store** ← Gestión global de estado
```javascript
// conflictStore.js - Acceso global
const conflictStore = useConflictStore()

// Desde cualquier componente
conflictStore.fetchConflicts()
conflictStore.filteredConflicts
conflictStore.conflictStats
```
**Ubicación:** `src/stores/conflictStore.js` y `src/stores/countryStore.js`

#### 2. **Slots** ← Componentes flexibles
```vue
<!-- CountryCard.vue (componente contenedor) -->
<div class="card-content">
  <h3>{{ country.name }}</h3>
  <slot></slot>  <!-- ← Contenido flexible -->
</div>

<!-- CountryList.vue (padre) - usa el slot -->
<CountryCard v-for="country in countries" :country="country">
  <div v-if="country.conflicts?.length > 0">
     {{ country.conflicts.length }} conflictos
  </div>
</CountryCard>
```
**Ubicación:** `src/components/CountryCard.vue:8` y `src/views/CountryList.vue:25`

---

##  Bonus Implementados

###  **Banderas Automáticas**
```javascript
// Carga banderas desde CDN automáticamente
const getFlagUrl = (countryCode) => {
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/1x1/${countryCode?.toLowerCase()}.svg`
}
```
Usado en: `ConflictCard.vue`, `ConflictDetail.vue`, `CountryCard.vue`

###  **Multidioma (Catalán/Inglés)**
```vue
<select v-model="currentLanguage">
  <option value="ca">Català</option>
  <option value="en">English</option>
</select>
```
- Persistencia en localStorage
- Traducciones en `src/i18n/locales/`

###  **Design Responsive**
- Mobile-first approach
- Media queries para 480px, 768px, 1024px
- Grid y flexbox adaptativos

###  **Persistencia**
- Idioma guardado en localStorage
- Datos cacheados en Pinia Store

---

##  Comandos Disponibles

| Comando | Descripción |
|---------|------------|
| `npm run dev` |  Inicia servidor de desarrollo |
| `npm run build` |  Compila para producción |
| `npm run preview` |  Previsualiza build de producción |

---

##  Troubleshooting

###  "Cannot GET /api/conflicts"
**Solución:** Verifica que el Backend esté corriendo y el proxy esté configurado correctamente en `vite.config.js`

###  "Module not found"
**Solución:** Ejecuta `npm install` nuevamente

###  El idioma no persiste
**Solución:** Verifica que localStorage esté habilitado en el navegador

---

##  Documentación Adicional

- [Vue 3 Docs](https://vuejs.org/)
- [Pinia Docs](https://pinia.vuejs.org/)
- [Vue Router Docs](https://router.vuejs.org/)
- [Vite Docs](https://vitejs.dev/)

---

**¡Ya está todo listo!  Ahora ejecuta `npm run dev` y disfruta de la aplicación.**
