#  Deployment - Global Conflict Monitor

Guía para desplegar la aplicación Vue 3 en producción.

---

##  Pre-requisitos

 El Frontend está construido con Vite
 Backend API está correctamente configurado
 Tienes acceso a una plataforma de hosting

---

##  Build para Producción

### 1. Compilar la aplicación

```bash
npm run build
```

Esto generará una carpeta `dist/` optimizada con:
- HTML minificado
- CSS bundleado y comprimido
- JavaScript treeshaked
- Assets optimizados

### 2. Verificar el build

```bash
npm run preview
```

Esto abre un servidor local que sirve la carpeta `dist/` compilada. Verifica que todo funcione correctamente.

---

##  Opciones de Deployment

###  **Vercel** (Recomendado para Vue + Vite)

#### Paso 1: Conectar repositorio
1. Crea una cuenta en [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub/GitLab/Bitbucket
3. Importa el proyecto

#### Paso 2: Configurar
En las settings de Verce:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

#### Paso 3: Variables de Entorno
Añade a **Settings > Environment Variables:**
```
VITE_API_URL=https://tu-backend.com/api
```

#### Paso 4: Deploy
```bash
npm i -g vercel
vercel
```

---

###  **Netlify**

#### Opción A: Interfaz Web
1. Crea cuenta en [netlify.com](https://netlify.com)
2. Click en "Add new site"
3. Importa desde Git repository
4. Configurar build:
   - Build command: `npm run build`
   - Publish directory: `dist`

#### Opción B: CLI
```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

---

###  **GitHub Pages**

#### Paso 1: Configurar
Edita `vite.config.js`:
```javascript
export default {
  base: '/conflict-monitor/',  // Si está en subdirectorio
  // ... resto de config
}
```

#### Paso 2: Añadic script en `package.json`
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  },
  "devDependencies": {
    "gh-pages": "^4.0.0"
  }
}
```

#### Paso 3: Deploy
```bash
npm install --save-dev gh-pages
npm run deploy
```

---

###  **Firebase Hosting**

#### Paso 1: Instalar CLI
```bash
npm install -g firebase-tools
firebase login
firebase init
```

#### Paso 2: Configurar `firebase.json`
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

#### Paso 3: Deploy
```bash
npm run build
firebase deploy
```

---

###  **AWS S3 + CloudFront**

#### Paso 1: Crear bucket S3
```bash
aws s3 mb s3://conflict-monitor-frontend
```

#### Paso 2: Build y upload
```bash
npm run build

# Subir archivos
aws s3 sync dist/ s3://conflict-monitor-frontend \
  --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "index.html"

# Index con no-cache
aws s3 cp dist/index.html s3://conflict-monitor-frontend/ \
  --cache-control "no-cache, no-store, must-revalidate" \
  --content-type "text/html"
```

#### Paso 3: Configurar CloudFront
- Crear distribución CloudFront
- Origen: S3 bucket
- Comportamiento default: Redirects a index.html

---

###  **Docker** (Para entornos corporativos)

#### Paso 1: Crear Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Paso 2: Crear nginx.conf
```nginx
server {
  listen 80;
  location / {
    root /usr/share/nginx/html;
    try_files $uri $uri/ /index.html;
  }
  location /api {
    proxy_pass http://backend:8080;
  }
}
```

#### Paso 3: Build y run
```bash
docker build -t conflict-monitor .
docker run -p 80:80 conflict-monitor
```

---

##  Configuración de API

Asegúrate de que tu Backend API está accesible y configurado correctamente.

### Variantes de Configuración

#### Local
```javascript
// vite.config.js
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true
  }
}
```

#### Producción
Edita `.env.local`:
```env
VITE_API_URL=https://api.tudominio.com
```

#### Con variables de entorno
```javascript
// En los componentes
const apiUrl = import.meta.env.VITE_API_URL
```

---

##  Recomendaciones de Seguridad

### 1. CORS Configurado
Asegúrate de que tu Backend permite peticiones desde tu dominio:
```javascript
// Backend (Spring Boot)
@Configuration
public class CorsConfig {
  @Bean
  public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://tudominio.com"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
    // ...
  }
}
```

### 2. Variables Sensibles
-  NO guardes tokens en localStorage
-  Usa HttpOnly cookies en vez
-  Implementa refresh tokens
-  Valida siempre en el Backend

### 3. Headers de Seguridad
```javascript
// Backend debe incluir
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'
```

---

##  Optimizaciones

### 1. Compresión
La mayoría de hostings hace gzip automático, pero verifica:
```bash
# Comprobar tamaño
ls -lh dist/
# Deberías ver: ~50-100KB comprimido
```

### 2. Caching
```javascript
// vite.config.js
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'vendor': ['vue', 'vue-router', 'pinia', 'axios']
      }
    }
  }
}
```

### 3. Lazy Loading
Ya está implementado en Vue Router:
```javascript
// router/index.js
component: () => import('../views/ConflictDetail.vue')
```

---

##  Monitoreo y Logging

### Sentry (Error Tracking)
```bash
npm install @sentry/vue @sentry/tracing
```

```javascript
// main.js
import * as Sentry from "@sentry/vue"

Sentry.init({
  dsn: "https://your-sentry-dsn@sentry.io/123456",
  environment: import.meta.env.VITE_ENVIRONMENT,
  tracesSampleRate: 0.1
})
```

### Google Analytics
```bash
npm install vue-gtag
```

```javascript
// main.js
import VueGtag from 'vue-gtag'

app.use(VueGtag, {
  appName: "Global Conflict Monitor",
  pageTrackerScreenviewEnabled: true
}, router)
```

---

##  Checklist de Deployment

- [ ] Build `npm run build` sin errores
- [ ] `dist/` se genera correctamente
- [ ] Preview `npm run preview` funciona
- [ ] Variables de entorno configuradas
- [ ] API Backend en línea
- [ ] CORS configurado
- [ ] SSL/HTTPS habilitado
- [ ] Redirecciones configuradas
- [ ] Caché configurado
- [ ] Monitoreo y logs activados
- [ ] Dominio apropiado
- [ ] Pruebas de funcionamiento

---

##  CI/CD con GitHub Actions

### `.github/workflows/deploy.yml`
```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  Deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'

      - run: npm install
      - run: npm run build

      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

##  Troubleshooting

### Error: "Cannot GET /"
**Causa:** Index.html no se sirve correctamente
**Solución:** Configura redirecciones en tu hosting (try_files, rewrites)

### Error: API no responde
**Causa:** CORS bloqueado
**Solución:** Verifica CORS en Backend

### Aplicación lenta
**Causa:** Assets no comprimidos
**Solución:** Verifica que gzip está habilitado

### Outdated cache
**Causa:** Browser sirve archivos cacheados
**Solución:** Limpia caché o usa hard refresh (Ctrl+Shift+R)

---

##  URLs finales

Una vez deployado, accede:
```
Frontend: https://tudominio.com
Backend:  https://api.tudominio.com
```

---

¡**Listo para producción!**
