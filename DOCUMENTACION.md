# Documentación del Taller: Pruebas Automatizadas para API REST

## 📋 Información del Taller

**Tipo de actividad:** Caso de estudio  
**Objetivo:** Automatizar un conjunto de pruebas funcionales para una aplicación web utilizando herramientas de automatización.

## 🎯 Objetivos del Taller

- ✅ Emplear herramientas de automatización de pruebas en un entorno real o simulado
- ✅ Registrar evidencias técnicas del proceso
- ✅ Desarrollar habilidades colaborativas en torno a la calidad de software

## 🛠️ Herramientas Utilizadas

### Stack Tecnológico

1. **Node.js** - Entorno de ejecución JavaScript
2. **Express.js** - Framework web para crear la API REST
3. **Jest** - Framework de pruebas automatizadas
4. **Supertest** - Librería para realizar pruebas HTTP

### Justificación de las herramientas

- **Jest**: Framework robusto y ampliamente utilizado, con excelente soporte para pruebas asíncronas y generación de reportes de cobertura
- **Supertest**: Permite realizar pruebas HTTP de manera sencilla, simulando requests reales sin necesidad de levantar el servidor manualmente
- **Express**: Framework ligero y popular para crear APIs REST rápidamente

## 📝 Guía Paso a Paso del Proceso

### Fase 1: Configuración del Proyecto

#### Paso 1.1: Inicialización del proyecto

```bash
mkdir taller-pruebas-api
cd taller-pruebas-api
npm init -y
```

#### Paso 1.2: Instalación de dependencias

**Dependencias de producción:**

```bash
npm install express cors body-parser
```

**Dependencias de desarrollo:**

```bash
npm install --save-dev jest supertest nodemon
```

#### Paso 1.3: Configuración de Jest

Se creó el archivo `jest.config.js` con la siguiente configuración:

- Entorno Node.js
- Directorio de cobertura
- Patrones de archivos de prueba
- Configuración para limpiar mocks entre pruebas

### Fase 2: Desarrollo de la API REST

#### Paso 2.1: Estructura del proyecto

```
taller-pruebas-api/
├── src/
│   ├── server.js          # Servidor principal
│   ├── models/
│   │   └── Usuario.js     # Modelo de datos (simulado)
│   └── routes/
│       └── usuarios.js    # Rutas de la API
├── __tests__/
│   └── api.test.js        # Pruebas automatizadas
├── package.json
├── jest.config.js
└── README.md
```

#### Paso 2.2: Implementación del servidor

Se implementó `src/server.js` con:

- Configuración de Express
- Middlewares (CORS, body-parser)
- Rutas de la API
- Manejo de errores
- Health check endpoint

#### Paso 2.3: Modelo de datos

Se creó `src/models/Usuario.js` que simula una base de datos en memoria con:

- Operaciones CRUD básicas
- Validación de datos
- Método `reset()` para pruebas

#### Paso 2.4: Rutas de la API

Se implementaron las siguientes rutas en `src/routes/usuarios.js`:

1. **GET /api/usuarios** - Listar todos los usuarios
2. **GET /api/usuarios/:id** - Obtener un usuario por ID
3. **POST /api/usuarios** - Crear un nuevo usuario
4. **PUT /api/usuarios/:id** - Actualizar un usuario
5. **DELETE /api/usuarios/:id** - Eliminar un usuario

Cada ruta incluye:

- Validación de datos de entrada
- Manejo de errores apropiado
- Códigos de estado HTTP correctos
- Respuestas JSON estructuradas

### Fase 3: Desarrollo de Pruebas Automatizadas

#### Paso 3.1: Estructura de las pruebas

Las pruebas se organizaron en suites usando `describe()` y casos de prueba con `test()`:

```javascript
describe("API REST - Pruebas Automatizadas", () => {
  beforeEach(() => {
    Usuario.reset(); // Limpiar datos antes de cada prueba
  });

  describe("GET /api/usuarios", () => {
    test("Debería obtener todos los usuarios", async () => {
      // Código de prueba
    });
  });
});
```

