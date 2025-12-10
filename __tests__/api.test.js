const request = require('supertest');
const app = require('../src/server');
const Usuario = require('../src/models/Usuario');

describe('API REST - Pruebas Automatizadas', () => {
  // Resetear datos antes de cada prueba
  beforeEach(() => {
    Usuario.reset();
  });

  describe('GET /api/health', () => {
    test('Debería retornar estado OK', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('GET /api/usuarios', () => {
    test('Debería obtener todos los usuarios', async () => {
      const response = await request(app)
        .get('/api/usuarios')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('count');
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeGreaterThanOrEqual(0);
    });

    test('Debería retornar al menos 2 usuarios iniciales', async () => {
      const response = await request(app)
        .get('/api/usuarios')
        .expect(200);

      expect(response.body.count).toBeGreaterThanOrEqual(2);
      expect(response.body.data.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('GET /api/usuarios/:id', () => {
    test('Debería obtener un usuario existente por ID', async () => {
      const response = await request(app)
        .get('/api/usuarios/1')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('id', 1);
      expect(response.body.data).toHaveProperty('nombre');
      expect(response.body.data).toHaveProperty('email');
    });

    test('Debería retornar 404 para un usuario inexistente', async () => {
      const response = await request(app)
        .get('/api/usuarios/999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Usuario no encontrado');
    });

    test('Debería retornar 404 para ID inválido', async () => {
      const response = await request(app)
        .get('/api/usuarios/abc')
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('POST /api/usuarios', () => {
    test('Debería crear un nuevo usuario con datos válidos', async () => {
      const nuevoUsuario = {
        nombre: 'Carlos',
        apellido: 'Rodríguez',
        email: 'carlos.rodriguez@example.com',
        edad: 28
      };

      const response = await request(app)
        .post('/api/usuarios')
        .send(nuevoUsuario)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.nombre).toBe(nuevoUsuario.nombre);
      expect(response.body.data.email).toBe(nuevoUsuario.email);
    });

    test('Debería retornar 400 si faltan campos requeridos', async () => {
      const usuarioIncompleto = {
        nombre: 'Test'
        // Falta apellido y email
      };

      const response = await request(app)
        .post('/api/usuarios')
        .send(usuarioIncompleto)
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Datos incompletos');
    });

    test('Debería retornar 400 si el email tiene formato inválido', async () => {
      const usuarioConEmailInvalido = {
        nombre: 'Test',
        apellido: 'User',
        email: 'email-invalido',
        edad: 25
      };

      const response = await request(app)
        .post('/api/usuarios')
        .send(usuarioConEmailInvalido)
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Email inválido');
    });

    test('Debería retornar 400 si la edad es inválida', async () => {
      const usuarioConEdadInvalida = {
        nombre: 'Test',
        apellido: 'User',
        email: 'test@example.com',
        edad: -5
      };

      const response = await request(app)
        .post('/api/usuarios')
        .send(usuarioConEdadInvalida)
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Edad inválida');
    });

    test('Debería retornar 409 si el email ya existe', async () => {
      const usuarioDuplicado = {
        nombre: 'Otro',
        apellido: 'Usuario',
        email: 'juan.perez@example.com', // Email ya existente
        edad: 25
      };

      const response = await request(app)
        .post('/api/usuarios')
        .send(usuarioDuplicado)
        .expect(409);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Email duplicado');
    });
  });

  describe('PUT /api/usuarios/:id', () => {
    test('Debería actualizar un usuario existente', async () => {
      const datosActualizados = {
        nombre: 'Juan Actualizado',
        apellido: 'Pérez',
        email: 'juan.actualizado@example.com',
        edad: 26
      };

      const response = await request(app)
        .put('/api/usuarios/1')
        .send(datosActualizados)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data.nombre).toBe(datosActualizados.nombre);
      expect(response.body.data.email).toBe(datosActualizados.email);
    });

    test('Debería retornar 404 si el usuario no existe', async () => {
      const datosActualizados = {
        nombre: 'Test',
        apellido: 'User',
        email: 'test@example.com'
      };

      const response = await request(app)
        .put('/api/usuarios/999')
        .send(datosActualizados)
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Usuario no encontrado');
    });

    test('Debería retornar 409 si el email ya está en uso por otro usuario', async () => {
      const datosActualizados = {
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'maria.gonzalez@example.com', // Email de otro usuario
        edad: 25
      };

      const response = await request(app)
        .put('/api/usuarios/1')
        .send(datosActualizados)
        .expect(409);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Email duplicado');
    });

    test('Debería permitir actualizar solo algunos campos', async () => {
      const datosParciales = {
        nombre: 'Juan Modificado'
      };

      const response = await request(app)
        .put('/api/usuarios/1')
        .send(datosParciales)
        .expect(200);

      expect(response.body.data.nombre).toBe('Juan Modificado');
      // Los demás campos deberían mantenerse
      expect(response.body.data).toHaveProperty('email');
    });
  });

  describe('DELETE /api/usuarios/:id', () => {
    test('Debería eliminar un usuario existente', async () => {
      const response = await request(app)
        .delete('/api/usuarios/1')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
      expect(response.body.data).toHaveProperty('id', 1);

      // Verificar que el usuario fue eliminado
      const getResponse = await request(app)
        .get('/api/usuarios/1')
        .expect(404);
    });

    test('Debería retornar 404 si el usuario no existe', async () => {
      const response = await request(app)
        .delete('/api/usuarios/999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Usuario no encontrado');
    });
  });

  describe('Flujo completo CRUD', () => {
    test('Debería completar un flujo completo: crear, leer, actualizar y eliminar', async () => {
      // 1. Crear usuario
      const nuevoUsuario = {
        nombre: 'Flujo',
        apellido: 'Completo',
        email: 'flujo.completo@example.com',
        edad: 35
      };

      const createResponse = await request(app)
        .post('/api/usuarios')
        .send(nuevoUsuario)
        .expect(201);

      const usuarioId = createResponse.body.data.id;

      // 2. Leer usuario creado
      const getResponse = await request(app)
        .get(`/api/usuarios/${usuarioId}`)
        .expect(200);

      expect(getResponse.body.data.email).toBe(nuevoUsuario.email);

      // 3. Actualizar usuario
      const updateData = {
        nombre: 'Flujo Actualizado',
        apellido: 'Completo',
        email: 'flujo.actualizado@example.com',
        edad: 36
      };

      const updateResponse = await request(app)
        .put(`/api/usuarios/${usuarioId}`)
        .send(updateData)
        .expect(200);

      expect(updateResponse.body.data.nombre).toBe(updateData.nombre);

      // 4. Eliminar usuario
      await request(app)
        .delete(`/api/usuarios/${usuarioId}`)
        .expect(200);

      // 5. Verificar que fue eliminado
      await request(app)
        .get(`/api/usuarios/${usuarioId}`)
        .expect(404);
    });
  });

  describe('Manejo de rutas no encontradas', () => {
    test('Debería retornar 404 para rutas inexistentes', async () => {
      const response = await request(app)
        .get('/api/ruta-inexistente')
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Ruta no encontrada');
    });
  });
});

