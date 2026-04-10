# Global Conflict Monitor - Frontend Vue 3

Una aplicación web moderna construida con **Vue 3**, **Pinia** y **Vue Router** para monitorizar conflictos globales en tiempo real.

##  Características

 **Listado de Conflictos** con filtrado en tiempo real
 **Detalle de Conflictos** jerarquizado y completo
 **Gestión de Países** implicados
 **Banderas Automáticas** de países (API CDN)
 **Multidioma** (Català / English)
 **Design Responsive** para escriborio y móvil
 **Pinia Store** para gestión global de estado
 **Vue Router** con rutas dinámicas
 **Búsqueda en Tiempo Real** (Computed Properties)

##  Requisitos Previos

- **Node.js** >= 16
- **npm** >= 8

##  Instalación

### 1. Navegar a la carpeta del proyecto

```bash
cd /home/usuario/Descargas/Conflict\ monitor/Frontend+vue
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la URL de la API

Edita `vite.config.js` y asegúrate de que el proxy apunta a tu servidor Backend:

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',  // Cambia según tu Backend
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '')
  }
}
```

##  Ejecutar la Aplicación

### Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Modo Build (Producción)

```bash
npm run build
```

Genera una carpeta `dist/` con los archivos optimizados.

### Preview de Producción

```bash
npm run preview
```

##  Requisitos Técnicos Implementados

###  Directives de Reactividad

- **v-model**: Captura de datos en formularios (SearchBar, CreateForm)
- **v-bind**: Binding dinámico de clases CSS según estado (`status-${conflict.status}`)
- **v-for**: Renderización de listas (conflictos, períodos, eventos)
- **v-if**: Gestión de estados (loading, error, empty)

###  Comunicación entre Componentes

- **Props**: `ConflictCard` recibe datos del conflicto
- **Emits**: Eventos de eliminación comunicados al componente padre

###  Lógica y Navegación

- **Computed Properties**:
  - `filteredConflicts`: Búsqueda en tiempo real
  - `activeConflicts`: Contador de conflictos activos
  - `conflictStats`: Estadísticas globales
  - `sortedEvents`: Ordenamiento de eventos por fecha

- **Rutes Dinámicas**: `/conflicts/:id` para ver detalle

### Estructura y Reutilización

- **Pinia Store**: Gestión de estado global (conflictos, países)
- **Slots**: Componente `CountryCard` usa slots para contenido flexible
- **Composables**: Custom hook `useI18n()` para multidioma

##  Estructura del Proyecto

```
src/
 main.js                 # Punto de entrada
 App.vue                 # Componente raíz
 router/
    index.js            # Configuración de Vue Router
 stores/
    conflictStore.js    # Pinia Store para conflictos
    countryStore.js     # Pinia Store para países
 views/
    ConflictList.vue    # Listado de conflictes
    ConflictDetail.vue  # Detalle de conflicto
    CountryList.vue     # Listado de países
    About.vue           # Acerca de
 components/
    SearchBar.vue       # Buscador
    ConflictCard.vue    # Tarjeta de conflicto
    CountryCard.vue     # Tarjeta de país (con <slot>)
    StatsDisplay.vue    # Mostrador de estadísticas
 services/
    api.js              # Servicios HTTP con Axios
 i18n/
    index.js            # Configuración de i18n
    locales/
        ca.json         # Traducción al Català
        en.json         # Traducción al English
 assets/
     style.css           # Estilos globales
```

##  Características Bonus Implementadas

###  Banderas Automáticas
Las banderas de países se cargan automáticamente desde **lipis/flag-icons** CDN:
```javascript
const getFlagUrl = (countryCode) => {
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons/flags/1x1/${countryCode?.toLowerCase()}.svg`
}
```

###  Multidioma
La aplicación soporta Català e Inglés. El idioma se persiste en localStorage:
```vue
<select v-model="currentLanguage" @change="changeLanguage">
  <option value="ca">Català</option>
  <option value="en">English</option>
</select>
```

###  Design Responsive
Todos los componentes se adaptan automáticamente a móvil, tablet y escritorio con media queries.

###  Persistencia de Datos
Los datos de la API se cargan automáticamente al montar cada componente.

##  Endpoints API Esperados

La aplicación espera los siguientes endpoints en el Backend:

```
GET    /api/conflicts           # Listado de conflictos
GET    /api/conflicts/:id       # Detalle de conflicto
POST   /api/conflicts           # Crear conflicto
PUT    /api/conflicts/:id       # Actualizar conflicto
DELETE /api/conflicts/:id       # Eliminar conflicto

GET    /api/countries           # Listado de países
GET    /api/countries/:id       # Detalle de país

GET    /api/events              # Listado de eventos
GET    /api/factions            # Listado de facciones
```

##  Estilos y Diseño

- **Colores principales**: Gradiente de púrpura (#667eea a #764ba2)
- **Tipografía**: System fonts para mejor rendimiento
- **Componentes**: Tarjetas con sombras, badges de estado, timeline de eventos
- **Contraste**: AAA compliance para accesibilidad

##  Debugging

Para debugging de API calls, abre las Developer Tools:
- **F12** o **Ctrl+Shift+I** (Windows/Linux)
- **Cmd+Option+I** (Mac)

Navega a la pestaña **Network** para ver las requests HTTP.

##  Librerías Utilizadas

- **[Vue 3](https://vuejs.org/)** - Framework progresivo
- **[Vue Router](https://router.vuejs.org/)** - Enrutamiento
- **[Pinia](https://pinia.vuejs.org/)** - Gestión de estado
- **[Axios](https://axios-http.com/)** - Cliente HTTP
- **[Vite](https://vitejs.dev/)** - Build tool moderno
- **[flag-icons](https://flagicons.css.org/)** - Iconos de banderas

##  Deployment

### Netlify
1. Ejecuta `npm run build`
2. Arrastra la carpeta `dist/` a Netlify

### Vercel
```bash
npx vercel --prod
```

### GitHub Pages
Sigue la [guía oficial de Vue + GitHub Pages](https://vitejs.dev/guide/static-deploy.html#github-pages)

##  Licencia

Este proyecto es educativo.

---

