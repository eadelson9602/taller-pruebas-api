const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// Validación de datos para creación (POST)
const validarUsuarioCreacion = (req, res, next) => {
  const { nombre, apellido, email, edad } = req.body;
  
  if (!nombre || !apellido || !email) {
    return res.status(400).json({
      error: 'Datos incompletos',
      message: 'Nombre, apellido y email son requeridos'
    });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      error: 'Email inválido',
      message: 'El formato del email no es válido'
    });
  }

  if (edad && (isNaN(edad) || edad < 0 || edad > 150)) {
    return res.status(400).json({
      error: 'Edad inválida',
      message: 'La edad debe ser un número entre 0 y 150'
    });
  }

  next();
};

// Validación de datos para actualización (PUT) - permite actualizaciones parciales
const validarUsuarioActualizacion = (req, res, next) => {
  const { nombre, apellido, email, edad } = req.body;
  
  // Si se proporciona email, debe tener formato válido
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      error: 'Email inválido',
      message: 'El formato del email no es válido'
    });
  }

  // Si se proporciona edad, debe ser válida
  if (edad !== undefined && (isNaN(edad) || edad < 0 || edad > 150)) {
    return res.status(400).json({
      error: 'Edad inválida',
      message: 'La edad debe ser un número entre 0 y 150'
    });
  }

  // Si se proporciona nombre o apellido, no deben estar vacíos
  if (nombre !== undefined && !nombre.trim()) {
    return res.status(400).json({
      error: 'Nombre inválido',
      message: 'El nombre no puede estar vacío'
    });
  }

  if (apellido !== undefined && !apellido.trim()) {
    return res.status(400).json({
      error: 'Apellido inválido',
      message: 'El apellido no puede estar vacío'
    });
  }

  next();
};

// GET /api/usuarios - Obtener todos los usuarios
router.get('/', (req, res) => {
  try {
    const usuarios = Usuario.getAll();
    res.status(200).json({
      success: true,
      count: usuarios.length,
      data: usuarios
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener usuarios',
      message: error.message
    });
  }
});

// GET /api/usuarios/:id - Obtener un usuario por ID
router.get('/:id', (req, res) => {
  try {
    const usuario = Usuario.getById(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({
        error: 'Usuario no encontrado',
        message: `No existe un usuario con ID ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener usuario',
      message: error.message
    });
  }
});

// POST /api/usuarios - Crear un nuevo usuario
router.post('/', validarUsuarioCreacion, (req, res) => {
  try {
    const { email } = req.body;
    
    // Verificar si el email ya existe
    const usuarioExistente = Usuario.findByEmail(email);
    if (usuarioExistente) {
      return res.status(409).json({
        error: 'Email duplicado',
        message: 'Ya existe un usuario con este email'
      });
    }

    const nuevoUsuario = Usuario.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Usuario creado exitosamente',
      data: nuevoUsuario
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al crear usuario',
      message: error.message
    });
  }
});

// PUT /api/usuarios/:id - Actualizar un usuario
router.put('/:id', validarUsuarioActualizacion, (req, res) => {
  try {
    const usuario = Usuario.getById(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({
        error: 'Usuario no encontrado',
        message: `No existe un usuario con ID ${req.params.id}`
      });
    }

    const { email } = req.body;
    if (email) {
      const usuarioConEmail = Usuario.findByEmail(email);
      if (usuarioConEmail && usuarioConEmail.id !== parseInt(req.params.id)) {
        return res.status(409).json({
          error: 'Email duplicado',
          message: 'Ya existe otro usuario con este email'
        });
      }
    }

    const usuarioActualizado = Usuario.update(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      data: usuarioActualizado
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al actualizar usuario',
      message: error.message
    });
  }
});

// DELETE /api/usuarios/:id - Eliminar un usuario
router.delete('/:id', (req, res) => {
  try {
    const usuario = Usuario.getById(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({
        error: 'Usuario no encontrado',
        message: `No existe un usuario con ID ${req.params.id}`
      });
    }

    Usuario.delete(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Usuario eliminado exitosamente',
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al eliminar usuario',
      message: error.message
    });
  }
});

module.exports = router;

