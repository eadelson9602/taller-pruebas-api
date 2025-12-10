// Simulación de base de datos en memoria
let usuarios = [
  {
    id: 1,
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan.perez@example.com',
    edad: 25,
    activo: true
  },
  {
    id: 2,
    nombre: 'María',
    apellido: 'González',
    email: 'maria.gonzalez@example.com',
    edad: 30,
    activo: true
  }
];

let nextId = 3;

class Usuario {
  static getAll() {
    return usuarios;
  }

  static getById(id) {
    return usuarios.find(u => u.id === parseInt(id));
  }

  static create(usuarioData) {
    const nuevoUsuario = {
      id: nextId++,
      ...usuarioData,
      activo: usuarioData.activo !== undefined ? usuarioData.activo : true
    };
    usuarios.push(nuevoUsuario);
    return nuevoUsuario;
  }

  static update(id, usuarioData) {
    const index = usuarios.findIndex(u => u.id === parseInt(id));
    if (index === -1) return null;
    
    usuarios[index] = {
      ...usuarios[index],
      ...usuarioData,
      id: parseInt(id) // Asegurar que el ID no cambie
    };
    return usuarios[index];
  }

  static delete(id) {
    const index = usuarios.findIndex(u => u.id === parseInt(id));
    if (index === -1) return null;
    
    return usuarios.splice(index, 1)[0];
  }

  static findByEmail(email) {
    return usuarios.find(u => u.email === email);
  }

  // Método para resetear datos (útil para pruebas)
  static reset() {
    usuarios = [
      {
        id: 1,
        nombre: 'Juan',
        apellido: 'Pérez',
        email: 'juan.perez@example.com',
        edad: 25,
        activo: true
      },
      {
        id: 2,
        nombre: 'María',
        apellido: 'González',
        email: 'maria.gonzalez@example.com',
        edad: 30,
        activo: true
      }
    ];
    nextId = 3;
  }
}

module.exports = Usuario;

