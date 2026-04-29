# 📋 Documentació de Desplegament - Global Conflict Monitor

**Data**: 29 d'abril de 2026

---

## 🌐 1. URL Pública del Frontend

```
https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app
```

---

## 🏗️ 2. Esquema de l'Arquitectura Utilitzada

### Diagrama de Components

```
┌─────────────────────────────────────────────────────────────────┐
│                     INTERNET / NAVEGADOR                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────▼─────────────┐
                │   VERCEL (Frontend)       │
                │  Vue 3 + Vite + Pinia     │
                │    Single Page App        │
                │                           │
                │ - ConflictList.vue        │
                │ - CountryList.vue         │
                │ - ConflictDetail.vue      │
                │ - api.js (axios client)   │
                └──────────────┬────────────┘
                               │
                    ┌──────────▼──────────┐
                    │    CORS HEADERS     │
                    │  (Validació Cross   │
                    │   Origin Policy)    │
                    └──────────┬──────────┘
                               │
                ┌──────────────▼──────────────┐
                │   RAILWAY (Backend)        │
                │  Spring Boot 3.1.0         │
                │                            │
                │ Controllers:               │
                │  - ConflictController      │
                │  - CountryController       │
                │  - EventController         │
                │                            │
                │ Services:                  │
                │  - ConflictService         │
                │  - CountryService          │
                │  - EventService            │
                │                            │
                │ CORS Config Validator      │
                └──────────────┬─────────────┘
                               │
                ┌──────────────▼──────────────┐
                │  SUPABASE (Base de Dades)  │
                │  PostgreSQL 12+            │
                │                            │
                │ Taules:                    │
                │  - conflicts               │
                │  - countries               │
                │  - events                  │
                │  - conflict_country        │
                └────────────────────────────┘
```

### Flux de Comunicació per a una Petició

```
1. FRONTEND (Vue 3)
   └─ Axios Client: GET https://railway.app/v1/conflicts
   
2. VERCEL
   └─ Envia petició HTTP/HTTPS
   
3. CORS Check (navegador)
   └─ Verifica header: Access-Control-Allow-Origin
   └─ Comprova si conclict-frontend-d1228znx1-... está autoritzat
   
4. RAILWAY (Spring Boot)
   └─ CorsConfig validate origen
   └─ Si és correcte, processa la petició
   └─ ConflictController executa el mètode
   
5. BASE DE DADES (PostgreSQL)
   └─ JPA/Hibernate consulta la taula conflicts
   └─ Retorna les dades
   
6. RAILWAY (Spring Boot)
   └─ Serialitza ResultSet → JSON
   └─ Afegeix headers CORS
   └─ Envia resposta 200 OK
   
7. NAVEGADOR (Client)
   └─ Verifica header Access-Control-Allow-Origin
   └─ Si coincideix, entrega dades a JavaScript
   └─ Vue 3 actualitza la UI
```

---

## ⚙️ 3. Configuració de Variables d'Entorn per a Nou Desplegament

### 3.1 Backend (Railway)

