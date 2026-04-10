#  Índice Completo del Proyecto - Global Conflict Monitor

##  Estructura de Archivos

###  Configuración Principal

```
Frontend+vue/
 package.json                    Dependencias y scripts npm
 vite.config.js                 Configuración Vite + proxy API
 index.html                      Archivo HTML principal
 .gitignore                      Archivos ignorados por Git
 .env.example                    Variables de entorno (template)
```

---

###  Documentación

| Archivo | Propósito |
|---------|-----------|
| **README.md** | Documentación completa del proyecto |
| **QUICKSTART.md** | Guía de inicio rápido (30 líneas para empezar) |
| **EJEMPLOS_CODIGO.md** | Ejemplos detallados de cada requisito técnico |
| **ESTRUCTURA_PROYECTO.md** | Este archivo (índice completo) |

---

###  Carpeta `src/` - Código Principal

```
src/
 main.js                         Punto de entrada (crea la app Vue)
 App.vue                         Componente raíz (layout principal)
```

---

###  Rutas - `src/router/`

```
src/router/
 index.js                        Definición de todas las rutas
                                    - / → Inicio (ConflictList)
                                    - /conflicts/:id → Detalle
                                    - /countries → Lista de países
                                    - /about → Página informativa
```

**Rutas Implementadas:**
-  `/` - Listado de conflictos
-  `/conflicts/:id` - Detalle de un conflicto específico
-  `/countries` - Lista de países implicados
-  `/about` - Información de la aplicación

---

###  Store Global - `src/stores/`

```
src/stores/
 conflictStore.js                Estado global de conflictos
                                   - fetch, create, update, delete
                                   - filteredConflicts (Computed Property)
                                   - conflictStats (Estadísticas)

 countryStore.js                 Estado global de países
                                    - fetch, search
                                    - filteredCountries (Computed Property)
```

**Métodos Disponibles en `conflictStore`:**
| Método | Descripción |
|--------|------------|
| `fetchConflicts()` | Obtiene todos los conflictos de la API |
| `fetchConflictById(id)` | Obtiene un conflicto específico |
| `createConflict(data)` | Crea un nuevo conflicto |
| `updateConflict(id, data)` | Actualiza un conflicto |
| `deleteConflict(id)` | Elimina un conflicto |
| `setSearchQuery(query)` | Actualiza el término de búsqueda |

---

###  Vistas - `src/views/`

```
src/views/
 ConflictList.vue                Página principal (listado)
                                   - Búsqueda en tiempo real
                                   - Formulario para crear conflicte
                                   - Estadísticas globales
                                   - Estados: loading, error, empty

 ConflictDetail.vue              Página de detalles
                                   - Información jerarquizada
                                   - Listado de facciones
                                   - Timeline de eventos
                                   - Botón eliminar

 CountryList.vue                 Página de países
                                   - Grid de banderas
                                   - Búsqueda por país
                                   - Contador de conflictos

 About.vue                        Página informativa
                                    - Documentación de requisitos
                                    - Explicación de tecnologías
```

---

###  Componentes Reutilizables - `src/components/`

#### Componentes Principales

| Componente | Props | Emits | Propósito |
|-----------|-------|-------|-----------|
| **SearchBar.vue** | `modelValue`, `placeholder` | `update:modelValue` | Buscador con v-model |
| **ConflictCard.vue** | `conflict` | `delete` | Tarjeta de conflicto (Props + Emits) |
| **CountryCard.vue** | `country` | - | Tarjeta de país (con <slot>) |
| **StatsDisplay.vue** | `stats` | - | Mostrador de estadísticas |
| **ConflictFilter.vue** | - | `update:status`, `update:sort` | Filtros avanzados |
| **Pagination.vue** | `currentPage`, `itemsPerPage`, `totalItems` | `update:currentPage` | Paginación |
| **DateRangePicker.vue** | `dateFrom`, `dateTo` | `update:dateFrom`, `update:dateTo` | Filtro de fechas |
| **LoadingSpinner.vue** | `message` | - | Indicador de carga |
| **Toast.vue** | `message`, `type`, `duration`, `visible` | `close` | Notificaciones |
| **Modal.vue** | `visible`, `title` | `close`, `confirm` | Diálogo modal |

