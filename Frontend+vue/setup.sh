#!/bin/bash

# Script de Instalación Rápida - Global Conflict Monitor Frontend

echo "🚀 Iniciando instalación de Global Conflict Monitor Frontend..."
echo ""

# Colores para terminal
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Paso 1: Verificar Node.js
echo -e "${BLUE}[1/4]${NC} Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js no está instalado${NC}"
    echo "Descárgalo desde: https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓${NC} Node.js $(node --version)"
echo -e "${GREEN}✓${NC} npm $(npm --version)"
echo ""

# Paso 2: Instalar dependencias
echo -e "${BLUE}[2/4]${NC} Instalando dependencias..."
if npm install; then
    echo -e "${GREEN}✓${NC} Dependencias instaladas correctamente"
else
    echo -e "${YELLOW}❌ Error en la instalación${NC}"
    exit 1
fi
echo ""

# Paso 3: Crear archivo .env si no existe
echo -e "${BLUE}[3/4]${NC} Configurando variables de entorno..."
if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo -e "${GREEN}✓${NC} Archivo .env.local creado"
else
    echo -e "${GREEN}✓${NC} .env.local ya existe"
fi
echo ""

# Paso 4: Información final
echo -e "${BLUE}[4/4]${NC} Iniciando servidor..."
echo ""
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ Instalación completada${NC}"
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo ""
echo "📚 Próximos pasos:"
echo ""
echo "  1. Asegúrate de que el Backend está ejecutándose:"
echo "     @ http://localhost:8080"
echo ""
echo "  2. Inicia el servidor de desarrollo:"
echo "     $ npm run dev"
echo ""
echo "  3. Accede a la aplicación:"
echo "     @ http://localhost:5173"
echo ""
echo -e "${YELLOW}📖 Documentación:${NC}"
echo "  - README.md ........... Documentación completa"
echo "  - QUICKSTART.md ....... Guía de inicio rápido"
echo "  - EJEMPLOS_CODIGO.md .. Ejemplos de código"
echo "  - ESTRUCTURA_PROYECTO.md Structure del proyecto"
echo ""
echo -e "${YELLOW}🚀 Comandos disponibles:${NC}"
echo "  npm run dev .......... Iniciar servidor (desarrollo)"
echo "  npm run build ........ Compilar para producción"
echo "  npm run preview ...... Previsualizador de build"
echo ""