Accedeix a [Railway Dashboard](https://railway.app) → Projecte → Backend → Variables

**Variables Requerides:**

| Variable | Valor | Descripció |
|----------|-------|-----------|
| `DATABASE_URL` | `jdbc:postgresql://db.xxxxx.supabase.co:5432/postgres` | Connexió a PostgreSQL |
| `DB_USERNAME` | `postgres` | Nom d'usuari BD |
| `DB_PASSWORD` | `*****` | Contrasenya Supabase |
| `DDL_AUTO` | `update` | Hibernate actualitza esquema |
| `PORT` | `8080` | Port del servidor |
| `SPRING_PROFILES_ACTIVE` | `production` | Perfil Spring actiu |
| `CORS_ALLOWED_ORIGINS` | `https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app,http://localhost:5173` | Orígens CORS permitits |

**Exemple complet per copiar:**

```bash
DATABASE_URL=jdbc:postgresql://db.nsghtrmtwtfldyernjvb.supabase.co:5432/postgres
DB_USERNAME=postgres
DB_PASSWORD=tuContrasenya
DDL_AUTO=update
PORT=8080
SPRING_PROFILES_ACTIVE=production
CORS_ALLOWED_ORIGINS=https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app,http://localhost:5173
```

### 3.2 Frontend (Vercel)

Accedeix a [Vercel Dashboard](https://vercel.com) → Projecte Frontend → Settings → Environment Variables

**Variables Requerides:**

| Variable | Valor | Descripció |
|----------|-------|-----------|
| `VITE_API_URL` | `https://57b57928-517d-4ef0-a85c-b63e6c928b89.railway.app` | URL Backend Railway |

**Exemple:**

```bash
VITE_API_URL=https://57b57928-517d-4ef0-a85c-b63e6c928b89.railway.app
```

### 3.3 Base de Dades (Supabase)

1. Accedeix a [Supabase](https://supabase.com)
2. Crea nou projecte o utilitza l'existent
3. Copia la **Connection String**:
   ```
   postgresql://postgres:PASSWORD@db.xxxxx.supabase.co:5432/postgres
   ```
4. Executa els scripts a SQL Editor:
   - [schema.sql](/home/usuario/Descargas/Conflict\ monitor/conflict-tradker-master/src/main/resources/schema.sql)
   - [data.sql](/home/usuario/Descargas/Conflict\ monitor/conflict-tradker-master/src/main/resources/data.sql)

### 3.4 Passos de Desplegament Complet

#### Pas 1: Railway Backend
```bash
1. Connecta repository GitHub a Railway
2. Configura les variables d'entorn (secció 3.1)
3. Railway auto-detecta Maven i construeix
4. El servei es desplega automàticament
5. Verifica els logs per veure "Started ConflictTrackerApplication"
```

#### Pas 2: Vercel Frontend
```bash
1. Connecta repository GitHub a Vercel
2. Configura variable VITE_API_URL (secció 3.2)
3. Vercel auto-detecta Vite i construeix
4. Deployment automàtic
5. La URL pública es genera automàticament
```

#### Pas 3: Redeploy si canvies API
```bash
1. Si canvies URL Backend (Railway):
   - Actualitza VITE_API_URL a Vercel
   - Redeploy
   
2. Si canvies Frontend URL:
   - Actualitza CORS_ALLOWED_ORIGINS a Railway
   - Redeploy
```

---

## 📝 4. Llistat de Modificacions Realitzades

### 4.1 Backend - Spring Boot

#### ❌ **PROBLEMA 1: CORS Error en Producció**

**Error Original:**
```
Cross-Origin Request Blocked: The Same Origin Policy disallows reading 
the remote resource at https://57b57928-517d-4ef0-a85c-b63e6c928b89.railway.app/v1/conflicts. 
(Reason: CORS header 'Access-Control-Allow-Origin' does not match 
'https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app').
```

**Causa:**
- El frontend estava en Vercel
- Backend en Railway no és el mateix origen
- Els navegadors moderns bloquegen peticions entre orígens per seguretat
- La configuració CORS del backend no estava correctament configurada

**Solució Implementada:**

**Arxiu:** [src/main/java/com/conflicttracker/config/CorsConfig.java](../conflict-tradker-master/src/main/java/com/conflicttracker/config/CorsConfig.java)

```java
package com.conflicttracker.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins(
                                "https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app"
                        )
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }
}
```

**Detalls:**
- ✅ Permet peticions CORS desde el domini Vercel específic
- ✅ Permet tots els mètodes HTTP requerits
- ✅ `allowCredentials(true)` permet cookies/auth headers
- ✅ `allowedHeaders("*")` permet qualsevol header personalitzat

---

#### ❌ **PROBLEMA 2: Variables d'Entorn no es Llegeixen en Producció**

**Error Original:**
```
CORS_ALLOWED_ORIGINS configured as: http://localhost:5173
(La configuració local s'estava usant en producció!)
```

**Causa:**
- El backend usava la propietat de `application.properties` per defecte
- Variables d'entorn de Railway no es llegien correctament
- Cada vegada que es desplegava, es resetejava a localhost

**Solució Implementada:**

**Arxiu:** [src/main/resources/application-production.properties](../conflict-tradker-master/src/main/resources/application-production.properties)

```properties
# CORS Configuration
CORS_ALLOWED_ORIGINS=${CORS_ALLOWED_ORIGINS}
```

**Moduli en CorsConfig.java:**
```java
// Intenta leer primero de la variable de entorno (importante en Railway)
String origins = System.getenv("CORS_ALLOWED_ORIGINS");
if (origins == null || origins.isEmpty()) {
    origins = allowedOrigins;
}

System.out.println("CORS_ALLOWED_ORIGINS configured as: " + origins);

// Parsear múltiples orígenes si están separados por comas
String[] originArray = origins.split(",");
```

**Detalls:**
- ✅ Primer intenta llegir `System.getenv("CORS_ALLOWED_ORIGINS")`
- ✅ Si no existeix, utilitza el valor per defecte
- ✅ Suporta múltiples orígens separats per coma
- ✅ Mostra el valor real en logs per debugging

---

#### ✅ **MODIFICACIÓ 3: Perfil de Producció Spring Boot**

**Arxiu:** [src/main/resources/application-production.properties](../conflict-tradker-master/src/main/resources/application-production.properties)

```properties
# Spring Boot Configuration
spring.application.name=conflict-tracker

# Database Configuration
spring.datasource.url=${DATABASE_URL}
spring.datasource.driverClassName=org.postgresql.Driver
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
spring.jpa.hibernate.ddl-auto=${DDL_AUTO:update}
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=false

# PostgreSQL Configuration
spring.jpa.properties.hibernate.jdbc.batch_size=10
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true

# Server Configuration
server.port=${PORT:8080}

# CORS Configuration
CORS_ALLOWED_ORIGINS=${CORS_ALLOWED_ORIGINS}

# Logging Configuration (Production)
logging.level.root=INFO
logging.level.com.conflicttracker=INFO
```

**Motius:**
- ✅ Usa variables d'entorn per a tots els paràmetres sensibles
- ✅ Permet activar/desactivar logging per nivells
- ✅ Configura batch size per a millor performance amb PostgreSQL

---

#### ✅ **MODIFICACIÓ 4: Dependència PostgreSQL**

**Arxiu:** [pom.xml](../conflict-tradker-master/pom.xml)

```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
```

**Motius:**
- ✅ Necessari per connectar-se a PostgreSQL en producció

---

### 4.2 Frontend - Vue 3

#### ❌ **PROBLEMA 1: Axios no Coneix la URL del Backend**

**Error Original:**
```
GET /api/v1/conflicts 404 Not Found
(Enviava peticions a /api en lloc del backend remot)
```

**Causa:**
- El frontend usava URL relativa `/api`
- En producció, no hi havia proxy que redirigís a Railway
- Els endpoints estaven hardcoded a localhost

**Solució Implementada:**

**Arxiu:** [src/services/api.js](../Frontend+vue/src/services/api.js)

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const conflictService = {
  getAllConflicts: () => apiClient.get('/v1/conflicts'),
  getConflictById: (id) => apiClient.get(`/v1/conflicts/${id}`),
  // ...
}
```

**Detalls:**
- ✅ Llegeix `VITE_API_URL` de les variables d'entorn
- ✅ Utilitza `/api` com a fallback per a desenvolupament
- ✅ Todos els serveis utilitzen el client configurado

---

#### ❌ **PROBLEMA 2: Routing SPA retorna 404 en Vercel**

**Error Original:**
```
GET https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app/conflicts/123
Response: 404 Not Found
```

**Causa:**
- Vue Router utilitza historia del navegador (client-side routing)
- Vercel les tractava com URLs reals de servidor
- Al refrescar una URL com `/conflicts/123`, Vercel buscava /conflicts/123.html

**Solució Implementada:**

**Arxiu:** [vercel.json](../Frontend+vue/vercel.json)

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**Motius:**
- ✅ Redirigeix TOTES les peticions a `index.html`
- ✅ Vue Router processa l'URL en el browser
- ✅ Funciona per a SPA (Single Page Application)

---

#### ✅ **MODIFICACIÓ 3: Environment per a Desenvolupament**

**Arxiu:** [.env](../Frontend+vue/.env)

```
VITE_API_URL=http://localhost:8080
```

**Motius:**
- ✅ Permet desenvolupar localment sense canviar codi
- ✅ Vite carrega `import.meta.env.VITE_API_URL` automàticament

---

#### ✅ **MODIFICACIÓ 4: Configuració Vite**

**Arxiu:** [vite.config.js](../Frontend+vue/vite.config.js)

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

**Motius:**
- ✅ Proxy local per a desenvolupament
- ✅ Evita problemes CORS en environment local

---

### 4.3 Repositoris Git

**Backend Repository:**
```
https://github.com/jaleljordan-commits/conclict-backend
```

**Frontend Repository:**
```
https://github.com/jaleljordan-commits/conclict-frontend
```

**Commits recentment fets:**

```bash
# Backend
commit bba41ce - "Fix CORS configuration for production deployment"
  - Actualitza CorsConfig.java per llegir variables d'entorno
  - Afegeix application-production.properties

# Frontend
- Sense canvis recentment (ja estava correctament configurado)
```

---

## 🔍 5. Verificació Post-Desplegament

### Checklist de Validació

- [ ] **Frontend accessible** en `https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app`
- [ ] **Backend accessible** en `https://57b57928-517d-4ef0-a85c-b63e6c928b89.railway.app`
- [ ] **Test CORS**: A la consola JavaScript del navegador, NO ha de dir "CORS blocked"
- [ ] **Conflictes carregats**: La llistat de conflictes es mostra correctament
- [ ] **Cerques funcionen**: Els filtres i cerques es carreguen dades del backend
- [ ] **Detalls carreguen**: Click en un conflicte mostra les dades completes

### Comando per verificar CORS des de Terminal

```bash
curl -H "Origin: https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS \
     https://57b57928-517d-4ef0-a85c-b63e6c928b89.railway.app/v1/conflicts \
     -v
```

**Ha de retornar els headers:**
```
< Access-Control-Allow-Origin: https://conclict-frontend-d1228znx1-jaleljordan-commits-projects.vercel.app
< Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
< Access-Control-Allow-Headers: *
```

---

## 📞 6. Resolució de Problemes Comuns

### Error: "CORS header missing"
```
Causa: CORS_ALLOWED_ORIGINS no està configurada a Railway
Solució: Afegeix la variable d'entorn amb la URL de Vercel
Redeploy: Fes clic a "Redeploy" a Railway
```

### Error: "Failed to fetch"
```
Causa: VITE_API_URL apunta a URL incorrecta o no accessible
Solució: Verifica que la URL de Railway existe i és accessible
Test: curl https://57b57928-517d-4ef0-a85c-b63e6c928b89.railway.app/v1/conflicts
```

### Error: "404 con refrescar la pàgina"
```
Causa: vercel.json no esta' configurado correctamente
Solució: Assegura't que vercel.json redirigeix tot a index.html
Redeploy: Fes clic a "Redeploy" a Vercel
```

---

**Document actualitzat:** 29 d'abril de 2026  
**Versió:** 1.0