**Uso de Directives en Componentes:**
-  `SearchBar.vue` - Usa **v-model**
-  `ConflictCard.vue` - Usa **v-bind** para clases dinámicas
-  `ConflictList.vue` - Usa **v-for** para renderizar cards
-  Todos usan **v-if** para estados condicionales

---

###  Servicios API - `src/services/`

```
src/services/
 api.js                          Cliente Axios + endpoints
                                    - conflictService
                                    - countryService
                                    - eventService
                                    - factionService
```

**Endpoints Disponibles:**

```javascript
// Conflictos
GET    /api/conflicts
GET    /api/conflicts/:id
POST   /api/conflicts
PUT    /api/conflicts/:id
DELETE /api/conflicts/:id

// Países
GET    /api/countries
GET    /api/countries/:id

// Eventos
GET    /api/events
POST   /api/events

// Facciones
GET    /api/factions
POST   /api/factions
```

---

###  Internacionalización - `src/i18n/`

```
src/i18n/
 index.js                        Configuración de i18n + funciones

 locales/
     ca.json                     Términos en Catalán
     en.json                     Términos en Inglés
```

**Soporta:**
-  Catalán (ca) - Predeterminado
-  English (en)
-  Persistencia en localStorage
-  Cambio dinámico de idioma

---

###  Estilos - `src/assets/`

```
src/assets/
 style.css                       Estilos globales
                                    - Variables CSS
                                    - Reset global
                                    - Scrollbar personalizado
                                    - Utility classes
                                    - Media queries responsive
```

**Variables CSS Disponibles:**
```css
--primary-color: #667eea
--secondary-color: #764ba2
--success-color: #22c55e
--danger-color: #ef4444
--warning-color: #f97316
```

---

##  Mapeo de Requisitos a Archivos

###  Requisito: v-model

**Archivos que implementan:**
1. `src/components/SearchBar.vue` (línea 2-8)
   - Captura de búsqueda en tiempo real
   - Usage: `<SearchBar v-model="searchQuery" />`

2. `src/views/ConflictList.vue` (línea 28)
   - Formulario de creación
   - Usage: `v-model="formData.name"`

---

###  Requisito: v-bind (:)

**Archivos que implementan:**
1. `src/components/ConflictCard.vue` (línea 3)
   - Clases dinámicas según estado
   - Usage: `:class=`status-${conflict.status}`

2. `src/components/ConflictCard.vue` (línea 9)
   - Atributos de imagen dinámicos
   - Usage: `:src="getFlagUrl(country.code)"`

3. `src/views/ConflictList.vue` (línea 5)
   - Binding de router-link
   - Usage: `:to=`/conflicts/${conflict.id}`

---

###  Requisito: v-for

**Archivos que implementan:**
1. `src/views/ConflictList.vue` (línea 40)
   - Renderización de conflictos
   - Usage: `v-for="conflict in filteredConflicts"`

2. `src/views/ConflictDetail.vue` (línea 52)
   - Listado de facciones
   - Usage: `v-for="faction in conflict.factions"`

3. `src/views/CountryList.vue` (línea 30)
   - Grid de países
   - Usage: `v-for="country in filteredCountries"`

---

###  Requisito: v-if / v-else

**Archivos que implementan:**
1. `src/views/ConflictList.vue` (líneas 30-43)
   - Estados: loading, error, empty, content

2. `src/views/ConflictDetail.vue` (líneas 3-20)
   - Mostrar/ocultar secciones

3. `src/components/SearchBar.vue` (línea 7)
   - Botón limpiar condicional

---

###  Requisito: Props

**Archivos que implementan:**
1. `src/components/ConflictCard.vue` (línea 50)
   - Recibe `conflict` del padre
   - Uso: `<ConflictCard :conflict="conflict" />`

2. `src/components/CountryCard.vue` (línea 20)
   - Recibe `country` del padre

3. `src/components/StatsDisplay.vue` (línea 35)
   - Recibe `stats` del padre

---

###  Requisito: Emits

**Archivos que implementan:**
1. `src/components/ConflictCard.vue` (línea 52)
   - Emite evento `delete`
   - Uso: `@delete="deleteConflict(id)"`

