import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Datos de ejemplo (en un proyecto real vendrían de una base de datos)
let orders = [
  {
    id: '1',
    userId: '1',
    items: [
      {
        productId: '1',
        name: 'Vestido Elegante Negro',
        price: 89.99,
        quantity: 1,
        size: 'M',
        color: 'negro'
      }
    ],
    total: 89.99,
    status: 'completed',
    shippingAddress: {
      street: 'Calle Mayor 123',
      city: 'Madrid',
      zipCode: '28001',
      country: 'España'
    },
    paymentMethod: 'tarjeta',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-16T09:15:00Z'
  },
  {
    id: '2',
    userId: '2',
    items: [
      {
        productId: '2',
        name: 'Camisa Casual Blanca',
        price: 45.99,
        quantity: 2,
        size: 'L',
        color: 'blanco'
      }
    ],
    total: 91.98,
    status: 'pending',
    shippingAddress: {
      street: 'Avenida de la Paz 45',
      city: 'Barcelona',
      zipCode: '08001',
      country: 'España'
    },
    paymentMethod: 'paypal',
    createdAt: '2024-02-20T14:15:00Z',
    updatedAt: '2024-02-20T14:15:00Z'
  }
];

// GET /api/orders - Obtener todas las órdenes
router.get('/', (req, res) => {
  const { userId, status } = req.query;
  
  let filteredOrders = [...orders];
  
  if (userId) {
    filteredOrders = filteredOrders.filter(o => o.userId === userId);
  }
  
  if (status) {
    filteredOrders = filteredOrders.filter(o => o.status === status);
  }
  
  res.json({
    success: true,
    data: filteredOrders,
    total: filteredOrders.length
  });
});

// GET /api/orders/:id - Obtener una orden específica
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const order = orders.find(o => o.id === id);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Orden no encontrada'
    });
  }
  
  res.json({
    success: true,
    data: order
  });
});

// POST /api/orders - Crear una nueva orden
router.post('/', (req, res) => {
  const { userId, items, shippingAddress, paymentMethod } = req.body;
  
  if (!userId || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Faltan campos requeridos: userId, items'
    });
  }
  
  // Calcular total
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const newOrder = {
    id: uuidv4(),
    userId,
    items,
    total,
    status: 'pending',
    shippingAddress: shippingAddress || {},
    paymentMethod: paymentMethod || 'tarjeta',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  orders.push(newOrder);
  
  res.status(201).json({
    success: true,
    data: newOrder,
    message: 'Orden creada exitosamente'
  });
});

// PUT /api/orders/:id - Actualizar una orden
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const orderIndex = orders.findIndex(o => o.id === id);
  
  if (orderIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Orden no encontrada'
    });
  }
  
  orders[orderIndex] = { 
    ...orders[orderIndex], 
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  
  res.json({
    success: true,
    data: orders[orderIndex],
    message: 'Orden actualizada exitosamente'
  });
});

// PUT /api/orders/:id/status - Actualizar solo el estado de una orden
router.put('/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const orderIndex = orders.findIndex(o => o.id === id);
  
  if (orderIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Orden no encontrada'
    });
  }
  
  if (!status) {
    return res.status(400).json({
      success: false,
      message: 'El campo status es requerido'
    });
  }
  
  orders[orderIndex].status = status;
  orders[orderIndex].updatedAt = new Date().toISOString();
  
  res.json({
    success: true,
    data: orders[orderIndex],
    message: 'Estado de la orden actualizado exitosamente'
  });
});

// DELETE /api/orders/:id - Eliminar una orden
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const orderIndex = orders.findIndex(o => o.id === id);
  
  if (orderIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Orden no encontrada'
    });
  }
  
  orders.splice(orderIndex, 1);
  
  res.json({
    success: true,
    message: 'Orden eliminada exitosamente'
  });
});

export { router as ordersRouter };