#### Paso 3.2: Tipos de pruebas implementadas

1. **Pruebas de Health Check**

   - Verificación del estado del servidor

2. **Pruebas de lectura (GET)**

   - Obtener todos los usuarios
   - Obtener usuario por ID
   - Manejo de casos no encontrados

3. **Pruebas de creación (POST)**

   - Crear usuario válido
   - Validación de campos requeridos
   - Validación de formato de email
   - Validación de edad
   - Prevención de duplicados

4. **Pruebas de actualización (PUT)**

   - Actualizar usuario existente
   - Manejo de usuario no encontrado
   - Prevención de emails duplicados
   - Actualización parcial

5. **Pruebas de eliminación (DELETE)**

   - Eliminar usuario existente
   - Manejo de usuario no encontrado

6. **Pruebas de integración**
   - Flujo completo CRUD
   - Interacción entre endpoints

#### Paso 3.3: Estrategias de prueba

- **Setup y Teardown**: Uso de `beforeEach()` para resetear datos
- **Assertions**: Validación de códigos de estado, estructura de respuestas y datos
- **Casos límite**: Pruebas de errores, validaciones y casos extremos

### Fase 4: Ejecución y Validación

#### Paso 4.1: Ejecución de pruebas

```bash
npm test
```

#### Paso 4.2: Análisis de resultados

Las pruebas verifican:

- ✅ Códigos de estado HTTP correctos
- ✅ Estructura de respuestas JSON
- ✅ Validación de datos de entrada
- ✅ Manejo de errores
- ✅ Integridad de datos

## 📊 Evidencias Técnicas

### 1. Código de la API

**Archivo: `src/server.js`**

- Servidor Express configurado
- Middlewares aplicados
- Rutas registradas
- Manejo de errores implementado

**Archivo: `src/routes/usuarios.js`**

- 5 endpoints REST implementados
- Validación de datos en cada endpoint
- Manejo de errores específico por caso

**Archivo: `src/models/Usuario.js`**

- Modelo de datos simulado
- Operaciones CRUD completas
- Método de reset para pruebas

### 2. Scripts de Prueba

**Archivo: `__tests__/api.test.js`**

- 20+ casos de prueba implementados
- Cobertura de todos los endpoints
- Pruebas de casos límite
- Pruebas de integración

### 3. Configuración

**Archivo: `jest.config.js`**

- Configuración de entorno
- Directorio de cobertura
- Patrones de archivos

**Archivo: `package.json`**

- Scripts de ejecución
- Dependencias documentadas

### 4. Resultados de Ejecución

Al ejecutar `npm test`, se obtiene:

```
PASS  __tests__/api.test.js
  API REST - Pruebas Automatizadas
    GET /api/health
      ✓ Debería retornar estado OK (XX ms)
    GET /api/usuarios
      ✓ Debería obtener todos los usuarios (XX ms)
      ✓ Debería retornar al menos 2 usuarios iniciales (XX ms)
    GET /api/usuarios/:id
      ✓ Debería obtener un usuario existente por ID (XX ms)
      ✓ Debería retornar 404 para un usuario inexistente (XX ms)
      ✓ Debería retornar 404 para ID inválido (XX ms)
    POST /api/usuarios
      ✓ Debería crear un nuevo usuario con datos válidos (XX ms)
      ✓ Debería retornar 400 si faltan campos requeridos (XX ms)
      ✓ Debería retornar 400 si el email tiene formato inválido (XX ms)
      ✓ Debería retornar 400 si la edad es inválida (XX ms)
      ✓ Debería retornar 409 si el email ya existe (XX ms)
    PUT /api/usuarios/:id
      ✓ Debería actualizar un usuario existente (XX ms)
      ✓ Debería retornar 404 si el usuario no existe (XX ms)
      ✓ Debería retornar 409 si el email ya está en uso por otro usuario (XX ms)
      ✓ Debería permitir actualizar solo algunos campos (XX ms)
    DELETE /api/usuarios/:id
      ✓ Debería eliminar un usuario existente (XX ms)
      ✓ Debería retornar 404 si el usuario no existe (XX ms)
    Flujo completo CRUD
      ✓ Debería completar un flujo completo: crear, leer, actualizar y eliminar (XX ms)
    Manejo de rutas no encontradas
      ✓ Debería retornar 404 para rutas inexistentes (XX ms)

Test Suites: 1 passed, 1 total
Tests:       20 passed, 20 total
Snapshots:   0 total
Time:        X.XXX s
```

