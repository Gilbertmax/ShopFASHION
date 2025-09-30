import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Datos de ejemplo (en un proyecto real vendrían de una base de datos)
let users = [
  {
    id: '1',
    name: 'María García',
    email: 'maria@example.com',
    phone: '+34 600 123 456',
    address: {
      street: 'Calle Mayor 123',
      city: 'Madrid',
      zipCode: '28001',
      country: 'España'
    },
    preferences: {
      newsletter: true,
      notifications: true
    },
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'Carlos López',
    email: 'carlos@example.com',
    phone: '+34 600 789 012',
    address: {
      street: 'Avenida de la Paz 45',
      city: 'Barcelona',
      zipCode: '08001',
      country: 'España'
    },
    preferences: {
      newsletter: false,
      notifications: true
    },
    createdAt: '2024-02-20T14:15:00Z'
  }
];

// GET /api/users - Obtener todos los usuarios
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: users,
    total: users.length
  });
});

// GET /api/users/:id - Obtener un usuario específico
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

// POST /api/users - Crear un nuevo usuario
router.post('/', (req, res) => {
  const { name, email, phone, address, preferences } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Faltan campos requeridos: name, email'
    });
  }
  
  // Verificar si el email ya existe
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'Ya existe un usuario con este email'
    });
  }
  
  const newUser = {
    id: uuidv4(),
    name,
    email,
    phone: phone || '',
    address: address || {},
    preferences: {
      newsletter: false,
      notifications: true,
      ...preferences
    },
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser,
    message: 'Usuario creado exitosamente'
  });
});

// PUT /api/users/:id - Actualizar un usuario
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  users[userIndex] = { ...users[userIndex], ...req.body };
  
  res.json({
    success: true,
    data: users[userIndex],
    message: 'Usuario actualizado exitosamente'
  });
});

// DELETE /api/users/:id - Eliminar un usuario
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuario no encontrado'
    });
  }
  
  users.splice(userIndex, 1);
  
  res.json({
    success: true,
    message: 'Usuario eliminado exitosamente'
  });
});

export { router as usersRouter };
