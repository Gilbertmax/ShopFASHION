#  Fashion Store - Tienda de Moda

Una aplicación web moderna de e-commerce de moda construida con React, TypeScript, Node.js y Express.

##  Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [API Endpoints](#-api-endpoints)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Desarrollo](#-desarrollo)
- [Despliegue](#-despliegue)
- [Contribución](#-contribución)

##  Características

### Frontend
-  **Diseño Moderno**: Interfaz elegante con Tailwind CSS
-  **Responsive**: Optimizado para móviles y desktop
-  **Rendimiento**: Construido con Vite para desarrollo rápido
-  **Animaciones**: Transiciones suaves con Framer Motion
-  **Carrito de Compras**: Gestión completa del carrito
-  **Chat en Vivo**: Sistema de chat integrado
-  **Visualizador 3D**: Vista 3D de productos con Three.js
-  **Sistema de Reseñas**: Valoraciones y comentarios
-  **Búsqueda Avanzada**: Filtros y búsqueda inteligente
-  **Newsletter**: Suscripción a noticias

### Backend
-  **API RESTful**: Endpoints bien estructurados
-  **Gestión de Datos**: CRUD completo para productos, usuarios y órdenes
-  **Seguridad**: Validación de datos y manejo de errores
-  **Escalable**: Arquitectura modular y extensible
-  **CORS**: Configurado para desarrollo frontend

##  Tecnologías

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de CSS
- **Framer Motion** - Animaciones
- **Three.js** - Gráficos 3D
- **React Three Fiber** - React wrapper para Three.js
- **Lucide React** - Iconos

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **CORS** - Cross-Origin Resource Sharing
- **UUID** - Generación de IDs únicos
- **dotenv** - Variables de entorno

##  Instalación

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn
- Git

### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd project-FASHION
```

### 2. Instalar Dependencias del Frontend
```bash
cd frontend
npm install
```

### 3. Instalar Dependencias del Backend
```bash
cd ../Backend
npm install
```

##  Configuración

### Variables de Entorno

#### Backend
Crea un archivo `.env` en la carpeta `Backend`:

```env
PORT=3001
NODE_ENV=development
```

#### Frontend
El frontend se conecta automáticamente al backend en `http://localhost:3001`.

##  Uso

### Desarrollo

#### 1. Ejecutar el Backend
```bash
# En la carpeta Backend
npm run dev
```
El servidor estará disponible en `http://localhost:3001`

#### 2. Ejecutar el Frontend
```bash
# En la carpeta frontend
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

### Producción

#### 1. Construir el Frontend
```bash
cd frontend
npm run build
```

#### 2. Ejecutar el Backend
```bash
cd Backend
npm start
```

## 📡 API Endpoints

### Productos
- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:id` - Obtener producto específico
- `POST /api/products` - Crear nuevo producto
- `PUT /api/products/:id` - Actualizar producto
- `DELETE /api/products/:id` - Eliminar producto

### Usuarios
- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/:id` - Obtener usuario específico
- `POST /api/users` - Crear nuevo usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

### Órdenes
- `GET /api/orders` - Obtener todas las órdenes
- `GET /api/orders/:id` - Obtener orden específica
- `POST /api/orders` - Crear nueva orden
- `PUT /api/orders/:id` - Actualizar orden
- `PUT /api/orders/:id/status` - Actualizar estado de orden
- `DELETE /api/orders/:id` - Eliminar orden

### Salud del Sistema
- `GET /api/health` - Verificar estado del servidor

##  Estructura del Proyecto

```
project-FASHION/
├── Backend/                 # Servidor Node.js/Express
│   ├── routes/             # Rutas de la API
│   │   ├── products.js     # Rutas de productos
│   │   ├── users.js        # Rutas de usuarios
│   │   └── orders.js       # Rutas de órdenes
│   ├── server.js           # Servidor principal
│   ├── package.json        # Dependencias del backend
│   └── env.example         # Variables de entorno ejemplo
├── frontend/               # Aplicación React
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   │   ├── cart/       # Componentes del carrito
│   │   │   ├── chat/       # Componentes de chat
│   │   │   ├── checkout/   # Componentes de checkout
│   │   │   ├── home/       # Componentes de inicio
│   │   │   ├── layout/     # Componentes de layout
│   │   │   ├── products/   # Componentes de productos
│   │   │   └── ...
│   │   ├── pages/          # Páginas de la aplicación
│   │   │   ├── About.tsx   # Página Acerca de
│   │   │   ├── Contact.tsx # Página de Contacto
│   │   │   └── FAQ.tsx     # Página de Preguntas Frecuentes
│   │   ├── hooks/          # Custom hooks
│   │   ├── types/          # Definiciones de TypeScript
│   │   └── App.tsx         # Componente principal
│   ├── package.json        # Dependencias del frontend
│   └── vite.config.ts      # Configuración de Vite
└── README.md               # Este archivo
```

## 🔧 Desarrollo

### Scripts Disponibles

#### Frontend
```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run preview  # Previsualizar build de producción
npm run lint     # Ejecutar linter
```

#### Backend
```bash
npm run dev      # Servidor de desarrollo con nodemon
npm start        # Servidor de producción
npm run seed     # Cargar datos de ejemplo
```

### Agregar Nuevas Funcionalidades

1. **Frontend**: Crea componentes en `src/components/`
2. **Backend**: Agrega rutas en `Backend/routes/`
3. **Páginas**: Crea nuevas páginas en `src/pages/`

### Estructura de Componentes

```typescript
// Ejemplo de componente
import React from 'react';
import { motion } from 'framer-motion';

interface ComponentProps {
  title: string;
  description?: string;
}

const Component: React.FC<ComponentProps> = ({ title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4"
    >
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
};

export default Component;
```

##  Despliegue

### Frontend (Vercel/Netlify)
1. Conecta tu repositorio
2. Configura el directorio de build: `frontend`
3. Comando de build: `npm run build`
4. Directorio de salida: `frontend/dist`

### Backend (Heroku/Railway)
1. Crea un archivo `Procfile`:
```
web: node server.js
```
2. Configura las variables de entorno
3. Despliega desde el directorio `Backend`

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Notas Adicionales

### Características Futuras
-  Autenticación de usuarios
-  Integración de pagos
-  Panel de administración
-  Base de datos persistente
-  Sistema de notificaciones
-  Internacionalización

### Solución de Problemas

#### Error de CORS
Si tienes problemas de CORS, verifica que el backend esté ejecutándose en el puerto 3001.

#### Error de Dependencias
```bash
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install
```

#### Puerto en Uso
```bash
# Cambiar puerto del backend
PORT=3002 npm run dev
```

##  Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

##  Equipo

- **Desarrollador Principal**: Tu Nombre
- **Diseño**: Tu Nombre
- **Backend**: Tu Nombre

##  Soporte

Si tienes preguntas o necesitas ayuda:

- Email: gilbertoglez1999@hotmail.com.com

---

¡Gracias por usar Fashion Store!
