import { Product } from '../../../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Vestido Floral',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80',
    isNew: true,
    rating: 4.5,
    category: 'mujer',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['black', 'white', 'red'],
    description: 'Elegante vestido floral perfecto para ocasiones especiales.'
  },
  // Add more products here
];