2. `src/components/SearchBar.vue` (línea 7)
   - Emite `update:modelValue`

3. `src/components/Pagination.vue` (línea 30)
   - Emite `update:currentPage`

---

###  Requisito: Computed Properties

**Archivos que implementan:**
1. `src/stores/conflictStore.js` (línea 15)
   - `filteredConflicts` - Búsqueda en tiempo real

2. `src/stores/conflictStore.js` (línea 25)
   - `activeConflicts` - Contador de activos

3. `src/stores/conflictStore.js` (línea 30)
   - `conflictStats` - Estadísticas globales

4. `src/views/ConflictDetail.vue` (línea 72)
   - `sortedEvents` - Ordenar eventos por fecha

---

###  Requisito: Rutes Dinámicas

**Archivos que implementan:**
1. `src/router/index.js` (línea 15-20)
   - Ruta `/conflicts/:id`

2. `src/views/ConflictDetail.vue` (línea 75)
   - Lee parámetro `route.params.id`

3. `src/components/ConflictCard.vue` (línea 48)
   - Enlaza a detalle dinámicamente

---

###  Requisito: Pinia Store

**Archivos que implementan:**
1. `src/stores/conflictStore.js`
   - Store completo para conflictos
   - Métodos: fetch, create, update, delete

2. `src/stores/countryStore.js`
   - Store para países
   - Métodos: fetch, search

---

###  Requisito: Slots

**Archivos que implementan:**
1. `src/components/CountryCard.vue` (línea 8)
   - Slot por defecto
   - Usado en: `src/views/CountryList.vue` (línea 25)

2. `src/components/Modal.vue` (línea 10-15)
   - Slot default + slot nombrado "footer"

---

###  Bonus: Banderas

**Archivos que implementan:**
- `src/components/ConflictCard.vue` (línea 65)
- `src/components/ConflictDetail.vue` (línea 140)
- `src/components/CountryCard.vue` (línea 35)
- URL: `https://cdn.jsdelivr.net/gh/lipis/flag-icons/...`

---

###  Bonus: Multidioma

**Archivos que implementan:**
1. `src/i18n/index.js` - Lógica de i18n
2. `src/App.vue` (línea 15-17) - Selector de idioma
3. `src/i18n/locales/ca.json` - Traducciones Catalán
4. `src/i18n/locales/en.json` - Traducciones English

---

##  Cómo Ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor (desarrollo)
npm run dev

# 3. Acceder en navegador
http://localhost:5173
```

---

##  Estadísticas del Proyecto

```
Archivos Vue (.vue):       11 componentes
Archivos JavaScript (.js): 6 archivos
Archivos JSON (.json):     2 traducciones
Líneas de código:          ~2500+
Componentes:               11 (8 reutilizables + 4 vistas)
Stores:                    2 (Pinia)
Rutas:                     4
Idiomas:                   2 (Catalán + Inglés)
```

---

##  Checklist de Requisitos

-  v-model (SearchBar, formularios)
-  v-bind (clases, atributos, estilos)
-  v-for (listas con :key)
-  v-if / v-else (estados)
-  Props (comunicación padre → hijo)
-  Emits (comunicación hijo → padre)
-  Computed Properties (reactividad)
-  Rutes Dinámicas (/conflicts/:id)
-  Pinia Store (estado global)
-  Slots (<slot> en CountryCard)
-  Banderas (Flag Icons API)
-  Multidioma (Català + English)
-  Design Responsive (mobile-first)
-  Gestión de errores y loading states

---

##  Para Aprender

Los mejores ejemplos para estudiar cada concepto:

| Concepto | Ver Archivo | Líneas |
|----------|------------|--------|
| v-model | SearchBar.vue | 2-12 |
| v-bind | ConflictCard.vue | 3-20 |
| v-for | ConflictList.vue | 40-45 |
| v-if | ConflictList.vue | 30-43 |
| Props | ConflictCard.vue | 47-53 |
| Emits | ConflictCard.vue | 52-54 |
| Computed | conflictStore.js | 15-35 |
| Routes | router/index.js | 1-30 |
| Store | conflictStore.js | 1-50 |
| Slots | CountryCard.vue | 1-40 |

---

**Estructurado con  para aprendizaje de Vue 3**
