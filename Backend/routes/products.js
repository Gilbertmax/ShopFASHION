import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Datos de ejemplo (en un proyecto real vendrían de una base de datos)
let products = [
  {
    id: '1',
    name: 'Vestido Elegante Negro',
    price: 89.99,
    category: 'vestidos',
    size: ['S', 'M', 'L', 'XL'],
    colors: ['negro', 'azul marino'],
    image: '/images/vestido-negro.jpg',
    description: 'Vestido elegante perfecto para ocasiones especiales',
    inStock: true,
    rating: 4.5,
    reviews: 23
  },
  {
    id: '2',
    name: 'Camisa Casual Blanca',
    price: 45.99,
    category: 'camisas',
    size: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['blanco', 'azul claro'],
    image: '/images/camisa-blanca.jpg',
    description: 'Camisa casual cómoda para el día a día',
    inStock: true,
    rating: 4.2,
    reviews: 15
  },
  {
    id: '3',
    name: 'Pantalón Vaquero Clásico',
    price: 65.99,
    category: 'pantalones',
    size: ['28', '30', '32', '34', '36'],
    colors: ['azul', 'negro'],
    image: '/images/jeans-clasico.jpg',
    description: 'Pantalón vaquero clásico de alta calidad',
    inStock: true,
    rating: 4.7,
    reviews: 31
  }
];

// GET /api/products - Obtener todos los productos
router.get('/', (req, res) => {
  const { category, minPrice, maxPrice, inStock } = req.query;
  
  let filteredProducts = [...products];
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }
  
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }
  
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  if (inStock === 'true') {
    filteredProducts = filteredProducts.filter(p => p.inStock);
  }
  
  res.json({
    success: true,
    data: filteredProducts,
    total: filteredProducts.length
  });
});

// GET /api/products/:id - Obtener un producto específico
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Producto no encontrado'
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

// POST /api/products - Crear un nuevo producto
router.post('/', (req, res) => {
  const { name, price, category, size, colors, image, description } = req.body;
  
  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      message: 'Faltan campos requeridos: name, price, category'
    });
  }
  
  const newProduct = {
    id: uuidv4(),
    name,
    price: parseFloat(price),
    category,
    size: size || [],
    colors: colors || [],
    image: image || '/images/default.jpg',
    description: description || '',
    inStock: true,
    rating: 0,
    reviews: 0
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct,
    message: 'Producto creado exitosamente'
  });
});

// PUT /api/products/:id - Actualizar un producto
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Producto no encontrado'
    });
  }
  
  products[productIndex] = { ...products[productIndex], ...req.body };
  
  res.json({
    success: true,
    data: products[productIndex],
    message: 'Producto actualizado exitosamente'
  });
});

// DELETE /api/products/:id - Eliminar un producto
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Producto no encontrado'
    });
  }
  
  products.splice(productIndex, 1);
  
  res.json({
    success: true,
    message: 'Producto eliminado exitosamente'
  });
});

export { router as productsRouter };
