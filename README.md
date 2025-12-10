# Taller: Pruebas Automatizadas para API REST

Este proyecto implementa una API REST sencilla con pruebas automatizadas completas, desarrollado para el taller de automatización de pruebas funcionales.

## 📋 Descripción

API REST que gestiona usuarios con operaciones CRUD (Create, Read, Update, Delete), implementada con Node.js y Express. Incluye un conjunto completo de pruebas automatizadas utilizando Jest y Supertest.

## 🚀 Características

- **API REST completa** con endpoints para gestión de usuarios
- **Interfaz web** con formulario HTML y Bootstrap para gestionar usuarios
- **Validación de datos** en todos los endpoints
- **Pruebas automatizadas** con cobertura completa
- **Manejo de errores** robusto
- **Documentación** completa del proceso

## 📦 Instalación

### Requisitos previos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar o descargar el proyecto**
```bash
cd taller-pruebas-api
```

2. **Instalar dependencias**
```bash
npm install
```

## 🏃 Ejecución

### Iniciar el servidor

```bash
npm start
```

El servidor se iniciará en `http://localhost:3000`

**Acceder a la interfaz web:**
Abre tu navegador y visita: `http://localhost:3000`

Verás un formulario web con Bootstrap que te permite:
- Crear nuevos usuarios
- Ver la lista de usuarios
- Editar usuarios existentes
- Eliminar usuarios

### Modo desarrollo (con recarga automática)

```bash
npm run dev
```

### Ejecutar pruebas

```bash
npm test
```

### Ejecutar pruebas en modo watch

```bash
npm run test:watch
```

## 🌐 Interfaz Web

El proyecto incluye una interfaz web completa construida con Bootstrap 5 que permite gestionar usuarios de forma visual.

### Características de la interfaz:

- **Formulario de creación/edición**: Permite crear nuevos usuarios o editar usuarios existentes
- **Lista de usuarios**: Muestra todos los usuarios en una tabla responsive
- **Operaciones CRUD completas**: Crear, leer, actualizar y eliminar usuarios desde la interfaz
- **Validación en tiempo real**: Validación de campos requeridos y formato de email
- **Alertas visuales**: Notificaciones de éxito o error para todas las operaciones
- **Diseño responsive**: Funciona correctamente en dispositivos móviles y tablets

### Acceso a la interfaz:

1. Inicia el servidor: `npm start`
2. Abre tu navegador en: `http://localhost:3000`
3. La interfaz se cargará automáticamente

### Funcionalidades:

- **Crear usuario**: Completa el formulario y haz clic en "Guardar Usuario"
- **Editar usuario**: Haz clic en el botón de editar (lápiz) en la tabla
- **Eliminar usuario**: Haz clic en el botón de eliminar (papelera) y confirma
- **Actualizar lista**: Usa el botón "Actualizar" para recargar la lista de usuarios

## 📡 Endpoints de la API

### Health Check
- **GET** `/api/health` - Verificar estado del servidor

### Usuarios

- **GET** `/api/usuarios` - Obtener todos los usuarios
- **GET** `/api/usuarios/:id` - Obtener un usuario por ID
- **POST** `/api/usuarios` - Crear un nuevo usuario
- **PUT** `/api/usuarios/:id` - Actualizar un usuario
- **DELETE** `/api/usuarios/:id` - Eliminar un usuario

## 📝 Ejemplos de uso

### Crear un usuario

```bash
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan.perez@example.com",
    "edad": 25
  }'
```

### Obtener todos los usuarios

```bash
curl http://localhost:3000/api/usuarios
```

### Obtener un usuario por ID

```bash
curl http://localhost:3000/api/usuarios/1
```

### Actualizar un usuario

```bash
curl -X PUT http://localhost:3000/api/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Actualizado",
    "apellido": "Pérez",
    "email": "juan.actualizado@example.com",
    "edad": 26
  }'
```

### Eliminar un usuario

```bash
curl -X DELETE http://localhost:3000/api/usuarios/1
```

## 🧪 Pruebas Automatizadas

### Estructura de pruebas

Las pruebas están organizadas en el archivo `__tests__/api.test.js` y cubren:

1. **Health Check**
   - Verificación del estado del servidor

2. **GET /api/usuarios**
   - Obtener todos los usuarios
   - Verificar estructura de respuesta

3. **GET /api/usuarios/:id**
   - Obtener usuario existente
   - Manejo de usuario inexistente
   - Validación de ID inválido

4. **POST /api/usuarios**
   - Crear usuario con datos válidos
   - Validación de campos requeridos
   - Validación de formato de email
   - Validación de edad
   - Prevención de emails duplicados

5. **PUT /api/usuarios/:id**
   - Actualizar usuario existente
   - Manejo de usuario inexistente
   - Prevención de emails duplicados
   - Actualización parcial

6. **DELETE /api/usuarios/:id**
   - Eliminar usuario existente
   - Manejo de usuario inexistente

7. **Flujo completo CRUD**
   - Prueba de integración del flujo completo

### Cobertura de pruebas

Ejecutar `npm test` generará un reporte de cobertura en la carpeta `coverage/`.

## 📊 Resultados de las pruebas

Al ejecutar las pruebas, verás un reporte similar a:

```
PASS  __tests__/api.test.js
  API REST - Pruebas Automatizadas
    GET /api/health
      ✓ Debería retornar estado OK
    GET /api/usuarios
      ✓ Debería obtener todos los usuarios
      ✓ Debería retornar al menos 2 usuarios iniciales
    ...
```

## 🛠️ Tecnologías utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **Bootstrap 5** - Framework CSS para la interfaz web
- **Jest** - Framework de pruebas
- **Supertest** - Librería para pruebas HTTP
- **CORS** - Manejo de CORS
- **Body-parser** - Parsing de requests

## 📚 Conceptos aplicados

### Pruebas unitarias
- Pruebas de cada endpoint de forma aislada
- Validación de respuestas y códigos de estado

### Pruebas de integración
- Pruebas del flujo completo CRUD
- Interacción entre diferentes endpoints

### Validación de datos
- Campos requeridos
- Formatos válidos (email, edad)
- Prevención de duplicados

### Manejo de errores
- Códigos de estado HTTP apropiados
- Mensajes de error descriptivos
- Validación de entrada

## 📖 Documentación adicional

Ver `DOCUMENTACION_TALLER.md` para la documentación completa del taller, incluyendo:
- Guía paso a paso del proceso
- Evidencias técnicas
- Reflexión sobre el proceso

## 👥 Autores

Desarrollado para el taller de automatización de pruebas funcionales.

## 📄 Licencia

MIT

