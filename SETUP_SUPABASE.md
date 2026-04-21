# ✅ Configuración de Supabase - Resumen de Cambios

## Cambios realizados:

### 1. **application.properties** (Backend Spring Boot)
   - ✅ Cambiado driver a PostgreSQL
   - ✅ Configurada URL de Supabase
   - ✅ DDL-auto establecido a `create`
   - ✅ Agregadas optimizaciones para PostgreSQL

### 2. **.env** (Configuración local)
   - ✅ Creado archivo .env con credenciales
   - ⚠️  **IMPORTANTE**: Reemplaza `REPLACE_WITH_YOUR_SUPABASE_PASSWORD` con tu contraseña

### 3. **.env.example** (Plantilla para otros desarrolladores)
   - ✅ Creado como referencia

### 4. **pom.xml** (Dependencias Maven)
   - ✅ Agregada dependencia `java-dotenv`

### 5. **DotenvConfig.java** (Nueva clase de configuración)
   - ✅ Carga automáticamente variables desde .env

### 6. **.gitignore** (Seguridad)
   - ✅ Creado para evitar subir credenciales a Git

## Pasos faltantes:

### 1️⃣  Editar archivo .env
```bash
cd demo
# Abre el archivo .env con tu editor
# Reemplaza: REPLACE_WITH_YOUR_SUPABASE_PASSWORD
# Por tu contraseña real de Supabase
```

### 2️⃣  Descargar dependencias Maven
```bash
cd demo
mvn clean install
```

### 3️⃣  Ejecutar la aplicación
```bash
cd demo
mvn spring-boot:run
```

O desde VS Code:
- Abre terminal
- Ejecuta: `mvn -f demo/pom.xml spring-boot:run`

### 4️⃣  Verificar conexión
- La aplicación se ejecutará en: http://localhost:8080
- Si ves logs de Hibernate creando tablas, ¡está funcionando! ✅

## Credenciales de Supabase a utilizar:
```
Host: db.nsghtrmtwtfldyernjvb.supabase.co
Port: 5432
Database: postgres
User: postgres
Password: [Tu contraseña de Supabase]
```

## Contenido del archivo .env (después de editar):
```env
DATABASE_URL=jdbc:postgresql://db.nsghtrmtwtfldyernjvb.supabase.co:5432/postgres
DB_DRIVER=org.postgresql.Driver
DB_USERNAME=postgres
DB_PASSWORD=tu_contraseña_aqui
JPA_DIALECT=org.hibernate.dialect.PostgreSQL10Dialect
DDL_AUTO=update
PORT=8080
```

⚠️  **IMPORTANTE**: 
- Después de crear las tablas por primera vez, CAMBIA `DDL_AUTO` a `update` o `validate`
- Esto evita perder datos en futuras ejecuciones
- El archivo .env NO se subirá a Git (está en .gitignore)

## ¿Qué sucederá al iniciar?
1. Spring Boot leerá el .env
2. Se conectará a Supabase PostgreSQL
3. Hibernate creará automáticamente las tablas:
   - `country`
   - `conflict`
   - `faction`
   - `event`
   - `conflict_country`
   - `faction_country_support`
4. La API estará lista en http://localhost:8080

¡Ya está listo para conectar a Supabase! 🎉