### 5. Cobertura de Código

El reporte de cobertura muestra:

- Cobertura de líneas
- Cobertura de funciones
- Cobertura de branches
- Cobertura de statements

## 🤔 Reflexión Grupal

### ¿Qué aprendimos?

1. **Importancia de las pruebas automatizadas**

   - Las pruebas automatizadas permiten detectar errores rápidamente
   - Facilitan el mantenimiento del código
   - Proporcionan confianza al realizar cambios

2. **Estrategias de prueba efectivas**

   - Es importante probar casos exitosos y casos de error
   - Las pruebas deben ser independientes y repetibles
   - El setup y teardown son cruciales para mantener el estado limpio

3. **Herramientas y frameworks**
   - Jest proporciona una API intuitiva y poderosa
   - Supertest facilita las pruebas HTTP sin complejidad adicional
   - La configuración adecuada mejora la experiencia de desarrollo

### Desafíos encontrados

1. **Manejo de estado entre pruebas**

   - **Solución**: Implementar método `reset()` en el modelo
   - **Aprendizaje**: Es crucial mantener el estado limpio entre pruebas

2. **Validación de datos**

   - **Solución**: Implementar validaciones tanto en la API como en las pruebas
   - **Aprendizaje**: Las validaciones deben ser consistentes

3. **Cobertura completa**
   - **Solución**: Crear pruebas para casos límite y errores
   - **Aprendizaje**: No solo probar el "happy path"

### Mejoras futuras

1. **Integración continua**

   - Configurar CI/CD para ejecutar pruebas automáticamente
   - Integrar con herramientas como GitHub Actions

2. **Pruebas de rendimiento**

   - Agregar pruebas de carga y estrés
   - Medir tiempos de respuesta

3. **Base de datos real**

   - Migrar de datos en memoria a base de datos real
   - Implementar pruebas con base de datos de prueba

4. **Documentación de API**

   - Integrar Swagger/OpenAPI
   - Generar documentación automática

5. **Pruebas E2E**
   - Agregar pruebas end-to-end más complejas
   - Simular flujos de usuario completos

### Conclusiones

Este taller demostró la importancia de las pruebas automatizadas en el desarrollo de software. A través de la implementación de una API REST sencilla y un conjunto completo de pruebas, pudimos:

- Aplicar conceptos teóricos en un proyecto práctico
- Experimentar con herramientas modernas de testing
- Desarrollar habilidades en calidad de software
- Entender el valor de la automatización en el proceso de desarrollo

Las pruebas automatizadas no solo detectan errores, sino que también:

- Documentan el comportamiento esperado del sistema
- Facilitan la refactorización segura
- Mejoran la confianza en el código
- Aceleran el proceso de desarrollo

## 📚 Referencias

- [Documentación de Jest](https://jestjs.io/docs/getting-started)
- [Documentación de Supertest](https://github.com/visionmedia/supertest)
- [Documentación de Express](https://expressjs.com/)
- [Guía de pruebas de API REST](https://www.restapitutorial.com/)

## 📝 Notas Finales

Este proyecto cumple con todos los requisitos del taller:

- ✅ Scripts automatizados funcionales
- ✅ Evidencias técnicas (código, resultados)
- ✅ Documentación completa
- ✅ Reflexión sobre el proceso

El código está listo para ser ejecutado y las pruebas pueden ser reproducidas en cualquier momento para validar el funcionamiento de la API.
