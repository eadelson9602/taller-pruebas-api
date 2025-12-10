# Guía Rápida - Taller de Pruebas Automatizadas

## 🚀 Inicio Rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar pruebas
```bash
npm test
```

### 3. Iniciar el servidor
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## 📋 Comandos Disponibles

- `npm start` - Inicia el servidor
- `npm run dev` - Inicia el servidor en modo desarrollo (con recarga automática)
- `npm test` - Ejecuta todas las pruebas con reporte de cobertura
- `npm run test:watch` - Ejecuta pruebas en modo watch (se re-ejecutan al cambiar archivos)

## 🧪 Pruebas Manuales con cURL

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Obtener todos los usuarios
```bash
curl http://localhost:3000/api/usuarios
```

### Obtener un usuario por ID
```bash
curl http://localhost:3000/api/usuarios/1
```

### Crear un usuario
```bash
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d "{\"nombre\":\"Test\",\"apellido\":\"Usuario\",\"email\":\"test@example.com\",\"edad\":25}"
```

### Actualizar un usuario
```bash
curl -X PUT http://localhost:3000/api/usuarios/1 \
  -H "Content-Type: application/json" \
  -d "{\"nombre\":\"Test Actualizado\",\"apellido\":\"Usuario\",\"email\":\"test.actualizado@example.com\",\"edad\":26}"
```

### Eliminar un usuario
```bash
curl -X DELETE http://localhost:3000/api/usuarios/1
```

## 📊 Resultados Esperados de las Pruebas

Al ejecutar `npm test`, deberías ver:

```
Test Suites: 1 passed, 1 total
Tests:       19 passed, 19 total
```

Con una cobertura de código superior al 85%.

## 📁 Estructura del Proyecto

```
taller-pruebas-api/
├── src/
│   ├── server.js          # Servidor Express
│   ├── models/
│   │   └── Usuario.js      # Modelo de datos
│   └── routes/
│       └── usuarios.js     # Rutas de la API
├── __tests__/
│   └── api.test.js         # Pruebas automatizadas
├── package.json
├── jest.config.js
├── README.md
└── DOCUMENTACION_TALLER.md
```

## ✅ Checklist de Entrega

- [x] API REST funcional con endpoints CRUD
- [x] Scripts de prueba automatizados
- [x] Todas las pruebas pasando
- [x] Documentación completa
- [x] Evidencias técnicas (código y resultados)
- [x] Reflexión sobre el proceso

## 📝 Notas

- Los datos se almacenan en memoria (se pierden al reiniciar el servidor)
- Las pruebas resetean los datos antes de cada ejecución
- El reporte de cobertura se genera en la carpeta `coverage/`

